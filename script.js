/* Research dashboard: deterministic Monte Carlo experiments + one-trial demonstration. */
const $ = (id) => document.getElementById(id);
const doorInput = $("door-count");
const trialInput = $("trial-count");
const seedInput = $("seed-value");
let latestExperiment = null;

function mulberry32(seed) {
  let state = seed >>> 0;
  return function random() {
    state += 0x6D2B79F5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function wilson(successes, trials) {
  const z = 1.959963984540054;
  const p = successes / trials;
  const z2 = z * z;
  const denominator = 1 + z2 / trials;
  const center = (p + z2 / (2 * trials)) / denominator;
  const margin = z * Math.sqrt((p * (1 - p) / trials) + (z2 / (4 * trials * trials))) / denominator;
  return [Math.max(0, center - margin), Math.min(1, center + margin)];
}

const percent = (value) => (value * 100).toFixed(2) + "%";
const intervalText = (range) => percent(range[0]) + " – " + percent(range[1]);

function runExperiment() {
  const doors = Number(doorInput.value);
  const trials = Number(trialInput.value);
  const seed = Number(seedInput.value);
  if (!Number.isSafeInteger(seed) || seed < 0 || seed > 2147483647) {
    $("experiment-status").textContent = "Enter an integer seed between 0 and 2,147,483,647.";
    seedInput.focus();
    return;
  }

  const random = mulberry32(seed);
  const checkpoints = [];
  const checkpointEvery = Math.max(1, Math.floor(trials / 90));
  let stayWins = 0;
  let switchWins = 0;
  for (let i = 1; i <= trials; i++) {
    const prize = Math.floor(random() * doors);
    const initial = Math.floor(random() * doors);
    // Under this protocol, the sole alternative left closed is the prize
    // whenever the initial choice is wrong; otherwise it is a goat.
    const stayed = initial === prize;
    stayWins += stayed ? 1 : 0;
    switchWins += stayed ? 0 : 1;
    if (i % checkpointEvery === 0 || i === trials) {
      checkpoints.push({ n: i, stay: stayWins / i, change: switchWins / i });
    }
  }

  const stayRate = stayWins / trials;
  const switchRate = switchWins / trials;
  const stayCI = wilson(stayWins, trials);
  const switchCI = wilson(switchWins, trials);
  latestExperiment = {
    doors, trials, seed, stayWins, switchWins, stayRate, switchRate,
    stayCI, switchCI, theoreticalStay: 1 / doors,
    theoreticalSwitch: (doors - 1) / doors, checkpoints
  };
  renderExperiment(latestExperiment);
}

function renderExperiment(result) {
  $("result-title").textContent = "Experiment completed";
  $("run-meta").textContent = "N = " + result.doors + " · " + result.trials.toLocaleString() + " trials · seed " + result.seed;
  $("theory-switch").textContent = percent(result.theoreticalSwitch);
  $("theory-stay").textContent = percent(result.theoreticalStay);
  $("empirical-switch").textContent = percent(result.switchRate);
  $("empirical-stay").textContent = percent(result.stayRate);
  $("switch-interval").textContent = "95% Wilson: " + intervalText(result.switchCI);
  $("stay-interval").textContent = "95% Wilson: " + intervalText(result.stayCI);
  $("bar-switch").style.width = (result.switchRate * 100) + "%";
  $("bar-stay").style.width = (result.stayRate * 100) + "%";
  $("bar-switch-label").textContent = percent(result.switchRate);
  $("bar-stay-label").textContent = percent(result.stayRate);
  const advantage = result.switchRate - result.stayRate;
  $("comparison-note").textContent = "Observed switching advantage: " + (advantage * 100).toFixed(2) + " percentage points. The model predicts " + ((result.theoreticalSwitch - result.theoreticalStay) * 100).toFixed(2) + " points.";
  $("experiment-status").textContent = "Completed locally · " + result.trials.toLocaleString() + " trials.";
  $("download-csv").disabled = false;
  drawConvergence(result);
}

function drawConvergence(result) {
  const svg = $("convergence-chart");
  const left = 58, right = 738, top = 18, bottom = 252;
  const width = right - left, height = bottom - top;
  const x = (n) => left + (n / result.trials) * width;
  const y = (p) => bottom - p * height;
  const pathFor = (key) => result.checkpoints.map((point, index) =>
    (index ? "L" : "M") + x(point.n).toFixed(2) + " " + y(point[key]).toFixed(2)
  ).join(" ");
  let markup = "";
  for (let tick = 0; tick <= 4; tick++) {
    const value = tick / 4;
    const yy = y(value);
    markup += '<line class="grid-line" x1="' + left + '" y1="' + yy + '" x2="' + right + '" y2="' + yy + '"/>';
    markup += '<text class="axis-label" x="' + (left - 12) + '" y="' + (yy + 4) + '" text-anchor="end">' + Math.round(value * 100) + '%</text>';
  }
  const switchY = y(result.theoreticalSwitch);
  const stayY = y(result.theoreticalStay);
  markup += '<line class="theory-line" x1="' + left + '" y1="' + switchY + '" x2="' + right + '" y2="' + switchY + '"/>';
  markup += '<line class="theory-line" x1="' + left + '" y1="' + stayY + '" x2="' + right + '" y2="' + stayY + '"/>';
  markup += '<path class="switch-path" d="' + pathFor("change") + '"/>';
  markup += '<path class="stay-path" d="' + pathFor("stay") + '"/>';
  markup += '<text class="axis-label" x="' + left + '" y="280">0</text>';
  markup += '<text class="axis-label" x="' + right + '" y="280" text-anchor="end">' + result.trials.toLocaleString() + '</text>';
  svg.innerHTML = markup;
  svg.setAttribute("aria-label", "Cumulative strategy win rates across " + result.trials + " trials. Switching ended at " + percent(result.switchRate) + " and staying at " + percent(result.stayRate) + ".");
}

function exportCSV() {
  if (!latestExperiment) return;
  const r = latestExperiment;
  const rows = [
    ["metric", "value"],
    ["doors", r.doors], ["trials", r.trials], ["seed", r.seed],
    ["host_protocol", "informed host opens all unchosen goats except one alternative"],
    ["stay_wins", r.stayWins], ["switch_wins", r.switchWins],
    ["stay_rate", r.stayRate], ["stay_ci95_low", r.stayCI[0]], ["stay_ci95_high", r.stayCI[1]],
    ["switch_rate", r.switchRate], ["switch_ci95_low", r.switchCI[0]], ["switch_ci95_high", r.switchCI[1]],
    ["theoretical_stay", r.theoreticalStay], ["theoretical_switch", r.theoreticalSwitch],
    [], ["cumulative_trials", "stay_rate", "switch_rate"],
    ...r.checkpoints.map(p => [p.n, p.stay, p.change])
  ];
  const csv = rows.map(row => row.map(value => {
    const text = String(value ?? "");
    return /[",\n]/.test(text) ? '"' + text.replace(/"/g, '""') + '"' : text;
  }).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "monty-hall-experiment-N" + r.doors + "-" + r.trials + "-seed" + r.seed + ".csv";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

doorInput.addEventListener("input", () => { $("door-value").textContent = doorInput.value; });
$("run-experiment").addEventListener("click", runExperiment);
$("download-csv").addEventListener("click", exportCSV);
runExperiment();

/* Classical three-door demonstration. */
const doors = [...document.querySelectorAll(".door")];
const instruction = $("instruction"), title = $("step-title"), step = $("step-count");
const actions = $("decision-actions"), outcome = $("outcome"), again = $("again-btn");
let prize, pick, revealed, gameState = "pick";
function resetGame() {
  prize = Math.floor(Math.random() * 3);
  pick = null; revealed = null; gameState = "pick";
  doors.forEach((door, i) => {
    door.disabled = false; door.className = "door";
    door.querySelector(".door-icon").textContent = "?";
    door.querySelector(".door-label").textContent = ["DOOR ONE", "DOOR TWO", "DOOR THREE"][i];
  });
  title.textContent = "Choose a door";
  step.textContent = "01 / 03";
  instruction.textContent = "Pick one of the three doors. Your choice is kept private.";
  actions.hidden = true; outcome.hidden = true; again.hidden = true;
}
function chooseDoor(index) {
  if (gameState !== "pick") return;
  pick = index; gameState = "decision";
  doors[index].classList.add("selected");
  const goats = doors.map((_, i) => i).filter(i => i !== pick && i !== prize);
  revealed = goats[Math.floor(Math.random() * goats.length)];
  doors[revealed].classList.add("revealed");
  doors[revealed].querySelector(".door-icon").textContent = "GOAT";
  doors[revealed].querySelector(".door-label").textContent = "HOST REVEALED";
  doors[revealed].disabled = true;
  title.textContent = "Make your decision";
  step.textContent = "02 / 03";
  instruction.textContent = "The informed host revealed a goat. Stay or switch?";
  actions.hidden = false;
}
function finishGame(switching) {
  if (gameState !== "decision") return;
  gameState = "result";
  const finalPick = switching ? doors.findIndex((_, i) => i !== pick && i !== revealed) : pick;
  const won = finalPick === prize;
  doors.forEach((door, i) => {
    door.disabled = true;
    door.classList.remove("selected");
    door.querySelector(".door-icon").textContent = i === prize ? "PRIZE" : "GOAT";
    door.querySelector(".door-label").textContent = i === prize ? "THE PRIZE" : "A GOAT";
    door.classList.add(i === prize ? "winner" : "loser");
  });
  title.textContent = won ? "The prize is yours." : "The prize was elsewhere.";
  step.textContent = "03 / 03";
  instruction.textContent = switching ? "You switched to the remaining unopened door." : "You stayed with your initial choice.";
  outcome.textContent = (won ? "You won this round. " : "You did not win this round. ") +
    (switching ? "Switching" : "Staying") + " was selected. One trial cannot establish a probability.";
  outcome.hidden = false; actions.hidden = true; again.hidden = false;
}
doors.forEach((door, index) => door.addEventListener("click", () => chooseDoor(index)));
$("switch-btn").addEventListener("click", () => finishGame(true));
$("stay-btn").addEventListener("click", () => finishGame(false));
again.addEventListener("click", resetGame);
resetGame();

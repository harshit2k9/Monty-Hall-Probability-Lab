"""Classical informed-host Monty Hall model and statistical summaries."""
from dataclasses import dataclass
import math
import random

@dataclass(frozen=True)
class TrialResult:
    prize_door: int
    initial_choice: int
    revealed_doors: tuple[int, ...]
    alternative_door: int
    stay_wins: bool
    switch_wins: bool

def play_classic(rng: random.Random, doors: int = 3) -> TrialResult:
    """Play N-door variant: host opens all unchosen goats but one alternative."""
    if doors < 3:
        raise ValueError("doors must be at least 3")
    prize, initial = rng.randrange(doors), rng.randrange(doors)
    goats = [d for d in range(doors) if d != initial and d != prize]
    if prize != initial:
        alternative = prize
    else:
        alternative = rng.choice(goats)
    revealed = tuple(d for d in goats if d != alternative)
    return TrialResult(prize, initial, revealed, alternative,
                       initial == prize, alternative == prize)

def simulate_classic(trials: int, doors: int = 3, seed: int = 2026) -> dict:
    """Estimate both strategies under a reproducible random stream."""
    if trials <= 0:
        raise ValueError("trials must be positive")
    if doors < 3:
        raise ValueError("doors must be at least 3")
    rng = random.Random(seed)
    stay = switch = 0
    for _ in range(trials):
        result = play_classic(rng, doors)
        stay += result.stay_wins
        switch += result.switch_wins
    return {
        "doors": doors, "trials": trials, "seed": seed,
        "stay_wins": stay, "switch_wins": switch,
        "stay_rate": stay / trials, "switch_rate": switch / trials,
        "stay_ci95": wilson_interval(stay, trials),
        "switch_ci95": wilson_interval(switch, trials),
        "theoretical_stay": 1 / doors,
        "theoretical_switch": (doors - 1) / doors,
    }

def wilson_interval(successes: int, trials: int, z: float = 1.959963984540054) -> tuple[float, float]:
    """Two-sided Wilson score interval for a binomial proportion."""
    if trials <= 0 or not 0 <= successes <= trials:
        raise ValueError("require trials > 0 and 0 <= successes <= trials")
    if z <= 0 or not math.isfinite(z):
        raise ValueError("z must be positive and finite")
    p, z2 = successes / trials, z * z
    den = 1 + z2 / trials
    center = (p + z2 / (2 * trials)) / den
    margin = z * math.sqrt(p * (1-p) / trials + z2 / (4*trials*trials)) / den
    return max(0.0, center-margin), min(1.0, center+margin)

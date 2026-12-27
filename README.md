# Monty Hall Paradox Simulator

An interactive, mobile-friendly probability lab for exploring the Monty Hall problem. Choose a door, watch the host reveal a goat, then decide whether to stay or switch.

## Features

- Interactive three-door game with clear game states.
- Host reveal follows the classic Monty Hall rules.
- Stay-versus-switch decisions with immediate feedback.
- 1,000-round simulation comparing both strategies.
- Responsive layout for phones, tablets and desktop.
- No build tools, package installation or backend required.

## Run locally

```bash
git clone https://github.com/harshit2k9/Monty-Hall-Paradox-Simulator.git
cd Monty-Hall-Paradox-Simulator
python -m http.server 8000
```

Open http://localhost:8000.

## Probability

The first choice has a 1/3 chance of hiding the prize. The host knows the prize location and always reveals a goat behind one of the unchosen doors. Switching therefore wins with probability 2/3; staying wins with probability 1/3.

The simulation illustrates empirical results. Small samples fluctuate, while large samples tend toward the theoretical probabilities.

## GitHub Pages

The included Actions workflow publishes the repository root after pushes to `main`. Select **GitHub Actions** under Settings → Pages as the deployment source.

## Project files

- `index.html` — accessible game interface.
- `style.css` — responsive visual system.
- `script.js` — game state, host reveal and simulation.

## License

No license is declared.

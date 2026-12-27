# Monty Hall: A Computational Investigation

[![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB)](https://www.python.org/) [![Research](https://img.shields.io/badge/focus-computational%20probability-5B6D9B)](research/) [![Tests](https://img.shields.io/badge/tests-pytest-0A9EDC)](tests/)

A reproducible computational study of conditional probability, host information, Monte Carlo convergence, and strategy performance. The repository combines a lightweight interactive demonstration with a documented research framework and tested Python simulation package.

> The classical result is established mathematics, not a new discovery. This project focuses on transparent derivation, reproducible experimentation, and sensitivity to explicitly stated host policies.

## Research questions
1. Why does switching outperform staying under the classical informed-host protocol?
2. How does the number of doors affect optimal strategy?
3. How do alternative host policies change the information conveyed by a reveal?
4. How do empirical estimates converge, and how much sampling uncertainty remains?

## Mathematical baseline
For three doors, one prize, a uniformly random initial choice, and a host who knows the prize location, always reveals an unchosen goat, and always offers a switch:
\[
P(\text{stay wins})=\frac13,\qquad P(\text{switch wins})=\frac23.
\]
The host protocol is part of the model; see [the mathematical framework](research/mathematical_framework.md).

## Repository structure
- `research/` — abstract, theory, methodology, experiment plan, results template, limitations.
- `src/monty_hall/` — seeded simulation and Wilson score intervals.
- `experiments/` — reproducible command-line experiments.
- `tests/` — automated checks.
- `notebooks/`, `results/` — exploratory analysis and generated outputs.
- `index.html`, `script.js`, `style.css` — browser-based interactive demonstration.

## Run the interactive demonstration
Open `index.html`, or run `python -m http.server 8000` and visit http://localhost:8000.

## Run computational experiments
Python 3.10+:
```bash
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
python -m pip install -e ".[dev]"
pytest
python experiments/classical.py --trials 100000 --seed 2026
python experiments/door_scaling.py --doors 3 5 10 50 --trials 100000 --seed 2026
```

Each run accepts an explicit seed. The package reports empirical win rates and 95% Wilson score intervals. Intervals quantify binomial sampling uncertainty under the model; they do not account for model misspecification. A simulation is an implementation check, not a substitute for proof.

## Research documents
- [Abstract](research/abstract.md) · [Introduction](research/introduction.md) · [Mathematical framework](research/mathematical_framework.md)
- [Methodology](research/methodology.md) · [Experiments](research/experiments.md) · [Results template](research/results.md) · [Limitations](research/limitations.md)

## Deployment
The static demonstration remains compatible with GitHub Pages. The Python research package runs independently and is not needed by the browser application.

## Citation
See [CITATION.cff](CITATION.cff). No software license is currently declared; standard copyright restrictions apply.

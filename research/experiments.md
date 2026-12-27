# Experiment plan

## E1 — Classical strategy comparison
Question: do simulated rates agree with 1/3 (stay) and 2/3 (switch)?
Trial counts: 100, 1,000, 10,000, 100,000; optionally 1,000,000.
```bash
python experiments/classical.py --trials 100000 --seed 2026
```

## E2 — Door-count extension
Compare N = 3, 5, 10, 50 under the specified protocol. Prediction: stay = 1/N; switch = (N-1)/N.
```bash
python experiments/door_scaling.py --doors 3 5 10 50 --trials 100000 --seed 2026
```

## E3 — Convergence and uncertainty
Repeat E1 at increasing sample sizes and plot empirical rates, Wilson intervals, and theoretical reference lines. Use multiple predeclared seeds when examining between-run variability.

## Reporting checklist
State host protocol, trial counts, seeds, theoretical values, empirical estimates, intervals, and limitations. Do not present random fluctuation as discovery.

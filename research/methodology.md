# Methodology

## Design
Repeated-trial Monte Carlo study of a fully specified model using Python's standard-library pseudo-random generator.

## Procedure
1. Sample a prize door uniformly from N doors.
2. Sample the initial choice independently and uniformly.
3. Apply the informed-host rule: reveal every unchosen goat except one alternative.
4. Record whether staying and switching would each have won.
5. Repeat for the requested trial count.
6. Calculate empirical proportions and two-sided 95% Wilson score intervals.
7. Compare empirical and theoretical probabilities.

## Statistical analysis
For x wins in n trials, the empirical proportion is x/n. Wilson intervals quantify binomial sampling uncertainty and generally behave better near zero or one than the simple normal/Wald interval. They do not prove the model assumptions or account for model misspecification.

## Reproducibility and quality controls
Experiment scripts accept an explicit seed and trial count. Record Python version, command, seed, door count, and trial count. Tests check approximate theoretical agreement, seed determinism, invalid inputs, and interval bounds. Simulation validates implementation behavior; mathematical derivation provides the proof.

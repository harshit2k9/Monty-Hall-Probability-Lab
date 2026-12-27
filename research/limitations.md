# Limitations and scope

1. **Model dependence:** the classical result requires an informed host who always reveals a goat, never opens the chosen door, and always offers a switch.
2. **Generalized protocol:** for N>3, this project defines a rule where the host opens all but one unchosen goat. Other variants may differ.
3. **Pseudo-randomness:** Python's generator is suitable for this educational simulation, not cryptographic use.
4. **Monte Carlo error:** finite runs fluctuate; agreement with theory is not guaranteed in every sample.
5. **Inference scope:** Wilson intervals describe binomial sampling uncertainty conditional on the model, not uncertainty about model suitability.
6. **No behavioral claim:** the simulator does not model human learning or psychology.
7. **No novelty claim:** the classical result and stated extension are mathematical background, not original discoveries.

Future work could specify alternative host policies, derive their posterior probabilities, and test each implementation against those derivations.

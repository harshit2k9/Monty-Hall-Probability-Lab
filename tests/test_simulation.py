import pytest
from monty_hall import simulate_classic, wilson_interval

def test_classical_probabilities():
    r=simulate_classic(100_000,seed=123)
    assert abs(r["stay_rate"]-1/3)<0.01
    assert abs(r["switch_rate"]-2/3)<0.01

def test_seed_reproducibility():
    assert simulate_classic(500,seed=42)==simulate_classic(500,seed=42)

def test_generalized_protocol():
    r=simulate_classic(100_000,doors=10,seed=7)
    assert abs(r["stay_rate"]-0.1)<0.01
    assert abs(r["switch_rate"]-0.9)<0.01

@pytest.mark.parametrize("trials,doors",[(0,3),(10,2),(-1,4)])
def test_invalid_inputs(trials,doors):
    with pytest.raises(ValueError): simulate_classic(trials,doors)

def test_wilson_interval():
    lo,hi=wilson_interval(50,100)
    assert 0<=lo<=0.5<=hi<=1

def test_invalid_interval():
    with pytest.raises(ValueError): wilson_interval(11,10)

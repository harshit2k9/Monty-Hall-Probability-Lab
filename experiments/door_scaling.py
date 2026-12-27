"""Compare the generalized informed-host protocol across N doors."""
import argparse, csv, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "src"))
from monty_hall import simulate_classic

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--doors",type=int,nargs="+",default=[3,5,10,50])
    p.add_argument("--trials",type=int,default=100_000)
    p.add_argument("--seed",type=int,default=2026)
    a=p.parse_args(); w=csv.writer(sys.stdout)
    w.writerow(["doors","trials","seed","stay_rate","switch_rate","stay_theory","switch_theory"])
    for n in a.doors:
        r=simulate_classic(a.trials,n,a.seed)
        w.writerow([n,a.trials,a.seed,r["stay_rate"],r["switch_rate"],
                    r["theoretical_stay"],r["theoretical_switch"]])
if __name__=="__main__": main()

"""Run the three-door experiment and print CSV output."""
import argparse, csv, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "src"))
from monty_hall import simulate_classic

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--trials",type=int,default=100_000)
    p.add_argument("--seed",type=int,default=2026)
    a=p.parse_args(); r=simulate_classic(a.trials,seed=a.seed)
    w=csv.writer(sys.stdout)
    w.writerow(["strategy","wins","trials","rate","ci95_low","ci95_high","theory"])
    for s in ("stay","switch"):
        lo,hi=r[f"{s}_ci95"]
        w.writerow([s,r[f"{s}_wins"],a.trials,f"{r[f'{s}_rate']:.6f}",
                    f"{lo:.6f}",f"{hi:.6f}",f"{r[f'theoretical_{s}']:.6f}"])
if __name__=="__main__": main()

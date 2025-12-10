# scripts/availability.py
import math

components = [
    {"name":"WebServer","MTBF":1000,"MTTR":5},
    {"name":"Database","MTBF":1500,"MTTR":10},
    {"name":"PaymentMock","MTBF":2000,"MTTR":2},
]

def availability(mtbf, mttr):
    return mtbf / (mtbf + mttr)

def system_availability_series(comps):
    p = 1.0
    for c in comps:
        a = availability(c['MTBF'], c['MTTR'])
        print(f"{c['name']} availability: {a*100:.3f}%")
        p *= a
    print(f"\nSystem availability (series): {p*100:.3f}%")
    return p

def reliability(mtbf, t_hours):
    lam = 1.0/mtbf
    return math.exp(-lam * t_hours)

if __name__ == "__main__":
    system_availability_series(components)
    # example reliability of WebServer over 720 hrs
    ws = components[0]
    print(f"Reliability of {ws['name']} over 720h: {reliability(ws['MTBF'],720)*100:.3f}%")

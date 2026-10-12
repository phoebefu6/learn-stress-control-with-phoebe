#!/usr/bin/env python3
"""Independent Python reference for the sleep bench (assets/sc-live.js).

Written from the model description in sc-live.js's header, then run against the node engine:
    python3 materials/sc_reference.py --json  >  py.json
    node materials/sc-node.js                 >  js.json
    python3 materials/sc_reference.py --compare py.json js.json   (must print "agree to 0.01")
Malia is constructed and every number is MODELLED: Borbely's two-process model with the
parameter set Skeldon, Dijk and Derks (2014, PLoS ONE 9(8) e103877, Figure 1b) give for Daan,
Beersma and Borbely (1984): chi_w 18.2 h, chi_s 4.2 h, mu 1, H0+ 0.60, H0- 0.17, a 0.10,
C(t) = sin(2 pi (t - alpha) / 24). alpha = 11.4 h is a calibration: it puts the unforced model's
sleep at 23:00 to 07:23. Integer minutes; S is a float updated once a minute in the same order
on both sides.
"""
import json
import math
import sys

M32 = 0xFFFFFFFF

P = dict(chw=18.2, chs=4.2, mu=1.0, hup=0.60, hlo=0.17, a=0.10, alpha=11.4, seed=20261012,
         workStart=540, workEnd=1020, warmBed=1380, warmWake=1883, nights=14, breakNight=9,
         recTol=0.01)
RUNGS = [1, 2, 3, 4]


def imul(a, b):
    return ((a & M32) * (b & M32)) & M32


def mulberry32(seed):
    st = [seed & M32]

    def nxt():
        st[0] = (st[0] + 0x6D2B79F5) & M32
        a = st[0]
        t = imul(a ^ (a >> 15), 1 | a)
        t = ((t + imul(t ^ (t >> 7), 61 | t)) & M32) ^ t
        return ((t ^ (t >> 14)) & M32) / 4294967296.0
    return nxt


def ri(r, n):
    return int(math.floor(r() * n))


def circ(tm):
    return math.sin(2.0 * math.pi * (tm / 60.0 - P["alpha"]) / 24.0)


def draws():
    r = mulberry32(P["seed"])
    spill = {}
    order = []
    while len(order) < 4:
        d = ri(r, 14)
        if d % 7 in (4, 5) or d in order:
            continue
        order.append(d)
    for d in order:
        spill[d] = [30, 60, 90][ri(r, 3)]
    jw = [ri(r, 3) for _ in range(14)]
    jt = [ri(r, 5) for _ in range(14)]
    return spill, jw, jt


def schedule(rung, anti):
    spill, jw, jt = draws()
    out = []
    for d in range(P["nights"]):
        free = d % 7 in (4, 5)
        if rung in (1, 2):
            wake = 390 + [-30, 0, 30][jw[d]]
            tib = ([270, 300, 330, 360, 390] if rung == 1 else [390, 405, 420, 435, 450])[jt[d]]
            if free:
                bed, wk = (1530 if rung == 1 else 1440), 1890
            else:
                bed, wk = wake + 1440 - tib, wake + 1440
        elif rung == 3:
            bed, wk = 1410, 1830
        else:
            bed, wk = 1380, 1830
        if rung < 4 and d in spill:
            bed += spill[d]
        if anti and free:
            wk = 1830 + 180
        out.append([d * 1440 + bed, d * 1440 + wk])
    return out


def simulate(rung, anti=False, brk=False):
    sch = schedule(rung, anti)
    if brk:
        sch[P["breakNight"]] = None
    wins = [[d * 1440 + P["warmBed"], d * 1440 + P["warmWake"]] for d in range(-7, 0)]
    for k, w in enumerate(sch):
        if w is not None:
            wins.append([w[0], w[1], k])
    ew = math.exp(-1.0 / (60.0 * P["chw"]))
    es = math.exp(-1.0 / (60.0 * P["chs"]))
    thr = P["hup"] - P["a"]
    t0 = -7 * 1440 + P["warmWake"] - 1440
    S = 0.2
    asleep = False
    woke = False
    wi = 0
    nights = []
    cur = None
    over = [0] * P["nights"]
    s9 = []
    trace = []
    for t in range(t0, P["nights"] * 1440 + 1440):
        while wi < len(wins) and t >= wins[wi][1]:
            wi += 1
            woke = False
        inbed = wi < len(wins) and wins[wi][0] <= t < wins[wi][1]
        c = circ(t)
        hup = P["hup"] + P["a"] * c
        hlo = P["hlo"] + P["a"] * c
        tracked = inbed and len(wins[wi]) == 3
        if tracked and cur is None:
            cur = dict(night=wins[wi][2], lo=t, wk=wins[wi][1], bedS=S, on=-1, off=-1, sl=0)
        if inbed:
            if (not asleep) and (not woke) and S >= hup:
                asleep = True
                if cur is not None and cur["on"] < 0:
                    cur["on"] = t
            if asleep and S <= hlo:
                asleep = False
                woke = True
                if cur is not None:
                    cur["off"] = t
        else:
            asleep = False
            if cur is not None:
                if cur["off"] < 0:
                    cur["off"] = t
                nights.append(cur)
                cur = None
        if asleep:
            S = S * es
            if cur is not None:
                cur["sl"] += 1
        else:
            S = P["mu"] + (S - P["mu"]) * ew
        if t >= 0:
            d = t // 1440
            m = t % 1440
            if d < P["nights"] and d % 7 < 5 and P["workStart"] <= m < P["workEnd"] and S > thr:
                over[d] += 1
            if m == 540 and d <= P["nights"]:
                s9.append(S)
            if t % 30 == 0 and d < P["nights"]:
                trace.append(S)
    return dict(nights=nights, over=over, s9=s9, trace=trace)


def mid(n):
    return ((n["on"] + n["off"]) / 2.0 - 720.0) % 1440.0


def summarise(rung, anti=False, brk=False):
    r = simulate(rung, anti, brk)
    ns = r["nights"]
    work = [n for n in ns if n["night"] % 7 not in (4, 5) and n["on"] >= 0]
    free = [n for n in ns if n["night"] % 7 in (4, 5) and n["on"] >= 0]
    sjl = (sum(mid(n) for n in free) / len(free) - sum(mid(n) for n in work) / len(work)) / 60.0
    lat = [n["on"] - n["lo"] for n in ns if n["on"] >= 0]
    out = dict(
        rung=rung, anti=anti, brk=brk,
        overH=sum(r["over"]) / 60.0,
        overByDay=[v / 60.0 for v in r["over"]],
        mondayH=r["over"][7] / 60.0,
        bedS=sum(n["bedS"] for n in ns) / len(ns),
        sleepH=sum(n["sl"] for n in ns) / 60.0 / P["nights"],
        sjlH=sjl,
        delayed=sum(1 for v in lat if v > 0),
        delayMin=sum(lat),
        s9=r["s9"],
    )
    if brk:
        base = simulate(rung, anti, False)["s9"]
        b = P["breakNight"]
        rec = None
        for k in range(1, P["nights"] - b):
            if abs(r["s9"][b + 1 + k] - base[b + 1 + k]) < P["recTol"]:
                rec = k
                break
        out["recoveryNights"] = rec
        out["dayAfterH"] = r["over"][b + 1] / 60.0
    return out


def free_run():
    ew = math.exp(-1.0 / (60.0 * P["chw"]))
    es = math.exp(-1.0 / (60.0 * P["chs"]))
    S, asleep, ons, wks = 0.5, False, [], []
    for t in range(0, 40 * 1440):
        c = circ(t)
        if asleep:
            S = S * es
            if S <= P["hlo"] + P["a"] * c:
                asleep = False
                wks.append(t)
        else:
            S = P["mu"] + (S - P["mu"]) * ew
            if S >= P["hup"] + P["a"] * c:
                asleep = True
                ons.append(t)
    on = ons[-2]
    wk = [w for w in wks if w > on][0]
    return dict(onsetMin=on % 1440, wakeMin=wk % 1440, sleepH=(wk - on) / 60.0)


def canon():
    out = dict(freeRun=free_run(), threshold=P["hup"] - P["a"], runs=[])
    for anti in (False, True):
        for brk in (False, True):
            for g in RUNGS:
                s = summarise(g, anti, brk)
                s.pop("s9")
                out["runs"].append(s)
    return out


def rnd(x):
    if isinstance(x, float):
        return round(x, 4)
    if isinstance(x, list):
        return [rnd(v) for v in x]
    if isinstance(x, dict):
        return {k: rnd(v) for k, v in x.items()}
    return x


def compare(a, b, path="", bad=None):
    bad = [] if bad is None else bad
    if isinstance(a, dict):
        for k in a:
            compare(a[k], b.get(k), path + "." + k, bad)
    elif isinstance(a, list):
        if not isinstance(b, list) or len(a) != len(b):
            bad.append(path)
        else:
            for i, (x, y) in enumerate(zip(a, b)):
                compare(x, y, path + "[%d]" % i, bad)
    elif isinstance(a, bool) or a is None:
        if a != b:
            bad.append(path)
    elif isinstance(a, (int, float)):
        if not isinstance(b, (int, float)) or abs(a - b) > 0.01:
            bad.append(path)
    return bad


if __name__ == "__main__":
    if "--compare" in sys.argv:
        i = sys.argv.index("--compare")
        a = json.load(open(sys.argv[i + 1]))
        b = json.load(open(sys.argv[i + 2]))
        bad = compare(a, b)
        print("agree to 0.01" if not bad else "DISAGREE at: " + ", ".join(bad[:20]))
        sys.exit(1 if bad else 0)
    c = rnd(canon())
    if "--json" in sys.argv:
        print(json.dumps(c, indent=1))
    else:
        fr = c["freeRun"]
        print("unforced model: asleep %02d:%02d, awake %02d:%02d, %.2f h" % (
            fr["onsetMin"] // 60, fr["onsetMin"] % 60, fr["wakeMin"] // 60, fr["wakeMin"] % 60, fr["sleepH"]))
        for r in c["runs"]:
            tag = ("anti " if r["anti"] else "") + ("break" if r["brk"] else "")
            extra = ""
            if r["brk"]:
                extra = " recovery nights %s, day-after %.2f h" % (r["recoveryNights"], r["dayAfterH"])
            print("rung %d %-11s over %.2f h  Monday %.2f h  bedS %.3f  sleep %.2f h  SJL %.2f h  delayed %d (%d min)%s" % (
                r["rung"], tag, r["overH"], r["mondayH"], r["bedS"], r["sleepH"], r["sjlH"], r["delayed"], r["delayMin"], extra))

# Short punchy subtitle cues (<=5 words) from work/words.json, split inside each phrase.
import json, math, re
words = json.load(open("work/words.json")); FPS = 30
phr, cur = [], []
for w in words:
    cur.append(w)
    if re.search(r"[,.;:!?…]$", w["w"]): phr.append(cur); cur = []
if cur: phr.append(cur)
chunks = []
for p in phr:
    n = math.ceil(len(p) / 5); k = math.ceil(len(p) / n)
    chunks += [p[i:i + k] for i in range(0, len(p), k)]
# merge a 1-word chunk shorter than 0.4s into the previous chunk if it's in the same breath
out = []
for c in chunks:
    if out and len(c) == 1 and c[0]["e"] - c[0]["s"] < 0.35 and c[0]["s"] - out[-1][-1]["e"] < 0.15 and len(out[-1]) < 6:
        out[-1] = out[-1] + c
    else: out.append(c)
cues = []
for i, c in enumerate(out):
    a = int(c[0]["s"] * FPS) - 1
    nxt = int(out[i + 1][0]["s"] * FPS) - 2 if i + 1 < len(out) else 10**6
    b = min(int(c[-1]["e"] * FPS) + 12, nxt)
    t = " ".join(w["w"] for w in c).strip(",").rstrip(",")
    cues.append({"a": max(0, a), "b": b, "t": t})
js = "export const SUBS = [\n" + ",\n".join(json.dumps(c, ensure_ascii=False) for c in cues) + "\n];\n"
tail = open("web/subtitles.js").read().split("];", 1)[1]
open("web/subtitles.js", "w").write("// generated from work/words.json (user voiceover, script-aligned)\n" + js + tail.lstrip("\n"))
for c in cues: print(c)

# Align the script text (correct spelling) to ASR word timestamps of the user's own voiceover.
import json, re, difflib, subprocess
txt = open("vo.txt").read()
disp = (txt.replace("tiga ratus juta", "300 juta").replace("tujuh puluh", "70")
           .replace("dua puluh empat", "24").replace("...", "…"))
asr = json.load(open("work/asr_words2.json"))
norm = lambda w: re.sub(r"[^a-z0-9]", "", w.lower())
sw = disp.split()
A = [norm(x["w"]) for x in asr]; S = [norm(x) for x in sw]
t = [None] * len(sw)
sm = difflib.SequenceMatcher(None, S, A, autojunk=False)
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    if tag == "equal":
        for k in range(i2 - i1): t[i1 + k] = [asr[j1 + k]["s"], asr[j1 + k]["e"]]
    elif tag == "replace" and j2 > j1:   # spread script words over the replaced ASR span
        a, b = asr[j1]["s"], asr[j2 - 1]["e"]; n = i2 - i1
        for k in range(n): t[i1 + k] = [a + (b - a) * k / n, a + (b - a) * (k + 1) / n]
# interpolate anything left (inserted words)
for i in range(len(t)):
    if t[i] is None:
        p = next((t[j][1] for j in range(i - 1, -1, -1) if t[j]), 0.0)
        q = next((t[j][0] for j in range(i + 1, len(t)) if t[j]), p + 0.3)
        t[i] = [p, min(q, p + 0.3)]
words = [{"w": w, "s": round(a, 3), "e": round(b, 3)} for w, (a, b) in zip(sw, t)]
phr, cur = [], []
for w in words:
    cur.append(w)
    if re.search(r"[,.;:!?…]$", w["w"]):
        phr.append({"text": " ".join(x["w"] for x in cur), "s": cur[0]["s"], "e": cur[-1]["e"]}); cur = []
if cur: phr.append({"text": " ".join(x["w"] for x in cur), "s": cur[0]["s"], "e": cur[-1]["e"]})
D = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", "voice.wav"], capture_output=True, text=True).stdout)
json.dump(words, open("work/words.json", "w"), indent=1, ensure_ascii=False)
json.dump({"duration": D, "frames30": round(D * 30), "source": "faster-whisper small (id) + script align", "phrases": phr}, open("work/phrases.json", "w"), indent=1, ensure_ascii=False)
print("ratio", round(sm.ratio(), 3), "frames", round(D * 30))
for p in phr: print(f"{p['s']:6.2f}-{p['e']:6.2f} f{int(p['s']*30):4d}-{int(p['e']*30):4d} {p['text']}")

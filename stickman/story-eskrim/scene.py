# Kerja Aneh #5 (endL): the ice-cream taster whose tongue is insured, Blender version.
# No voice here: sound and captions are added on the laptop.
# Sets: TASTING ROOM at the origin (tasting table along x at y 2.6, top z 0.8, 60 cups; the taster stands behind it at y 3.35;
#       the spit bowl at x 0.8; freezer, clock and cone poster on the walls)
#       FACTORY at x = 2000 (two vats, a moving conveyor of tubs, the alarm lamp)
#       STAGE at x = -4000 (dark hall: the insured tongue in a glass case at x 0, the singer at x 4, plastic / wood / gold
#       spoons at x 7.6..9.0, the forbidden row at x 13..19.4: cigarette, bottle, onion + garlic, pepper, sambal)
# People are the kantor cast as flat drawn cards (cards/*.png, drawn by the three.js kit), always turned to the camera.
# Their timeline is plan.json (made on the laptop by work/gen_plan.py).
from studio import *
from studio import _attr_mat, _cutout, _blob, _constant, _link
import json

PLAN = json.load(open(os.path.join(STORY, "plan.json"), encoding="utf-8"))
use_painted(True)
OPTS["toon"] = True
try: bpy.context.scene.eevee.shadow_pool_size = "2048"
except Exception: pass
use_v3_look(patch=0.1)
ink_comp()
haze(0.0, start=60, depth=200, falloff="LINEAR")
OPTS["paint_drawn"] = 0.5
use_art(round=2)

LOOKS["lab"] = dict(LOOKS["story_room"], zen=(0.66, 0.62, 0.64), hor=(0.7, 0.64, 0.66), gnd=(0.4, 0.38, 0.4), world=0.62, sat=1.08, char=(1.02, 1.0, 0.98))
LOOKS["fact"] = dict(LOOKS["story_room"], zen=(0.48, 0.52, 0.58), hor=(0.52, 0.56, 0.62), gnd=(0.3, 0.32, 0.36), world=0.58, sat=1.05, char=(1.0, 1.0, 1.0))
LOOKS["alarm"] = dict(LOOKS["fact"], char=(1.08, 0.92, 0.92))
LOOKS["stage"] = dict(LOOKS["story_night"], world=0.5, char=(0.97, 0.97, 1.0))

END = bpy.context.scene.frame_end
INK = "#1b1f2a"
T = lambda f: (f - 1) / FPS


def plate_text(txt, at, size, col, t_on, t_off, pop=None, back="#0c0e14"):
    t = text3d(txt, at, size=size, mat=M(col, "glow", emit=2.6), depth=size * 0.08)
    w = size * 0.72 * len(txt) + size * 0.8
    b = box((w, 0.05, size * 1.5), at + V(0, 0.06, -size * 0.75), M(back, "paint"), bevel=min(0.06, size * 0.2), name="plate")
    g = group([t, b], "plate_grp", at=at)
    if pop is not None: pop_in(g, pop, dur=0.3)
    show_at(g, t_on, t_off)
    return g


def wall_text(txt, at, size, col, t_on=None, t_off=None, pop=None, emit=0.0, rot=(90, 0, 0)):
    t = text3d(txt, at, size=size, mat=M(col, "glow", emit=emit) if emit else M(col, "paint"), depth=0.006, rot=rot)
    if pop is not None: pop_in(t, pop, dur=0.25)
    if t_on is not None or t_off is not None: show_at(t, t_on, t_off)
    return t


def vis(ob, windows):
    """hard on/off in several windows [(t_on, t_off), ...]"""
    for o in [ob] + list(ob.children_recursive):
        o.hide_render = True; o.keyframe_insert("hide_render", frame=1)
        for a, b in windows:
            o.hide_render = False; o.keyframe_insert("hide_render", frame=fr(a))
            if b is not None:
                o.hide_render = True; o.keyframe_insert("hide_render", frame=fr(b))
        _constant(o)


def sparkle(at, t, n=5, r=0.12, col="#bfe8ff", seed=1, life=1.4):
    rr = rnd(seed)
    for k in range(n):
        p = at + V(rr.uniform(-r, r), rr.uniform(-0.05, 0.05), rr.uniform(-r, r))
        s = ball(0.018 + rr.uniform(0, 0.014), p, M(col, "glow", emit=3.0), name="spark")
        pop_in(s, t + k * 0.05, dur=0.25); show_at(s, t, t + life + k * 0.05)


def puffs(at, t_on, t_off, n=7, r=0.2, col="#ffffff", seed=3, rise=0.5, size=0.07, alpha=0.6, emit=0.4):
    rr = rnd(seed)
    for k in range(n):
        p = at + V(rr.uniform(-r, r), rr.uniform(-0.05, 0.05), rr.uniform(-r, r) * 0.6)
        b = ball(size + rr.uniform(0, size * 0.6), p, M(col, "glow", emit=emit, alpha=alpha), name="smoke_puff")
        pop_in(b, t_on + k * 0.07, dur=0.3)
        key_move(b, t_on + 0.3 + k * 0.07, t_off, to=p + V(rr.uniform(-0.1, 0.1), 0, rise + rr.uniform(0, rise * 0.5)))
        show_at(b, t_on, t_off)


def bubbles(base, windows, n=6, seed=2, height=3.0, period=1.8, r=0.05, spread=0.15):
    """little bubbles rising from base again and again inside the given windows"""
    rr = rnd(seed)
    mat = M("#cfefff", "glow", emit=0.9, alpha=0.65)
    for k in range(n):
        p0 = base + V(rr.uniform(-spread, spread), rr.uniform(-0.05, 0.05), 0)
        b = ball(r * rr.uniform(0.6, 1.3), p0, mat, name="bubble")
        for (a, z) in windows:
            t = a + k * period / n
            while t < z:
                t1 = min(z, t + period)
                b.location = p0; b.keyframe_insert("location", frame=fr(t))
                b.location = p0 + V(rr.uniform(-0.2, 0.2), 0, height * (t1 - t) / period); b.keyframe_insert("location", frame=max(fr(t) + 1, fr(t1) - 1))
                t = t1
        vis(b, windows)


def arrow(at, ang, length, col, name="arrow"):
    """a 3D arrow in the x-z plane at `at`, pointing along angle ang (degrees, 0 = +x, 90 = up)"""
    a = math.radians(ang); d = V(math.cos(a), 0, math.sin(a))
    beta = math.degrees(math.atan2(d.x, d.z))
    m = M(col, "glow", emit=1.6)
    sh = cyl(0.045, length * 0.62, at, m, rot=(0, beta, 0), name=name + "_shaft")
    hd = cyl(0.12, length * 0.38, at + d * (length * 0.62), m, r2=0.0, rot=(0, beta, 0), name=name + "_head")
    return group([sh, hd], name, at=at)


def coin_rain(c, t0, t1, seed=9, n=16, w=0.9):
    rr = rnd(seed)
    for k in range(n):
        x0, y0 = rr.uniform(-w, w), rr.uniform(-0.3, 0.3)
        cn = cyl(0.06, 0.016, c + V(x0, y0, 2.6 + rr.uniform(0, 0.6)), M("#f5c331", "metal"), axis="Y", name="coin")
        t_ = t0 + k * 0.07
        key_move(cn, t_, t_ + 0.8, to=c + V(x0, y0, 0.03), rot=(0, rr.uniform(200, 500), 0), kind="in")
        show_at(cn, t0 - 0.05, t1)

def red_x(at, t_on, t_off, size=0.55, name="red_x"):
    m = M("#e0393a", "glow", emit=2.0)
    a = box((size, 0.06, size * 0.16), at, m, bevel=0.02, origin="center", rot=(0, 45, 0), name=name + "_a")
    b = box((size, 0.06, size * 0.16), at, m, bevel=0.02, origin="center", rot=(0, -45, 0), name=name + "_b")
    g = group([a, b], name, at=at); pop_in(g, t_on, dur=0.25); show_at(g, t_on, t_off)
    return g


def check(at, t_on, t_off, size=0.5):
    m = M("#3fbf6a", "glow", emit=2.0)
    a = box((size * 0.45, 0.06, size * 0.16), at + V(-size * 0.18, 0, -size * 0.08), m, bevel=0.02, origin="center", rot=(0, -45, 0), name="check_a")
    b = box((size, 0.06, size * 0.16), at + V(size * 0.17, 0, size * 0.1), m, bevel=0.02, origin="center", rot=(0, 55, 0), name="check_b")
    g = group([a, b], "check", at=at); pop_in(g, t_on, dur=0.25); show_at(g, t_on, t_off)


def spoon3d(at, mat, s=1.0, name="spoon"):
    """an upright spoon standing on its handle end at `at`"""
    h = box((0.035 * s, 0.02 * s, 0.34 * s), at, mat, bevel=0.008 * s, name=name + "_handle")
    b = ball(0.07 * s, at + V(0, 0, 0.42 * s), mat, squash=(0.75, 0.3, 1.0), name=name + "_bowl")
    return group([h, b], name, at=at)


def pedestal(at, h=0.9, r=0.26, name="pedestal"):
    cyl(r, h, at, M("#2a2f3c", "metal"), seg=32, name=name)
    cyl(r + 0.03, 0.04, at + V(0, 0, h), M("#c9a23a", "metal"), seg=32, name=name + "_rim")
    return at + V(0, 0, h + 0.04)


# ================================================================= TASTING ROOM (origin)
TL = MeshBuilder("lab_tiles")
for i in range(16):
    for j in range(12):
        TL.box((-4.0 + i * 0.5 + 0.25, -1.0 + j * 0.5 + 0.25, 0.01), (0.49, 0.49, 0.02), "#f4f4f6" if (i + j) % 2 else "#dfe3ea")
TL.done(_attr_mat(rough=0.35, bump=0.02, noise=0.03), at=(0, 0, 0))
box((9, 0.12, 3.6), V(0, 4.7, 0), M("#f6c9d6", "paint", var=0.02), bevel=0, name="wall_back")
box((9, 0.13, 0.9), V(0, 4.69, 0), M("#ffffff", "paint"), bevel=0, name="wall_tiles")
for sx in (-1, 1):
    box((0.12, 6, 3.6), V(sx * 4.3, 1.7, 0), M("#cdeee0", "paint", var=0.02), bevel=0, name="wall_side")
wall_text("RUANG CICIP", V(0.0, 4.62, 3.0), 0.2, "#d2456a")
# freezer on the left, poster of a cone on the right, wall clock
box((1.7, 0.7, 1.15), V(-2.6, 4.25, 0), M("#f4f6fa", "paint"), bevel=0.05, name="freezer")
box((1.6, 0.6, 0.04), V(-2.6, 4.25, 1.15), M("#bfe0f0", "glass", rough=0.05, alpha=0.5), bevel=0.01, name="glass_freezer")
for k, c in enumerate(("#f29bb5", "#8fd18a", "#f5e6b8", "#7a4a2a", "#f7c843", "#b9a0e8")):
    box((0.22, 0.4, 0.1), V(-3.2 + k * 0.24, 4.25, 1.05), M(c, "paint"), bevel=0.02, name="freezer_tub")
PO = V(2.6, 4.62, 1.3)
box((1.0, 0.03, 1.5), PO + V(0, 0.02, 0), M("#fff4c8", "paint"), bevel=0.01, name="poster")
prism([(-0.22, 0.25), (0.22, 0.25), (0, -0.45)], 0.03, PO + V(0, -0.02, 0.55), M("#d9a25a", "paint"), name="poster_cone")
for (dx, dz, c) in ((-0.12, 0.88, "#f29bb5"), (0.12, 0.88, "#8fd18a"), (0, 1.08, "#f5e6b8")):
    ball(0.16, PO + V(dx, -0.03, dz), M(c, "paint"), squash=(1, 0.3, 1), name="poster_scoop")
CK = V(-1.5, 4.6, 2.25)
cyl(0.34, 0.06, CK, M("#3a3f4c", "metal"), axis="Y", seg=40, name="clock_ring")
cyl(0.3, 0.04, CK + V(0, -0.02, 0), M("#ffffff", "paint"), axis="Y", seg=40, name="clock_face")
for k in range(12):
    a = math.radians(k * 30)
    box((0.012, 0.01, 0.04), CK + V(0.25 * math.sin(a), -0.05, 0.25 * math.cos(a)), M(INK, "paint"), bevel=0, rot=(0, k * 30, 0), name="clock_tick")
hmin = box((0.02, 0.01, 0.24), CK + V(0, -0.06, 0), M(INK, "paint"), bevel=0, name="clock_min")
hhr = box((0.03, 0.01, 0.15), CK + V(0, -0.065, 0), M("#d23b3b", "paint"), bevel=0, name="clock_hr")
for hnd, turns in ((hmin, 2160), (hhr, 180)):
    hnd.keyframe_insert("rotation_euler", frame=fr(50.6))
    key_move(hnd, 50.6, 52.2, rot=(0, turns, 0), kind="linear")
# the tasting table (top z 0.8) with 60 cups in 3 rows
box((5.2, 0.8, 0.06), V(0, 2.6, 0.74), M("#f4f6fa", "paint"), bevel=0.02, name="table_top")
box((5.2, 0.04, 0.74), V(0, 2.22, 0), M("#9fc8ee", "paint"), bevel=0.01, name="table_front")
box((5.2, 0.04, 0.08), V(0, 2.21, 0.6), M("#f29bb5", "paint"), bevel=0.01, name="table_stripe")
FLAV = ("#f29bb5", "#8fd18a", "#f5e6b8", "#7a4a2a", "#f7c843", "#b9a0e8", "#ff8a5a", "#ffffff", "#e0526f", "#6fc3e8")
cups = MeshBuilder("cups")
for r, y in enumerate((2.38, 2.6, 2.82)):
    for k in range(20):
        x = -2.3 + k * 0.242
        cups.cyl((x, y, 0.8), 0.058, 0.075, "#ffd9e4" if k % 2 else "#d9ecff")
        cups.ball((x, y, 0.885), 0.052, FLAV[(k + 3 * r) % len(FLAV)], sub=3)
cups.done(_attr_mat(rough=0.45, bump=0.0, noise=0.02), at=(0, 0, 0))
# the spit bowl on the table, the splat, the growing pile
BW = V(0.8, 2.75, 0.8)
cyl(0.12, 0.16, BW, M("#c9ccd8", "metal"), r2=0.18, seg=32, name="spit_bowl")
cyl(0.16, 0.01, BW + V(0, 0, 0.15), M("#4a4f5c", "paint"), seg=32, name="spit_inside")
pile = ball(0.13, BW + V(0, 0, 0.15), M("#f29bb5", "paint"), squash=(1, 1, 0.45), name="spit_pile")
pile.scale = (0.4, 0.4, 0.4); pile.keyframe_insert("scale", frame=1); pile.keyframe_insert("scale", frame=fr(57.3))
key_move(pile, 57.3, 58.2, scale=(1.25, 1.25, 1.6), kind="out")
show_at(pile, 20.4, None)
for (t_, seed) in ((20.06, 3), (57.1, 4)):
    sp = ball(0.045, V(0.14, 3.25, 1.48), M("#f29bb5", "paint"), name="splat")
    sp.keyframe_insert("location", frame=fr(t_))
    key_move(sp, t_, t_ + 0.32, to=BW + V(0, 0, 0.2), kind="in")
    show_at(sp, t_, t_ + 0.34)
    rr = rnd(seed)
    for k in range(7):
        a = k / 7 * 6.28
        d = ball(0.02, BW + V(0, 0, 0.2), M("#f29bb5", "paint"), name="splash")
        d.keyframe_insert("location", frame=fr(t_ + 0.32))
        key_move(d, t_ + 0.32, t_ + 0.62, to=BW + V(0.2 * math.cos(a), 0.2 * math.sin(a), 0.3 + rr.uniform(0, 0.1)), kind="out")
        show_at(d, t_ + 0.32, t_ + 0.65)
# plates
plate_text("PENCICIP ES KRIM", V(0.9, 2.9, 2.3), 0.13, "#ffd24a", 5.46, 7.06, pop=5.46)
plate_text("60 SENDOK", V(0.4, 2.7, 2.45), 0.2, "#ffffff", 8.9, 10.68, pop=8.9, back="#d23b3b")
plate_text("SEHARI", V(0.4, 2.7, 2.15), 0.11, "#ffd24a", 9.54, 10.68, pop=9.54)
plate_text("SENDOK EMAS", V(0.15, 3.0, 2.38), 0.11, "#ffd24a", 11.18, 12.04, pop=11.18)
sparkle(V(0.3, 3.25, 2.0), 11.18, n=9, col="#fff2b0", seed=8, r=0.2)
plate_text("3 LANGKAH", V(0.0, 2.9, 2.3), 0.15, "#ffffff", 16.3, 17.5, pop=16.3, back="#2f6fd0")
plate_text("1. ADUK", V(0.05, 3.0, 2.2), 0.12, "#ffffff", 17.5, 18.86, pop=17.5, back="#2f6fd0")
plate_text("2. KECAP", V(0.05, 3.0, 2.2), 0.12, "#ffffff", 18.86, 19.86, pop=18.86, back="#2f6fd0")
plate_text("3. BUANG!", V(0.45, 2.9, 2.15), 0.14, "#ffffff", 20.04, 21.46, pop=20.04, back="#d23b3b")
plate_text("DIBUANG!", V(1.7, 2.6, 1.95), 0.14, "#ffd24a", 21.84, 22.78, pop=21.84)
plate_text("CUKUP DI LIDAH", V(0.9, 2.9, 2.3), 0.12, "#ffffff", 23.06, 25.34, pop=23.06, back="#3fae7a")
plate_text("MELENCENG!", V(0.0, 3.0, 2.2), 0.13, "#ffffff", 26.66, 27.56, pop=26.66, back="#d23b3b")
plate_text("DEMI ES KRIM", V(1.2, 2.9, 2.3), 0.13, "#ffd24a", 41.22, 42.4, pop=41.22)
plate_text("SEHARIAN", V(0.0, 3.0, 2.45), 0.14, "#ffffff", 51.14, 52.22, pop=51.14, back="#2f6fd0")
plate_text("DIGAJI!", V(-0.6, 2.9, 2.25), 0.15, "#ffd24a", 52.22, 53.38, pop=52.22)
coin_rain(V(-0.3, 2.95, 0.82), 52.24, 53.38, n=14, w=0.7)
plate_text("NGGAK DITELAN!", V(1.0, 2.8, 2.25), 0.13, "#ffffff", 57.9, None, pop=57.9, back="#d23b3b")
light("AREA", V(0, 1.8, 3.4), energy=420, color=(1.0, 0.97, 0.94), radius=3.0, reach=10)
light("AREA", V(0.4, -0.8, 1.9), energy=150, color=(1.0, 0.96, 0.92), radius=2.0, reach=8, rot=(70, 0, 0))
redf = light("POINT", V(0.0, 2.6, 1.9), energy=0, color=(1.0, 0.2, 0.2), radius=0.5, reach=5, name="red_flash_lab")
for t_, e in ((26.6, 0), (26.66, 160), (27.0, 60), (27.56, 60), (27.6, 0)):
    redf.data.energy = e; redf.data.keyframe_insert("energy", frame=fr(t_))

# ================================================================= FACTORY (x = 2000)
FX = V(2000, 0, 0)
plane((40, 30), FX + V(0, 5, 0), M("#8d939c", "metal", rough=0.6, var=0.03), name="fac_floor")
box((24, 0.2, 6), FX + V(0, 7.5, 0), M("#5f7d9c", "metal", var=0.03), bevel=0, name="wall_fac")
wall_text("PABRIK ES KRIM", FX + V(0, 7.38, 4.3), 0.4, "#ffffff")
for (x, y, c) in ((-2.6, 5.4, "#f29bb5"), (2.8, 5.6, "#8fd18a")):
    cyl(1.05, 2.4, FX + V(x, y, 0), M("#cfd4dc", "metal"), seg=40, name="vat")
    cyl(1.07, 0.18, FX + V(x, y, 1.6), M(c, "paint"), seg=40, name="vat_band")
    ball(1.05, FX + V(x, y, 2.4), M("#cfd4dc", "metal"), squash=(1, 1, 0.35), seg=40, name="vat_dome")
    tube([FX + V(x + 0.5, y - 0.6, 2.6), FX + V(x + 0.5, y - 0.6, 3.6), FX + V(x + 2.4, y - 0.6, 3.6)], 0.08, "#b8bec8", name="pipe")
wall_text("ADONAN", FX + V(-2.6, 4.33, 1.1), 0.22, INK)
box((12, 0.7, 0.08), FX + V(0, 3.5, 0.82), M("#262a34", "paint"), bevel=0.02, name="belt")
box((12, 0.8, 0.12), FX + V(0, 3.5, 0.7), M("#b8bec8", "metal"), bevel=0.02, name="belt_frame")
for x in range(-6, 7, 2):
    box((0.08, 0.7, 0.7), FX + V(x, 3.5, 0), M("#9aa2ae", "metal"), bevel=0, name="belt_leg")
for k in range(34):
    x0 = -18 + k * 0.7
    tb = cyl(0.13, 0.13, FX + V(x0, 3.5, 0.9), M("#fbfbfd", "paint"), seg=24, name="tub")
    tp = cyl(0.135, 0.02, FX + V(x0, 3.5, 1.03), M(FLAV[k % len(FLAV)], "paint"), seg=24, name="tub_lid")
    tg = group([tb, tp], "tub_grp", at=FX + V(x0, 3.5, 0.9))
    tg.keyframe_insert("location", frame=1)
    key_move(tg, 0.0, 59.0, to=FX + V(x0 + 17.0, 3.5, 0.9), kind="linear")
AL = FX + V(0.3, 3.9, 2.6)
cyl(0.12, 0.2, AL, M("#3a3f4c", "metal"), name="alarm_base")
alb = ball(0.12, AL + V(0, 0, 0.26), M("#ff3030", "glow", emit=0.6), name="alarm_bulb")
al = light("POINT", AL + V(0, -0.6, 0.1), energy=0, color=(1.0, 0.15, 0.15), radius=0.4, reach=8, name="alarm")
for t_, e in ((28.36, 0), (28.42, 300), (28.8, 80), (29.2, 260), (29.36, 0), (46.7, 0), (46.76, 260), (47.2, 60), (47.7, 240), (48.2, 60), (48.58, 0)):
    al.data.energy = e; al.data.keyframe_insert("energy", frame=fr(t_))
plate_text("DITOLAK!", FX + V(0.0, 2.9, 2.35), 0.2, "#ffffff", 28.4, 29.36, pop=28.4, back="#d23b3b")
plate_text("PENJAGA RASA", FX + V(-0.1, 2.9, 2.35), 0.14, "#ffffff", 46.74, 48.58, pop=46.74, back="#d23b3b")
light("AREA", FX + V(0, 2.0, 5.0), energy=600, color=(0.95, 0.97, 1.0), radius=6, reach=14)
light("AREA", FX + V(0, -1.2, 1.9), energy=140, color=(1.0, 0.97, 0.94), radius=2.0, reach=8, rot=(70, 0, 0))

# ================================================================= STAGE (x = -4000)
GX = V(-4000, 0, 0)
plane((60, 14), GX + V(9, 2.0, 0), M("#1d212b", "metal", rough=0.4), name="hall_floor")
plane((60, 10), GX + V(9, 4.6, 4.0), M("#22305a", "glow", emit=0.7), rot=(90, 0, 0), name="hall_glow")
# the insured tongue in a glass case (x = 0)
TG = GX + V(0, 3.0, 0)
top = pedestal(TG, h=0.85, r=0.5, name="tongue_pedestal")
box((0.9, 0.9, 0.16), top, M("#2a3a9a", "paint"), bevel=0.06, name="cushion")
tparts = [ball(0.38, top + V(0, 0, 0.2), M("#ff8fa6", "paint"), squash=(0.85, 1.25, 0.32), seg=40, name="tongue"),
          box((0.02, 0.62, 0.02), top + V(0, -0.02, 0.32), M("#c85466", "paint"), bevel=0.01, name="tongue_groove")]
for k in range(16):
    rr_ = rnd(60 + k)
    tparts.append(ball(0.018, top + V(rr_.uniform(-0.22, 0.22), rr_.uniform(-0.35, 0.3), 0.31), M("#f7a0ae", "paint"), name="tongue_bump"))
band = [box((0.5, 0.12, 0.025), top + V(0, 0, 0.33), M("#e8c9a0", "paint"), bevel=0.01, origin="center", rot=(0, 0, 40), name="bandage_a"),
        box((0.5, 0.12, 0.025), top + V(0, 0, 0.34), M("#e8c9a0", "paint"), bevel=0.01, origin="center", rot=(0, 0, -40), name="bandage_b")]
tng = group(tparts + band, "tongue_grp", at=top + V(0, 0, 0.2))
tng.rotation_euler = (math.radians(34), 0, 0)
for b_ in band:
    pop_in(b_, 45.32, dur=0.25); show_at(b_, 45.32, 46.2)
cyl(0.56, 0.8, top, M("#dff2ff", "glass", rough=0.04, alpha=0.25), seg=48, name="glass_case")
ball(0.56, top + V(0, 0, 0.8), M("#dff2ff", "glass", rough=0.04, alpha=0.25), squash=(1, 1, 0.5), seg=48, name="glass_case_top")
for sx in (-1, 1):
    cyl(0.03, 0.9, TG + V(sx * 0.95, -0.55, 0), M("#c9a23a", "metal"), name="rope_post")
    ball(0.05, TG + V(sx * 0.95, -0.55, 0.92), M("#c9a23a", "metal"), name="rope_knob")
tube([TG + V(-0.95, -0.55, 0.82), TG + V(0, -0.75, 0.62), TG + V(0.95, -0.55, 0.82)], 0.03, "#b8222f", name="rope")
for k, z in enumerate((0.35, 0.6, 0.85)):
    ls = box((2.2, 0.012, 0.012), TG + V(0, -0.85, z), M("#ff2a2a", "glow", emit=3.0), bevel=0, origin="center", rot=(0, 12 if k % 2 else -12, 0), name="laser")
    show_at(ls, 29.4, 32.02)
plate_text("DIASURANSIKAN", GX + V(0, 2.5, 2.35), 0.13, "#ffffff", 0.64, 1.62, pop=0.64, back="#2f6fd0")
plate_text("Rp 16 MILIAR", GX + V(0, 2.5, 2.4), 0.2, "#ffd24a", 1.62, 3.8, pop=1.62)
coin_rain(GX + V(0, 2.3, 0), 1.7, 3.8, n=18, w=1.2)
sparkle(top + V(0, -0.2, 0.4), 1.7, n=9, col="#fff2b0", seed=21, r=0.5)
plate_text("BARANG MAHAL", GX + V(0, 2.5, 2.35), 0.14, "#ffd24a", 30.86, 32.02, pop=30.86)
plate_text("KENAPA?", GX + V(0, 2.5, 2.35), 0.18, "#ffffff", 42.4, 44.32, pop=42.4, back="#2f6fd0")
plate_text("RUSAK!", GX + V(0, 2.5, 2.3), 0.17, "#ffffff", 45.32, 46.16, pop=45.32, back="#5a6070")
plate_text("Rp 16 MILIAR", GX + V(0, 2.5, 2.4), 0.2, "#ffd24a", 53.78, 55.22, pop=53.78)
sparkle(top + V(0, -0.2, 0.4), 53.8, n=9, col="#fff2b0", seed=22, r=0.5)
light("POINT", TG + V(0, -0.9, 1.6), energy=90, color=(1.0, 0.92, 0.95), radius=0.3, reach=3, name="tongue_fill")
light("SPOT", TG + V(0, -1.2, 3.6), energy=900, color=(1.0, 0.95, 0.85), radius=0.3, reach=9, rot=(-18, 0, 0))
redl = light("POINT", TG + V(-0.5, -1.0, 1.9), energy=0, color=(1.0, 0.2, 0.2), radius=0.5, reach=6, name="red_flash")
for t_, e in ((45.3, 0), (45.36, 260), (45.6, 90), (45.8, 220), (46.16, 160), (46.2, 0)):
    redl.data.energy = e; redl.data.keyframe_insert("energy", frame=fr(t_))
# not a singer (x = 4)
red_x(GX + V(4.0, 2.25, 0.95), 4.28, 4.9, size=0.75)
plate_text("PENYANYI?", GX + V(4.0, 2.4, 2.3), 0.13, "#ffffff", 4.0, 4.9, pop=4.0, back="#5a6070")
light("SPOT", GX + V(4.0, 1.0, 3.6), energy=420, color=(1.0, 0.85, 0.95), radius=0.3, reach=9, rot=(-25, 0, 0))
# the three spoons (x = 7.6 / 8.3 / 9.0)
for (x, nm, mat) in ((7.6, "PLASTIK", M("#f4f6fa", "paint")), (8.3, "KAYU", M("#b07a45", "wood")), (9.0, "EMAS", M("#e8b923", "metal"))):
    tp_ = pedestal(GX + V(x, 3.0, 0), h=0.8, r=0.24, name="spoon_pedestal")
    spoon3d(tp_, mat, s=1.5, name="spoon_" + nm.lower())
    wall_text(nm, GX + V(x, 2.74, 0.55), 0.075, "#ffffff", emit=1.2)
red_x(GX + V(7.6, 2.6, 1.15), 12.98, 15.86, size=0.42)
red_x(GX + V(8.3, 2.6, 1.15), 13.5, 15.86, size=0.42)
puffs(GX + V(7.6, 2.95, 1.3), 13.92, 15.0, n=5, r=0.12, col="#a8e07a", seed=31, rise=0.4, size=0.05, alpha=0.6)
puffs(GX + V(8.3, 2.95, 1.3), 13.92, 15.0, n=5, r=0.12, col="#a8e07a", seed=32, rise=0.4, size=0.05, alpha=0.6)
check(GX + V(9.0, 2.6, 1.95), 14.6, 15.86, size=0.45)
sparkle(GX + V(9.0, 2.9, 1.3), 14.6, n=8, col="#fff2b0", seed=33, r=0.25)
light("SPOT", GX + V(8.3, 1.0, 3.6), energy=520, color=(1.0, 0.96, 0.9), radius=0.3, reach=9, rot=(-25, 0, 0))
# the forbidden row (x = 13 .. 19.4)
ROW = {}
for x in (13.0, 14.6, 16.2, 17.8, 19.4):
    ROW[x] = pedestal(GX + V(x, 3.0, 0), h=0.85, r=0.3, name="row_pedestal")
    light("SPOT", GX + V(x, 1.6, 3.4), energy=850, color=(1.0, 0.95, 0.9), radius=0.3, reach=8, rot=(-30, 0, 0))
_before = set(bpy.data.objects.keys())
c0 = ROW[13.0]                                   # cigarette
cyl(0.025, 0.36, c0 + V(-0.18, 0, 0.03), M("#f4f6fa", "paint"), axis="X", name="cig")
cyl(0.026, 0.1, c0 + V(-0.18, 0, 0.03), M("#e0a050", "paint"), axis="X", name="cig_filter")
cyl(0.027, 0.03, c0 + V(0.17, 0, 0.03), M("#ff6a2a", "glow", emit=2.0), axis="X", name="cig_tip")
puffs(c0 + V(0.38, -0.05, 0.12), 32.0, 33.3, n=5, r=0.05, col="#d8dce4", seed=41, rise=0.5, size=0.04, alpha=0.5)
c1 = ROW[14.6]                                   # bottle
cyl(0.1, 0.32, c1, M("#2f7a3a", "glass", rough=0.08, alpha=0.8), seg=32, name="glass_bottle")
cyl(0.035, 0.16, c1 + V(0, 0, 0.32), M("#2f7a3a", "glass", rough=0.08, alpha=0.8), seg=24, name="glass_bottle_neck")
cyl(0.04, 0.04, c1 + V(0, 0, 0.48), M("#c9a23a", "metal"), seg=24, name="bottle_cap")
box((0.15, 0.01, 0.1), c1 + V(0, -0.1, 0.12), M("#f5e6b8", "paint"), bevel=0, name="bottle_label")
c2 = ROW[16.2]                                   # onion + garlic
ball(0.13, c2 + V(-0.08, 0, 0.12), M("#a04a86", "paint"), squash=(1, 1, 0.92), name="onion")
cyl(0.03, 0.08, c2 + V(-0.08, 0, 0.24), M("#c98ab0", "paint"), r2=0.0, name="onion_tip")
ball(0.09, c2 + V(0.13, -0.02, 0.08), M("#f4efe2", "paint"), squash=(1, 1, 0.9), name="garlic")
cyl(0.02, 0.06, c2 + V(0.13, -0.02, 0.16), M("#e4dcc8", "paint"), r2=0.0, name="garlic_tip")
c3 = ROW[17.8]                                   # pepper shaker
cyl(0.075, 0.22, c3, M("#dff2ff", "glass", rough=0.05, alpha=0.4), seg=24, name="glass_shaker")
cyl(0.065, 0.14, c3 + V(0, 0, 0.01), M("#3a3530", "paint"), seg=24, name="pepper")
ball(0.08, c3 + V(0, 0, 0.22), M("#c9ccd8", "metal"), squash=(1, 1, 0.7), name="shaker_cap")
c4 = ROW[19.4]                                   # cobek with sambal and chillies
cyl(0.24, 0.08, c4, M("#5a5a5e", "rock"), r2=0.27, seg=32, name="cobek")
ball(0.18, c4 + V(0, 0, 0.08), M("#d42a1a", "paint"), squash=(1, 1, 0.3), name="sambal")
for k, (dx, dy) in enumerate(((-0.1, -0.05), (0.04, 0.06), (0.12, -0.08))):
    cyl(0.02, 0.16, c4 + V(dx, dy, 0.13), M("#e0201a", "paint"), r2=0.005, axis="X", rot=(0, 0, 30 * k), name="chili")
cyl(0.035, 0.22, c4 + V(0.18, 0.05, 0.1), M("#6a6a6e", "rock"), axis="X", rot=(0, -30, 20), name="ulekan")
ITEMS = [o for o in bpy.data.objects if o.name not in _before and o.type == "MESH" and not o.name.startswith(("smoke_puff",))]
for x in (13.0, 14.6, 16.2, 17.8, 19.4):
    mine = [o for o in ITEMS if abs(o.location.x - (GX.x + x)) < 0.5 and o.parent is None]
    if mine:
        g_ = group(mine, "item_grp", at=ROW[x]); g_.scale = (2.0, 2.0, 2.0)
for (x, t_on, t_off) in ((13.0, 32.38, 33.26), (14.6, 33.58, 34.72), (16.2, 36.34, 37.24), (17.8, 37.62, 38.72), (19.4, 40.36, 40.8)):
    red_x(GX + V(x, 2.55, 1.2), t_on, t_off, size=0.55)
plate_text("HARI KERJA", GX + V(16.0, 2.4, 2.25), 0.12, "#ffffff", 34.9, 37.24, pop=34.9, back="#2f6fd0")
plate_text("TANPA SAMBAL", GX + V(19.0, 2.4, 2.25), 0.12, "#ffffff", 40.0, 40.8, pop=40.0, back="#d23b3b")
light("AREA", GX + V(9, 0.0, 2.8), energy=260, color=(0.9, 0.95, 1.0), radius=8, reach=10)

# ================================================================= the cast: drawn cards from plan.json
CS = PLAN["scale"]; CWm, CHm = 1.35 * CS, 2.25 * CS
TALK = PLAN.get("talk", {})


def _ease(u, kind):
    if kind == "linear": return u
    if kind == "out": return 1 - (1 - u) ** 2
    return u * u * (3 - 2 * u)


class Card:
    def __init__(self, name, segs):
        self.name, self.segs = name, segs
        self.root = bpy.data.objects.new(f"card_{name}", None); _link(self.root)
        con = self.root.constraints.new("LOCKED_TRACK"); con.target = bpy.context.scene.camera
        con.track_axis = "TRACK_NEGATIVE_Y"; con.lock_axis = "LOCK_Z"
        self.planes = {}
        self.blob = _blob(f"card_{name}", 1.0); self.blob.parent = self.root; self.blob.location = (0, 0.02, 0.045)

    def plane(self, cid):
        if cid not in self.planes:
            ob = _cutout(os.path.join(STORY, "cards", cid + ".png"), (CWm, CHm), (CWm / 2, CHm * 0.975), f"{self.name}_{cid}")
            ob.parent = self.root; ob.location = (0, 0, 0)
            self.planes[cid] = ob
        return self.planes[cid]

    def at_frame(self, f):
        t = T(f)
        for s in self.segs:
            if s["t0"] <= t < s["t1"]:
                u = (t - s["t0"]) / max(1e-6, s["t1"] - s["t0"])
                p = V(s["p0"]).lerp(V(s["p1"]), _ease(u, s["ease"]))
                walking = s["p0"] != s["p1"] and "cycle" in s and len(s["cycle"]) == 4
                cid = s["cycle"][(f // s["cyc"]) % len(s["cycle"])] if "cycle" in s else s["card"]
                if walking: p = p + V(0, 0, 0.025 * abs(math.sin(math.pi * f / 8)))
                return p, cid
        return None, None

    def bake(self):
        vis_prev = {}
        last_p = None
        for f in range(1, END + 1):
            p, cid = self.at_frame(f)
            if p is not None:
                self.plane(cid)
                if last_p is None or (p - last_p).length > 1e-5 or f == 1:
                    self.root.location = p; self.root.keyframe_insert("location", frame=f); last_p = p.copy()
            for k, ob in list(self.planes.items()) + [("__blob", self.blob)]:
                on = (p is not None) and (k == cid or (k == "__blob" and -0.01 <= p.z < 0.12))
                if vis_prev.get(k) != on:
                    ob.hide_render = not on; ob.keyframe_insert("hide_render", frame=f); vis_prev[k] = on
        for ob in list(self.planes.values()) + [self.blob]:
            _constant(ob)
        _constant(self.root)


CAST = {n: Card(n, segs) for n, segs in PLAN["actors"].items() if segs}
for c in CAST.values():
    for s in c.segs:
        for cid in (s.get("cycle") or [s["card"]]): c.plane(cid)
for c in CAST.values():
    c.bake()
# ================================================================= shots (seconds). yaw 0 = camera south of the aim looking north
Fp = lambda x, y, z: (2000 + x, y, z)
Gp = lambda x, y, z: (-4000 + x, y, z)
Cam(0.0, 1.62, Gp(-0.25, 2.75, 1.25), yaw=8, dist=3.1, pitch=3, lens=16, look="stage", into="cut", creep=None, name="hook").push(0.25, dur=1.62)
Cam(1.62, 3.8, Gp(0.05, 2.6, 1.4), yaw=-10, dist=3.9, pitch=4, lens=16, look="stage", into="cut", creep=None, name="miliar").arc(12, dur=2.18)
Cam(3.8, 4.9, Gp(4.0, 2.6, 1.35), yaw=6, dist=2.5, pitch=2, lens=17, look="stage", into="cut", creep=None, name="penyanyi").push(0.2, dur=1.1)
Cam(4.9, 7.06, (1.1, 3.0, 1.3), yaw=-10, dist=4.3, pitch=5, lens=15, look="lab", into="cut", creep=None, name="pencicip").arc(12, dur=2.16)
Cam(7.06, 8.9, (-0.95, 3.0, 1.3), yaw=0, dist=3.0, pitch=4, lens=16, look="lab", into="cut", creep=None, name="jalan").track(0.9, dur=1.84, shape="linear")
Cam(8.9, 10.68, (0.4, 2.8, 1.05), yaw=0, dist=4.3, pitch=16, lens=15, look="lab", into="cut", creep=None, name="enampuluh").pull(0.15, dur=1.78)
Cam(10.68, 12.04, (0.15, 3.3, 1.75), yaw=8, dist=2.0, pitch=0, lens=17, look="lab", into="cut", creep=None, name="emas").push(0.2, dur=1.36)
Cam(12.04, 13.5, Gp(7.95, 2.8, 1.15), yaw=0, dist=3.7, pitch=4, lens=16, look="stage", into="cut", creep=None, name="sendok").push(0.15, dur=1.46)
Cam(13.5, 15.86, Gp(8.9, 2.8, 1.2), yaw=-8, dist=2.7, pitch=3, lens=16, look="stage", into="cut", creep=None, name="emas2").push(0.25, dur=2.36)
Cam(15.86, 17.5, (0.0, 3.1, 1.45), yaw=-6, dist=2.9, pitch=3, lens=16, look="lab", into="cut", creep=None, name="langkah").push(0.15, dur=1.64)
Cam(17.5, 18.86, (0.1, 3.3, 1.6), yaw=10, dist=2.0, pitch=1, lens=17, look="lab", into="cut", creep=None, name="aduk").push(0.2, dur=1.36)
Cam(18.86, 19.86, (0.05, 3.3, 1.6), yaw=-12, dist=2.1, pitch=1, lens=17, look="lab", into="cut", creep=None, name="kecap").arc(10, dur=1.0)
Cam(19.86, 21.46, (0.45, 3.0, 1.35), yaw=-4, dist=2.6, pitch=4, lens=16, look="lab", into="cut", creep=None, name="buang").push(0.2, dur=0.6, shape="snap")
Cam(21.46, 22.78, (1.85, 2.9, 1.25), yaw=-14, dist=3.2, pitch=4, lens=16, look="lab", into="cut", creep=None, name="yadibuang").push(0.15, dur=1.32)
Cam(22.78, 25.34, (1.1, 3.0, 1.35), yaw=8, dist=4.2, pitch=3, lens=15, look="lab", into="cut", creep=None, name="lidah").arc(-12, dur=2.56)
Cam(25.34, 27.56, (0.0, 3.2, 1.5), yaw=0, dist=2.3, pitch=1, lens=17, look="lab", into="cut", creep=None, name="melenceng").push(0.2, dur=2.2)
Cam(27.56, 29.36, Fp(-0.1, 2.6, 1.25), yaw=6, dist=4.2, pitch=4, lens=15, look="fact", into="cut", creep=None, name="ditolak").push(0.2, dur=1.8)
Cam(29.36, 32.02, Gp(0.05, 2.7, 1.3), yaw=-8, dist=3.9, pitch=4, lens=16, look="stage", into="cut", creep=None, name="mahal").arc(12, dur=2.66)
Cam(32.02, 33.26, Gp(12.65, 2.7, 1.15), yaw=6, dist=2.5, pitch=3, lens=16, look="stage", into="cut", creep=None, name="rokok").push(0.2, dur=1.24)
Cam(33.26, 34.72, Gp(14.25, 2.7, 1.15), yaw=-6, dist=2.5, pitch=3, lens=16, look="stage", into="cut", creep=None, name="alkohol").push(0.2, dur=1.46)
Cam(34.72, 37.24, Gp(15.85, 2.7, 1.2), yaw=4, dist=2.7, pitch=3, lens=16, look="stage", into="cut", creep=None, name="bawang").track(0.3, dur=2.52, shape="linear")
Cam(37.24, 38.72, Gp(17.45, 2.7, 1.15), yaw=-4, dist=2.5, pitch=3, lens=16, look="stage", into="cut", creep=None, name="merica").push(0.2, dur=1.48)
Cam(38.72, 39.78, (0.0, 3.3, 1.6), yaw=6, dist=2.1, pitch=1, lens=17, look="lab", into="cut", creep=None, name="bayangin").push(0.15, dur=1.06)
Cam(39.78, 40.8, Gp(19.05, 2.7, 1.15), yaw=-6, dist=2.5, pitch=3, lens=16, look="stage", into="cut", creep=None, name="sambal").push(0.2, dur=1.02)
Cam(40.8, 42.4, (1.1, 3.0, 1.3), yaw=-8, dist=4.2, pitch=4, lens=15, look="lab", into="cut", creep=None, name="demi").arc(10, dur=1.6)
Cam(42.4, 44.32, Gp(0.05, 2.7, 1.35), yaw=8, dist=4.3, pitch=3, lens=16, look="stage", into="cut", creep=None, name="kenapa").push(0.2, dur=1.92)
Cam(44.32, 46.16, Gp(-0.35, 2.8, 1.25), yaw=-4, dist=3.0, pitch=6, lens=16, look="stage", into="cut", creep=None, name="rusak").push(0.2, dur=1.84).shake(45.34)
Cam(46.16, 48.58, Fp(-0.1, 2.6, 1.3), yaw=-8, dist=4.0, pitch=3, lens=15, look="alarm", into="cut", creep=None, name="kehilangan").push(0.2, dur=2.42)
Cam(48.58, 50.58, (-1.25, 3.0, 1.35), yaw=8, dist=4.0, pitch=4, lens=15, look="lab", into="cut", creep=None, name="kerjanya").arc(-10, dur=2.0)
Cam(50.58, 52.22, (-0.3, 3.4, 1.65), yaw=-6, dist=3.7, pitch=4, lens=16, look="lab", into="cut", creep=None, name="seharian").push(0.2, dur=1.64)
Cam(52.22, 53.38, (-0.7, 3.1, 1.4), yaw=6, dist=3.0, pitch=3, lens=16, look="lab", into="cut", creep=None, name="digaji").push(0.2, dur=1.16)
Cam(53.38, 55.22, Gp(0.05, 2.7, 1.35), yaw=10, dist=3.8, pitch=3, lens=16, look="stage", into="cut", creep=None, name="miliaran").arc(-12, dur=1.84)
Cam(55.22, 56.54, (0.05, 3.3, 1.6), yaw=0, dist=2.3, pitch=1, lens=17, look="lab", into="cut", creep=None, name="tapi").push(0.25, dur=1.32, shape="ease")
Cam(56.54, 59.0, (1.1, 3.0, 1.35), yaw=-6, dist=4.3, pitch=4, lens=15, look="lab", into="cut", creep=None, name="telan").pull(0.2, dur=2.46)

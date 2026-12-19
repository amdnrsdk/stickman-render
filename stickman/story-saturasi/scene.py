# Kerja Aneh #4 (endL): the saturation diver, Blender version.
# No voice here: sound and captions are added on the laptop.
# Sets: DECK of the dive ship at the origin (deck top z = 0; the pressure tube along x at y = 4.6 with its hatch at x = -0.5,
#       gauge at x = -2.0, food lock at x = -3.0; control console at x = 3.4; dive bell over the moon pool at x = 5.4)
#       INSIDE the tube at x = -2000 (curved walls along y, bunks, food lock in the right wall, calendar, photo of home)
#       SEABED at x = 2000 (dark water, pipeline with a leaking flange, the bell above, the yellow umbilical to the diver)
#       STAGE at x = -4000 (dark room for cutaways: the person at x = 0, the jar at x = 0.45, the sea column at x = +6,
#       the blood vessel at x = +12)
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

LOOKS["deck"] = dict(LOOKS["story_day"], sat=1.06, char=(1.0, 0.99, 0.96))
LOOKS["dusk"] = dict(LOOKS["story_gold"], char=(1.04, 0.97, 0.9))
LOOKS["under"] = dict(LOOKS["story_room"], zen=(0.03, 0.14, 0.24), hor=(0.04, 0.2, 0.32), gnd=(0.03, 0.1, 0.16), world=0.75,
                      haze=(0.05, 0.2, 0.32), sat=1.05, char=(0.84, 0.96, 1.08))
LOOKS["cold"] = dict(LOOKS["under"], char=(0.78, 0.92, 1.15))
LOOKS["chamber"] = dict(LOOKS["story_room"], zen=(0.58, 0.52, 0.44), hor=(0.62, 0.56, 0.46), world=0.55, sat=1.06, char=(1.02, 0.99, 0.94))
LOOKS["stage"] = dict(LOOKS["story_night"], world=0.5, char=(0.95, 0.97, 1.0))
LOOKS["red"] = dict(LOOKS["story_night"], world=0.55, char=(1.08, 0.88, 0.88))
LOOKS["vessel"] = dict(LOOKS["story_room"], zen=(0.5, 0.14, 0.16), hor=(0.6, 0.18, 0.2), world=0.55, sat=1.05, char=(1.05, 0.95, 0.95))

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


def bell_parts(c, name):
    """a diving bell (yellow ball with portholes and a dark door), c = its centre; returns the parts"""
    Y = M("#f2a516", "paint")
    parts = [ball(0.75, c, Y, squash=(1, 1, 1.15), name=name + "_body"),
             cyl(0.62, 0.14, c + V(0, 0, -0.9), M("#3a3f4c", "metal"), name=name + "_skirt"),
             cyl(0.2, 0.1, c + V(0, 0, 0.82), M("#3a3f4c", "metal"), name=name + "_top"),
             ball(0.3, c + V(0, -0.62, -0.15), M("#1b2230", "paint"), squash=(0.9, 0.4, 1.3), name=name + "_door")]
    for a in (-55, 55):
        ra = math.radians(a)
        parts.append(cyl(0.12, 0.06, c + V(0.74 * math.sin(ra), -0.74 * math.cos(ra) + 0.0, 0.25), M("#bfe8ff", "glow", emit=1.2),
                         rot=(90, 0, a), name=name + "_port"))
    parts.append(cyl(0.025, 12.0, c + V(0, 0, 0.9), M("#2b2f3a", "metal"), name=name + "_cable"))
    return parts


# ================================================================= DECK (origin)
water((0, 200, 0), size=(900, 900), color="#1f78a8", z=-1.6)
box((18, 16, 0.4), V(0, 1.5, -0.4), M("#7d8a96", "metal", var=0.03), bevel=0.04, name="deck")
box((18.2, 16.2, 1.3), V(0, 1.5, -1.7), M("#b8322c", "paint"), bevel=0.04, name="hull")
dk = MeshBuilder("deck_lines")
for x in range(-8, 9, 2):
    dk.box((x, 1.5, 0.004), (0.03, 15.6, 0.008), "#66727e")
for y in (-0.6, 6.6):
    dk.box((0, y, 0.006), (17.6, 0.12, 0.012), "#f2c230")
dk.done(_attr_mat(rough=0.6, bump=0.0, noise=0.03), at=(0, 0, 0))
# railing along the back and the sides
rl = MeshBuilder("rail_posts")
for x in range(-8, 9):
    rl.cyl((x * 1.0, 9.3, 0.0), 0.03, 1.0, "#e9eef0")
for y in range(-6, 9, 2):
    rl.cyl((-8.9, y, 0.0), 0.03, 1.0, "#e9eef0"); rl.cyl((8.9, y, 0.0), 0.03, 1.0, "#e9eef0")
rl.done(_attr_mat(rough=0.4, bump=0.0, noise=0.02), at=(0, 0, 0))
for z in (0.55, 1.0):
    tube([(-8.9, -6.4, z), (-8.9, 9.3, z), (8.9, 9.3, z), (8.9, -6.4, z)], 0.03, "#e9eef0", name="rail")
# bridge house (left back) and the control van (right back)
box((3.6, 3.0, 3.4), V(-7.0, 7.6, 0), M("#f1f1ec", "paint"), bevel=0.05, name="bridge")
box((3.62, 3.02, 0.5), V(-7.0, 7.6, 2.4), M("#24303c", "glass", rough=0.1), bevel=0.02, name="glass_bridge")
cyl(0.08, 3.5, V(-7.0, 7.8, 3.4), M("#e9eef0", "metal"), name="mast")
box((2.8, 2.2, 2.5), V(2.6, 6.2, 0), M("#2f6fd0", "paint"), bevel=0.04, name="van")
box((1.0, 0.06, 0.6), V(2.6, 5.08, 1.4), M("#bfe8ff", "glow", emit=0.8), bevel=0.01, name="van_window")
wall_text("KONTROL", V(2.6, 5.06, 2.1), 0.2, "#ffffff")
# the pressure tube on its saddles
TC = V(-2.2, 4.6, 1.35)
tbody = cyl(1.15, 5.4, V(-4.9, 4.6, 1.35), M("#e8e2d0", "metal"), axis="X", seg=48, name="chamber_tube")
ball(1.15, V(-4.9, 4.6, 1.35), M("#e8e2d0", "metal"), squash=(0.45, 1, 1), seg=40, name="tube_dome")
ball(1.15, V(0.5, 4.6, 1.35), M("#e8e2d0", "metal"), squash=(0.45, 1, 1), seg=40, name="tube_dome")
for x in (-4.2, -1.3, 0.1):
    cyl(1.17, 0.12, V(x, 4.6, 1.35), M("#f2c230", "paint"), axis="X", seg=48, name="tube_band")
for x in (-4.0, -0.4):
    box((0.4, 1.8, 0.4), V(x, 4.6, 0), M("#4a5260", "metal"), bevel=0.03, name="saddle")
cyl(0.2, 0.06, V(-3.9, 3.44, 1.55), M("#ffd27a", "glow", emit=1.4), axis="Y", name="tube_port")
for (a, b) in (((1.3, 5.3, 1.8), (0.7, 4.9, 2.1)), ((1.3, 5.6, 1.2), (0.8, 4.9, 1.0))):
    tube([a, ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, max(a[2], b[2]) + 0.3), b], 0.05, "#262a34", name="gas_hose")
# the hatch (x = -0.5): a frame, a dark hole with warm light, and the door hinged on its left edge
HC = V(-0.5, 3.36, 1.25)
cyl(0.56, 0.1, HC + V(0, 0.02, 0), M("#4a5260", "metal"), axis="Y", seg=40, name="hatch_frame")
hole = cyl(0.47, 0.02, HC + V(0, -0.01, 0), M("#ffcf7a", "glow", emit=1.4), axis="Y", seg=40, name="hatch_hole")
show_at(hole, 71.9, None)
hp = [cyl(0.5, 0.1, HC + V(0, -0.1, 0), M("#d9dde2", "metal"), axis="Y", seg=40, name="hatch_door"),
      cyl(0.22, 0.04, HC + V(0, -0.14, 0), M("#e0393a", "paint"), axis="Y", seg=24, name="hatch_wheel"),
      cyl(0.16, 0.05, HC + V(0, -0.145, 0), M("#d9dde2", "metal"), axis="Y", seg=24, name="hatch_wheel_in")]
hatch = group(hp, "hatch", at=HC + V(-0.5, -0.1, 0))
hatch.keyframe_insert("rotation_euler", frame=fr(71.95))
key_move(hatch, 71.95, 72.55, rot=(0, 0, -105), kind="out")
lock = [box((0.2, 0.08, 0.18), HC + V(0, -0.2, -0.05), M("#d9b44a", "metal"), bevel=0.02, name="padlock"),
        tube([(-0.06, 0, 0.12), (-0.06, 0, 0.22), (0.0, 0, 0.27), (0.06, 0, 0.22), (0.06, 0, 0.12)], 0.018, "#9aa2ae", name="shackle")]
lock[1].location = HC + V(0, -0.2, -0.05)
lk = group(lock, "padlock_grp", at=HC + V(0, -0.2, 0))
pop_in(lk, 40.95, dur=0.3); show_at(lk, 40.95, 42.3)
hg = light("POINT", HC + V(0, -0.8, 0), energy=0, color=(1.0, 0.8, 0.5), radius=0.3, reach=4, name="hatch_glow")
for t_, e in ((71.9, 0), (72.4, 120), (74.4, 120)):
    hg.data.energy = e; hg.data.keyframe_insert("energy", frame=fr(t_))
# the pressure gauge (x = -2.0): the needle swings to the 200 m mark
GC = V(-2.0, 3.32, 1.6)
cyl(0.34, 0.06, GC + V(0, 0.02, 0), M("#3a3f4c", "metal"), axis="Y", seg=40, name="gauge_ring")
cyl(0.3, 0.04, GC, M("#f7f3e6", "paint"), axis="Y", seg=40, name="gauge_face")
for k in range(9):
    a = math.radians(-120 + k * 30)
    box((0.012, 0.01, 0.05), GC + V(0.24 * math.sin(a), -0.01, 0.24 * math.cos(a)), M(INK, "paint"), bevel=0, rot=(0, math.degrees(a), 0), name="gauge_tick")
wall_text("0", GC + V(-0.17, -0.012, -0.12), 0.06, INK)
wall_text("200 M", GC + V(0.12, -0.012, -0.12), 0.055, "#d23b3b")
ndl = box((0.022, 0.01, 0.24), GC + V(0, -0.02, 0), M("#d23b3b", "paint"), bevel=0, name="gauge_needle")
ndl.rotation_euler = (0, math.radians(-120), 0); ndl.keyframe_insert("rotation_euler", frame=1); ndl.keyframe_insert("rotation_euler", frame=fr(32.5))
key_move(ndl, 32.5, 33.5, rot=(0, 118, 0), kind="out")
ball(0.03, GC + V(0, -0.03, 0), M(INK, "paint"), name="gauge_pin")
# the food lock (x = -3.0): a little tube with a lid that opens upward
LC = V(-3.0, 3.0, 1.0)
cyl(0.22, 0.45, LC, M("#c9ccd8", "metal"), axis="Y", seg=32, name="food_lock")
lid = cyl(0.25, 0.05, LC + V(0, -0.05, 0), M("#e0393a", "paint"), axis="Y", seg=32, name="food_lid")
lidg = group([lid], "food_lid_grp", at=LC + V(0, -0.05, 0.25))
lidg.keyframe_insert("rotation_euler", frame=fr(42.4))
key_move(lidg, 42.4, 42.8, rot=(-100, 0, 0), kind="out")
wall_text("MAKANAN", LC + V(0, -0.02, 0.4), 0.08, INK)
# control console (x = 3.4) and the rubber duck that pops on the helium line
CC = V(3.4, 3.4, 0)
box((1.0, 0.6, 1.0), CC, M("#3a3f4c", "metal"), bevel=0.04, name="console")
box((0.8, 0.04, 0.4), CC + V(0, -0.31, 1.0), M("#10141c", "paint"), bevel=0.02, rot=(-20, 0, 0), name="console_screen")
for k in range(4):
    ball(0.035, CC + V(-0.3 + k * 0.2, -0.31, 0.75), M(("#7fe08a", "#ffd24a", "#ff6a5a", "#7fc4ff")[k], "glow", emit=2.0), name="console_led")
cyl(0.13, 0.08, CC + V(0.25, -0.3, 0.45), M("#1b1f2a", "paint"), axis="Y", name="speaker")
duck = group([ball(0.2, CC + V(0, 0, 1.22), M("#ffd21a", "paint"), squash=(1.2, 1, 0.85), name="duck_body"),
              ball(0.12, CC + V(0.14, 0, 1.45), M("#ffd21a", "paint"), name="duck_head"),
              cyl(0.05, 0.12, CC + V(0.25, 0, 1.44), M("#ff8a1a", "paint"), r2=0.01, axis="X", name="duck_beak"),
              ball(0.02, CC + V(0.19, -0.1, 1.5), M(INK, "paint"), name="duck_eye")], "duck", at=CC + V(0, 0, 1.05))
duck.scale = (1.9, 1.9, 1.9); pop_in(duck, 47.2, dur=0.35); show_at(duck, 47.2, 48.3)
for k in range(5):
    t_ = 47.4 + k * 0.18
    duck.rotation_euler = (0, 0, math.radians(12 if k % 2 else -12)); duck.keyframe_insert("rotation_euler", frame=fr(t_))
# A-frame, moon pool and the bell (x = 5.4)
BX = V(5.4, 3.0, 0)
for sx in (-1.0, 1.0):
    cyl(0.12, 4.2, BX + V(sx, 0.4, 0), M("#f2c230", "paint"), name="aframe_leg")
cyl(0.14, 2.3, BX + V(-1.15, 0.4, 4.1), M("#f2c230", "paint"), axis="X", name="aframe_beam")
plane((1.9, 1.9), BX + V(0, 0, 0.012), M("#123a52", "water"), name="water_moonpool")
for (dx, dy, w, h) in ((0, -1.0, 2.1, 0.12), (0, 1.0, 2.1, 0.12), (-1.0, 0, 0.12, 2.1), (1.0, 0, 0.12, 2.1)):
    box((w, h, 0.05), BX + V(dx, dy, 0), M("#f2c230", "paint"), bevel=0.01, name="pool_edge")
BC = BX + V(0, 0, 1.25)
dbell = group(bell_parts(BC, "dbell"), "deck_bell", at=BC)
dbell.keyframe_insert("location", frame=1); dbell.keyframe_insert("location", frame=fr(39.18))
dbell.location = BC + V(0, 0, -3.2); dbell.keyframe_insert("location", frame=fr(39.2))
key_move(dbell, 39.25, 40.4, to=BC, kind="out")
vis(dbell, [(0.0, 37.42), (39.2, None)])
for k in range(10):
    a = k / 10 * 6.28
    sp = ball(0.09, BX + V(0.95 * math.cos(a), 0.95 * math.sin(a), 0.05), M("#ffffff", "glow", emit=0.8, alpha=0.8), name="splash")
    pop_in(sp, 39.55 + k * 0.02, dur=0.25); key_move(sp, 39.8, 40.6, to=BX + V(1.2 * math.cos(a), 1.2 * math.sin(a), 0.4), scale=(0.2, 0.2, 0.2))
    show_at(sp, 39.55, 40.6)
# hook money
plate_text("Rp 20 JUTA", V(0.35, 2.0, 2.2), 0.17, "#ffd24a", 1.0, 4.82, pop=1.0)
plate_text("SEHARI!", V(0.35, 2.0, 2.58), 0.12, "#ffffff", 2.62, 4.82, pop=2.62, back="#d23b3b")
coin_rain(V(0.35, 2.3, 0), 2.64, 4.82)
plate_text("SYARAT: 1", V(1.6, 1.8, 2.25), 0.12, "#ffffff", 5.4, 6.3, pop=5.4, back="#2f6fd0")
plate_text("28 HARI", V(-0.5, 2.7, 2.3), 0.16, "#ffffff", 8.54, 9.86, pop=8.54, back="#d23b3b")
plate_text("PENYELAM SATURASI", V(0.9, 1.9, 2.45), 0.12, "#ffd24a", 10.34, 12.22, pop=10.34)
plate_text("DI ATAS KAPAL", V(-2.2, 3.3, 2.95), 0.24, "#ffd24a", 31.58, 32.3, pop=31.58)
plate_text("= DASAR LAUT", V(-2.4, 2.3, 2.3), 0.11, "#ffffff", 34.04, 35.1, pop=34.04, back="#2f6fd0")
plate_text("TERKUNCI", V(-0.5, 3.0, 2.25), 0.13, "#ffffff", 41.0, 42.3, pop=41.0, back="#d23b3b")
plate_text("CEMPRENG!", V(3.1, 2.3, 2.25), 0.13, "#ffd24a", 45.98, 48.3, pop=45.98)
plate_text("PALING MAHAL", V(-0.3, 2.4, 2.55), 0.13, "#ffd24a", 70.34, 72.25, pop=70.34)
plate_text("PULANGNYA", V(-0.4, 2.2, 2.45), 0.15, "#ffffff", 72.88, None, pop=72.88, back="#d23b3b")
sparkle(V(-0.45, 2.3, 1.4), 72.9, n=9, col="#fff2b0", seed=7, r=0.6)

# ================================================================= INSIDE the tube (x = -2000)
IX = V(-2000, 0, 0)
R_ = 1.8; ZC = 1.0
it = MeshBuilder("in_floor")
for i in range(6):
    for j in range(14):
        it.box((-1.5 + i * 0.5 + 0.25, -3.0 + j * 0.5 + 0.25, 0.01), (0.49, 0.49, 0.02), "#9aa3ad" if (i + j) % 2 else "#8c96a0")
it.done(_attr_mat(rough=0.5, bump=0.05, noise=0.05), at=IX)
n_sl = 30
for k in range(n_sl):
    th = -180 + (k + 0.5) * 360 / n_sl
    p = V(R_ * math.sin(math.radians(th)), 0, ZC + R_ * math.cos(math.radians(th)))
    if p.z < -0.05: continue
    col = "#e8e2d0" if k % 5 else "#cfc8b4"
    box((2 * math.pi * R_ / n_sl + 0.02, 7.2, 0.08), IX + V(p.x, 0.5, p.z), M(col, "paint", var=0.03), bevel=0, origin="center",
        rot=(0, th, 0), name="in_wall")
for y in (-1.6, 0.4, 2.4):
    for k in range(n_sl):
        th = -180 + (k + 0.5) * 360 / n_sl
        p = V((R_ - 0.06) * math.sin(math.radians(th)), 0, ZC + (R_ - 0.06) * math.cos(math.radians(th)))
        if p.z < 0.0: continue
        box((2 * math.pi * R_ / n_sl + 0.02, 0.1, 0.06), IX + V(p.x, y, p.z), M("#b8b09a", "metal"), bevel=0, origin="center", rot=(0, th, 0), name="in_rib")
cyl(R_, 0.1, IX + V(0, 4.0, ZC), M("#d8d1bc", "paint"), axis="Y", seg=48, name="in_endcap")
# the round door in the end cap (never opened) with its wheel
cyl(0.62, 0.06, IX + V(0, 3.94, 1.05), M("#9aa2ae", "metal"), axis="Y", seg=40, name="in_door")
cyl(0.24, 0.04, IX + V(0, 3.9, 1.05), M("#e0393a", "paint"), axis="Y", seg=24, name="in_wheel")
# photo of home (left) and calendar (right) on the end cap
PH = IX + V(-1.05, 3.93, 1.35)
box((0.62, 0.04, 0.5), PH, M("#6b4a30", "wood"), bevel=0.01, name="photo")
box((0.54, 0.03, 0.42), PH + V(0, -0.02, 0.04), M("#bfe6ff", "paint"), bevel=0, name="photo_sky")
box((0.22, 0.03, 0.14), PH + V(0, -0.04, 0.08), M("#f4e2b8", "paint"), bevel=0, name="photo_house")
prism([(-0.14, 0), (0.14, 0), (0, 0.11)], 0.03, PH + V(0, -0.05, 0.22), M("#d23b3b", "paint"), name="photo_roof")
box((0.54, 0.03, 0.06), PH + V(0, -0.025, 0.04), M("#5aa84f", "paint"), bevel=0, name="photo_grass")
CA = IX + V(1.05, 3.93, 1.0)
box((0.6, 0.04, 0.7), CA, M("#ffffff", "paint"), bevel=0.01, name="calendar")
box((0.6, 0.045, 0.14), CA + V(0, -0.004, 0.56), M("#d23b3b", "paint"), bevel=0.005, name="cal_top")
wall_text("1", CA + V(0, -0.04, 0.3), 0.26, INK, t_off=60.8)
for d in range(2, 29):
    t_ = 60.8 + (d - 2) * 0.075
    wall_text(str(d), CA + V(0, -0.04 - 0.0005 * d, 0.3), 0.26, "#d23b3b" if d == 28 else INK, t_on=t_, t_off=None if d == 28 else t_ + 0.075)
# bunks along the left wall
for z in (0.45, 1.3):
    box((0.8, 2.4, 0.08), IX + V(-1.0, 1.6, z), M("#6b4a30", "wood"), bevel=0.01, name="bunk")
    box((0.74, 2.3, 0.12), IX + V(-1.0, 1.6, z + 0.08), M("#3a7fd0", "paint"), bevel=0.04, name="mattress")
    ball(0.16, IX + V(-1.0, 2.55, z + 0.25), M("#f4f6fa", "paint"), squash=(1.6, 0.8, 0.5), name="pillow")
for y in (0.4, 2.8):
    cyl(0.03, 1.6, IX + V(-0.62, y, 0), M("#9aa2ae", "metal"), name="bunk_post")
# table + hourglass, helium bottle, food lock in the right wall
box((0.6, 0.5, 0.05), IX + V(1.1, 2.6, 0.72), M("#b98a5a", "wood"), bevel=0.01, name="in_table")
box((0.06, 0.06, 0.72), IX + V(1.1, 2.6, 0), M("#6b4a30", "wood"), bevel=0, name="in_table_leg")
HG = IX + V(1.0, 2.5, 0.77)
cyl(0.09, 0.03, HG, M("#6b4a30", "wood"), name="hg_base")
cyl(0.09, 0.03, HG + V(0, 0, 0.33), M("#6b4a30", "wood"), name="hg_top")
cyl(0.08, 0.15, HG + V(0, 0, 0.03), M("#dff2ff", "glass", rough=0.05), r2=0.01, name="glass_hg_lo")
cyl(0.01, 0.15, HG + V(0, 0, 0.18), M("#dff2ff", "glass", rough=0.05), r2=0.08, name="glass_hg_hi")
sand_hi = cyl(0.06, 0.08, HG + V(0, 0, 0.2), M("#f2c26a", "paint"), r2=0.005, name="hg_sand_hi")
sand_lo = cyl(0.065, 0.06, HG + V(0, 0, 0.03), M("#f2c26a", "paint"), r2=0.02, name="hg_sand_lo")
sand_lo.scale = (1, 1, 0.2); sand_lo.keyframe_insert("scale", frame=1); sand_lo.keyframe_insert("scale", frame=fr(66.0))
key_move(sand_lo, 66.0, 69.0, scale=(1, 1, 1.0), kind="linear")
key_move(sand_hi, 66.0, 69.0, scale=(1, 1, 0.25), kind="linear")
cyl(0.004, 0.12, HG + V(0, 0, 0.06), M("#f2c26a", "paint"), name="hg_stream")
cyl(0.12, 0.9, IX + V(1.3, 3.2, 0), M("#6c8a3a", "metal"), name="he_bottle")
ball(0.12, IX + V(1.3, 3.2, 0.9), M("#6c8a3a", "metal"), name="he_bottle_top")
wall_text("He", IX + V(1.3, 3.07, 0.55), 0.12, "#ffffff")
FL = IX + V(1.7, 2.0, 1.05)
cyl(0.3, 0.12, FL, M("#9aa2ae", "metal"), axis="X", seg=32, name="in_lock_ring")
cyl(0.24, 0.02, FL + V(0.01, 0, 0), M("#ffcf7a", "glow", emit=1.2), axis="X", seg=32, name="in_lock_hole")
ild = cyl(0.26, 0.04, FL + V(-0.04, 0, 0), M("#e0393a", "paint"), axis="X", seg=32, name="in_lock_lid")
ildg = group([ild], "in_lock_grp", at=FL + V(-0.04, 0.26, 0))
ildg.keyframe_insert("rotation_euler", frame=fr(43.05))
key_move(ildg, 43.05, 43.4, rot=(0, 0, -100), kind="out")
plate_text("HELIUM", IX + V(1.0, 2.2, 2.1), 0.13, "#ffffff", 44.6, 45.95, pop=44.6, back="#3fae7a")
plate_text("?", IX + V(1.0, 1.4, 1.95), 0.3, "#ffd24a", 52.9, 53.44, pop=52.9)
plate_text("EITS!", IX + V(0.6, 1.3, 2.0), 0.13, "#ffffff", 53.44, 54.7, pop=53.44, back="#d23b3b")
plate_text("1 HARI", IX + V(-0.8, 2.8, 2.05), 0.12, "#ffffff", 56.9, 60.8, pop=56.9, back="#2f6fd0")
plate_text("28 HARI", IX + V(1.0, 2.8, 2.05), 0.12, "#ffffff", 57.5, 60.8, pop=57.5, back="#2f6fd0")
plate_text("PULANG: SAMA", IX + V(0.1, 2.8, 2.4), 0.12, "#ffd24a", 58.9, 60.8, pop=58.9)
plate_text("8 HARI", IX + V(0.3, 2.4, 2.25), 0.26, "#ffffff", 66.88, 69.0, pop=66.88, back="#d23b3b")
light("AREA", IX + V(0, 1.2, 2.55), energy=170, color=(1.0, 0.93, 0.82), radius=1.6, reach=8)
light("AREA", IX + V(0, 3.2, 2.5), energy=90, color=(1.0, 0.93, 0.82), radius=1.2, reach=6)
light("AREA", IX + V(0.3, -1.2, 1.7), energy=70, color=(1.0, 0.95, 0.9), radius=1.6, reach=8, rot=(70, 0, 0))

# ================================================================= SEABED (x = 2000)
SX = V(2000, 0, 0)
plane((80, 80), SX, M("#7a7664", "sand"), name="sea_floor")
cyl(30, 40, SX + V(0, 0, -2), M("#0b2a44", "glow", emit=0.35), seg=48, name="deep_blue")
plane((80, 80), SX + V(0, 0, 24), M("#2a6f96", "glow", emit=0.5), name="surface")
for k in range(10):
    rr = rnd(40 + k)
    rock_shape(rr.uniform(0.4, 1.2), SX + V(rr.uniform(-6, 6), rr.uniform(4.2, 9), 0), M("#4a4c52", "rock", scale=1.5), seed=k)
# the pipeline and its leaking flange
cyl(0.35, 30, SX + V(-15, 3.2, 0.35), M("#5d6670", "metal"), axis="X", seg=32, name="pipeline")
for x in range(-14, 15, 3):
    cyl(0.37, 0.25, SX + V(x, 3.2, 0.35), M("#f2c230", "paint"), axis="X", seg=32, name="pipe_band")
cyl(0.5, 0.2, SX + V(0.75, 3.2, 0.35), M("#3a3f4c", "metal"), axis="X", seg=32, name="flange")
for k in range(8):
    a = k / 8 * 6.28
    cyl(0.04, 0.26, SX + V(0.72, 3.2 + 0.42 * math.cos(a), 0.35 + 0.42 * math.sin(a)), M("#c9ccd8", "metal"), axis="X", name="bolt")
bubbles(SX + V(0.85, 3.0, 0.8), [(15.9, 17.8), (38.4, 39.2)], n=6, seed=2, height=2.5)
sparkle(SX + V(0.75, 2.9, 0.7), 16.3, n=7, col="#ffe27a", seed=3, life=0.8)
sparkle(SX + V(0.75, 2.9, 0.7), 17.0, n=6, col="#ffe27a", seed=5, life=0.7)
sparkle(SX + V(0.75, 2.9, 0.7), 38.6, n=7, col="#ffe27a", seed=6, life=0.6)
# marine snow
ms = MeshBuilder("snow")
rr = rnd(77)
for k in range(140):
    ms.ball((rr.uniform(-6, 6), rr.uniform(-1, 9), rr.uniform(0.2, 6)), rr.uniform(0.008, 0.02), "#dff2ff", sub=1)
ms.done(_attr_mat(rough=0.5, bump=0.0, noise=0.0, emit=1.2), at=SX)
# the bell above the work site, and the umbilical down to the diver
SB = SX + V(-2.0, 3.6, 2.6)
sbell = group(bell_parts(SB, "sbell"), "sea_bell", at=SB)
light("POINT", SB + V(0, -0.2, -1.1), energy=60, color=(1.0, 0.85, 0.55), radius=0.3, reach=6, name="bell_lamp")
sbell.keyframe_insert("location", frame=1)
for (a, b, top) in ((37.42, 38.3, 9.0), (63.12, 64.1, 9.0)):
    sbell.location = SB; sbell.keyframe_insert("location", frame=fr(a) - 1)
    sbell.location = SB + V(0, 0, top); sbell.keyframe_insert("location", frame=fr(a))
    key_move(sbell, a, b, to=SB, kind="out")
UMB = [(-2.0, 3.6, 1.7), (-1.85, 3.4, 0.9), (-1.4, 3.0, 0.22), (-0.7, 2.6, 0.18), (-0.15, 2.3, 0.55), (0.1, 2.12, 1.0)]
umb = tube([SX + V(*p) for p in UMB], 0.045, "#f2c230", name="umbilical")
vis(umb, [(0.0, 22.04), (23.9, 37.42), (38.4, 50.62), (52.4, 63.1)])
umb_hot = tube([SX + V(*p) for p in UMB], 0.05, M("#ff7a1a", "glow", emit=2.2), name="umbilical_hot")
vis(umb_hot, [(50.62, 52.4)])
puffs(SX + V(0.2, 1.85, 1.2), 50.8, 52.4, n=9, r=0.35, col="#ffffff", seed=11, rise=0.8, size=0.08, alpha=0.5)
dive_lamp = light("POINT", SX + V(0.2, 1.6, 1.7), energy=60, color=(1.0, 0.92, 0.75), radius=0.3, reach=6, name="dive_lamp")
light("AREA", SX + V(0, 1.0, 6.0), energy=260, color=(0.55, 0.8, 1.0), radius=6, reach=14)
light("AREA", SX + V(0.2, -1.8, 1.8), energy=70, color=(0.75, 0.9, 1.0), radius=2.0, reach=8, rot=(70, 0, 0))
cold = light("POINT", SX + V(0.2, 1.2, 1.6), energy=0, color=(0.5, 0.75, 1.0), radius=0.5, reach=5, name="cold")
for t_, e in ((48.25, 0), (48.4, 120), (49.4, 120), (49.5, 0)):
    cold.data.energy = e; cold.data.keyframe_insert("energy", frame=fr(t_))
hot = light("POINT", SX + V(0.2, 1.3, 1.3), energy=0, color=(1.0, 0.55, 0.25), radius=0.5, reach=5, name="hot")
for t_, e in ((50.6, 0), (50.8, 110), (52.4, 110)):
    hot.data.energy = e; hot.data.keyframe_insert("energy", frame=fr(t_))
sparkle(SX + V(0.2, 1.7, 1.4), 48.35, n=12, col="#e6f6ff", seed=12, r=0.55, life=1.0)
# pressure arrows squeezing the diver
DC = SX + V(0.2, 1.75, 1.0)
for k, ang in enumerate((0, 40, 90, 140, 180, -20, -160)):
    a = math.radians(ang)
    ar = arrow(DC + V(1.35 * math.cos(a), 0, 1.35 * math.sin(a)), ang + 180, 0.55, "#e0393a", name="press")
    pop_in(ar, 19.62 + k * 0.05, dur=0.25)
    key_move(ar, 20.46, 20.8, scale=(1.35, 1.35, 1.35), kind="out")
    show_at(ar, 19.6, 22.04)
plate_text("TEKANAN BESAR!", SX + V(0.2, 1.5, 2.22), 0.1, "#ffffff", 20.44, 22.04, pop=20.44, back="#d23b3b")
plate_text("-200 M", SX + V(0.4, 1.7, 2.35), 0.11, "#7fc4ff", 15.95, 17.8, pop=15.95)
plate_text("TERLALU CEPAT!", SX + V(0.2, 1.4, 4.9), 0.15, "#ffffff", 22.6, 23.9, pop=22.6, back="#d23b3b")
plate_text("NGGAK NAIK!", SX + V(0.2, 1.5, 2.45), 0.14, "#ffd24a", 28.9, 30.0, pop=28.9)
plate_text("DINGIN!", SX + V(0.2, 1.5, 2.2), 0.12, "#ffffff", 48.4, 49.48, pop=48.4, back="#2f6fd0")
plate_text("AIR PANAS", SX + V(-0.4, 1.9, 2.4), 0.14, "#ffffff", 50.66, 52.4, pop=50.66, back="#e0701a")
plate_text("BEBERAPA MENIT", SX + V(-1.6, 2.4, 3.9), 0.14, "#ffd24a", 64.2, 66.0, pop=64.2)
for k in range(12):                           # trail of bubbles behind the diver shooting up
    b = ball(0.05 + 0.02 * (k % 3), SX + V(0.2 + 0.25 * math.sin(k), 1.95, 0.4 + k * 0.3), M("#cfefff", "glow", emit=0.9, alpha=0.65), name="bubble")
    pop_in(b, 22.1 + k * 0.12, dur=0.2); show_at(b, 22.1, 23.9)
# a stopwatch beside the falling bell
SW = SX + V(-0.4, 2.6, 2.6)
sw = [cyl(0.32, 0.06, SW, M("#3a3f4c", "metal"), axis="Y", seg=40, name="sw_ring"),
      cyl(0.28, 0.04, SW + V(0, -0.02, 0), M("#f7f3e6", "paint"), axis="Y", seg=40, name="sw_face"),
      cyl(0.06, 0.1, SW + V(0, 0, 0.32), M("#3a3f4c", "metal"), name="sw_knob")]
swg = group(sw, "stopwatch", at=SW)
hand = box((0.02, 0.01, 0.22), SW + V(0, -0.05, 0), M("#d23b3b", "paint"), bevel=0, name="sw_hand")
hand.keyframe_insert("rotation_euler", frame=fr(64.2))
key_move(hand, 64.2, 66.0, rot=(0, 720, 0), kind="linear")
pop_in(swg, 64.2, dur=0.3); show_at(swg, 64.2, 66.0); show_at(hand, 64.25, 66.0)

# ================================================================= STAGE (x = -4000)
GX = V(-4000, 0, 0)
plane((40, 14), GX + V(4, 2.0, 0), M("#1d212b", "metal", rough=0.4), name="hall_floor")
plane((40, 10), GX + V(4, 4.2, 4.0), M("#1e2a44", "glow", emit=0.7), rot=(90, 0, 0), name="hall_glow")
light("AREA", GX + V(-0.3, 0.2, 2.6), energy=150, color=(0.9, 0.95, 1.0), radius=2.5, reach=8)
redl = light("POINT", GX + V(-0.75, 1.0, 2.4), energy=0, color=(1.0, 0.2, 0.2), radius=0.5, reach=6, name="red_flash")
for t_, e in ((27.3, 0), (27.38, 260), (27.6, 90), (27.8, 220), (28.4, 160)):
    redl.data.energy = e; redl.data.keyframe_insert("energy", frame=fr(t_))
plate_text("BISA LUMPUH", GX + V(-0.75, 1.7, 2.3), 0.13, "#ffffff", 26.14, 27.34, pop=26.14, back="#5a6070")
plate_text("BISA MATI!", GX + V(-0.75, 1.7, 2.3), 0.15, "#ffffff", 27.34, 28.4, pop=27.34, back="#d23b3b")
# the jar: a body full of gas
JR = GX + V(0.5, 2.4, 0)
jar = [cyl(0.45, 1.3, JR, M("#cfe8f0", "glass", rough=0.08, alpha=0.5), seg=40, name="glass_jar"),
       cyl(0.47, 0.08, JR + V(0, 0, 1.3), M("#3a7fd0", "paint"), seg=40, name="jar_lid"),
       cyl(0.47, 0.04, JR, M("#3a7fd0", "paint"), seg=40, name="jar_base")]
jg = group(jar, "jar", at=JR)
wall_text("TUBUH", JR + V(0, -0.47, 1.05), 0.12, "#ffffff", t_on=54.7, t_off=56.06)
rr = rnd(31)
for k in range(26):
    b = ball(0.06 + rr.uniform(0, 0.04), JR + V(rr.uniform(-0.3, 0.3), rr.uniform(-0.25, 0.2), 0.12 + (k // 5) * 0.22 + rr.uniform(0, 0.1)),
             M("#bfe8ff", "glow", emit=1.0, alpha=0.8), name="bubble_jar")
    pop_in(b, 54.85 + k * 0.025, dur=0.2); show_at(b, 54.85, 56.06)
show_at(jg, 54.7, 56.06)
plate_text("JENUH GAS!", JR + V(0, -0.3, 1.75), 0.13, "#ffd24a", 55.3, 56.06, pop=55.3)
# the sea column (x = +6): ship on top, 200 m of water, the diver at the bottom
SC = GX + V(6, 3.0, 0)
for k in range(8):
    u = k / 7
    c = "#%02x%02x%02x" % (int(0x0a + (0x5e - 0x0a) * u), int(0x23 + (0xc4 - 0x23) * u), int(0x40 + (0xee - 0x40) * u))
    box((3.0, 0.1, 0.76), SC + V(0, 0, 0.3 + k * 0.75), M(c, "glow", emit=0.7), bevel=0, name="col_band")
box((3.0, 0.14, 0.3), SC + V(0, -0.02, 0), M("#c9b27a", "paint"), bevel=0, name="col_sand")
box((1.2, 0.14, 0.25), SC + V(-0.2, -0.04, 6.3), M("#b8322c", "paint"), bevel=0.03, name="col_ship")
box((0.4, 0.14, 0.3), SC + V(-0.5, -0.04, 6.55), M("#f1f1ec", "paint"), bevel=0.02, name="col_bridge")
cyl(0.1, 0.5, SC + V(-0.05, -0.04, 6.62), M("#e8e2d0", "paint"), axis="X", name="col_tube")
for k in range(19):
    box((0.03, 0.02, 0.14), SC + V(0.95, -0.07, 0.5 + k * 0.31), M("#ffffff", "glow", emit=1.5), bevel=0, name="col_dash")
tube([SC + V(0.3, -0.07, 6.3), SC + V(0.3, -0.07, 0.6)], 0.012, M("#f2c230", "glow", emit=1.2), name="col_cable")
ball(0.16, SC + V(0.3, -0.08, 0.55), M("#f2a516", "paint"), name="col_bell")
ball(0.09, SC + V(-0.3, -0.1, 0.62), M("#f5c21a", "paint"), name="col_diver_head")
box((0.14, 0.06, 0.24), SC + V(-0.3, -0.1, 0.32), M("#f0861c", "paint"), bevel=0.02, name="col_diver")
wall_text("0 M", SC + V(1.25, -0.08, 6.15), 0.16, "#ffffff", emit=1.5)
plate_text("200 M", SC + V(0.0, -0.2, 3.2), 0.3, "#ffd24a", 13.34, 15.9, pop=13.34)
light("AREA", SC + V(0, -3.0, 3.2), energy=120, color=(0.9, 0.95, 1.0), radius=3.0, reach=9, rot=(90, 0, 0))
# the blood vessel (x = +12): cells drift by, then gas bubbles grow
VS = GX + V(12, 0, 0)
box((9, 0.1, 2.6), VS + V(0, 3.2, 0), M("#7a1424", "paint", var=0.05), bevel=0, name="vessel_back")
box((9, 2.4, 0.1), VS + V(0, 2.0, -0.1), M("#c84a5a", "paint"), bevel=0, name="vessel_floor")
box((9, 2.4, 0.12), VS + V(0, 2.0, 2.5), M("#c84a5a", "paint"), bevel=0, name="vessel_top")
rr = rnd(51)
for k in range(16):
    p0 = VS + V(-4.4 + rr.uniform(-1.5, 1.5), rr.uniform(1.8, 2.9), rr.uniform(0.35, 2.1))
    c = cyl(0.24, 0.08, p0, M("#e0393a", "paint"), axis="Y", rot=(90 + rr.uniform(-30, 30), rr.uniform(-40, 40), 0), name="cell")
    c.keyframe_insert("location", frame=fr(23.9))
    key_move(c, 23.9, 26.1, to=p0 + V(5.6, 0, rr.uniform(-0.2, 0.2)), kind="linear")
    show_at(c, 23.9, 26.1)
for k in range(10):
    p = VS + V(-0.6 + rr.uniform(-1.4, 1.6), rr.uniform(1.7, 2.6), rr.uniform(0.5, 2.0))
    b = ball(0.1 + rr.uniform(0, 0.08), p, M("#d8f4ff", "glow", emit=1.2, alpha=0.8), name="bubble_gas")
    pop_in(b, 24.9 + k * 0.05, dur=0.25)
    key_move(b, 25.4, 25.9, scale=(2.2, 2.2, 2.2), kind="out")
    key_move(b, 24.9, 26.1, to=p + V(1.0, 0, 0.1), kind="linear")
    show_at(b, 24.9, 26.1)
plate_text("GAS", VS + V(-0.6, 1.4, 2.1), 0.13, "#ffffff", 24.0, 25.38, pop=24.0, back="#2f6fd0")
plate_text("GELEMBUNG!", VS + V(0.2, 1.4, 2.1), 0.15, "#ffffff", 25.38, 26.1, pop=25.38, back="#d23b3b")
light("AREA", VS + V(0, 0.2, 2.2), energy=160, color=(1.0, 0.85, 0.85), radius=3.0, reach=8)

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
                elif 1000 < p.x < 3000: p = p + V(0, 0, 0.04 + 0.04 * math.sin(f / 14.0))     # floating at the seabed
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
Ip = lambda x, y, z: (-2000 + x, y, z)
Sp = lambda x, y, z: (2000 + x, y, z)
Gp = lambda x, y, z: (-4000 + x, y, z)
Cam(0.0, 1.6, (0.35, 2.3, 1.4), yaw=8, dist=2.2, pitch=2, lens=17, look="deck", into="cut", creep=None, name="hook").push(0.25, dur=1.6, shape="ease")
Cam(1.6, 3.0, (0.5, 2.2, 1.55), yaw=-14, dist=3.0, pitch=3, lens=16, look="deck", into="cut", creep=None, name="sehari").arc(14, dur=1.4)
Cam(3.0, 4.82, (0.4, 2.2, 1.45), yaw=0, dist=4.6, pitch=5, lens=15, look="deck", into="cut", creep=None, name="koin").track(0.5, dur=1.82, shape="linear")
Cam(4.82, 6.3, (0.95, 2.15, 1.45), yaw=6, dist=3.3, pitch=3, lens=16, look="deck", into="cut", creep=None, name="syarat").push(0.2, dur=1.48)
Cam(6.3, 8.5, (-1.4, 2.9, 1.5), yaw=-8, dist=6.0, pitch=6, lens=15, look="deck", into="cut", creep=None, name="tabung").pull(0.15, dur=2.2)
Cam(8.5, 9.86, (-0.5, 2.9, 1.55), yaw=10, dist=2.4, pitch=2, lens=17, look="deck", into="cut", creep=None, name="sebulan").push(0.2, dur=1.36)
Cam(9.86, 12.22, (0.95, 2.1, 1.5), yaw=-12, dist=3.5, pitch=3, lens=16, look="deck", into="cut", creep=None, name="judul").arc(16, dur=2.36)
Cam(12.22, 15.9, Gp(6.0, 3.0, 5.5), yaw=0, dist=3.6, pitch=0, lens=16, look="stage", into="cut", creep=None, name="kolom").rise(-4.3, dur=2.9, at=12.4, shape="ease")
Cam(15.9, 17.8, Sp(0.4, 2.1, 1.3), yaw=12, dist=2.7, pitch=2, lens=16, look="under", into="cut", creep=None, name="pipa").arc(-14, dur=1.9)
Cam(17.8, 20.4, Sp(0.2, 2.0, 1.25), yaw=0, dist=3.8, pitch=2, lens=15, look="under", into="cut", creep=None, name="tekanan").push(0.2, dur=2.6)
Cam(20.4, 22.04, Sp(0.2, 2.0, 1.4), yaw=-6, dist=2.6, pitch=1, lens=16, look="under", into="cut", creep=None, name="besar").push(0.2, dur=1.64, shape="ease")
Cam(22.04, 23.9, Sp(0.2, 2.0, 2.6), yaw=8, dist=6.2, pitch=0, lens=15, look="under", into="cut", creep=None, name="naik").rise(1.0, dur=1.86)
Cam(23.9, 26.1, Gp(12.0, 1.8, 1.2), yaw=0, dist=3.2, pitch=0, lens=16, look="vessel", into="cut", creep=None, name="darah").track(0.8, dur=2.2, shape="linear")
Cam(26.1, 27.3, Gp(-0.75, 2.0, 1.4), yaw=8, dist=2.7, pitch=2, lens=16, look="stage", into="cut", creep=None, name="lumpuh").push(0.15, dur=1.2)
Cam(27.3, 28.4, Gp(-0.75, 2.0, 1.5), yaw=-4, dist=2.1, pitch=0, lens=17, look="red", into="cut", creep=None, name="mati").push(0.2, dur=1.1).shake(27.36)
Cam(28.4, 30.0, Sp(0.2, 2.0, 1.35), yaw=-10, dist=2.9, pitch=2, lens=16, look="under", into="cut", creep=None, name="nggaknaik").arc(14, dur=1.6)
Cam(30.0, 32.3, (-1.8, 3.2, 1.6), yaw=-14, dist=7.8, pitch=9, lens=15, look="deck", into="cut", creep=None, name="kapal").arc(12, dur=2.3)
Cam(32.3, 35.1, (-2.5, 2.4, 1.5), yaw=6, dist=2.8, pitch=2, lens=16, look="deck", into="cut", creep=None, name="gauge").push(0.2, dur=2.8)
Cam(35.1, 37.42, (3.9, 2.6, 1.45), yaw=-10, dist=5.6, pitch=4, lens=15, look="deck", into="cut", creep=None, name="lonceng").track(0.3, dur=2.32, shape="linear")
Cam(37.42, 38.4, Sp(-2.0, 3.6, 3.0), yaw=0, dist=5.2, pitch=0, lens=15, look="under", into="cut", creep=None, name="turun").rise(-0.6, dur=0.98)
Cam(38.4, 39.2, Sp(0.35, 2.1, 1.35), yaw=14, dist=2.3, pitch=1, lens=17, look="under", into="cut", creep=None, name="kerja").push(0.2, dur=0.8)
Cam(39.2, 40.7, (4.5, 2.6, 1.35), yaw=-6, dist=4.6, pitch=4, lens=15, look="deck", into="cut", creep=None, name="balik").push(0.15, dur=1.5)
Cam(40.7, 42.3, (-0.1, 2.8, 1.4), yaw=6, dist=3.0, pitch=2, lens=16, look="deck", into="cut", creep=None, name="pintu").push(0.2, dur=1.6)
Cam(42.3, 43.2, (-3.25, 2.6, 1.2), yaw=-10, dist=2.4, pitch=2, lens=16, look="deck", into="cut", creep=None, name="makanan").push(0.15, dur=0.9)
Cam(43.2, 44.3, Ip(0.6, 1.7, 1.25), yaw=-24, dist=2.6, pitch=2, lens=16, look="chamber", into="cut", creep=None, name="terima").arc(10, dur=1.1)
Cam(44.3, 45.95, Ip(0.45, 1.6, 1.4), yaw=10, dist=2.5, pitch=1, lens=16, look="chamber", into="cut", creep=None, name="helium").push(0.2, dur=1.65)
Cam(45.95, 48.3, (2.85, 2.6, 1.4), yaw=-8, dist=2.8, pitch=2, lens=16, look="deck", into="cut", creep=None, name="bebek").push(0.2, dur=2.35)
Cam(48.3, 49.48, Sp(0.2, 2.0, 1.4), yaw=-8, dist=2.4, pitch=1, lens=17, look="cold", into="cut", creep=None, name="dingin").push(0.15, dur=1.18)
Cam(49.48, 52.4, Sp(-0.6, 2.4, 1.35), yaw=10, dist=3.8, pitch=3, lens=15, look="under", into="cut", creep=None, name="panas").arc(-14, dur=2.92)
Cam(52.4, 53.44, Ip(0.45, 1.6, 1.45), yaw=8, dist=2.5, pitch=1, lens=16, look="chamber", into="cut", creep=None, name="kenapa").push(0.15, dur=1.04)
Cam(53.44, 54.7, Ip(0.35, 1.6, 1.5), yaw=-4, dist=1.9, pitch=0, lens=17, look="chamber", into="cut", creep=None, name="eits").push(0.25, dur=0.7, shape="snap")
Cam(54.7, 56.06, Gp(-0.25, 2.2, 1.3), yaw=0, dist=3.3, pitch=2, lens=16, look="stage", into="cut", creep=None, name="jenuh").push(0.15, dur=1.36)
Cam(56.06, 58.85, Ip(0.15, 2.0, 1.6), yaw=0, dist=3.3, pitch=2, lens=15, look="chamber", into="cut", creep=None, name="sama").push(0.15, dur=2.79)
Cam(58.85, 60.8, Ip(0.3, 1.9, 1.55), yaw=-12, dist=2.8, pitch=2, lens=16, look="chamber", into="cut", creep=None, name="pulangsama").arc(14, dur=1.95)
Cam(60.8, 63.1, Ip(0.65, 2.4, 1.4), yaw=8, dist=2.9, pitch=2, lens=16, look="chamber", into="cut", creep=None, name="kalender").push(0.2, dur=2.3)
Cam(63.1, 66.0, Sp(-1.5, 3.4, 2.7), yaw=-6, dist=5.2, pitch=0, lens=15, look="under", into="cut", creep=None, name="menit").push(0.2, dur=2.9)
Cam(66.0, 69.0, Ip(0.35, 1.8, 1.55), yaw=4, dist=2.8, pitch=1, lens=16, look="chamber", into="cut", creep=None, name="delapan").push(0.3, dur=3.0, shape="ease")
Cam(69.0, 72.25, (-0.3, 2.6, 1.5), yaw=-6, dist=5.6, pitch=4, lens=15, look="dusk", into="cut", creep=None, name="tunggu").push(0.15, dur=3.25)
Cam(72.25, 74.4, (-0.4, 2.5, 1.45), yaw=4, dist=3.3, pitch=3, lens=16, look="dusk", into="cut", creep=None, name="pulang").pull(0.4, dur=2.15, shape="ease")

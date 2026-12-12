# NASA bed rest (endL), Blender look test: 6 stills, no voice. Three sets 1000 m apart:
#   LAB   = NASA bed rest room (tilting bed, wall screen, window, vitals monitor)
#   SPACE = orbit: Earth below, station, floating astronaut and a floating bed
#   MARS  = red ground, dome, rocket
# Times are hard-coded seconds from the three.js version (no words in timing.json for this test).
from studio import *
from studio import _attr_mat, _cutout

LAB, SPACE, MARS = V(0, 0, 0), V(1000, 0, 0), V(0, 1000, 0)
use_painted(True)
OPTS["toon"] = True
try: bpy.context.scene.eevee.shadow_pool_size = "2048"
except Exception: pass
use_v3_look(patch=0.1)
ink_comp()
haze(0.0, start=60, depth=200, falloff="LINEAR")
OPTS["paint_drawn"] = 0.5
OPTS["head_warm"] = True; OPTS["head_shade"] = 0.7; OPTS["ink_grow"] = 11
OPTS["char_sun_shadow"] = True
OPTS["art_blob"] = 0.6
use_art(round=2)

LOOKS["lab"] = dict(LOOKS["story_room"], zen=(0.34, 0.36, 0.40), hor=(0.36, 0.38, 0.42), gnd=(0.22, 0.22, 0.24), world=0.5,
                    haze=(0.6, 0.64, 0.7), sat=1.04, char=(0.92, 0.92, 0.92))
LOOKS["lab_night"] = dict(LOOKS["lab"], zen=(0.05, 0.07, 0.18), hor=(0.06, 0.08, 0.2), world=0.35, char=(0.62, 0.7, 0.98), sat=0.95)
LOOKS["space"] = dict(LOOKS["story_night"], zen=(0.001, 0.001, 0.006), hor=(0.003, 0.005, 0.016), gnd=(0.01, 0.01, 0.02), world=0.5,
                      sun=4.4, sun_col=(1.0, 0.97, 0.92), elev=28, azim=-40, haze=(0.0, 0.0, 0.0), haze_k=0.0, char=(1.0, 1.0, 1.0),
                      cloud=(0.0, 0.0, 0.0), cloud_shade=(0.0, 0.0, 0.0))
LOOKS["mars"] = dict(LOOKS["story_day"], zen=(0.50, 0.24, 0.13), hor=(0.98, 0.66, 0.44), gnd=(0.42, 0.22, 0.12), sun_col=(1.0, 0.86, 0.70),
                     haze=(0.95, 0.64, 0.46), haze_k=0.45, char=(1.0, 0.93, 0.86))

INK = "#1b1f2a"; WHITE = "#f4f6f8"; BLUE = "#2f5fa8"; RED = "#d0342c"


def keyv(ob, path, f, val):
    setattr(ob, path, val); ob.keyframe_insert(path, frame=f)


# ---------------------------------------------------------------- the bed (shared by the lab and space)
def make_bed(O, sheet="#f2f4f7", blanket="#3f6fb0", legs=True):
    """a hospital bed along X, head end at -X. Returns (group pivot at the bed centre, mattress top z)."""
    frame, metal = M("#c9ced6", "metal", rough=0.45), M("#9aa1ab", "metal", rough=0.4)
    parts = [box((2.1, 0.95, 0.1), O + V(0, 0, 0.42), frame, bevel=0.02, name="bed_frame"),
             box((2.0, 0.9, 0.16), O + V(0, 0, 0.52), M(sheet, "fabric", scale=0.2), bevel=0.05, name="mattress"),
             box((0.06, 0.98, 0.62), O + V(-1.06, 0, 0.42), frame, bevel=0.02, name="headboard"),
             box((0.06, 0.98, 0.4), O + V(1.06, 0, 0.42), frame, bevel=0.02, name="footboard"),
             ball(0.3, O + V(-0.78, 0, 0.73), M("#ffffff", "fabric", scale=0.2), squash=(0.85, 1.25, 0.32), name="pillow"),
             box((1.3, 1.0, 0.13), O + V(0.38, 0, 0.67), M(blanket, "fabric", scale=0.25), bevel=0.05, name="blanket"),
             box((0.25, 1.01, 0.135), O + V(-0.2, 0, 0.67), M("#eef1f5", "fabric", scale=0.2), bevel=0.05, name="fold")]
    for sx in (-0.98, 0.98):
        parts.append(box((0.04, 0.9, 0.04), O + V(sx, 0, 0.93 if sx < 0 else 0.75), metal, bevel=0.01, name="rail"))
    if legs:
        for sx in (-0.95, 0.95):
            for sy in (-0.4, 0.4):
                parts.append(cyl(0.03, 0.4, O + V(sx, sy, 0.04), metal, name="bed_leg"))
                parts.append(ball(0.05, O + V(sx, sy, 0.05), M("#2b2d33", "paint"), name="wheel"))
    return group(parts, "bed", at=O + V(0, 0, 0.5)), 0.68


def lie(p, bed_c, top, t_tilt=None, deg=0.0, head_left=True):
    """lay a standing cut-out on the bed: the figure turns -90 deg in the camera plane (head to screen-left, face up).
    The feet sit 0.85 m right of the bed centre, the body line 0.2 m above the mattress."""
    # pivot on the body centre (0.8 m up the figure), not the feet: the billboard turns to the camera around that point,
    # so the head stays on the pillow when the camera moves off the bed's axis
    p.flip.location = (0.8 if head_left else -0.8, 0, 0)
    p.flip.rotation_euler = (0, math.radians(-90 if head_left else 90), 0)
    p.flip.keyframe_insert("rotation_euler", frame=1)
    if t_tilt is not None:
        t0, t1 = t_tilt
        p.flip.keyframe_insert("rotation_euler", frame=fr(t0))
        p.flip.rotation_euler = (0, math.radians(-90 - deg), 0); p.flip.keyframe_insert("rotation_euler", frame=fr(t1))
        a = math.radians(deg)
        p.move(t0, t1, V(bed_c.x - 0.12 * math.cos(a), bed_c.y, top + 0.2 - 0.12 * math.sin(a)))


# ================================================================= LAB
O = LAB
tiles = MeshBuilder("lab_floor")
for i in range(16):
    for j in range(12):
        tiles.box((-4.0 + i * 0.6 + 0.3, -4.0 + j * 0.6 + 0.3, 0.01), (0.585, 0.585, 0.02), "#dde2e8" if (i + j) % 2 else "#ccd3db")
tiles.done(_attr_mat(rough=0.5, bump=0.05, noise=0.05), at=O)
box((9.6, 7.4, 0.02), O + V(0, -0.3, -0.02), M("#9aa3ad", "paint"), bevel=0, name="grout")
WALL = M("#c7d1db", "paint", var=0.04)
box((9.6, 0.2, 3.3), O + V(0, 2.5, 0), WALL, bevel=0.0, name="back_wall")
box((0.2, 7.4, 3.3), O + V(-3.9, -1.2, 0), WALL, bevel=0.0, name="left_wall")
box((9.6, 7.4, 0.15), O + V(0, -1.2, 3.3), M("#e8ecf0", "paint"), bevel=0.0, name="ceiling")
box((9.6, 0.24, 0.12), O + V(0, 2.5, 1.0), M("#5d7fa6", "paint"), bevel=0.0, name="dado")
box((0.24, 7.4, 0.12), O + V(-3.9, -1.2, 1.0), M("#5d7fa6", "paint"), bevel=0.0, name="dado_l")
box((9.6, 0.26, 0.12), O + V(0, 2.5, 0.0), M("#8fa0b3", "paint"), bevel=0.0, name="skirting")
for x in (-1.2, 1.6):
    show_at(box((1.6, 0.5, 0.04), O + V(x, 0.7, 3.24), M("#ffffff", "glow", emit=0.9), bevel=0, name="ceiling_lamp"), None, 36.4)

# window (day / night glass), frame and blinds
WX, WZ = -0.55, 1.55
glass_day = plane((1.9, 1.35), O + V(WX, 2.39, WZ + 0.68), M("#a9d6ff", "glow", emit=0.75), rot=(90, 0, 0), name="glass_day")
glass_night = plane((1.9, 1.35), O + V(WX, 2.385, WZ + 0.68), M("#16214a", "glow", emit=0.5), rot=(90, 0, 0), name="glass_night")
for k in range(6):
    ball(0.025, O + V(WX - 0.7 + k * 0.29, 2.37, WZ + 0.35 + (k * 37 % 5) * 0.18), M("#fffbe6", "glow", emit=2.5), name="star")
cl = M("#ffffff", "glow", emit=0.95)
ball(0.2, O + V(WX + 0.35, 2.37, WZ + 1.0), cl, squash=(2.2, 0.2, 0.8), name="cloud")
ball(0.16, O + V(WX - 0.4, 2.37, WZ + 0.82), cl, squash=(2.0, 0.2, 0.7), name="cloud")
WF = M("#f2f4f6", "paint")
box((2.05, 0.08, 0.08), O + V(WX, 2.36, WZ), WF, name="win_frame")
box((2.05, 0.08, 0.08), O + V(WX, 2.36, WZ + 1.36), WF, name="win_frame")
box((0.08, 0.08, 1.44), O + V(WX - 0.99, 2.36, WZ), WF, name="win_frame")
box((0.08, 0.08, 1.44), O + V(WX + 0.99, 2.36, WZ), WF, name="win_frame")
box((0.06, 0.07, 1.36), O + V(WX, 2.36, WZ), WF, name="win_mullion")
box((2.2, 0.22, 0.06), O + V(WX, 2.3, WZ - 0.06), WF, name="sill")
for k in range(7):
    box((1.92, 0.03, 0.035), O + V(WX, 2.34, WZ + 1.3 - k * 0.06), M("#e9eef4", "paint"), bevel=0.0, name="blind")
show_at(glass_day, None, 36.4); show_at(glass_night, 36.4, 44.0)

# wall screen (portrait), three states
SX, SZ = 1.85, 1.72
box((1.12, 0.06, 1.6), O + V(SX, 2.37, SZ - 0.8), M("#1e232c", "paint"), bevel=0.02, name="screen_frame")
plane((1.0, 1.46), O + V(SX, 2.335, SZ), M("#ffffff", "glow", emit=0.55), rot=(90, 0, 0), name="screen")
plane((1.0, 0.16), O + V(SX, 2.33, SZ + 0.65), M(BLUE, "glow", emit=0.45), rot=(90, 0, 0), name="screen_bar")
text3d("BED REST STUDY", O + V(SX, 2.325, SZ + 0.63), size=0.065, mat=M("#ffffff", "glow", emit=0.7), depth=0.002)
TINK, TBLUE, TRED = M(INK, "metal", rough=0.9, metal=0.0), M("#1f63d6", "metal", rough=0.9, metal=0.0), M(RED, "metal", rough=0.9, metal=0.0)
s1 = [plane((0.72, 0.2), O + V(SX, 2.33, SZ + 0.33), M("#f6c51a", "glow", emit=0.5), rot=(90, -3, 0)),
      text3d("DICARI!", O + V(SX, 2.32, SZ + 0.29), size=0.15, mat=TINK, depth=0.002, rot=(90, -3, 0)),
      text3d("RELAWAN", O + V(SX, 2.325, SZ + 0.02), size=0.12, mat=TINK, depth=0.002),
      text3d("REBAHAN", O + V(SX, 2.325, SZ - 0.15), size=0.12, mat=TBLUE, depth=0.002),
      text3d("70 HARI", O + V(SX, 2.325, SZ - 0.38), size=0.09, mat=TINK, depth=0.002)]
s2 = [text3d("KEPALA", O + V(SX, 2.325, SZ + 0.3), size=0.11, mat=TINK, depth=0.002),
      text3d("LEBIH RENDAH", O + V(SX, 2.325, SZ + 0.14), size=0.09, mat=TINK, depth=0.002),
      text3d("6°", O + V(SX, 2.325, SZ - 0.2), size=0.3, mat=TRED, depth=0.002)]
s3 = [text3d("OTOT", O + V(SX, 2.325, SZ + 0.3), size=0.13, mat=TINK, depth=0.002),
      ball(0.17, O + V(SX, 2.32, SZ + 0.0), M("#e07b74", "glow", emit=0.3), squash=(1.6, 0.1, 0.8)),
      text3d("mengecil", O + V(SX, 2.325, SZ - 0.33), size=0.1, mat=TRED, depth=0.002)]
for ob_ in s1: ob_.hide_render = True
# 0-15 s: the screen shows drawn pages (bold type drawn in PIL, like the three.js canvas), swapped on the words
for img_, a_, b_ in (("gaji", None, 5.35), ("loker", 5.35, 7.9), ("loker_nasa", 7.9, 15.0)):
    pg = _cutout(os.path.join(STORY, "screens", f"screen_{img_}.png"), (1.0, 1.43), (0.5, 0.715), f"page_{img_}")
    pg.location = O + V(SX, 2.31, SZ); show_at(pg, a_, b_)
for g_, a_, b_ in ((s2, 15.0, 30.0), (s3, 30.0, None)):
    for ob_ in g_: show_at(ob_, a_, b_)

# vitals monitor on a pole at the head of the bed, cabinet, plant, chair
box((0.08, 0.08, 1.2), O + V(-1.95, 1.45, 0), M("#9aa1ab", "metal", rough=0.4), name="pole")
box((0.5, 0.08, 0.36), O + V(-1.95, 1.4, 1.2), M("#1e232c", "paint"), bevel=0.02, name="monitor")
plane((0.44, 0.3), O + V(-1.95, 1.355, 1.38), M("#06281a", "glow", emit=0.6), rot=(90, 0, 0), name="monitor_glass")
tube([O + V(-2.15 + k * 0.04, 1.35, 1.38 + (0.07 if k in (4, 6) else -0.05 if k == 5 else 0)) for k in range(11)], 0.006,
     M("#36f08a", "glow", emit=3.0), name="pulse")
box((0.85, 0.5, 1.0), O + V(3.0, 2.1, 0), M("#eef1f4", "paint"), bevel=0.03, name="cabinet")
for k in range(2):
    box((0.4, 0.02, 0.42), O + V(2.79 + k * 0.42, 1.84, 0.52), M("#dfe4ea", "paint"), bevel=0.01, name="cab_door")
cyl(0.16, 0.3, O + V(3.0, 2.1, 1.0), M("#c96f3c", "paint"), r2=0.2, name="pot")
for k, (dx, dz, r) in enumerate(((0, 0.5, 0.2), (-0.12, 0.42, 0.15), (0.13, 0.44, 0.15), (0.02, 0.66, 0.14))):
    ball(r, O + V(3.0 + dx, 2.1, 1.0 + dz), M("#4f9a4a", "paint"), squash=(1, 1, 1.2), name="leaf")
box((0.5, 0.5, 0.06), O + V(-3.1, 0.2, 0.45), M("#6d8fb8", "paint"), bevel=0.03, name="chair_seat")
box((0.5, 0.06, 0.5), O + V(-3.1, 0.43, 0.48), M("#6d8fb8", "paint"), bevel=0.03, name="chair_back")
for sx in (-0.2, 0.2):
    for sy in (-0.2, 0.2):
        cyl(0.02, 0.45, O + V(-3.1 + sx, 0.2 + sy, 0), M("#9aa1ab", "metal"), name="chair_leg")

# lights (key the energy down for the night shots)
L1 = light("AREA", O + V(-0.6, 0.4, 3.15), energy=170, color=(1.0, 0.98, 0.95), radius=2.6, reach=14)
L2 = light("AREA", O + V(1.8, 0.8, 3.15), energy=140, color=(1.0, 0.98, 0.95), radius=2.4, reach=14)
L3 = light("AREA", O + V(WX, 2.0, WZ + 0.7), energy=50, color=(0.85, 0.93, 1.0), radius=1.6, reach=8, rot=(-90, 0, 0))
LN = light("POINT", O + V(-1.95, 1.0, 1.4), energy=0, color=(0.5, 1.0, 0.7), radius=0.2, reach=4)
for L, day, night in ((L1, 170, 14), (L2, 140, 10), (L3, 50, 18), (LN, 0, 25)):
    for f_, v_ in ((1, day), (fr(36.35), day), (fr(36.4), night), (fr(43.95), night), (fr(44.0), day)):
        L.data.energy = v_; L.data.keyframe_insert("energy", frame=f_)

BED_C = O + V(-0.2, 0.95, 0)
bed, TOP = make_bed(BED_C)
key_move(bed, 19.0, 20.2, rot=(0, -6, 0))          # head end drops 6 degrees

# falling money (0-5.3 s)
rr = rnd(5)
BILL, BILL2 = M("#3f9a4c", "paint"), M("#cfe8c8", "paint")
for i in range(30):
    x0, y0 = rr.uniform(-1.9, 0.9), rr.uniform(-0.3, 1.3)
    b = group([box((0.2, 0.095, 0.004), O + V(x0, y0, 0), BILL, bevel=0.0, name="bill"),
               box((0.05, 0.05, 0.006), O + V(x0, y0, 0), BILL2, bevel=0.0, name="bill_mark")], "bill", at=O + V(x0, y0, 0))
    ph = rr.uniform(0, 1)
    z_at = lambda t: 2.8 - ((t / 4.2 + ph) % 1.0) * 2.0
    for t_ in (0.0, 1.0, 2.0, 3.0, 4.0, 5.2):
        b.location = O + V(x0 + 0.15 * math.sin(t_ * 2 + i), y0, z_at(t_)); b.keyframe_insert("location", frame=fr(t_))
        b.rotation_euler = (math.radians(30 * math.sin(t_ * 3 + i)), math.radians(40 * math.cos(t_ * 2.4 + i)), math.radians(i * 40 + t_ * 70))
        b.keyframe_insert("rotation_euler", frame=fr(t_))
    show_at(b, None, 5.3)

# people
rel = char("relawan", BED_C + V(-0.12, 0, TOP + 0.2), face=1, expr="grin", shadow=False)
lie(rel, BED_C, TOP, t_tilt=(19.0, 20.2), deg=6.0)
rel.expr(0.0, "happy").expr(0.6, "grin").gesture(3.8, 5.2, "raise").expr(4.2, "laugh").expr(5.3, "happy").expr(19.7, "worried").expr(36.4, "dizzy")
ilm = char("ilmuwan", O + V(2.75, 1.35, 0), face=-1, expr="smug")
ilm.expr(0.0, "happy").gesture(5.3, 6.8, "point").expr(5.35, "determined").expr(7.0, "happy").gesture(9.1, 10.4, "raise").expr(9.1, "smug").expr(15.0, "neutral")

# ================================================================= SPACE
O = SPACE
stars = MeshBuilder("stars")
rr = rnd(9)
for i in range(700):
    a, e = rr.uniform(-1.6, 1.6), rr.uniform(-0.6, 1.25)
    d = V(math.sin(a) * math.cos(e), math.cos(a) * math.cos(e), math.sin(e))
    stars.ball(tuple(d * 380), rr.uniform(0.35, 1.0), "#ffffff", sub=1)
st = stars.done(_attr_mat(emit=4.0), at=O)
st.visible_shadow = False
EARTH_C, ER = O + V(8, 70, -82), 75.0
ball(ER, EARTH_C, M("#2a63b8", "paint", var=0.05), seg=96, name="earth")
rr = rnd(4)
for i in range(22):           # continents: green caps pushed through the ocean surface, white cloud caps above them
    a, e = rr.uniform(-1.2, 0.9), rr.uniform(0.15, 1.2)
    d = V(math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e)).normalized()
    r_ = rr.uniform(10, 22)
    ball(r_, EARTH_C + d * (ER - r_ + rr.uniform(0.25, 0.6)), M("#4f9e4a", "paint"), seg=40, name="land")
ball(ER + 2.5, EARTH_C, M("#8cc4ff", "glow", emit=0.35, alpha=0.18), seg=96, name="atmosphere")

stn = MeshBuilder("station")
for k, (x, r, l) in enumerate(((0, 0.9, 4.0), (4.3, 0.75, 3.0), (-4.0, 0.7, 2.6))):
    stn.cyl((x, 0, 0), r, l, "#e9ecef" if k != 1 else "#d7dbe0", seg=20, axis="X")
    stn.cyl((x - l / 2, 0, 0), r * 1.06, 0.12, "#9aa1ab", seg=20, axis="X"); stn.cyl((x + l / 2, 0, 0), r * 1.06, 0.12, "#9aa1ab", seg=20, axis="X")
stn.box((0, 0, 0), (16.0, 0.3, 0.3), "#b8bec7")
for sx in (-7.0, -5.0, 5.0, 7.0):
    for sz in (1.0, -1.0):
        stn.box((sx, 0, sz * 2.2), (1.8, 0.06, 3.6), "#22345e")
        for k in range(5):
            stn.box((sx, -0.04, sz * 2.2 - 1.5 + k * 0.75), (1.82, 0.02, 0.04), "#8aa0c8")
stn.done(_attr_mat(rough=0.45, bump=0.05, noise=0.05), at=O + V(-1.5, 14.0, 4.2), rot=-0.18)

astro = char("astronot", O + V(-0.2, 0.0, 1.0), face=1, expr="happy", shadow=False)
astro.bounce(0.0, 76.0, amp=0.12, hz=0.35)
astro.flip.rotation_euler = (0, math.radians(-14), 0); astro.flip.keyframe_insert("rotation_euler", frame=1)
astro.gesture(50.0, 54.0, "wave").expr(51.5, "grin")
SBED = O + V(1.7, 0.6, 0.4)
sbed, STOP = make_bed(SBED, legs=False)
sbed.rotation_euler = (math.radians(4), math.radians(8), 0)
rel_s = char("relawan", SBED + V(-0.12, 0, STOP + 0.2), face=1, expr="happy", shadow=False)
lie(rel_s, SBED, STOP)
rel_s.gesture(50.5, 54.0, "raise")

# ================================================================= MARS
O = MARS
terrain(O, size=(240, 240), color="#c4693c", kind="sand", hills=0.25, seed=3)
rr = rnd(12)
for i in range(30):
    a, d = rr.uniform(-2.6, 0.6), rr.uniform(2.5, 30)
    rock(O + V(math.cos(a) * d, abs(math.sin(a)) * d + 1.0, 0), size=rr.uniform(0.25, 1.2), seed=i, color="#8e4a2c")
for i, (x, y, r, h) in enumerate(((-60, 120, 45, 26), (20, 150, 60, 34), (85, 110, 40, 20), (-20, 95, 25, 10))):
    cyl(r, h, O + V(x, y, -1), M("#b25a35", "sand"), r2=r * 0.25, seg=40, name="hill")
ball(3.2, O + V(-4.5, 9.0, -0.2), M("#e7edf2", "metal", rough=0.3), squash=(1, 1, 0.62), name="dome")
cyl(3.35, 0.35, O + V(-4.5, 9.0, -0.1), M("#9aa1ab", "metal"), name="dome_ring")
RK = O + V(4.2, 12.0, 0)
cyl(0.85, 5.2, RK + V(0, 0, 0.6), M("#eef0f2", "paint"), name="rocket")
cyl(0.85, 1.6, RK + V(0, 0, 5.8), M(RED, "paint"), r2=0.0, name="rocket_nose")
ball(0.32, RK + V(0, -0.8, 4.4), M("#7fc4ff", "glow", emit=0.6), squash=(1, 0.3, 1), name="porthole")
for a in (0, 120, 240):
    ra = math.radians(a)
    box((1.0, 0.1, 1.3), RK + V(math.cos(ra) * 0.95, math.sin(ra) * 0.95, 0.0), M(RED, "paint"), rot=(0, 0, a), name="fin")
astro_m = char("astronot", O + V(-1.3, 0.2, 0), face=1, expr="happy")
astro_m.walk(69.1, 70.4, O + V(-0.2, 0.0, 0)).expr(69.9, "grin").gesture(69.95, 71.0, "wave")

# ================================================================= the six still shots (hard cuts, no creep)
HEAD = BED_C + V(-0.7, 0, TOP + 0.27)          # the lying volunteer's face
SCR = O_LAB_SCREEN = LAB + V(SX, 2.31, SZ)
# 0-10.3 s: the opening, shot for shot like the three.js cut (hard cuts, the camera always moving)
Cam(0.0, 1.7, HEAD, yaw=8, dist=1.75, pitch=14, lens=21, screen=(0.5, 0.6), look="lab", into="cut", creep=None, name="hook").push(0.3, dur=1.6)
Cam(1.7, 3.7, LAB + V(0.2, 0.9, 1.1), yaw=24, dist=4.7, pitch=13, lens=16, look="lab", into="cut", creep=None, name="rain").arc(-10, dur=1.9)
Cam(3.7, 5.35, BED_C + V(-0.35, 0, TOP + 0.35), yaw=-28, dist=2.0, pitch=-3, lens=18, screen=(0.5, 0.55), look="lab", into="cut", creep=None, name="cheer").push(0.25, dur=1.6)
Cam(5.35, 6.6, ilm, size="mcu", height="eye", yaw=-22, look="lab", into="cut", creep=None, name="serious").push(0.2, dur=1.2)
Cam(6.6, 9.0, SCR, yaw=0, dist=2.15, pitch=0, lens=20, screen=(0.5, 0.5), look="lab", into="cut", creep=None, name="poster").push(0.3, dur=2.3)
Cam(9.0, 10.3, ilm, size="mcu", height="eye", yaw=16, look="lab", into="cut", creep=None, name="rule").push(0.2, dur=1.3)
Cam(10.3, 15.0, ilm, size="medium", height="eye", yaw=6, dist=2.4, screen=(0.66, 0.45), look="lab", into="cut", creep=None, name="scientist")
Cam(15.0, 30.0, LAB + V(0.55, 0.9, 1.0), yaw=8, dist=4.6, pitch=12, lens=16, look="lab", into="cut", creep=None, name="tilt")
Cam(30.0, 49.0, BED_C + V(-0.5, 0, TOP + 0.25), yaw=-8, dist=1.7, pitch=10, lens=20, look="lab_night", into="cut", creep=None, name="night")
Cam(49.0, 69.0, SPACE + V(0.3, 0.2, 1.5), yaw=-10, dist=4.6, pitch=6, lens=17, look="space", into="cut", creep=None, name="space")
Cam(69.0, 76.74, MARS + V(-0.1, 0.5, 1.3), yaw=-8, dist=4.0, pitch=4, lens=16, look="mars", into="cut", creep=None, name="mars")

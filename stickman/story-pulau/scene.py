# Digaji Rp 1,6 Miliar Cuma Jaga Pulau? (endL, Kerja Aneh Digaji Mahal #2), Blender version.
# No voice here: sound and captions are added on the laptop.
# Sets: ISLAND at the origin (sand top z = 0.35, shore y = -4 at x = 0, sea z = 0, jetty, villa on stilts, sign, table)
#       UNDERWATER at x = -60 (sand floor, coral, fish, a tiny glowing jellyfish)
#       OFFICE at x = 60 (Bayu's desk with the job ad, whiteboard with the bar chart)
#       WALL at x = -120 (a dark hall: the wall of 34,000 application videos, the news wall in front of it)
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

LOOKS["island"] = dict(LOOKS["story_day"], sat=1.04, char=(1.0, 0.99, 0.96))
LOOKS["gold"] = dict(LOOKS["story_gold"])
LOOKS["under"] = dict(LOOKS["story_room"], zen=(0.05, 0.32, 0.5), hor=(0.08, 0.42, 0.6), gnd=(0.1, 0.3, 0.4), world=0.8,
                      haze=(0.2, 0.5, 0.7), sat=1.05, char=(0.82, 0.96, 1.08))
LOOKS["office"] = dict(LOOKS["story_room"], zen=(0.55, 0.55, 0.52), hor=(0.6, 0.58, 0.54), world=0.55, sat=1.05, char=(1.0, 0.98, 0.95))
LOOKS["hall"] = dict(LOOKS["story_night"], world=0.6, char=(0.9, 0.92, 1.0))

END = bpy.context.scene.frame_end
INK = "#1b1f2a"
SZ = 0.35
T = lambda f: (f - 1) / FPS


def img_plane(path, w, h, at, name, strength=1.0, rot=(90, 0, 0)):
    """an upright picture that glows by itself (screens, walls of videos); faces -Y"""
    ob = plane((w, h), at, M("#ffffff", "paint"), rot=rot, name=name)
    me = ob.data
    if not me.uv_layers:
        uv = me.uv_layers.new(name="UVMap")
    uv = me.uv_layers.active
    for poly in me.polygons:
        for li in poly.loop_indices:
            co = me.vertices[me.loops[li].vertex_index].co
            uv.data[li].uv = (co.x / w + 0.5, co.y / h + 0.5)
    mat = bpy.data.materials.new(name); mat.use_nodes = True
    N, L = mat.node_tree.nodes, mat.node_tree.links
    for n in list(N): N.remove(n)
    tx = N.new("ShaderNodeTexImage"); tx.image = bpy.data.images.load(path, check_existing=True)
    em = N.new("ShaderNodeEmission"); em.inputs["Strength"].default_value = strength
    out = N.new("ShaderNodeOutputMaterial")
    L.new(tx.outputs["Color"], em.inputs["Color"]); L.new(em.outputs["Emission"], out.inputs["Surface"])
    me.materials.clear(); me.materials.append(mat)
    return ob


def palm(x, y, z, h=5.5, lean=(0.6, -0.3), seed=0):
    """curved trunk + drooping fronds + coconuts"""
    r = rnd(seed)
    lx, ly = lean
    pts = [(x + lx * (k / 6) ** 2 * h * 0.3, y + ly * (k / 6) ** 2 * h * 0.3, z + h * k / 6) for k in range(7)]
    parts = [tube(pts, 0.13, M("#8a6440", "wood", scale=0.4), seg=10, name="palm_trunk")]
    tx, ty, tz = pts[-1]
    for i in range(9):
        a = i / 9 * 6.283 + r.uniform(-0.2, 0.2); L_ = h * r.uniform(0.38, 0.46); tilt = r.uniform(25, 45)
        cx = tx + math.cos(a) * L_ * 0.45; cy = ty + math.sin(a) * L_ * 0.45; cz = tz - L_ * 0.45 * math.sin(math.radians(tilt)) + 0.1
        fr_ = ball(L_ * 0.5, (cx, cy, cz), M(r.choice(["#3f9a4a", "#4fae52", "#35843f"]), "paint", var=0.2), squash=(1.0, 0.26, 0.05), seg=16, name="frond")
        fr_.rotation_euler = (0, math.radians(tilt), a); parts.append(fr_)
    for k in range(3):
        a = k * 2.1
        parts.append(ball(0.12, (tx + math.cos(a) * 0.16, ty + math.sin(a) * 0.16, tz - 0.12), M("#6b4a25", "paint"), name="coconut"))
    return group(parts, "palm")


# ================================================================= ISLAND (origin)
water((0, 300, 0), size=(1400, 1400), color="#1aa6c2")
cyl(18.5, 0.01, (0, 9, 0.004), M("#5fe0d0", "glow", emit=0.28, alpha=0.55), seg=64, name="lagoon")
cyl(14.6, 0.01, (0, 9, 0.006), M("#9af0e0", "glow", emit=0.3, alpha=0.45), seg=64, name="shallows")
cyl(13.0, 0.5, (0, 9, -0.15), M("#f0dba0", "sand"), seg=72, bevel=0.2, name="island")
ball(9.5, (0, 15, SZ - 0.2), M("#e9d394", "sand"), squash=(1.0, 0.8, 0.14), seg=32, name="dune")
ball(7.0, (0, 17, 0.6), M("#4f9a4a", "paint", var=0.2), squash=(1.0, 0.7, 0.35), seg=24, noise=0.08, name="jungle")
for k, (px, py, ph, lean) in enumerate(((-8.2, -0.5, 6.0, (0.7, -0.4)), (-4.2, 1.8, 5.2, (-0.5, -0.5)), (2.3, 2.6, 6.4, (0.4, -0.6)),
                                        (7.2, 0.2, 5.4, (-0.6, -0.5)), (9.6, 4.5, 6.2, (0.6, 0.0)), (-9.8, 5.0, 5.6, (-0.6, 0.0)),
                                        (0.4, 8.0, 7.0, (0.2, 0.3)), (-4.6, 10.0, 6.2, (-0.3, 0.3)), (5.0, 9.5, 6.6, (0.3, 0.3)),
                                        (-1.8, -0.2, 4.6, (-0.8, -0.6)))):
    palm(px, py, SZ, h=ph, lean=lean, seed=k + 3)
for k in range(14):
    a = k * 0.45 + 0.3
    ball(0.55, (math.cos(a) * 11.0, 9 + math.sin(a) * 11.0 * 0.9, SZ + 0.1), M("#5aa84f", "paint", var=0.25), squash=(1.2, 1.0, 0.7), noise=0.1, name="bush")
# rocks in the shallows
for (rx, ry, rs) in ((-11.5, -1.5, 0.9), (-10.6, -2.6, 0.5), (11.8, 2.0, 0.8), (12.4, 0.8, 0.45)):
    ball(rs, (rx, ry, 0.05), M("#8a8478", "rock"), squash=(1.2, 1.0, 0.7), noise=0.15, name="rock")

# the sign: QUEENSLAND, AUSTRALIA / 2009
SIGN = V(-2.6, -2.2, SZ)
cyl(0.07, 2.6, SIGN + V(0, 0.12, 0), M("#7a5233", "wood"), name="sign_post")
box((1.9, 0.08, 0.42), SIGN + V(0.25, 0, 2.05), M("#c9935a", "wood"), bevel=0.02, name="sign_a")
box((1.7, 0.08, 0.42), SIGN + V(-0.2, 0, 1.5), M("#b8834e", "wood"), bevel=0.02, name="sign_b")
box((0.9, 0.08, 0.36), SIGN + V(0.1, 0, 1.0), M("#f5c331", "paint"), bevel=0.02, name="sign_c")
text3d("QUEENSLAND", SIGN + V(0.25, -0.05, 2.26), size=0.24, mat=M("#ffffff", "paint"), depth=0.01)
text3d("AUSTRALIA", SIGN + V(-0.2, -0.05, 1.71), size=0.24, mat=M("#ffffff", "paint"), depth=0.01)
text3d("2009", SIGN + V(0.1, -0.05, 1.18), size=0.24, mat=M(INK, "paint"), depth=0.01)

# beach table with a laptop (blog), beach chair + umbrella
TBL = V(3.6, -1.6, SZ)
box((1.3, 0.75, 0.05), TBL + V(0, 0, 0.74), M("#e8e2d4", "wood"), bevel=0.01, name="table")
for sx in (-0.58, 0.58):
    for sy in (-0.3, 0.3):
        cyl(0.03, 0.74, TBL + V(sx, sy, 0), M("#e8e2d4", "wood"), name="table_leg")
box((0.5, 0.34, 0.03), TBL + V(-0.05, 0.05, 0.79), M("#b8bec8", "metal"), bevel=0.01, name="laptop_base")
lid = box((0.5, 0.03, 0.34), TBL + V(-0.05, 0.24, 0.8), M("#b8bec8", "metal"), bevel=0.01, rot=(-14, 0, 0), name="laptop_lid")
ball(0.03, TBL + V(-0.05, 0.2, 0.98), M("#ffffff", "glow", emit=0.6), name="laptop_logo")
cyl(0.05, 0.14, TBL + V(0.4, -0.15, 0.77), M("#f5c331", "paint"), name="drink")
CH = V(5.6, -2.0, SZ)
box((0.7, 1.5, 0.06), CH + V(0, 0, 0.3), M("#2f6fd0", "stripes", color2="#ffffff", scale=0.2), bevel=0.02, rot=(18, 0, 0), name="chair")
for sx in (-0.3, 0.3):
    box((0.05, 1.3, 0.05), CH + V(sx, 0, 0.12), M("#e8e2d4", "wood"), bevel=0.0, name="chair_frame")
cyl(0.03, 2.4, CH + V(0.9, 0.5, 0), M("#e8e2d4", "wood"), name="umbrella_pole")
cone(1.3, 0.55, CH + V(0.9, 0.5, 2.05), M("#e0393a", "stripes", color2="#ffffff", scale=0.3), seg=12, name="umbrella")

# the jetty with a boat, and the villa on stilts
J = V(-6.0, -6.5, 0)
box((1.6, 8.0, 0.1), J + V(0, 0, 0.52), M("#a0764e", "planks", scale=0.3), bevel=0.01, name="jetty")
for k in range(5):
    for sx in (-0.7, 0.7):
        cyl(0.08, 1.4, J + V(sx, -3.8 + k * 1.9, -0.8), M("#6b4a30", "wood"), name="jetty_post")
boat = group([box((1.2, 3.2, 0.5), J + V(-1.7, -2.5, -0.05), M("#f4f6f8", "paint"), bevel=0.15, name="boat_hull"),
              box((1.25, 3.25, 0.12), J + V(-1.7, -2.5, 0.35), M("#2f6fd0", "paint"), bevel=0.04, name="boat_rim"),
              box((0.9, 0.9, 0.6), J + V(-1.7, -2.2, 0.45), M("#ffffff", "paint"), bevel=0.06, name="boat_cabin")], "boat")
VL = V(7.2, -8.0, 0)
box((4.6, 3.6, 0.15), VL + V(0, 0, 1.15), M("#a0764e", "planks", scale=0.3), bevel=0.02, name="villa_deck")
for sx in (-2.1, 0, 2.1):
    for sy in (-1.6, 0, 1.6):
        cyl(0.1, 2.2, VL + V(sx, sy, -1.0), M("#6b4a30", "wood"), name="stilt")
box((3.0, 1.6, 1.9), VL + V(0, 1.0, 1.3), M("#f3e6cc", "planks", scale=0.25), bevel=0.03, name="villa_hut")
box((0.8, 0.05, 1.4), VL + V(-0.5, 0.18, 1.3), M("#6b4a30", "wood"), bevel=0.01, name="villa_door")
plane((0.8, 0.6), VL + V(0.8, 0.17, 2.1), M("#a9d6ff", "glow", emit=0.4), rot=(90, 0, 0), name="villa_window")
roof = cone(2.6, 1.6, VL + V(0, 1.0, 3.2), M("#c9a25a", "paint", var=0.25), seg=4, name="villa_roof")
roof.rotation_euler = (0, 0, math.radians(45)); roof.scale = (1.0, 0.75, 1.0)
box((1.2, 6.2, 0.1), VL + V(0, 3.9, 0.95), M("#a0764e", "planks", scale=0.3), bevel=0.01, name="villa_walk")
for (bx, by) in ((-2.25, -1.75), (2.25, -1.75), (-2.25, 1.75), (2.25, 1.75)):
    cyl(0.04, 0.6, VL + V(bx, by, 1.3), M("#6b4a30", "wood"), name="rail_post")
for x0, x1, y0 in ((-2.25, 2.25, -1.75),):
    box((4.5, 0.05, 0.05), VL + V(0, y0, 1.85), M("#6b4a30", "wood"), bevel=0, name="rail")

# far islands, clouds, a sailboat
for (fx, fy, fs) in ((-46, 70, 9), (60, 95, 12), (110, 40, 8), (-110, 30, 7)):
    ball(fs, (fx, fy, -fs * 0.55), M("#e9d394", "sand"), squash=(1.0, 0.8, 0.7), seg=24, name="far_island")
    ball(fs * 0.7, (fx, fy + 1, fs * 0.05), M("#4f9a4a", "paint"), squash=(1.0, 0.8, 0.45), seg=20, name="far_jungle")
clouds((0, 20, 0), n=16, radius=120, height=(22, 40), seed=5)

# floating words on the island
hook_txt = text3d("Rp 1,6 MILIAR", V(0.5, -2.6, 3.35), size=0.62, mat=M("#ffd24a", "glow", emit=2.2), depth=0.12)
pop_in(hook_txt, 0.55, dur=0.4); show_at(hook_txt, None, 4.3)
six = text3d("6 BULAN", V(0.5, -2.6, 3.0), size=0.6, mat=M("#ffffff", "glow", emit=2.0), depth=0.1)
six.scale = (1, 1, 1); pop_in(six, 9.75, dur=0.35); show_at(six, 9.5, 11.3)
win = text3d("PEMENANG!", V(-6.0, -8.6, 3.0), size=0.6, mat=M("#ffd24a", "glow", emit=2.2), depth=0.06)
pop_in(win, 39.7, dur=0.35); show_at(win, 39.4, 42.2)
# the press: a camera on a tripod
TP = V(-1.6, -3.3, SZ)
tparts = [cyl(0.025, 1.45, TP + V(math.cos(a) * 0.25, math.sin(a) * 0.25, 0), M("#2b2f3a", "metal"), rot=(math.degrees(-math.sin(a) * 0.17), math.degrees(math.cos(a) * 0.17), 0), name="tripod_leg") for a in (0.5, 2.6, 4.7)]
tparts += [box((0.32, 0.5, 0.28), TP + V(0, 0, 1.4), M("#2b2f3a", "paint"), bevel=0.03, name="tv_camera"),
           cyl(0.09, 0.22, TP + V(0, 0.3, 1.54), M("#1a1c22", "paint"), axis="Y", name="tv_lens"),
           ball(0.03, TP + V(0.12, -0.1, 1.72), M("#ff3b3b", "glow", emit=3.0), name="tally")]
press = group(tparts, "press", at=TP); press.rotation_euler = (0, 0, math.radians(-20)); show_at(press, 45.2, 47.9)

# ================================================================= UNDERWATER (x = -60)
UX = -60.0
UV_ = V(UX, 0, -40.0)          # deep under the sea plane
plane((90, 90), UV_ + V(0, 0, 0), M("#e2cf98", "sand"), name="sea_floor")
for k in range(9):
    a = k * 0.7
    ball(rnd(k).uniform(2, 4), UV_ + V(math.cos(a) * 9, 6 + math.sin(a) * 7, -1.2), M("#d8c48c", "sand"), squash=(1.4, 1.0, 0.4), name="sand_mound")
cyl(34, 26, UV_ + V(0, 0, -1), M("#1f7fae", "glow", emit=0.55), seg=48, name="deep_blue")
plane((80, 80), UV_ + V(0, 0, 9.0), M("#aef0ff", "glow", emit=1.4, alpha=0.75), name="surface")
coral = MeshBuilder("coral")
CC = ["#ff7a8a", "#ff9e4a", "#c77dff", "#ffd24a", "#ff5fa2", "#5fe0c0"]
rr = rnd(9)
for k in range(46):
    a = rr.uniform(0, 6.28); d = rr.uniform(2.4, 11)
    cx_, cy_ = math.cos(a) * d, 2.5 + math.sin(a) * d
    if cy_ < 0.5 and abs(cx_) < 5.0: continue            # keep the camera side clear
    col = rr.choice(CC)
    for j in range(rr.randint(3, 6)):
        coral.ball((cx_ + rr.uniform(-0.4, 0.4), cy_ + rr.uniform(-0.4, 0.4), rr.uniform(0.1, 0.8)), rr.uniform(0.15, 0.38), col, sub=3, squash=(1, 1, rr.uniform(0.8, 1.6)))
    for j in range(rr.randint(0, 3)):
        coral.cyl((cx_ + rr.uniform(-0.5, 0.5), cy_ + rr.uniform(-0.5, 0.5), 0.0), 0.06, rr.uniform(0.6, 1.4), col)
for k in range(30):                                                       # seaweed
    a = rr.uniform(0, 6.28); d = rr.uniform(3, 12)
    cx_, cy_ = math.cos(a) * d, 3 + math.sin(a) * d
    if cy_ < 0.5 and abs(cx_) < 5.0: continue
    for j in range(3):
        coral.cyl((cx_ + j * 0.12, cy_, 0.0), 0.035, rr.uniform(1.2, 2.6), "#3aa86a")
coral.done(_attr_mat(rough=0.5, bump=0.05, noise=0.1, emit=0.08), at=(0, 0, 0)).location = UV_
for (lx, ly) in ((-3, 2), (2, 4), (5, -1), (-6, 6)):
    light_shaft(UV_ + V(lx, ly, 9.0), UV_ + V(lx + 1.5, ly + 1, 0.0), w=1.2, w2=2.2, color=(0.7, 0.95, 1.0), strength=0.25)
light("AREA", UV_ + V(0, 0, 8.0), energy=900, color=(0.75, 0.92, 1.0), radius=10, reach=30)
light("POINT", UV_ + V(-1.5, -3.0, 2.5), energy=120, color=(0.8, 0.95, 1.0), radius=0.5, reach=8)


def school(name, center, n, col, seed, path, t0, t1):
    """a little school of fish (one merged object) swimming along a straight line"""
    mb = MeshBuilder(name); r = rnd(seed)
    for k in range(n):
        c = (r.uniform(-0.7, 0.7), r.uniform(-0.5, 0.5), r.uniform(-0.4, 0.4)); s = r.uniform(0.1, 0.16)
        mb.ball(c, s, col, squash=(1.0, 0.35, 0.6))
        mb.box((c[0] - s * 1.05, c[1], c[2]), (s * 0.45, s * 0.08, s * 0.8), col)
        mb.ball((c[0] + s * 0.55, c[1] - s * 0.3, c[2] + s * 0.15), s * 0.12, "#1b1f2a")
    ob = mb.done(_attr_mat(rough=0.4, bump=0.0, noise=0.05, emit=0.15), at=center)
    ob.rotation_euler = (0, 0, math.atan2(path[1], path[0]))
    ob.keyframe_insert("location", frame=1)
    key_move(ob, t0, t1, to=V(center) + V(path), kind="linear")
    return ob


school("fish_a", UV_ + V(-6, 3.0, 2.6), 9, "#ffd24a", 1, (12, 0, 0), 0.0, 91.9)
school("fish_b", UV_ + V(6, 5.0, 3.4), 7, "#4ab8ff", 2, (-12, 0, 0), 0.0, 91.9)
school("fish_c", UV_ + V(-4, 1.5, 1.1), 6, "#ff7a3a", 3, (8, 1, 0), 40.0, 60.0)
# the jellyfish: tiny (a few centimetres), glowing pink, drifts towards him and stings his hand
jparts = [ball(0.045, UV_ + V(0, 0, 0), M("#ff9ee6", "glow", emit=0.9, alpha=0.55), squash=(1, 1, 0.75), name="jelly_bell")]
for k in range(6):
    a = k / 6 * 6.28
    jparts.append(cyl(0.0012, 0.32, UV_ + V(math.cos(a) * 0.025, math.sin(a) * 0.025, -0.33), M("#ff9ee6", "glow", emit=0.6, alpha=0.4), seg=6, name="jelly_tentacle"))
jparts.append(light("POINT", UV_ + V(0, 0, 0.02), energy=1.5, color=(1.0, 0.55, 0.9), radius=0.05, reach=1.0))
jelly = group(jparts, "jelly", at=UV_)
J0, J1 = UV_ + V(2.6, 3.0, 2.9), UV_ + V(0.62, -0.32, 2.42)
jelly.location = J0; jelly.keyframe_insert("location", frame=1)
key_move(jelly, 47.9, 53.3, to=J1, kind="out")
for k in range(12):                       # pulsing bell
    t_ = 53.3 + k * 0.45
    jelly.scale = (1, 1, 1); jelly.keyframe_insert("scale", frame=fr(t_)); jelly.scale = (1.15, 1.15, 0.85); jelly.keyframe_insert("scale", frame=fr(t_ + 0.22))
show_at(jelly, 47.9, 58.6)
zap = light("POINT", UV_ + V(0.55, -0.4, 2.4), energy=0, color=(1.0, 0.2, 0.3), radius=0.2, reach=4, name="zap")
for t_, e in ((53.3, 0), (53.4, 400), (53.7, 60), (53.9, 300), (54.4, 0)):
    zap.data.energy = e; zap.data.keyframe_insert("energy", frame=fr(t_))

# ================================================================= OFFICE (x = 60)
OX = 2000.0
OF = V(OX, 0, 0)
ot = MeshBuilder("office_floor")
for i in range(14):
    for j in range(11):
        ot.box((-4.2 + i * 0.6 + 0.3, -2.4 + j * 0.6 + 0.3, 0.01), (0.585, 0.585, 0.02), "#c9b79c" if (i + j) % 2 else "#bfae93")
ot.done(_attr_mat(rough=0.6, bump=0.05, noise=0.06), at=OF)
OW = M("#e9e2d2", "paint", var=0.03)
box((8.4, 0.2, 3.0), OF + V(0, 4.0, 0), OW, bevel=0, name="o_back")
box((0.2, 6.8, 3.0), OF + V(-4.1, 0.8, 0), OW, bevel=0, name="o_left")
box((0.2, 6.8, 3.0), OF + V(4.1, 0.8, 0), OW, bevel=0, name="o_right")
box((8.4, 6.8, 0.12), OF + V(0, 0.8, 3.0), M("#f3f1ec", "paint"), bevel=0, name="o_ceiling")
box((8.4, 0.24, 0.1), OF + V(0, 3.88, 0.0), M("#7a5a3e", "wood"), bevel=0, name="o_skirting")
plane((2.2, 1.4), OF + V(-1.6, 3.89, 1.75), M("#a9d6ff", "glow", emit=0.8), rot=(90, 0, 0), name="o_glass")
for k in range(4):
    box((0.4 + k % 2 * 0.2, 0.02, 0.5 + k * 0.17), OF + V(-2.4 + k * 0.5, 3.885, 1.05), M("#7d93b0", "glow", emit=0.35), bevel=0, name="city")
for dx, dz, w, h in ((0, 0, 2.36, 0.08), (0, 1.48, 2.36, 0.08), (-1.14, 0, 0.08, 1.56), (1.14, 0, 0.08, 1.56), (0, 0, 0.05, 1.5)):
    box((w, 0.08, h), OF + V(-1.6 + dx, 3.86, 1.03 + dz), M("#f6f6f6", "paint"), bevel=0.01, name="o_frame")
box((2.3, 0.05, 1.35), OF + V(2.3, 3.87, 0.95), M("#fbfbfb", "paint"), bevel=0.02, name="whiteboard")
box((2.4, 0.08, 0.04), OF + V(2.3, 3.84, 0.86), M("#9aa1ab", "metal"), bevel=0.01, name="wb_tray")
for img_, a_, b_ in (("board_a", 60.7, 66.4), ("board_b", 66.4, 69.7), ("board_c", 69.7, None)):
    pg = _cutout(os.path.join(STORY, "screens", img_ + ".png"), (2.1, 1.4), (1.05, 0.7), "page_" + img_)
    pg.location = OF + V(2.3, 3.835, 1.62); show_at(pg, a_, b_)
box((0.06, 1.0, 2.15), OF + V(-3.98, 0.3, 0), M("#8a5a34", "wood"), bevel=0.02, name="o_door")
ball(0.05, OF + V(-3.94, -0.05, 1.05), M("#d9b44a", "metal"), name="knob")
# Bayu's desk (left) with the big monitor showing the job ad; Rina's desk (right)
BD = OF + V(-2.3, 2.6, 0)
box((1.6, 0.8, 0.06), BD + V(0, 0, 0.74), M("#b98a5a", "wood"), bevel=0.02, name="desk_top")
for sx in (-0.72, 0.72):
    box((0.06, 0.7, 0.74), BD + V(sx, 0, 0), M("#6b4a30", "wood"), bevel=0.01, name="desk_leg")
box((1.0, 0.05, 0.66), BD + V(0.25, 0.15, 0.95), M("#1e232c", "paint"), bevel=0.02, name="monitor")
img_plane(os.path.join(STORY, "screens", "ad.jpg"), 0.94, 0.5875, BD + V(0.25, 0.12, 1.28), "ad_screen", strength=1.1)
box((0.1, 0.1, 0.2), BD + V(0.25, 0.2, 0.8), M("#1e232c", "paint"), bevel=0.01, name="stand")
cyl(0.05, 0.1, BD + V(-0.55, -0.1, 0.8), M("#ffffff", "paint"), name="mug")
RD = OF + V(-0.1, 2.5, 0)
box((1.6, 0.8, 0.06), RD + V(0, 0, 0.74), M("#b98a5a", "wood"), bevel=0.02, name="desk_top")
for sx in (-0.72, 0.72):
    box((0.06, 0.7, 0.74), RD + V(sx, 0, 0), M("#6b4a30", "wood"), bevel=0.01, name="desk_leg")
box((0.6, 0.05, 0.38), RD + V(0.25, 0.2, 0.95), M("#1e232c", "paint"), bevel=0.02, name="monitor")
plane((0.54, 0.32), RD + V(0.25, 0.17, 1.14), M("#7fb0e8", "glow", emit=0.6), rot=(90, 0, 0), name="screen")
box((0.08, 0.08, 0.18), RD + V(0.25, 0.2, 0.8), M("#1e232c", "paint"), bevel=0.01, name="stand")
cyl(0.2, 0.35, OF + V(3.5, 3.4, 0), M("#c96f3c", "paint"), r2=0.24, name="pot")
for dx, dz, r in ((0, 0.55, 0.28), (-0.15, 0.45, 0.2), (0.16, 0.48, 0.2), (0.03, 0.78, 0.18)):
    ball(r, OF + V(3.5 + dx, 3.4, 0.35 + dz), M("#4f9a4a", "paint"), squash=(1, 1, 1.2), name="leaf")
cyl(0.24, 0.04, OF + V(0.0, 3.86, 2.3), M("#ffffff", "paint"), axis="Y", name="clock")
plane((0.6, 0.8), OF + V(-3.98, 2.2, 1.6), M("#2fa3a8", "paint"), rot=(90, 0, 90), name="poster")
text3d("LIBURAN?", OF + V(-3.96, 2.2, 1.6), size=0.1, mat=M("#ffffff", "paint"), depth=0.002, rot=(90, 0, 90))
light("AREA", OF + V(-1.2, 1.0, 2.85), energy=170, color=(1.0, 0.97, 0.92), radius=2.4, reach=10)
light("AREA", OF + V(1.8, 1.4, 2.85), energy=150, color=(1.0, 0.97, 0.92), radius=2.4, reach=10)
light("AREA", OF + V(-1.6, 3.6, 1.8), energy=40, color=(0.85, 0.93, 1.0), radius=1.6, reach=6, rot=(-90, 0, 0))
# the bar chart in front of the whiteboard: cost (tiny) vs publicity value (through the ceiling)
BZ = 1.10
small = box((0.32, 0.12, 0.03), OF + V(1.8, 3.74, BZ), M("#2f6fd0", "paint"), bevel=0.005, name="bar_small")
show_at(small, 70.3, None)
big = box((0.32, 0.12, 3.6), OF + V(2.8, 3.74, BZ), M("#f5b31a", "paint"), bevel=0.01, name="bar_big")
big.scale = (1, 1, 0.004); big.keyframe_insert("scale", frame=1); big.keyframe_insert("scale", frame=fr(73.4))
key_move(big, 73.4, 75.7, scale=(1, 1, 1), kind="out")
show_at(big, 73.0, None)
t_small = text3d("A$1,7 jt", OF + V(1.8, 3.66, BZ + 0.16), size=0.1, mat=M(INK, "paint"), depth=0.004)
show_at(t_small, 70.6, None)
t_big2 = text3d("> A$200 jt", OF + V(2.25, 3.7, 2.05), size=0.13, mat=M("#c98a10", "paint"), depth=0.004)
show_at(t_big2, 75.4, None)

# ================================================================= WALL hall (x = -120): 34,000 videos, then the news
WX = -2000.0
WV = V(WX, 0, 0)
plane((140, 80), WV + V(0, 0, 0), M("#14161e", "metal", rough=0.3), name="hall_floor")
TWm, THm = 16.0, 16.0 * 1440 / 4096
walls = []
for i in range(-2, 3):
    for j in range(4):
        walls.append(img_plane(os.path.join(STORY, "screens", f"wall{(i + j) % 2}.jpg"), TWm, THm, WV + V(i * TWm, 8.0, THm / 2 + j * THm), f"wall_{i}_{j}", strength=1.0))
news = []
NWm, NHm = 16.0, 16.0 * 1280 / 4096
for i in range(-1, 2):
    for j in range(3):
        news.append(img_plane(os.path.join(STORY, "screens", "news.jpg"), NWm, NHm, WV + V(i * NWm, 7.9, NHm / 2 + j * NHm), f"news_{i}_{j}", strength=1.05))
for o in news: show_at(o, 67.1, 69.7)
light("AREA", WV + V(0, 2, 10), energy=600, color=(0.8, 0.85, 1.0), radius=12, reach=40)


def plate_text(txt, at, size, col, t_on, t_off, pop=None):
    t = text3d(txt, at, size=size, mat=M(col, "glow", emit=2.6), depth=size * 0.08)
    w = size * 0.75 * len(txt) + size * 0.8
    b = box((w, 0.1, size * 1.5), at + V(0, 0.12, -size * 0.75), M("#0c0e14", "paint"), bevel=0.06, name="plate")
    g = group([t, b], "plate_grp", at=at)
    if pop is not None: pop_in(g, pop, dur=0.35)
    show_at(g, t_on, t_off)
    return g


plate_text("34.000+", WV + V(0, 6.5, 6.0), 1.0, "#ffffff", 33.7, 39.4, pop=35.3)
plate_text("IKLAN GRATIS", WV + V(4.0, 6.5, 5.2), 0.6, "#ffd24a", 77.6, 82.7, pop=80.1)
plate_text("34.000", WV + V(0, 6.5, 6.0), 1.5, "#ffd24a", 88.3, None, pop=89.9)

# ================================================================= the cast: drawn cards from plan.json
CS = PLAN["scale"]; CWm, CHm = 1.35 * CS, 2.25 * CS
TALK = PLAN.get("talk", {})


def _ease(u, kind):
    return u if kind == "linear" else u * u * (3 - 2 * u)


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
                walking = s["p0"] != s["p1"]
                if "cycle" in s:
                    cyc = s["cycle"]
                    if len(cyc) == 2 and not walking:
                        on = any(a <= t < b for a, b in TALK.get(self.name, []))
                        cid = cyc[1] if (on and (f // 3) % 2) else cyc[0]
                    else:
                        cid = cyc[(f // s["cyc"]) % len(cyc)]
                else:
                    cid = s["card"]
                if walking: p = p + V(0, 0, 0.025 * abs(math.sin(math.pi * f / 8)))
                elif -5.0 < p.z < 0.0: p = p + V(0, 0, 0.05 * math.sin(f / 9.0))     # bobbing in the sea
                elif p.z < -20.0: p = p + V(0, 0, 0.06 * math.sin(f / 14.0))         # floating underwater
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
                on = (p is not None) and (k == cid or (k == "__blob" and p.z >= 0.0))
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
OFp = lambda x, y, z: (OX + x, y, z)
UP = lambda x, y, z: (UX + x, y, z - 40.0)
Cam(0.0, 4.3, (0.5, -2.2, 2.4), yaw=0, dist=20, pitch=10, lens=18, look="island", into="cut", creep=None, name="hook").push(1.6, dur=4.3, shape="ease")
Cam(4.3, 5.9, (1.6, -7.6, 0.45), yaw=18, dist=3.2, pitch=5, lens=17, look="island", into="cut", creep=None, name="swim").track(0.3, dur=1.6)
Cam(5.9, 7.3, UP(0.0, 0.0, 2.0), yaw=-12, dist=2.8, pitch=-6, lens=16, look="under", into="cut", creep=None, name="snorkel").arc(16, dur=1.4)
Cam(7.3, 8.4, (-3.0, -2.85, 1.3), yaw=-6, dist=4.2, pitch=4, lens=16, look="island", into="cut", creep=None, name="walk").track(1.4, dur=1.1, shape="linear")
Cam(8.4, 9.5, (3.6, -1.2, 1.3), yaw=-38, dist=2.8, pitch=10, lens=16, look="island", into="cut", creep=None, name="blog").push(0.2, dur=1.1)
Cam(9.5, 11.3, (0.5, -2.2, 2.1), yaw=12, dist=6.8, pitch=6, lens=17, look="gold", into="cut", creep=None, name="six").arc(-10, dur=1.8)
Cam(11.3, 13.0, OFp(-1.6, 2.3, 1.25), yaw=10, dist=2.5, pitch=2, lens=16, look="office", into="cut", creep=None, name="ad").push(0.2, dur=1.7)
Cam(13.0, 16.3, (-2.0, -2.3, 1.6), yaw=-22, dist=4.2, pitch=4, lens=16, look="island", into="cut", creep=None, name="sign").arc(22, dur=3.3)
Cam(16.3, 19.8, OFp(-1.85, 2.72, 1.2), yaw=14, dist=1.7, pitch=2, lens=17, look="office", into="cut", creep=None, name="monitor").push(0.22, dur=3.0)
Cam(19.8, 24.2, OFp(0.12, 1.6, 1.25), yaw=2, dist=4.0, pitch=3, lens=15, look="office", into="cut", creep=None, name="mock").push(0.15, dur=2.2).arc(-8, dur=1.8)
Cam(24.2, 26.0, OFp(-1.15, 2.05, 1.68), yaw=-10, dist=1.9, pitch=0, lens=17, look="office", into="cut", creep=None, name="curious").push(0.2, dur=1.6)
Cam(26.0, 30.6, OFp(-1.15, 2.05, 1.35), yaw=16, dist=2.5, pitch=2, lens=16, look="office", into="cut", creep=None, name="record").arc(-22, dur=4.4)
Cam(30.6, 33.7, OFp(-0.3, 1.4, 1.3), yaw=0, dist=3.4, pitch=3, lens=15, look="office", into="cut", creep=None, name="everyone").pull(1.3, dur=2.6)
Cam(33.7, 39.4, (WX, 8.0, 6.0), yaw=0, dist=6.0, pitch=-2, lens=16, look="hall", into="cut", creep=None, name="wall").pull(2.5, dur=5.6, shape="ease")
Cam(39.4, 42.2, (-6.0, -9.3, 1.7), yaw=24, dist=4.8, pitch=6, lens=16, look="island", into="cut", creep=None, name="winner").arc(-16, dur=2.8)
Cam(42.2, 43.7, (7.0, -8.2, 2.3), yaw=-14, dist=6.2, pitch=6, lens=16, look="island", into="cut", creep=None, name="villa").push(0.2, dur=1.5)
Cam(43.7, 45.2, UP(-0.6, 1.0, 2.1), yaw=30, dist=3.0, pitch=-8, lens=16, look="under", into="cut", creep=None, name="dive").arc(-25, dur=1.5)
Cam(45.2, 47.9, (0.9, -1.9, 1.3), yaw=0, dist=5.2, pitch=4, lens=15, look="island", into="cut", creep=None, name="press").push(0.15, dur=1.6).arc(8, dur=1.2)
Cam(47.9, 52.2, UP(0.5, 0.4, 2.1), yaw=-14, dist=3.3, pitch=-4, lens=16, look="under", into="cut", creep=None, name="risk").arc(26, dur=4.3)
Cam(52.2, 55.8, UP(0.25, -0.15, 2.4), yaw=-4, dist=2.2, pitch=-2, lens=17, look="under", into="cut", creep=None, name="sting").push(0.35, dur=1.2).roll_to(-6, dur=1.4)
Cam(55.8, 58.6, UP(0.62, -0.32, 2.3), yaw=0, dist=0.42, pitch=0, lens=18, look="under", into="cut", creep=None, name="tiny").push(0.25, dur=2.8)
Cam(58.6, 60.7, (0.5, -2.0, 1.45), yaw=10, dist=3.2, pitch=2, lens=16, look="island", into="cut", creep=None, name="safe").push(0.2, dur=2.0)
Cam(60.7, 63.7, OFp(0.2, 2.5, 1.4), yaw=-4, dist=6.2, pitch=2, lens=15, look="office", into="cut", creep=None, name="smart").push(0.1, dur=3.0)
Cam(63.7, 67.1, OFp(1.55, 3.6, 1.5), yaw=-8, dist=3.8, pitch=0, lens=17, look="office", into="cut", creep=None, name="notkeeper").push(0.15, dur=3.4)
Cam(67.1, 69.7, (WX - 3.0, 7.9, 6.0), yaw=0, dist=9.0, pitch=0, lens=16, look="hall", into="cut", creep=None, name="news").track(5.0, dur=2.6)
Cam(69.7, 73.0, OFp(1.6, 3.4, 1.45), yaw=-6, dist=3.4, pitch=3, lens=16, look="office", into="cut", creep=None, name="cost").push(0.1, dur=3.3)
Cam(73.0, 77.6, OFp(2.6, 3.6, 1.45), yaw=-10, dist=2.8, pitch=2, lens=15, look="office", into="cut", creep=None, name="value").tilt(34, dur=2.4, at=73.5, shape="ease").pull(0.2, dur=2.0)
Cam(77.6, 82.7, (WX + 4.0, 8.0, 5.0), yaw=-20, dist=8.0, pitch=0, lens=16, look="hall", into="cut", creep=None, name="ads").arc(30, dur=5.1)
Cam(82.7, 85.2, OFp(0.6, 1.3, 1.5), yaw=-10, dist=2.0, pitch=-2, lens=17, look="office", into="cut", creep=None, name="tuhkan").push(0.2, dur=2.5)
Cam(85.2, 86.6, OFp(-0.55, 1.9, 1.55), yaw=12, dist=1.7, pitch=0, lens=17, look="office", into="cut", creep=None, name="bukan").push(0.15, dur=1.4)
Cam(86.6, 88.3, (4.9, -2.3, 1.4), yaw=-10, dist=3.8, pitch=4, lens=16, look="gold", into="cut", creep=None, name="one").push(0.15, dur=1.7)
Cam(88.3, 91.9, (WX, 8.0, 6.0), yaw=0, dist=4.0, pitch=-2, lens=16, look="hall", into="cut", creep=None, name="free").pull(3.0, dur=3.6, shape="ease")

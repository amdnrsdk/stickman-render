# Kerja Aneh #3 (endL): the odour tester, Blender version.
# No voice here: sound and captions are added on the laptop.
# Sets: LAB at the origin (clean test room: test spot, score board, jar bench, calendar, door with name plate)
#       HOT ROOM at x = -2000 (wooden sweat room, bench, heater, thermometer)
#       OFFICE at x = 2000 (Bayu's desk with the job ad)
#       HOME at x = 4000 (bathroom: mirror, shelf with deodorant, window in the back wall)
#       HALL at x = -4000 (12 silhouettes in front of a glowing wall)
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

LOOKS["lab"] = dict(LOOKS["story_room"], zen=(0.6, 0.66, 0.68), hor=(0.62, 0.68, 0.7), gnd=(0.4, 0.42, 0.44), world=0.6, sat=1.05, char=(1.0, 1.0, 0.98))
LOOKS["hot"] = dict(LOOKS["story_room"], zen=(0.5, 0.28, 0.14), hor=(0.6, 0.34, 0.16), world=0.6, sat=1.12, char=(1.08, 0.96, 0.86))
LOOKS["office"] = dict(LOOKS["story_room"], zen=(0.55, 0.55, 0.52), hor=(0.6, 0.58, 0.54), world=0.55, sat=1.05, char=(1.0, 0.98, 0.95))
LOOKS["home"] = dict(LOOKS["story_room"], zen=(0.62, 0.52, 0.4), hor=(0.7, 0.58, 0.42), world=0.62, sat=1.08, char=(1.04, 1.0, 0.94))
LOOKS["hall"] = dict(LOOKS["story_night"], world=0.5, char=(0.95, 0.97, 1.0))

END = bpy.context.scene.frame_end
INK = "#1b1f2a"
T = lambda f: (f - 1) / FPS


def img_plane(path, w, h, at, name, strength=1.0, rot=(90, 0, 0)):
    """an upright picture that glows by itself (screens); faces -Y"""
    ob = plane((w, h), at, M("#ffffff", "paint"), rot=rot, name=name)
    me = ob.data
    if not me.uv_layers:
        me.uv_layers.new(name="UVMap")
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


def plate_text(txt, at, size, col, t_on, t_off, pop=None, back="#0c0e14"):
    t = text3d(txt, at, size=size, mat=M(col, "glow", emit=2.6), depth=size * 0.08)
    w = size * 0.72 * len(txt) + size * 0.8
    b = box((w, 0.05, size * 1.5), at + V(0, 0.06, -size * 0.75), M(back, "paint"), bevel=min(0.06, size * 0.2), name="plate")
    g = group([t, b], "plate_grp", at=at)
    if pop is not None: pop_in(g, pop, dur=0.3)
    show_at(g, t_on, t_off)
    return g


def wall_text(txt, at, size, col, t_on=None, t_off=None, pop=None, emit=0.0):
    t = text3d(txt, at, size=size, mat=M(col, "glow", emit=emit) if emit else M(col, "paint"), depth=0.006)
    if pop is not None: pop_in(t, pop, dur=0.25)
    if t_on is not None or t_off is not None: show_at(t, t_on, t_off)
    return t


def room(at, w, d, h, wall, floor_a, floor_b, ceil="#f3f1ec", tile=0.6, name="r"):
    """floor of tiles from y = 0 (front) to d (back wall), back wall + side walls + ceiling; at = centre of the front edge"""
    ft = MeshBuilder(name + "_floor")
    nx, ny = int(w / tile), int(d / tile)
    for i in range(nx):
        for j in range(ny):
            ft.box((-w / 2 + i * tile + tile / 2, j * tile + tile / 2, 0.01), (tile * 0.975, tile * 0.975, 0.02), floor_a if (i + j) % 2 else floor_b)
    ft.done(_attr_mat(rough=0.5, bump=0.04, noise=0.05), at=at)
    W_ = M(wall, "paint", var=0.03)
    box((w, 0.2, h), at + V(0, d, 0), W_, bevel=0, name=name + "_back")
    box((0.2, d + 3, h), at + V(-w / 2, d / 2 - 1.5, 0), W_, bevel=0, name=name + "_left")
    box((0.2, d + 3, h), at + V(w / 2, d / 2 - 1.5, 0), W_, bevel=0, name=name + "_right")
    box((w, d + 3, 0.12), at + V(0, d / 2 - 1.5, h), M(ceil, "paint"), bevel=0, name=name + "_ceiling")


def sparkle(at, t, n=5, r=0.12, col="#bfe8ff", seed=1):
    rr = rnd(seed)
    for k in range(n):
        p = at + V(rr.uniform(-r, r), rr.uniform(-0.05, 0.05), rr.uniform(-r, r))
        s = ball(0.018 + rr.uniform(0, 0.014), p, M(col, "glow", emit=3.0), name="spark")
        pop_in(s, t + k * 0.05, dur=0.25); show_at(s, t, t + 1.4 + k * 0.05)


def stink(at, t_on, t_off, n=7, r=0.16, seed=3, grow=1.0):
    rr = rnd(seed); parts = []
    for k in range(n):
        p = at + V(rr.uniform(-r, r) * 1.4, rr.uniform(-0.06, 0.06), rr.uniform(-r, r))
        b = ball(0.05 + rr.uniform(0, 0.05) * grow, p, M("#86c95a", "glow", emit=0.7, alpha=0.55), name="smoke_stink")
        pop_in(b, t_on + k * 0.06, dur=0.35)
        key_move(b, t_on + 0.4 + k * 0.06, t_off, to=p + V(rr.uniform(-0.1, 0.1), 0, 0.12 + rr.uniform(0, 0.1)))
        show_at(b, t_on, t_off); parts.append(b)
    return parts


# ================================================================= LAB (origin)
LB = V(0, 0, 0)
room(LB + V(0, -4.0, 0), 10.0, 9.0, 3.2, "#dfece9", "#eef1f2", "#dfe4e6", name="lab")
# back wall (y = 5): shelves of deodorant (no brands), the LAB sign, door, score board, calendar, jar bench
for k in range(3):
    box((2.4, 0.35, 0.05), LB + V(-2.6, 4.8, 1.25 + k * 0.45), M("#cfd6da", "metal"), bevel=0.01, name="shelf")
    for j in range(9):
        c = ("#3a7fd0", "#e0565a", "#3fae7a", "#f2b43a", "#8a6ad0")[(j + k) % 5]
        cyl(0.045, 0.2, LB + V(-3.6 + j * 0.25, 4.82, 1.28 + k * 0.45), M("#f4f6fa", "paint"), name="deo_body")
        cyl(0.048, 0.07, LB + V(-3.6 + j * 0.25, 4.82, 1.48 + k * 0.45), M(c, "paint"), name="deo_cap")
box((3.2, 0.06, 0.5), LB + V(-0.2, 4.86, 2.45), M("#2f6fd0", "paint"), bevel=0.02, name="sign_lab")
wall_text("LAB DEODORAN", LB + V(-0.2, 4.82, 2.7), 0.26, "#ffffff")
# door (left part of the back wall) with the name plate
box((1.0, 0.08, 2.1), LB + V(-4.3, 4.86, 0), M("#8a5a34", "wood"), bevel=0.02, name="lab_door")
ball(0.05, LB + V(-3.95, 4.8, 1.0), M("#d9b44a", "metal"), name="knob")
box((0.9, 0.04, 0.22), LB + V(-4.3, 4.8, 1.55), M("#f7f3e6", "paint"), bevel=0.01, name="nameplate")
wall_text("PENGUJI BAU", LB + V(-4.3, 4.77, 1.66), 0.1, INK)
# score board (right part of the back wall)
SB = LB + V(1.9, 4.86, 1.25)
box((1.9, 0.06, 1.2), SB, M("#20303a", "paint"), bevel=0.03, name="scoreboard")
wall_text("NILAI BAU", SB + V(0, -0.05, 1.02), 0.14, "#ffffff")
wall_text("A", SB + V(-0.48, -0.05, 0.78), 0.16, "#7fc4ff")
wall_text("B", SB + V(0.48, -0.05, 0.78), 0.16, "#ffb070")
wall_text("2", SB + V(-0.48, -0.05, 0.42), 0.36, "#7fe08a", t_on=31.5, t_off=35.9, pop=31.5, emit=1.6)
wall_text("8", SB + V(0.48, -0.05, 0.42), 0.36, "#ff6a5a", t_on=34.7, t_off=40.7, pop=34.7, emit=1.6)
wall_text("8", SB + V(-0.48, -0.05, 0.42), 0.36, "#ff6a5a", t_on=35.9, t_off=40.7, pop=35.9, emit=1.6)
stamp = plate_text("GAGAL", SB + V(0, -0.14, 0.55), 0.26, "#ffffff", 37.6, 40.7, pop=37.6, back="#d23b3b")
stamp.rotation_euler = (0, math.radians(-8), 0)
# calendar (between the sign and the board)
CA = LB + V(-0.2, 4.86, 0.95)
box((0.8, 0.04, 0.9), CA, M("#ffffff", "paint"), bevel=0.01, name="calendar")
box((0.8, 0.045, 0.2), CA + V(0, -0.004, 0.72), M("#d23b3b", "paint"), bevel=0.005, name="cal_top")
wall_text("HARI INI", CA + V(0, -0.04, 0.48), 0.1, INK, t_off=52.6)
wall_text("BESOK", CA + V(0, -0.04, 0.48), 0.12, INK, t_on=52.6, t_off=53.6, pop=52.6)
wall_text("MINGGU DEPAN", CA + V(0, -0.04, 0.48), 0.075, INK, t_on=53.6, pop=53.6)
for t_ in (52.1, 52.6, 53.6):
    plate_text("5", CA + V(0, -0.1, 0.18), 0.2, "#7fe08a", t_, 54.8 if t_ == 53.6 else t_ + 0.45, pop=t_)
# jar bench along the back wall (training)
JB = LB + V(-2.0, 3.75, 0)
box((2.4, 0.6, 0.06), JB + V(0, 0, 0.86), M("#e9eef0", "paint"), bevel=0.02, name="bench_top")
box((2.3, 0.55, 0.86), JB + V(0, 0.02, 0), M("#b9c8cc", "paint"), bevel=0.02, name="bench_body")
for j in range(6):
    jx = -0.95 + j * 0.38
    cyl(0.07, 0.18, JB + V(jx, -0.05, 0.92), M("#cfe8f0", "glass", rough=0.1), name="glass_jar")
    cyl(0.074, 0.03, JB + V(jx, -0.05, 1.1), M(("#3a7fd0", "#e0565a", "#3fae7a")[j % 3], "paint"), name="jar_lid")
    wall_text(str(j + 1), JB + V(jx, -0.13, 1.0), 0.07, INK)
# sink + cabinet at the right wall
box((1.4, 0.6, 0.9), LB + V(4.1, 4.4, 0), M("#cfd8dc", "paint"), bevel=0.02, name="cabinet")
box((0.6, 0.4, 0.1), LB + V(4.1, 4.4, 0.9), M("#f4f6fa", "metal"), bevel=0.02, name="sink")
# the test spot: a round mark on the floor, a tall stool behind Riko, a trash bin
cyl(0.55, 0.012, LB + V(0.3, 1.6, 0.0), M("#7fc4ff", "paint"), seg=48, name="spot")
cyl(0.45, 0.014, LB + V(0.3, 1.6, 0.0), M("#eef1f2", "paint"), seg=48, name="spot_in")
cyl(0.16, 0.42, LB + V(3.2, 3.6, 0), M("#c9ccd8", "metal"), r2=0.19, name="trash")
# sticker letters next to Riko's armpits (on during the test)
for lab_, x_, c_, t0_ in (("A", -0.2, "#3a7fd0", 16.0), ("B", 0.8, "#9aa0b0", 19.0)):
    g = plate_text(lab_, LB + V(x_, 1.42, 1.55), 0.1, "#ffffff", t0_, 20.7, pop=t0_, back=c_)
    plate_text(lab_, LB + V(x_, 1.42, 1.55), 0.1, "#ffffff", 25.7, 38.6, back=c_)
# the hook title
plate_text("NYIUM KETIAK?", LB + V(0.15, 2.6, 2.0), 0.15, "#ffd24a", 0.0, 3.2, pop=0.12)
# dibayar: coins rain around him
rr = rnd(9)
for k in range(16):
    x0, y0 = -1.2 + rr.uniform(-0.8, 0.8), 0.8 + rr.uniform(-0.3, 0.3)
    cn = cyl(0.06, 0.016, LB + V(x0, y0, 2.6 + rr.uniform(0, 0.6)), M("#f5c331", "metal"), axis="Y", name="coin")
    t0_ = 5.2 + k * 0.07
    key_move(cn, t0_, t0_ + 0.8, to=LB + V(x0, y0, 0.03), rot=(0, rr.uniform(200, 500), 0), kind="in")
    show_at(cn, 5.1, 6.95)
plate_text("DIBAYAR!", LB + V(-0.7, 1.4, 1.95), 0.15, "#ffd24a", 5.4, 6.95, pop=5.4)
# one armpit gets deodorant (sparkles at A), sejengkal marker, smell clouds
sparkle(LB + V(-0.02, 1.5, 1.28), 17.6, n=7)
sparkle(LB + V(-0.02, 1.5, 1.28), 30.3, n=5, seed=4)
for k in range(5):
    dot_ = box((0.03, 0.01, 0.008), LB + V(-0.33 + k * 0.05, 1.3, 1.33), M("#ffd24a", "glow", emit=2.0), bevel=0, name="dash")
    show_at(dot_, 28.8, 30.0)
plate_text("SEJENGKAL", LB + V(-0.22, 1.28, 1.5), 0.05, "#ffd24a", 28.8, 30.0, pop=28.8)
stink(LB + V(0.47, 1.58, 1.22), 34.1, 38.6, n=8, r=0.1, seed=5, grow=0.6)
stink(LB + V(0.13, 1.58, 1.22), 35.9, 38.6, n=6, r=0.1, seed=6, grow=0.6)
# the machine that rolls in
MC = LB + V(1.6, 2.2, 0)
mparts = [box((0.7, 0.6, 1.0), MC + V(0, 0, 0.12), M("#8fa3b5", "metal"), bevel=0.05, name="machine"),
          box((0.5, 0.04, 0.32), MC + V(0, -0.31, 0.75), M("#10141c", "paint"), bevel=0.02, name="m_screen"),
          cyl(0.13, 0.22, MC + V(0, -0.3, 0.42), M("#c9ccd8", "metal"), axis="Y", r2=0.05, name="m_nose"),
          ball(0.05, MC + V(0, 0, 1.2), M("#e0393a", "glow", emit=2.0), name="m_lamp")]
for sx in (-0.28, 0.28):
    for sy in (-0.2, 0.2):
        mparts.append(cyl(0.08, 0.06, MC + V(sx, sy, 0.08), M("#2b2f3a", "paint"), axis="X", name="wheel"))
mq = text3d("???", MC + V(0, -0.34, 0.9), size=0.14, mat=M("#7fe08a", "glow", emit=2.0), depth=0.004)
me_ = text3d("ERROR", MC + V(0, -0.34, 0.9), size=0.1, mat=M("#ff5a4a", "glow", emit=2.2), depth=0.004)
mach = group(mparts, "machine_grp", at=MC)
mach.location = MC + V(3.2, 0, 0); mach.keyframe_insert("location", frame=1)
key_move(mach, 54.9, 56.0, to=MC, kind="out")
show_at(mach, 54.8, 61.9)
show_at(mq, 56.8, 58.6); show_at(me_, 58.6, 61.9)
for k in range(6):
    pf = ball(0.1, MC + V(-0.2 + k * 0.08, 0, 1.3), M("#8a8f99", "paint", alpha=0.8), name="smoke_puff")
    pop_in(pf, 58.7 + k * 0.08, dur=0.3); key_move(pf, 58.9 + k * 0.08, 60.3, to=MC + V(-0.3 + k * 0.12, 0, 1.9 + k * 0.05))
    show_at(pf, 58.7, 60.3)
zap = light("POINT", MC + V(0, -0.5, 1.2), energy=0, color=(1.0, 0.4, 0.3), radius=0.2, reach=4, name="zap")
for t_, e in ((58.5, 0), (58.6, 120), (58.8, 10), (59.0, 90), (59.4, 0)):
    zap.data.energy = e; zap.data.keyframe_insert("energy", frame=fr(t_))
hero = light("POINT", LB + V(-0.3, 1.2, 1.9), energy=0, color=(1.0, 0.85, 0.5), radius=0.3, reach=4, name="hero")
for t_, e in ((60.3, 0), (60.45, 60), (61.9, 40)):
    hero.data.energy = e; hero.data.keyframe_insert("energy", frame=fr(t_))
for (lx, ly) in ((-2.6, 1.2), (0.6, 1.4), (3.0, 1.6), (-2.6, 3.6), (1.4, 3.6)):
    box((1.2, 0.6, 0.04), LB + V(lx, ly, 3.12), M("#ffffff", "glow", emit=1.4), bevel=0, name="lamp_panel")
light("AREA", LB + V(-1.6, 1.4, 3.0), energy=220, color=(0.97, 1.0, 1.0), radius=3.0, reach=12)
light("AREA", LB + V(1.8, 2.0, 3.0), energy=200, color=(0.97, 1.0, 1.0), radius=3.0, reach=12)
light("AREA", LB + V(0.3, -1.5, 2.2), energy=90, color=(1.0, 0.97, 0.92), radius=2.5, reach=10, rot=(70, 0, 0))

# ================================================================= HOT ROOM (x = -2000)
HX = V(-2000, 0, 0)
room(HX + V(0, -4.0, 0), 7.0, 7.0, 2.8, "#b5713a", "#9a5e30", "#8c552b", "#8a5530", tile=0.5, name="hot")
for k in range(9):
    box((7.0, 0.02, 0.04), HX + V(0, 2.88, 0.3 + k * 0.3), M("#7a4520", "wood"), bevel=0, name="plank_line")
box((5.2, 0.5, 0.45), HX + V(0, 1.6, 0), M("#c98a4e", "wood"), bevel=0.02, name="bench_seat")
box((5.2, 0.12, 0.62), HX + V(0, 1.0, 0), M("#b67a42", "wood"), bevel=0.02, name="bench_front")
box((5.2, 0.1, 0.9), HX + V(0, 2.2, 0.45), M("#b67a42", "wood"), bevel=0.02, name="bench_back")
# heater with glowing stones
box((0.7, 0.6, 0.6), HX + V(-3.0, 2.2, 0), M("#3a3f4c", "metal"), bevel=0.03, name="heater")
for k in range(8):
    ball(0.1, HX + V(-3.2 + (k % 4) * 0.13, 2.1 + (k // 4) * 0.16, 0.66), M("#ff6a2a", "glow", emit=2.5), squash=(1, 1, 0.7), name="stone")
heat = light("POINT", HX + V(-3.0, 1.8, 1.0), energy=120, color=(1.0, 0.45, 0.2), radius=0.4, reach=8, name="heat")
for k in range(12):
    heat.data.energy = 120 + 60 * (k % 2); heat.data.keyframe_insert("energy", frame=fr(20.7 + k * 0.42))
# thermometer on the back wall: the red column climbs
TH = HX + V(2.2, 2.86, 0.9)
box((0.22, 0.04, 1.3), TH, M("#ffffff", "paint"), bevel=0.02, name="thermo")
ball(0.08, TH + V(0, -0.04, 0.12), M("#e0393a", "glow", emit=1.2), name="thermo_bulb")
col = box((0.05, 0.02, 1.0), TH + V(0, -0.04, 0.15), M("#e0393a", "glow", emit=1.2), bevel=0, name="thermo_col")
col.scale = (1, 1, 0.2); col.keyframe_insert("scale", frame=1); col.keyframe_insert("scale", frame=fr(20.9))
key_move(col, 20.9, 25.2, scale=(1, 1, 1.0), kind="out")
for k in range(5):
    box((0.06, 0.01, 0.01), TH + V(0.05, -0.03, 0.3 + k * 0.2), M(INK, "paint"), bevel=0, name="thermo_tick")
wall_text("PANAS!", HX + V(0.2, 2.86, 2.15), 0.22, "#ffffff")
light("AREA", HX + V(0, 0.4, 2.6), energy=150, color=(1.0, 0.72, 0.45), radius=3.0, reach=10)
light("AREA", HX + V(1.5, -1.0, 1.8), energy=60, color=(1.0, 0.85, 0.7), radius=2.0, reach=8, rot=(70, 0, 0))
box((0.9, 0.08, 2.0), HX + V(3.4, 0.2, 0), M("#8a5a34", "wood"), bevel=0.02, rot=(0, 0, 90), name="hot_door")

# ================================================================= OFFICE (x = 2000)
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
plane((2.2, 1.4), OF + V(-1.6, 3.89, 1.75), M("#a9d6ff", "glow", emit=0.8), rot=(90, 0, 0), name="o_glass")
for k in range(4):
    box((0.4 + k % 2 * 0.2, 0.02, 0.5 + k * 0.17), OF + V(-2.4 + k * 0.5, 3.885, 1.05), M("#7d93b0", "glow", emit=0.35), bevel=0, name="city")
BD = OF + V(-2.3, 2.6, 0)
box((1.6, 0.8, 0.06), BD + V(0, 0, 0.74), M("#b98a5a", "wood"), bevel=0.02, name="desk_top")
for sx in (-0.72, 0.72):
    box((0.06, 0.7, 0.74), BD + V(sx, 0, 0), M("#6b4a30", "wood"), bevel=0.01, name="desk_leg")
box((1.0, 0.05, 0.66), BD + V(0.25, 0.15, 0.95), M("#1e232c", "paint"), bevel=0.02, name="monitor")
img_plane(os.path.join(STORY, "screens", "ad.jpg"), 0.94, 0.5875, BD + V(0.25, 0.12, 1.28), "ad_screen", strength=1.1)
box((0.1, 0.1, 0.2), BD + V(0.25, 0.2, 0.8), M("#1e232c", "paint"), bevel=0.01, name="stand")
cyl(0.05, 0.1, BD + V(-0.55, -0.1, 0.8), M("#ffffff", "paint"), name="mug")
cyl(0.2, 0.35, OF + V(1.5, 3.4, 0), M("#c96f3c", "paint"), r2=0.24, name="pot")
for dx, dz, r in ((0, 0.55, 0.28), (-0.15, 0.45, 0.2), (0.16, 0.48, 0.2), (0.03, 0.78, 0.18)):
    ball(r, OF + V(1.5 + dx, 3.4, 0.35 + dz), M("#4f9a4a", "paint"), squash=(1, 1, 1.2), name="leaf")
light("AREA", OF + V(-1.2, 1.0, 2.85), energy=170, color=(1.0, 0.97, 0.92), radius=2.4, reach=10)
light("AREA", OF + V(0.8, 1.4, 2.85), energy=150, color=(1.0, 0.97, 0.92), radius=2.4, reach=10)

# ================================================================= HOME bathroom (x = 4000)
HM = V(4000, 0, 0)
ht = MeshBuilder("home_floor")
for i in range(12):
    for j in range(8):
        ht.box((-3.0 + i * 0.5 + 0.25, -1.5 + j * 0.5 + 0.25, 0.01), (0.49, 0.49, 0.02), "#e8e4dc" if (i + j) % 2 else "#d8d2c6")
ht.done(_attr_mat(rough=0.5, bump=0.04, noise=0.05), at=HM)
HW = M("#cfe6ea", "paint", var=0.03)
# back wall at y = 2.5 with a window opening x 0.9..2.0, z 1.0..2.1 (the tester peeks in there at the end)
box((3.9, 0.2, 2.8), HM + V(-1.05, 2.5, 0), HW, bevel=0, name="h_back_l")
box((1.0, 0.2, 2.8), HM + V(2.5, 2.5, 0), HW, bevel=0, name="h_back_r")
box((1.1, 0.2, 1.0), HM + V(1.45, 2.5, 0), HW, bevel=0, name="h_back_low")
box((1.1, 0.2, 0.7), HM + V(1.45, 2.5, 2.1), HW, bevel=0, name="h_back_top")
for dx, dz, w, h in ((0, 0, 1.2, 0.07), (0, 1.1, 1.2, 0.07), (-0.57, 0, 0.07, 1.17), (0.57, 0, 0.07, 1.17)):
    box((w, 0.24, h), HM + V(1.45 + dx, 2.42, 0.97 + dz), M("#ffffff", "paint"), bevel=0.01, name="h_frame")
box((0.2, 4.5, 2.8), HM + V(-3.0, 0.3, 0), HW, bevel=0, name="h_left")
box((0.2, 4.5, 2.8), HM + V(3.0, 0.3, 0), HW, bevel=0, name="h_right")
box((6.2, 4.5, 0.1), HM + V(0, 0.3, 2.8), M("#f6f3ec", "paint"), bevel=0, name="h_ceiling")
# outside the window: garden + morning sky
plane((8, 5), HM + V(1.5, 6.0, 1.5), M("#ffe7b0", "glow", emit=0.9), rot=(90, 0, 0), name="sky")
for k in range(5):
    ball(0.6, HM + V(0.2 + k * 0.7, 4.8, 0.6), M("#5aa84f", "paint", var=0.2), squash=(1, 0.8, 1), noise=0.1, name="bush")
# mirror, sink, shelf with the deodorant (the forbidden one)
box((1.2, 0.04, 0.9), HM + V(-0.6, 2.38, 1.3), M("#dff2ff", "glass", rough=0.05), bevel=0.02, name="glass_mirror")
box((1.0, 0.5, 0.85), HM + V(-0.6, 2.1, 0), M("#f4f6fa", "paint"), bevel=0.03, name="h_sink")
box((0.7, 0.18, 0.04), HM + V(-1.65, 2.32, 1.3), M("#b98a5a", "wood"), bevel=0.01, name="h_shelf")
cyl(0.05, 0.2, HM + V(-1.65, 2.3, 1.32), M("#f4f6fa", "paint"), name="deo_body")
cyl(0.053, 0.07, HM + V(-1.65, 2.3, 1.52), M("#3a7fd0", "paint"), name="deo_cap")
cyl(0.04, 0.16, HM + V(-1.45, 2.3, 1.32), M("#e0565a", "paint"), name="toothpaste")
ban = [cyl(0.22, 0.012, HM + V(-1.65, 2.2, 1.43), M("#e0393a", "glow", emit=1.4), axis="Y", seg=40, name="ban_ring"),
       cyl(0.18, 0.016, HM + V(-1.65, 2.19, 1.43), M("#ffffff", "paint", alpha=0.35), axis="Y", seg=40, name="glass_ban"),
       box((0.4, 0.02, 0.05), HM + V(-1.65, 2.17, 1.41), M("#e0393a", "glow", emit=1.4), bevel=0, rot=(0, -45, 0), name="ban_bar")]
bang = group(ban, "ban_grp", at=HM + V(-1.65, 2.2, 1.43))
pop_in(bang, 13.0, dur=0.3); show_at(bang, 13.0, 15.8)
plate_text("DILARANG!", HM + V(-1.0, 1.9, 2.15), 0.13, "#ffffff", 13.1, 15.8, pop=13.1, back="#d23b3b")
sparkle(HM + V(-0.6, 1.25, 1.2), 62.6, n=8, col="#fff2b0", seed=7)
light("AREA", HM + V(1.45, 3.4, 1.6), energy=180, color=(1.0, 0.85, 0.6), radius=1.4, reach=8, rot=(90, 0, 0))
light("AREA", HM + V(0, 0.6, 2.7), energy=120, color=(1.0, 0.95, 0.88), radius=2.4, reach=8)
light("AREA", HM + V(0.5, -1.5, 1.8), energy=60, color=(1.0, 0.95, 0.88), radius=2.0, reach=8, rot=(70, 0, 0))

# ================================================================= HALL (x = -4000): 12 silhouettes, 10 go dark
HA = V(-4000, 0, 0)
plane((30, 12), HA + V(0, 2.0, 0), M("#20242e", "metal", rough=0.4), name="hall_floor")
plane((20, 12), HA + V(0, 3.2, 4.0), M("#dff2ff", "glow", emit=1.6), rot=(90, 0, 0), name="hall_glow")
SIL = M("#14161e", "paint")
sils = []
for k in range(12):
    x = -2.31 + k * 0.42
    parts = [ball(0.16, HA + V(x, 2.0, 1.42), SIL, squash=(0.9, 0.9, 1.0), name="sil_head"),
             ball(0.17, HA + V(x, 2.0, 0.98), SIL, squash=(0.85, 0.7, 1.35), name="sil_body")]
    for sx in (-0.07, 0.07):
        parts.append(cyl(0.025, 0.72, HA + V(x + sx, 2.0, 0), SIL, name="sil_leg"))
    g = group(parts, "sil", at=HA + V(x, 2.0, 0))
    sils.append(g)
KEEP = (3, 8)
order = [k for k in (0, 11, 5, 2, 9, 6, 1, 10, 4, 7) if k not in KEEP]
for n, k in enumerate(order):
    t_ = 45.4 + n * 0.16
    key_move(sils[k], t_, t_ + 0.14, scale=(1, 1, 0.01), kind="in")
    show_at(sils[k], None, t_ + 0.15)
for k in KEEP:
    show_at(sils[k], None, 47.2)
plate_text("12", HA + V(0, 1.6, 2.35), 0.4, "#ffffff", 43.0, 45.3, pop=43.0)
plate_text("2", HA + V(0, 1.6, 2.35), 0.5, "#ffd24a", 47.1, None, pop=47.1)
light("AREA", HA + V(0, 0.0, 2.6), energy=160, color=(0.9, 0.95, 1.0), radius=3.0, reach=10)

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
                on = (p is not None) and (k == cid or (k == "__blob" and p.z >= -0.01))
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
Hp = lambda x, y, z: (-2000 + x, y, z)
Op = lambda x, y, z: (2000 + x, y, z)
Mp = lambda x, y, z: (4000 + x, y, z)
Ap = lambda x, y, z: (-4000 + x, y, z)
Cam(0.0, 1.6, (0.12, 1.5, 1.35), yaw=8, dist=1.9, pitch=2, lens=17, look="lab", into="cut", creep=None, name="hook").push(0.25, dur=1.6, shape="ease")
Cam(1.6, 3.2, (0.2, 1.5, 1.3), yaw=-14, dist=2.6, pitch=3, lens=16, look="lab", into="cut", creep=None, name="asing").arc(14, dur=1.6)
Cam(3.2, 4.9, (0.1, 1.4, 1.2), yaw=0, dist=5.0, pitch=4, lens=15, look="lab", into="cut", creep=None, name="satu").track(0.4, dur=1.7, shape="linear")
Cam(4.9, 6.95, (-0.45, 1.1, 1.35), yaw=6, dist=3.4, pitch=4, lens=16, look="lab", into="cut", creep=None, name="dibayar").push(0.2, dur=2.0)
Cam(6.95, 8.6, (-4.0, 3.6, 1.4), yaw=10, dist=2.6, pitch=2, lens=16, look="lab", into="cut", creep=None, name="nama").push(0.2, dur=1.6)
Cam(8.6, 11.0, (-0.8, 3.0, 1.5), yaw=-10, dist=6.4, pitch=6, lens=15, look="lab", into="cut", creep=None, name="lab").arc(16, dur=2.4)
Cam(11.0, 12.3, (-0.5, 2.0, 1.35), yaw=8, dist=3.3, pitch=2, lens=16, look="lab", into="cut", creep=None, name="cara").push(0.2, dur=1.3)
Cam(12.3, 15.8, Mp(-0.9, 1.6, 1.35), yaw=14, dist=2.8, pitch=2, lens=16, look="home", into="cut", creep=None, name="dilarang").arc(-14, dur=3.5)
Cam(15.8, 18.8, (0.05, 1.5, 1.3), yaw=-6, dist=2.0, pitch=2, lens=16, look="lab", into="cut", creep=None, name="oles").push(0.2, dur=3.0)
Cam(18.8, 20.7, (0.35, 1.5, 1.35), yaw=14, dist=2.3, pitch=2, lens=17, look="lab", into="cut", creep=None, name="biarkan").arc(-12, dur=1.9)
Cam(20.7, 22.9, Hp(0.55, 1.2, 1.0), yaw=-6, dist=5.8, pitch=6, lens=15, look="hot", into="cut", creep=None, name="panas").push(0.2, dur=2.2)
Cam(22.9, 25.7, Hp(-0.6, 1.4, 0.95), yaw=10, dist=2.6, pitch=2, lens=16, look="hot", into="cut", creep=None, name="keringat").arc(-18, dur=2.8)
Cam(25.7, 27.8, (-1.0, 1.5, 1.3), yaw=0, dist=4.0, pitch=3, lens=15, look="lab", into="cut", creep=None, name="giliran").track(0.9, dur=2.1, shape="linear")
Cam(27.8, 30.0, (0.0, 1.5, 1.33), yaw=4, dist=1.7, pitch=1, lens=17, look="lab", into="cut", creep=None, name="maju").push(0.3, dur=2.2, shape="ease")
Cam(30.0, 31.2, (0.03, 1.5, 1.35), yaw=-6, dist=1.25, pitch=0, lens=18, look="lab", into="cut", creep=None, name="hirup").push(0.15, dur=1.2)
Cam(31.2, 32.4, (0.8, 3.2, 1.55), yaw=-10, dist=4.4, pitch=2, lens=16, look="lab", into="cut", creep=None, name="nilai").push(0.15, dur=1.2)
Cam(32.4, 34.0, (0.3, 1.4, 1.25), yaw=0, dist=2.7, pitch=3, lens=16, look="lab", into="cut", creep=None, name="pindah").arc(-10, dur=1.6)
Cam(34.0, 35.2, (0.58, 1.5, 1.35), yaw=8, dist=1.35, pitch=0, lens=18, look="lab", into="cut", creep=None, name="lagi").push(0.15, dur=1.2)
Cam(35.2, 37.5, (0.9, 3.2, 1.55), yaw=-8, dist=4.4, pitch=2, lens=16, look="lab", into="cut", creep=None, name="sama").push(0.15, dur=2.3)
Cam(37.5, 38.6, (1.9, 4.6, 1.8), yaw=-4, dist=1.9, pitch=0, lens=17, look="lab", into="cut", creep=None, name="gagal").push(0.2, dur=1.1)
Cam(38.6, 40.7, Op(-0.75, 2.0, 1.3), yaw=8, dist=3.0, pitch=2, lens=16, look="office", into="cut", creep=None, name="gampang").push(0.2, dur=2.1)
Cam(40.7, 41.8, (-1.1, 1.0, 1.45), yaw=-4, dist=1.5, pitch=0, lens=17, look="lab", into="cut", creep=None, name="eits").push(0.2, dur=1.1)
Cam(41.8, 45.2, Ap(0, 2.0, 1.1), yaw=0, dist=5.2, pitch=0, lens=15, look="hall", into="cut", creep=None, name="duabelas").pull(0.25, dur=3.4)
Cam(45.2, 47.9, Ap(0, 2.0, 1.1), yaw=0, dist=5.6, pitch=0, lens=15, look="hall", into="cut", creep=None, name="dua").push(0.35, dur=2.7, shape="ease")
Cam(47.9, 51.7, (-1.45, 3.1, 1.3), yaw=-12, dist=3.4, pitch=3, lens=16, look="lab", into="cut", creep=None, name="latih").arc(18, dur=3.8)
Cam(51.7, 54.8, (-0.9, 3.4, 1.4), yaw=6, dist=3.2, pitch=2, lens=16, look="lab", into="cut", creep=None, name="kalender").push(0.15, dur=3.1)
Cam(54.8, 56.8, (1.3, 2.0, 1.25), yaw=-6, dist=4.2, pitch=3, lens=15, look="lab", into="cut", creep=None, name="mesin").push(0.15, dur=2.0)
Cam(56.8, 60.3, (1.4, 2.0, 1.25), yaw=10, dist=3.0, pitch=2, lens=16, look="lab", into="cut", creep=None, name="error").arc(-16, dur=3.5)
Cam(60.3, 61.9, (0.0, 2.0, 1.4), yaw=0, dist=1.7, pitch=0, lens=17, look="lab", into="cut", creep=None, name="hidung").push(0.3, dur=1.6, shape="ease")
Cam(61.9, 64.4, Mp(-0.2, 1.5, 1.35), yaw=-8, dist=2.0, pitch=1, lens=17, look="home", into="cut", creep=None, name="wangi").push(0.15, dur=2.5)
Cam(64.4, 67.24, Mp(0.45, 1.9, 1.45), yaw=-4, dist=2.6, pitch=1, lens=17, look="home", into="cut", creep=None, name="duluan").pull(0.7, dur=2.84, shape="ease")

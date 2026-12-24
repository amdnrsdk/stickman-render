# Kerja Aneh #6 (endL): the panda keeper, Blender version.
# No voice here: sound and captions are added on the laptop. All times come from plan.json ("shots", "cue"), made by work/gen_plan.py.
# Sets: FOREST at the origin (bamboo grove; food table x -7, hut x -13, car x 8, sign x 0.4)
#       PEN at x = 2000 (panda yard: dung pile x 0, bamboo stack x -3.2, scale x 5.3, split dung on a bench x 8.3)
#       GATE at x = -2000 (park gate, campaign banner, queue of applicants)      OFFICE at x = 4000
from studio import *
from studio import _attr_mat, _cutout, _blob, _constant, _link, _rgb
import json

PLAN = json.load(open(os.path.join(STORY, "plan.json"), encoding="utf-8"))
SH, CUE = PLAN["shots"], PLAN["cue"]
use_painted(True)
OPTS["toon"] = True
try: bpy.context.scene.eevee.shadow_pool_size = "2048"
except Exception: pass
use_v3_look(patch=0.1)
ink_comp()
haze(0.0, start=60, depth=200, falloff="LINEAR")
OPTS["paint_drawn"] = 0.5
use_art(round=2)
LOOKS["forest"] = dict(LOOKS["story_day"], sat=1.05, char=(1.0, 0.99, 0.96))
LOOKS["gold"] = dict(LOOKS["story_gold"])
LOOKS["pen"] = dict(LOOKS["story_day"], sat=0.98, char=(0.98, 0.98, 0.98))
LOOKS["office"] = dict(LOOKS["story_room"], zen=(0.55, 0.55, 0.52), hor=(0.6, 0.58, 0.54), world=0.55, sat=1.05, char=(1.0, 0.98, 0.95))
END = bpy.context.scene.frame_end
INK = "#1b1f2a"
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


def plate_text(txt, at, size, col, t_on, t_off, pop=None, back="#0c0e14"):
    t = text3d(txt, at, size=size, mat=M(col, "glow", emit=2.4), depth=size * 0.06)
    bpy.context.view_layer.update(); w = t.dimensions.x + size * 0.7
    b = box((w, 0.05, size * 1.45), at + V(0, 0.07, -size * 0.725), M(back, "paint"), bevel=min(0.05, size * 0.2), name="plate")
    g = group([t, b], "plate_grp", at=at)
    if pop is not None: pop_in(g, pop, dur=0.3)
    show_at(g, t_on, t_off)
    return g


def bamboo(name, spots, at, seed=1, h=(5.5, 8.5)):
    """a merged grove: jointed stalks with sprays of pointed leaves (plain vertex lists: one mesh build, so it stays fast)"""
    r = rnd(seed); VS, FS, CS_ = [], [], []
    ring = [(math.cos(k * math.pi / 3), math.sin(k * math.pi / 3)) for k in range(6)]

    def seg(x, y, z0, z1, r0, col):
        b = len(VS); VS.extend((x + c * r0, y + s_ * r0, z0) for c, s_ in ring); VS.extend((x + c * r0, y + s_ * r0, z1) for c, s_ in ring)
        for k in range(6): FS.append((b + k, b + (k + 1) % 6, b + 6 + (k + 1) % 6, b + 6 + k)); CS_.append(col)

    for (x, y) in spots:
        H = r.uniform(*h); rd = r.uniform(0.05, 0.085); col = r.choice(["#7fbf4a", "#6fae42", "#93cc58", "#5f9c3c"]); lx, ly = r.uniform(-0.5, 0.5), r.uniform(-0.3, 0.3)
        n = int(H / 0.62)
        for k in range(n):
            u = (k + 0.5) / n; cx_, cy_ = x + lx * u * u, y + ly * u * u; z = k * H / n
            seg(cx_, cy_, z, z + H / n, rd * (1 - 0.35 * u), col); seg(cx_, cy_, z - 0.025, z + 0.025, rd * (1.25 - 0.35 * u), "#4c8432")
        for k in range(16):
            u = r.uniform(0.38, 1.0); o = V(x + lx * u * u, y + ly * u * u, u * H); a = r.uniform(0, 6.28); L_ = r.uniform(0.35, 0.65); dr = r.uniform(-0.6, 0.15); tw = r.uniform(-0.9, 0.9)
            lc = r.choice(["#4f9a38", "#62b044", "#3f8432", "#7cc255"])
            for jj in (-0.5, 0.0, 0.5):
                q = Matrix.Rotation(a + jj, 3, "Z") @ Matrix.Rotation(-dr, 3, "Y") @ Matrix.Rotation(tw, 3, "X"); b = len(VS)
                VS.extend(tuple(q @ V(px, 0, pz) + o) for px, pz in ((0.05, 0), (L_ * 0.4, 0.075), (L_, 0), (L_ * 0.4, -0.075))); FS.append((b, b + 1, b + 2, b + 3)); CS_.append(lc)
    me = bpy.data.meshes.new(name); me.from_pydata(VS, [], FS); ca = me.color_attributes.new("col", "FLOAT_COLOR", "CORNER"); pal = {c: (*_rgb(c), 1.0) for c in set(CS_)}
    ca.data.foreach_set("color", [v for c in CS_ for v in pal[c] * 4]); me.update()
    ob = _link(bpy.data.objects.new(name, me)); ob.data.materials.append(_attr_mat(rough=0.6, bump=0.0, noise=0.08)); ob.location = at
    return ob


def grove(name, x0, x1, y0, y1, n, at, seed, h=(5.5, 8.5)):
    r = rnd(seed); return bamboo(name, [(r.uniform(x0, x1), r.uniform(y0, y1)) for _ in range(n)], at, seed, h)


def lumps(name, c, n, R, H, seed=1, s=(0.13, 0.2)):
    """a heap of bamboo-green dung"""
    mb = MeshBuilder(name); r = rnd(seed)
    for k in range(n):
        u = (k / n); a = k * 2.4; d = R * (1 - u) * math.sqrt(r.uniform(0.3, 1)); sz = r.uniform(*s)
        mb.ball((math.cos(a) * d, math.sin(a) * d * 0.7, sz * 0.6 + H * u), sz, r.choice(["#8a7a3a", "#7c6e33", "#988846"]), sub=3, squash=(1.25, 0.9, 0.8))
    return mb.done(_attr_mat(rough=0.8, bump=0.08, noise=0.12), at=c, smooth=True)


# ================================================================= FOREST (origin)
terrain((-2, 8, 0), size=(90, 70), color="#8fc866", hills=0.0, seed=3)
box((50, 3.4, 0.02), V(-3, 1.6, 0.0), M("#dcc48e", "sand"), bevel=0, name="path")
grove("grove_back", -22, 16, 5.2, 13, 210, V(0, 0, 0), 4)
grove("grove_far", -30, 26, 14, 24, 150, V(0, 0, 0), 8, h=(8, 12))
scatter((-3, 4.3, 0), size=(40, 1.8), n=260, seed=5)
scatter((-3, -1.6, 0), size=(40, 2.4), n=160, seed=6)
for (x, y, s) in ((-3.6, 4.4, 0.5), (2.9, 4.2, 0.6), (-10.0, 4.5, 0.55), (4.6, 4.8, 0.45)): rock((x, y, 0), size=s, seed=int(s * 100))
clouds((0, 20, 0), n=12, radius=110, height=(26, 44), seed=5)
# the food table
TB = V(-6.9, 2.75, 0)
box((2.0, 0.8, 0.07), TB + V(0, 0, 0.72), M("#b98a5a", "wood"), bevel=0.02, name="table")
for sx in (-0.88, 0.88): box((0.08, 0.66, 0.72), TB + V(sx, 0, 0), M("#7a5233", "wood"), bevel=0.01, name="table_leg")
for (x, c) in ((-0.55, "#f6d9a0"), (0.0, "#e98b4a"), (0.55, "#8fd18a")):
    cyl(0.24, 0.03, TB + V(x, -0.1, 0.79), M("#ffffff", "paint"), name="dish"); ball(0.17, TB + V(x, -0.1, 0.83), M(c, "paint"), squash=(1, 1, 0.65), name="food")
plate_text("GRATIS", TB + V(0, -0.45, 0.4), 0.3, "#ffd24a", *SH["makan"], pop=SH["makan"][0] + 0.25)
# the hut
HT = V(-13.0, 4.6, 0)
box((3.4, 2.4, 2.3), HT, M("#f0dcb4", "planks", scale=0.25), bevel=0.03, name="hut")
rf = cone(2.9, 1.5, HT + V(0, 0, 2.25), M("#c65b3c", "paint", var=0.2), seg=4, name="hut_roof"); rf.rotation_euler = (0, 0, math.radians(45)); rf.scale = (1.0, 0.8, 1.0)
box((0.85, 0.06, 1.75), HT + V(0, -1.22, 0), M("#7a5233", "wood"), bevel=0.01, name="hut_door"); ball(0.05, HT + V(0.28, -1.28, 0.85), M("#d9b44a", "metal"), name="hut_knob")
for sx in (-1.12, 1.12):
    box((0.8, 0.05, 0.8), HT + V(sx, -1.21, 0.95), M("#ffffff", "paint"), bevel=0.01, name="hut_frame"); plane((0.66, 0.66), HT + V(sx, -1.25, 1.35), M("#ffe9a8", "glow", emit=0.7), rot=(90, 0, 0), name="hut_window")
plate_text("GRATIS", V(-13.0, 2.0, 2.4), 0.3, "#ffd24a", *SH["rumah"], pop=SH["rumah"][0] + 0.25)
# the loan car (no brand): boxy, red, seen from the side
CR = V(8.0, 2.75, 0); RED = M("#d8433a", "paint")
car = [box((3.5, 1.5, 0.62), CR + V(0, 0, 0.42), RED, bevel=0.14, name="car_body"), box((1.75, 1.3, 0.66), CR + V(-0.55, 0, 1.0), RED, bevel=0.14, name="car_cabin"),
       box((0.7, 0.03, 0.42), CR + V(-0.98, -0.65, 1.1), M("#a9d6ff", "glow", emit=0.35), bevel=0.02, name="car_glass"), box((0.7, 0.03, 0.42), CR + V(-0.14, -0.65, 1.1), M("#a9d6ff", "glow", emit=0.35), bevel=0.02, name="car_glass"),
       box((3.56, 1.54, 0.14), CR + V(0, 0, 0.36), M("#3a3f4c", "paint"), bevel=0.03, name="car_sill"), ball(0.12, CR + V(1.68, -0.62, 0.78), M("#fff3c0", "glow", emit=1.2), name="car_lamp")]
for sx in (-1.1, 1.1):
    car += [cyl(0.38, 0.26, CR + V(sx, -0.64, 0.38), M("#22252e", "paint"), axis="Y", name="tyre", origin="center"), cyl(0.2, 0.28, CR + V(sx, -0.65, 0.38), M("#c9ced8", "metal"), axis="Y", name="rim", origin="center")]
cg = group(car, "car"); 
plate_text("DIPINJAMI", V(7.2, 1.9, 2.55), 0.26, "#ffffff", *SH["mobil"], pop=SH["mobil"][0] + 0.25)
# the wooden sign
SG = V(0.55, 2.5, 0)
for sx in (-0.62, 0.62): cyl(0.05, 1.7, SG + V(sx, 0.06, 0), M("#7a5233", "wood"), name="sign_post")
sg = [box((1.7, 0.08, 0.95), SG + V(0, 0, 0.85), M("#c9935a", "wood"), bevel=0.02, name="sign")]
sg += [text3d("2014", SG + V(0, -0.06, 1.52), size=0.42, mat=M("#ffffff", "paint"), depth=0.01), text3d("SICHUAN", SG + V(0, -0.06, 1.1), size=0.27, mat=M("#fff0b8", "paint"), depth=0.01)]
for o in [x for x in bpy.data.objects if x.name.startswith("sign")] + sg[1:]: show_at(o, SH["sungguhan"][0], SH["tahun"][1])
plate_text("Rp 400 JUTA", V(0.0, 1.75, 2.45), 0.3, "#ffd24a", 0.0, SH["nemenin"][1])
plate_text("365 HARI", V(0.0, 1.9, 2.4), 0.34, "#ffffff", *SH["hari365"], pop=SH["hari365"][0] + 0.15)

# ================================================================= PEN (x = 2000)
PN = V(2000, 0, 0)
terrain(PN + V(0, 8, 0), size=(70, 60), color="#b9b27a", hills=0.0, seed=6)
box((26, 0.3, 1.5), PN + V(1, 6.0, 0), M("#cfc6b4", "paint", var=0.06), bevel=0.04, name="pen_back"); box((26.2, 0.42, 0.14), PN + V(1, 6.0, 1.5), M("#8d8676", "paint"), bevel=0.03, name="pen_cap")
grove("pen_grove", -14, 16, 7.0, 13, 150, PN, 14)
for (x, w, z) in ((1.6, 2.6, 0.5), (1.6, 1.9, 1.2)): box((w, 1.0, 0.12), PN + V(x + 0.6, 5.0, z), M("#a0764e", "planks", scale=0.3), bevel=0.02, name="deck")
for sx in (0.95, 1.55, 2.85, 3.45): cyl(0.08, 1.6, PN + V(sx, 5.0, 0), M("#7a5233", "wood"), name="deck_post")
scatter(PN + V(0, 4.9, 0), size=(24, 1.4), n=130, seed=15)
litter(PN + V(1, 2.4, 0), size=(22, 4), n=160, seed=9, weights=(("straw", 60), ("leaf", 30), ("pebble", 10)))
lumps("dung_hill", PN + V(0.15, 2.75, 0), 90, 0.62, 0.72, seed=2)
flies = [ball(0.018, PN + V(0.15 + 0.5 * math.cos(k * 1.3), 2.35, 1.0 + 0.3 * math.sin(k * 2.1)), M(INK, "paint"), seg=8, name="fly") for k in range(7)]
for k, o in enumerate(flies): wobble(o, SH["duka"][0], SH["cerita"][1], axis=0, amp=0.09, hz=1.7 + 0.3 * k); wobble(o, SH["duka"][0], SH["cerita"][1], axis=2, amp=0.07, hz=2.3 - 0.2 * k)
for o in flies + [x for x in bpy.data.objects if x.name.startswith("dung_hill")]: show_at(o, SH["duka"][0], SH["cerita"][1])
# the scale, 50 kg
SC = PN + V(5.35, 2.7, 0)
box((1.15, 0.8, 0.14), SC, M("#6f7888", "metal"), bevel=0.03, name="scale_base"); cyl(0.05, 1.5, SC + V(0, 0.36, 0.1), M("#6f7888", "metal"), name="scale_post")
cyl(0.36, 0.1, SC + V(0, 0.3, 1.62), M("#ffffff", "paint"), axis="Y", name="scale_dial", origin="center"); lumps("dung_scale", SC + V(0, -0.05, 0.14), 46, 0.42, 0.5, seed=3)
nd = box((0.035, 0.02, 0.28), SC + V(0, 0.23, 1.62), M("#e0393a", "paint"), bevel=0, name="needle"); nd.rotation_euler = (0, math.radians(-110), 0)
key_move(nd, SH["limapuluh"][0], SH["limapuluh"][0] + 0.7, rot=(0, 110, 0), kind="out")
plate_text("50 KG", V(2005.35, 2.1, 0.33), 0.2, "#ffd24a", *SH["limapuluh"], pop=SH["limapuluh"][0] + 0.2)
plate_text("+ 50 KG", V(1995.6, 1.9, 2.3), 0.32, "#b6f07a", *SH["bambu"], pop=CUE["bambu2"])
# split dung on a bench
BN = PN + V(8.3, 2.6, 0)
box((1.5, 0.7, 0.08), BN + V(0, 0, 0.72), M("#b98a5a", "wood"), bevel=0.02, name="bench")
for sx in (-0.65, 0.65): box((0.08, 0.6, 0.72), BN + V(sx, 0, 0), M("#7a5233", "wood"), bevel=0.01, name="bench_leg")
for sx in (-1, 1):
    h_ = group([ball(0.22, BN + V(sx * 0.2, -0.05, 0.98), M("#8a7a3a", "paint", var=0.2), squash=(0.75, 1, 0.95), name="half"), ball(0.17, BN + V(sx * 0.09, -0.12, 0.98), M("#b7b254", "paint", var=0.3), squash=(0.4, 0.95, 0.9), name="fibre")], "half_g", at=BN + V(sx * 0.2, 0, 0.98))
    h_.location.x -= sx * 0.13; h_.keyframe_insert("location", frame=1); key_move(h_, SH["belah"][0] + 0.35, SH["belah"][0] + 0.8, to=h_.location + V(sx * 0.2, 0, 0), kind="out")
plate_text("SEHAT", V(2000.75, 1.7, 1.75), 0.24, "#8ff0a0", *SH["sehat"], pop=SH["sehat"][0] + 0.7)
plate_text("Rp 4 JUTA", V(2000.0, 1.8, 2.4), 0.3, "#ff9a8a", *SH["empat"], pop=SH["empat"][0] + 1.6)

# ================================================================= GATE (x = -2000)
GT = V(-2000, 0, 0)
terrain(GT + V(0, 8, 0), size=(70, 60), color="#8fc866", hills=0.0, seed=8)
box((6.4, 14, 0.02), GT + V(0, 3, 0), M("#cfc3ad", "cobble" if False else "paint", var=0.08), bevel=0, name="plaza")
grove("gate_grove", -14, -3.6, 5.0, 12, 80, GT, 24); grove("gate_grove2", 3.6, 14, 5.0, 12, 80, GT, 25); grove("gate_grove3", -8, 8, 13, 19, 90, GT, 26, h=(7, 10))
for sx in (-2.7, 2.7): box((0.55, 0.55, 3.5), GT + V(sx, 5.0, 0), M("#c65b3c", "paint"), bevel=0.05, name="gate_post")
box((6.6, 0.5, 0.75), GT + V(0, 5.0, 3.3), M("#c65b3c", "paint"), bevel=0.05, name="gate_beam"); box((7.2, 0.8, 0.16), GT + V(0, 5.0, 4.05), M("#3f6b4a", "paint"), bevel=0.04, name="gate_cap")
text3d("TAMAN PANDA", GT + V(0, 4.72, 3.68), size=0.5, mat=M("#fff0b8", "glow", emit=0.5), depth=0.02)
plate_text("KAMPANYE", V(-2000, 1.3, 2.35), 0.32, "#ffd24a", *SH["kampanye"], pop=SH["kampanye"][0] + 0.5)
plate_text("280 PELAMAR", V(-2000, 1.4, 2.5), 0.27, "#ffffff", *SH["pelamar"], pop=CUE["angka280"] + 0.15)
plate_text("Rp 400 JUTA?", V(-2000, 1.4, 2.1), 0.22, "#ffd24a", *SH["gaji"])
scatter(GT + V(-5.6, 3, 0), size=(4, 8), n=90, seed=25); scatter(GT + V(5.6, 3, 0), size=(4, 8), n=90, seed=27)

# ================================================================= OFFICE (x = 4000)
OX = 4000.0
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
text3d("SEMANGAT!", OF + V(-3.96, 2.2, 1.6), size=0.1, mat=M("#ffffff", "paint"), depth=0.002, rot=(90, 0, 90))
light("AREA", OF + V(-1.2, 1.0, 2.85), energy=170, color=(1.0, 0.97, 0.92), radius=2.4, reach=10)
light("AREA", OF + V(1.8, 1.4, 2.85), energy=150, color=(1.0, 0.97, 0.92), radius=2.4, reach=10)
light("AREA", OF + V(-1.6, 3.6, 1.8), energy=40, color=(0.85, 0.93, 1.0), radius=1.6, reach=6, rot=(-90, 0, 0))
img_plane(os.path.join(STORY, "screens", "ad.jpg"), 1.7, 1.0625, OF + V(2.3, 3.82, 1.62), "ad_board", strength=0.9)
for w_, l_, a_ in ((0.025, 0.14, 60), (0.018, 0.19, -30)):          # clock hands
    hd = box((w_, 0.01, l_), OF + V(0, 3.81, 2.3), M(INK, "paint"), bevel=0, name="clock_hand"); hd.rotation_euler = (0, math.radians(a_), 0)
plate_text("0", OF + V(0.1, 1.2, 2.35), 0.55, "#ff6a5a", *SH["nol"], pop=CUE["nol"] + 0.05)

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
            ob.rotation_euler.y += math.radians(PLAN.get("roll", {}).get(cid, 0))          # a card that leans (the bite)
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

# ================================================================= shots: (aim, yaw, dist, pitch, lens, look, move)
SX = {"forest": 0.0, "gold": 0.0, "pen": 2000.0, "gate": -2000.0, "office": 4000.0}


def go(name, where, aim, yaw, dist, pitch=3, lens=16, look=None, **mv):
    a, b = SH[name]; d = b - a
    c = Cam(a, b, (SX[where] + aim[0], aim[1], aim[2]), yaw=yaw, dist=dist, pitch=pitch, lens=lens, look=look or {"gate": "forest"}.get(where, where), into="cut", creep=None, name=name)
    for k, v in mv.items(): getattr(c, k)(v, dur=d)
    return c


go("hook", "forest", (0.0, 2.3, 1.35), 4, 4.3, push=0.2)
go("nemenin", "forest", (0.05, 2.3, 1.35), -8, 3.7, arc=12)
go("makan", "forest", (-6.9, 3.0, 1.2), 8, 3.9, 6, push=0.15)
go("rumah", "forest", (-13.0, 3.2, 1.45), -6, 5.0, 4, push=0.15)
go("mobil", "forest", (7.8, 2.4, 1.4), 4, 6.1, 4, arc=-10)
go("sungguhan", "forest", (-0.6, 2.4, 1.3), -6, 5.3, 5, push=0.1)
go("tahun", "forest", (-0.02, 2.4, 1.25), 4, 4.5, 3, push=0.1)
go("bayu", "office", (0.3, 1.8, 1.35), -6, 3.1, 2, push=0.2)
go("tugas", "gold", (0.0, 2.3, 1.2), -10, 4.0, look="gold", arc=14)
go("hari365", "gold", (0.0, 2.3, 1.4), 8, 4.4, look="gold", pull=0.15)
go("suka", "forest", (0.6, 2.3, 0.95), 0, 2.6, 2, push=0.3)
go("duka", "pen", (0.12, 2.7, 1.05), 0, 4.5, 6, push=0.2)
go("cerita", "pen", (0.1, 2.8, 1.15), -8, 4.7, 6, arc=16)
go("limapuluh", "pen", (4.85, 2.6, 1.15), 8, 3.7, 4, push=0.2)
go("bambu", "pen", (-4.3, 2.4, 1.3), -4, 4.4, 3, track=0.4)
go("belah", "pen", (7.95, 2.7, 1.15), -6, 3.3, 8, push=0.15)
go("sehat", "pen", (0.0, 2.3, 1.2), 10, 3.9, 3, arc=-12)
go("main", "pen", (0.0, 2.3, 1.2), -8, 3.9, 3, push=0.15)
go("gigit", "pen", (0.0, 2.2, 1.0), 4, 3.9, 2, push=0.15)
go("gaji", "gate", (0.0, 1.9, 1.4), -8, 3.9, 2, push=0.15)
go("kampanye", "gate", (0.0, 2.6, 1.7), 4, 5.4, 3, pull=0.15)
go("empat", "pen", (0.0, 2.3, 1.35), 8, 4.2, 3, look="gold", push=0.15)
go("marah", "office", (0.25, 1.8, 1.35), 8, 3.1, 2, push=0.2)
go("siapa", "office", (-0.3, 1.7, 1.4), -8, 2.0, 0, 17, push=0.2)
go("banyak", "office", (0.15, 1.8, 1.35), -6, 3.1, 2, push=0.1)
go("antre", "gate", (0.0, 2.4, 1.3), -14, 4.2, 3, arc=10)
go("pelamar", "gate", (0.0, 2.8, 1.7), 8, 5.6, 6, pull=0.25)
go("lolos", "office", (0.12, 1.8, 1.35), 6, 3.2, 1, push=0.15)
go("nol", "office", (0.05, 1.8, 1.4), 0, 3.5, 2, push=0.25)

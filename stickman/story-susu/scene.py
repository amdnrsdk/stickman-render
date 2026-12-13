# Susu di rak belakang (endL, Trik Harga #3), Blender version. No voice here: sound and captions are added on the laptop.
# Sets: STORE at the origin (street y < -2.5, front glass wall y = 0, aisles, chiller at the back y = 9.4-10.2,
#       cold room y = 10.2-12.6 with a loading door, back alley and a refrigerated truck beyond)
#       OFFICE at x = 60 (two desks, window, whiteboard, door on the left wall)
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

LOOKS["store"] = dict(LOOKS["story_room"], zen=(0.62, 0.64, 0.66), hor=(0.64, 0.66, 0.68), gnd=(0.4, 0.4, 0.42), world=0.55,
                      haze=(0.8, 0.82, 0.86), sat=1.06, char=(1.0, 1.0, 1.0))
LOOKS["cold"] = dict(LOOKS["store"], zen=(0.4, 0.5, 0.66), hor=(0.42, 0.52, 0.7), world=0.5, char=(0.86, 0.92, 1.04))
LOOKS["office"] = dict(LOOKS["story_room"], zen=(0.55, 0.55, 0.52), hor=(0.6, 0.58, 0.54), world=0.55, sat=1.05, char=(1.0, 0.98, 0.95))
LOOKS["street"] = dict(LOOKS["story_day"])

END = bpy.context.scene.frame_end
INK = "#1b1f2a"
rr = rnd(21)
T = lambda f: (f - 1) / FPS                       # frame -> seconds


def shelf_goods(mb, x0, x1, y, z_levels, depth, face, palette, seed=1, h=(0.18, 0.3), w=(0.09, 0.2)):
    """fill shelf levels with little product boxes along X (face = +1/-1: which side of the shelf they show on)"""
    r = rnd(seed)
    for z in z_levels:
        x = x0
        while x < x1 - 0.1:
            ww, hh = r.uniform(*w), r.uniform(*h)
            mb.box((x + ww / 2, y + face * depth * 0.25, z + hh / 2), (ww * 0.92, depth * 0.45, hh), r.choice(palette))
            x += ww


def shelf_goods_y(mb, y0, y1, x, z_levels, depth, face, palette, seed=1, h=(0.18, 0.3), w=(0.09, 0.2)):
    """the same along Y (for shelves running front-to-back); face = +1/-1 along X"""
    r = rnd(seed)
    for z in z_levels:
        y = y0
        while y < y1 - 0.1:
            ww, hh = r.uniform(*w), r.uniform(*h)
            mb.box((x + face * depth * 0.25, y + ww / 2, z + hh / 2), (depth * 0.45, ww * 0.92, hh), r.choice(palette))
            y += ww


CHIPS = ["#f5c331", "#e0393a", "#f08a2c", "#4caf50", "#2f6fd0"]
CHOC = ["#6a2fa0", "#7a4a2a", "#c0392b", "#8e5a3a", "#f2d36a"]
NOOD = ["#ef8a2c", "#e0393a", "#f5c331", "#ffffff", "#d84a2a"]
MISC = ["#2f6fd0", "#4caf50", "#f5c331", "#e0393a", "#9b59b6", "#1abc9c", "#ffffff", "#f08aa8"]
CANDY = ["#e8463a", "#f5c542", "#4a9ee8", "#5fc46a", "#f08aa8", "#9b59b6"]

# ================================================================= STORE
S = V(0, 0, 0)
tiles = MeshBuilder("store_floor")
for i in range(14):
    for j in range(22):
        tiles.box((-4.2 + i * 0.6 + 0.3, -0.0 + j * 0.6 + 0.3, 0.01), (0.585, 0.585, 0.02), "#eef0f2" if (i + j) % 2 else "#dfe3e8")
tiles.done(_attr_mat(rough=0.35, bump=0.03, noise=0.04), at=S)
box((8.4, 12.8, 0.02), S + V(0, 6.3, -0.02), M("#a9b0b8", "paint"), bevel=0, name="grout")
WALLC = M("#f3efe6", "paint", var=0.03)
box((0.2, 12.8, 3.0), S + V(-4.1, 6.3, 0), WALLC, bevel=0, name="wall_l")
box((0.2, 12.8, 3.0), S + V(4.1, 6.3, 0), WALLC, bevel=0, name="wall_r")
for cx_, w_ in ((-1.625, 5.15), (3.625, 1.15)):           # back wall of the cold room, with the loading opening x 0.95..3.05
    box((w_, 0.3, 3.6), S + V(cx_, 12.75, 0), M("#d6d0c4", "brick"), bevel=0, name="back_wall")
box((2.1, 0.3, 1.2), S + V(2.0, 12.75, 2.4), M("#d6d0c4", "brick"), bevel=0, name="back_wall_top")
# wall between the shop and the cold room (behind the chiller), with the staff door at the right
box((6.2, 0.2, 3.0), S + V(-1.0, 10.3, 0), WALLC, bevel=0, name="wall_chiller")
box((0.9, 0.2, 0.8), S + V(2.65, 10.3, 2.2), WALLC, bevel=0, name="wall_door_top")
box((0.9, 0.06, 2.2), S + V(3.55, 10.3, 0), WALLC, bevel=0, name="wall_door_side")
box((0.86, 0.05, 2.1), S + V(2.65, 10.24, 0), M("#9aa6b4", "metal", rough=0.5), bevel=0.01, name="staff_door")
text3d("STAF", S + V(2.65, 10.2, 1.75), size=0.14, mat=M("#ffffff", "glow", emit=0.6), depth=0.002)
for x in (-1.8, 1.8):
    box((3.4, 0.08, 0.3), S + V(x, 0.0, 2.7), M("#d8343a", "paint"), bevel=0, name="front_fascia")
ceil = [box((8.4, 12.8, 0.12), S + V(0, 6.3, 3.0), M("#f6f6f4", "paint"), bevel=0, name="ceiling")]
for y in (2.0, 4.6, 7.2, 9.4):
    for x in (-2.4, 0.0, 2.4):
        ceil.append(box((1.2, 0.3, 0.04), S + V(x, y, 2.95), M("#ffffff", "glow", emit=1.3), bevel=0, name="panel"))
# front glass wall + sliding door (x -0.8..0.8)
for x0, x1 in ((-4.0, -0.85), (0.85, 4.0)):
    plane((x1 - x0, 2.6), S + V((x0 + x1) / 2, 0.0, 1.3), M("#cfe8ff", "glow", emit=0.12, alpha=0.18), rot=(90, 0, 0), name="glass")
    for x in (x0, x1):
        box((0.08, 0.1, 2.7), S + V(x, 0.0, 0), M("#5e6670", "metal"), bevel=0.01, name="mullion")
box((8.0, 0.12, 0.1), S + V(0, 0.0, 2.6), M("#5e6670", "metal"), bevel=0.01, name="transom")
door_l = box((0.84, 0.05, 2.45), S + V(-0.42, 0.04, 0.05), M("#cfe8ff", "glow", emit=0.1, alpha=0.22), bevel=0.0, name="door_l")
door_r = box((0.84, 0.05, 2.45), S + V(0.42, 0.04, 0.05), M("#cfe8ff", "glow", emit=0.1, alpha=0.22), bevel=0.0, name="door_r")
for d_, sx in ((door_l, -1), (door_r, 1)):          # opens for Bayu at 5.6 s, closes at 7.4
    for t_, dx in ((0.0, 0), (5.5, 0), (6.0, 0.75), (7.2, 0.75), (7.7, 0)):
        d_.location.x = sx * (0.42 + dx); d_.keyframe_insert("location", frame=fr(t_))
text3d("SELAMAT DATANG", S + V(0, -0.03, 2.25), size=0.12, mat=M("#d8343a", "paint"), depth=0.004)

# gondolas: wall shelf left (x -3.75), two islands (x -1.15, +1.15), wall shelf right (x 3.75); y 2.6 .. 8.4
SH = M("#e9ecef", "metal", rough=0.5)
goods = MeshBuilder("goods")


def gondola(xc, depth, faces, y0=2.6, y1=8.4, hgt=1.55):
    box((depth, y1 - y0, 0.12), S + V(xc, (y0 + y1) / 2, 0), M("#8c96a2", "paint"), bevel=0.01, name="gondola_base")
    box((0.05, y1 - y0, hgt), S + V(xc, (y0 + y1) / 2, 0), SH, bevel=0.0, name="gondola_back")
    for z in (0.12, 0.5, 0.88, 1.26):
        box((depth, y1 - y0, 0.03), S + V(xc, (y0 + y1) / 2, z), SH, bevel=0.0, name="shelf")
    for y in (y0, y1):
        box((depth, 0.04, hgt), S + V(xc, y, 0), SH, bevel=0.0, name="gondola_end")


gondola(-3.75, 0.6, (1,))
gondola(-1.15, 0.9, (-1, 1))
gondola(1.15, 0.9, (-1, 1))
gondola(3.75, 0.6, (-1,))
LV = (0.15, 0.53, 0.91, 1.29)
# aisle 1 (x -2.45): left wall = chips (2.6-4.6), chocolate (4.6-6.4), noodles on DISKON (6.4-8.4); island side = drinks / misc
shelf_goods_y(goods, 2.6, 4.6, -3.75, LV, 0.6, 1, CHIPS, seed=1, h=(0.22, 0.32), w=(0.16, 0.24))
shelf_goods_y(goods, 4.6, 6.4, -3.75, LV, 0.6, 1, CHOC, seed=2, h=(0.1, 0.2), w=(0.08, 0.14))
shelf_goods_y(goods, 6.4, 8.4, -3.75, LV, 0.6, 1, NOOD, seed=3, h=(0.16, 0.24), w=(0.16, 0.22))
for xs, fc in ((-1.15, -1), (-1.15, 1), (1.15, -1), (1.15, 1), (3.75, -1)):
    shelf_goods_y(goods, 2.6, 8.4, xs, LV, 0.9 if abs(xs) < 2 else 0.6, fc, MISC, seed=int(xs * 10 + fc * 3 + 50))
goods.done(_attr_mat(rough=0.55, bump=0.02, noise=0.08), at=S)
# hanging aisle signs over aisle 1
for y, txt, col in ((3.6, "KERIPIK", "#f5c331"), (5.5, "COKELAT", "#7a4a2a"), (7.4, "MI INSTAN", "#ef8a2c")):
    box((0.03, 0.9, 0.3), S + V(-3.05, y, 2.05), M(col, "paint"), bevel=0.01, name="aisle_sign")
    text3d(txt, S + V(-3.0, y, 2.2), size=0.13, mat=M("#ffffff", "glow", emit=0.6), depth=0.002, rot=(90, 0, 90))
# DISKON flag on the noodles
disk = [box((0.02, 0.5, 0.32), S + V(-3.4, 7.3, 1.62), M("#f5e23a", "paint"), bevel=0.0, name="diskon"),
        text3d("DISKON", S + V(-3.38, 7.3, 1.78), size=0.11, mat=M("#d8343a", "paint"), depth=0.003, rot=(90, 0, 90))]
for k in range(3):
    text3d("%", S + V(-3.38, 7.12 + k * 0.18, 1.66), size=0.1, mat=M("#d8343a", "paint"), depth=0.003, rot=(90, 0, 90))

# chiller along the back (x -3.9 .. 2.1), glass doors glowing, milk cartons inside
CH0, CH1, CY = -3.9, 2.1, 9.8
box((CH1 - CH0, 0.8, 2.15), S + V((CH0 + CH1) / 2, CY, 0), M("#e2e6ea", "metal", rough=0.45), bevel=0.02, name="chiller")
box((CH1 - CH0 - 0.1, 0.05, 1.75), S + V((CH0 + CH1) / 2, CY - 0.36, 0.2), M("#dff2ff", "glow", emit=0.9), bevel=0, name="chiller_inside")
milk = MeshBuilder("milk")
for z in (0.25, 0.62, 0.99, 1.36):
    x = CH0 + 0.12
    while x < CH1 - 0.15:
        milk.box((x, CY - 0.42, z + 0.13), (0.1, 0.1, 0.26), "#fbfbfd")
        milk.box((x, CY - 0.475, z + 0.13), (0.102, 0.005, 0.07), "#2f6fd0")
        milk.box((x, CY - 0.42, z + 0.28), (0.07, 0.07, 0.04), "#2f6fd0")
        x += 0.13
milk.done(_attr_mat(rough=0.4, bump=0.0, noise=0.03, emit=0.15), at=S)
for k in range(7):
    x = CH0 + 0.43 + k * (CH1 - CH0 - 0.1) / 7
    box((0.04, 0.03, 1.8), S + V(x + 0.4, CY - 0.43, 0.18), M("#b8c0ca", "metal"), bevel=0, name="chiller_frame")
plane((CH1 - CH0, 1.8), S + V((CH0 + CH1) / 2, CY - 0.45, 1.1), M("#e8f6ff", "glow", emit=0.08, alpha=0.15), rot=(90, 0, 0), name="chiller_glass")
box((CH1 - CH0, 0.06, 0.42), S + V((CH0 + CH1) / 2, CY - 0.38, 2.15), M("#2f6fd0", "paint"), bevel=0.01, name="chiller_head")
text3d("SUSU & MINUMAN DINGIN", S + V((CH0 + CH1) / 2, CY - 0.42, 2.36), size=0.17, mat=M("#ffffff", "glow", emit=0.8), depth=0.003)

# cashier at the front left, candy rack beside it ("barang kecil yang menggoda")
box((1.7, 0.6, 0.95), S + V(-2.6, 1.6, 0), M("#d8343a", "paint"), bevel=0.02, name="counter")
box((1.8, 0.7, 0.05), S + V(-2.6, 1.6, 0.95), M("#f3f3f3", "paint"), bevel=0.01, name="counter_top")
box((0.4, 0.3, 0.3), S + V(-2.95, 1.45, 1.0), M("#2b2f3a", "paint"), bevel=0.02, name="register")
box((0.36, 0.04, 0.22), S + V(-2.95, 1.62, 1.35), M("#1e232c", "paint"), bevel=0.01, name="till_screen")
till_txt = text3d("Rp 150.000", S + V(-2.95, 1.65, 1.46), size=0.055, mat=M("#7dff9a", "glow", emit=2.0), depth=0.002, rot=(90, 0, 180))
show_at(till_txt, 19.5, 22.6)
candy = MeshBuilder("candy")
for lvl, z in enumerate((0.35, 0.65, 0.95)):
    for k in range(9):
        candy.box((-1.5 + (k % 9) * 0.07 - 0.28, 1.35 + (lvl % 2) * 0.03, z + 0.06), (0.06, 0.05, 0.12), CANDY[(k + lvl) % 6])
candy.done(_attr_mat(rough=0.4, bump=0.0, noise=0.05, emit=0.05), at=S)
box((0.7, 0.35, 1.05), S + V(-1.5, 1.35, 0), M("#f5c331", "paint"), bevel=0.02, name="candy_rack")
text3d("PROMO!", S + V(-1.5, 1.16, 1.15), size=0.11, mat=M("#d8343a", "paint"), depth=0.003)
# end-cap promo stacks facing the front, the tempting things on the way (shot 58-61.8)
endc = MeshBuilder("endcaps")
for xc in (-1.15, 1.15, 3.6):
    for k in range(6):
        for j in range(4):
            endc.box((xc - 0.3 + k * 0.12, 2.45, 0.2 + j * 0.22), (0.1, 0.14, 0.18), CANDY[(k * 3 + j) % 6])
endc.done(_attr_mat(rough=0.45, bump=0.0, noise=0.05, emit=0.05), at=S)
for xc in (-1.15, 1.15):
    box((0.9, 0.3, 0.12), S + V(xc, 2.42, 0), M("#8c96a2", "paint"), bevel=0.01, name="endcap_base")
    box((0.02, 0.6, 0.25), S + V(xc, 2.34, 1.05), M("#f5e23a", "paint"), bevel=0, rot=(0, 0, 90), name="endcap_sign")
    text3d("MURAH!", S + V(xc, 2.32, 1.17), size=0.09, mat=M("#d8343a", "paint"), depth=0.003)
# baskets stacked at the door
for k in range(4):
    box((0.5, 0.36, 0.06), S + V(1.35, 0.6, 0.06 + k * 0.08), M("#e0393a", "paint"), bevel=0.01, name="basket_stack")

# shop lights (keyed off during the night/top-down nothing: the shop is always lit)
for (x, y) in ((-2.4, 2.4), (0.0, 2.4), (2.4, 2.4), (-2.4, 6.0), (0.0, 6.0), (2.4, 6.0), (-1.0, 8.8)):
    light("AREA", S + V(x, y, 2.85), energy=150, color=(1.0, 0.99, 0.97), radius=1.6, reach=9)

# ---------------- front: sidewalk, road, facade, sign
box((30, 2.5, 0.12), S + V(0, -1.25, 0), M("#c9c3b8", "paint"), bevel=0.01, name="sidewalk")
box((30, 10, 0.02), S + V(0, -7.5, -0.02), M("#55585e", "paint"), bevel=0, name="road")
for k in range(6):
    box((1.6, 0.18, 0.01), S + V(-12 + k * 5, -6.5, 0.0), M("#f2f2f2", "paint"), bevel=0, name="lane")
box((8.4, 0.3, 0.8), S + V(0, -0.1, 3.0), M("#f5c331", "paint"), bevel=0.02, name="sign_board")
text3d("MINIMARKET", S + V(0, -0.27, 3.42), size=0.42, mat=M("#d8343a", "paint"), depth=0.02)
text3d("BUKA 24 JAM", S + V(2.9, -0.27, 3.15), size=0.13, mat=M("#2f6fd0", "paint"), depth=0.01)
for sx, col in ((-1, "#c7d6e6"), (1, "#e6d3c0")):
    box((8.0, 0.3, 6.5), S + V(sx * 8.4, 0.2, 0), M(col, "paint"), bevel=0.0, name="neighbour")
    for k in range(3):
        for j in range(2):
            plane((1.2, 1.1), S + V(sx * (5.5 + k * 2.6), 0.04, 1.5 + j * 2.6), M("#a9d6ff", "glow", emit=0.3), rot=(90, 0, 0), name="nb_win")
box((8.4, 0.3, 2.6), S + V(0, 0.15, 3.4), M("#eae4d8", "paint"), bevel=0, name="facade_top")
for x in (-6, 6):
    cyl(0.06, 4.2, S + V(x, -2.2, 0.12), M("#4a4f58", "metal"), name="lamp_pole")
    ball(0.2, S + V(x, -2.2, 4.3), M("#fff6d8", "glow", emit=1.5), name="lamp")
for x in (-9.5, 9.5):          # trees on the sidewalk
    cyl(0.12, 2.0, S + V(x, -1.6, 0.12), M("#6b4a30", "wood"), name="trunk")
    ball(1.1, S + V(x, -1.6, 2.6), M("#4f9a4a", "paint"), squash=(1, 1, 0.9), name="crown")

# ---------------- cold room (y 10.4..12.6) and the loading door
box((8.0, 2.2, 0.02), S + V(0, 11.5, 0.0), M("#c9d4de", "paint"), bevel=0, name="cold_floor")
CR = MeshBuilder("cold_crates")
for k, x in enumerate((-3.4, -2.6, -1.8, -1.0)):
    for j in range(4):
        CR.box((x, 12.2, 0.14 + j * 0.3), (0.62, 0.42, 0.28), "#2f6fd0")
        for q in range(4):
            CR.box((x - 0.21 + q * 0.14, 12.2, 0.32 + j * 0.3), (0.1, 0.1, 0.12), "#fbfbfd")
CR.done(_attr_mat(rough=0.5, bump=0.02, noise=0.05), at=S)
light("AREA", S + V(-1.0, 11.4, 2.8), energy=90, color=(0.78, 0.9, 1.0), radius=2.0, reach=6)
rparts = [box((2.1, 0.06, 2.4), S + V(2.0, 12.93, 0.0), M("#9aa1ab", "metal", rough=0.5), bevel=0.0, name="roller")]
rparts += [box((2.1, 0.08, 0.02), S + V(2.0, 12.97, 0.2 + k * 0.25), M("#7f8792", "metal"), bevel=0, name="roller_rib") for k in range(9)]
roll = group(rparts, "roll", at=S + V(2.0, 12.93, 0.0))
for t_, z_ in ((0.0, 0.0), (35.4, 0.0), (36.1, 2.3)):
    roll.location.z = z_; roll.keyframe_insert("location", frame=fr(t_))

# ---------------- back alley + refrigerated truck
box((30, 14, 0.02), S + V(0, 19.8, -0.02), M("#62656b", "paint"), bevel=0, name="alley")
box((30, 0.4, 4.0), S + V(0, 27.0, 0), M("#b9a48e", "brick"), bevel=0, name="alley_wall")
light("POINT", S + V(-1.0, 13.3, 2.9), energy=60, color=(1.0, 0.92, 0.75), radius=0.2, reach=7)
box((0.6, 0.15, 0.25), S + V(-1.0, 12.95, 2.8), M("#fff3c8", "glow", emit=1.2), bevel=0.02, name="dock_lamp")
TB = S + V(2.0, 14.1, 0)             # the truck's back when it is docked (a 1.1 m apron in front of the door)
tparts = [box((2.3, 5.0, 2.4), TB + V(0, 2.55, 0.55), M("#f4f6f8", "paint"), bevel=0.04, name="truck_box"),
          box((2.3, 0.1, 0.5), TB + V(0, 2.55, 0.85), M("#2f6fd0", "paint"), bevel=0.0, name="stripe"),
          box((2.2, 1.6, 1.9), TB + V(0, 5.95, 0.5), M("#2f6fd0", "paint"), bevel=0.08, name="truck_cab"),
          box((2.0, 0.6, 0.7), TB + V(0, 6.78, 1.4), M("#a9d6ff", "glow", emit=0.4), bevel=0.04, name="windscreen"),
          box((2.3, 6.6, 0.3), TB + V(0, 3.3, 0.35), M("#2b2d33", "paint"), bevel=0.02, name="chassis")]
for side in (-1, 1):
    plane((2.6, 0.9), TB + V(side * 1.16, 2.6, 1.7), M("#2f6fd0", "paint"), rot=(90, 0, 90 * side), name="decal")
    tparts.append(text3d("SUSU SEGAR", TB + V(side * 1.17, 2.6, 1.75), size=0.34, mat=M("#ffffff", "paint"), depth=0.01, rot=(90, 0, -90 * side)))
    for y in (0.9, 4.0, 5.9):
        tparts.append(cyl(0.42, 0.3, TB + V(side * 1.0, y, 0.42), M("#1e1f24", "paint"), axis="X", name="wheel"))
flake = M("#2f6fd0", "paint")
for a in (0, 60, 120):
    tparts.append(box((0.08, 0.02, 0.9), TB + V(0, 0.03, 1.75), flake, bevel=0.0, rot=(0, a, 0), name="flake"))
tdoor = box((2.2, 0.04, 2.2), TB + V(0, 0.04, 0.6), M("#e2e6ea", "metal"), bevel=0.0, name="truck_doors"); tparts.append(tdoor)
truck = group(tparts, "truck", at=TB)
for t_, dy in ((0.0, 9.0), (33.0, 9.0), (35.6, 0.0)):
    truck.location = TB + V(0, dy, 0); truck.keyframe_insert("location", frame=fr(t_))
show_at(tdoor, None, 35.9)
# milk crates carried in on a trolley: from the truck into the cold room
cart = group([box((0.7, 0.5, 0.08), S + V(2.0, 13.4, 0.1), M("#5e6670", "metal"), bevel=0.01, name="trolley")] +
             [box((0.6, 0.42, 0.28), S + V(2.0, 13.4, 0.2 + j * 0.3), M("#2f6fd0", "paint"), bevel=0.02, name="crate") for j in range(3)],
             "cart", at=S + V(2.0, 13.4, 0))
for t_, y_ in ((0.0, 13.6), (36.2, 13.6), (37.9, 11.4)):
    cart.location.y = y_; cart.keyframe_insert("location", frame=fr(t_))
show_at(cart, 36.0, None)

# ---------------- top-down map overlays (shown only in the overhead shots)
def dots(path, t0, t1, col, r=0.11, name="dot"):
    """glowing dots along a polyline, appearing one after another between t0 and t1"""
    pts = []
    for a, b in zip(path, path[1:]):
        n = max(1, int((V(b) - V(a)).length / 0.42))
        for i in range(n): pts.append(V(a).lerp(V(b), i / n))
    pts.append(V(path[-1]))
    obs = []
    for i, p in enumerate(pts):
        o = cyl(r, 0.02, S + V(p.x, p.y, 3.25), M(col, "glow", emit=2.2), seg=16, name=name)
        show_at(o, t0 + (t1 - t0) * i / max(1, len(pts) - 1), None); obs.append(o)
    return obs


# short green route: truck -> roller door -> cold room -> chiller
G1 = dots([(2.0, 16.0), (2.0, 12.0), (0.0, 11.3), (0.0, 10.4)], 41.2, 42.6, "#3ddc84", r=0.14, name="dot_g")
# long red route: front door -> aisle 3 -> across -> aisle 1 -> back -> chiller
R1 = dots([(0.0, -0.4), (0.0, 1.8), (2.45, 2.2), (2.45, 8.9), (0.0, 8.9), (0.0, 2.2), (-2.45, 2.2), (-2.45, 8.9), (-1.0, 9.0)], 47.4, 51.0, "#ff4d4d", r=0.12, name="dot_r")
labels = [text3d("PINTU", S + V(0.0, -1.2, 3.3), size=0.45, mat=M("#ffffff", "glow", emit=1.2), depth=0.01, rot=(0, 0, 0)),
          text3d("SUSU", S + V(-1.0, 9.8, 3.3), size=0.45, mat=M("#ffffff", "glow", emit=1.2), depth=0.01, rot=(0, 0, 0)),
          text3d("TRUK", S + V(2.0, 18.5, 3.3), size=0.45, mat=M("#ffffff", "glow", emit=1.2), depth=0.01, rot=(0, 0, 0))]
short = text3d("PENDEK!", S + V(3.6, 14.6, 3.3), size=0.5, mat=M("#3ddc84", "glow", emit=1.6), depth=0.01, rot=(0, 0, 0))
far = text3d("JAUH!", S + V(-3.0, -1.0, 3.3), size=0.5, mat=M("#ff4d4d", "glow", emit=1.6), depth=0.01, rot=(0, 0, 0))
TOP = ((39.6, 43.6), (45.6, 51.2))
for o in labels + G1 + R1 + [short, far]:
    o.hide_render = True; o.keyframe_insert("hide_render", frame=1)
for o in labels:
    for a, b in TOP:
        o.hide_render = False; o.keyframe_insert("hide_render", frame=fr(a)); o.hide_render = True; o.keyframe_insert("hide_render", frame=fr(b))
for o, a, b in [(x, None, 43.6) for x in G1] + [(short, 42.6, 43.6)] + [(x, None, 51.2) for x in R1] + [(far, 50.4, 51.2)]:
    # dots already appear in order; hide them again when their overhead shot ends
    o.hide_render = True; o.keyframe_insert("hide_render", frame=fr(b))
    if a is not None:
        o.hide_render = False; o.keyframe_insert("hide_render", frame=fr(a))
for o in labels + G1 + R1 + [short, far]: _constant(o)
# the ceiling (and its lamps) lifts away for the overhead shots
for o in ceil:
    o.hide_render = False; o.keyframe_insert("hide_render", frame=1)
    for a, b in TOP:
        o.hide_render = True; o.keyframe_insert("hide_render", frame=fr(a)); o.hide_render = False; o.keyframe_insert("hide_render", frame=fr(b))
    _constant(o)

# ================================================================= OFFICE (x = 60)
OF = V(60, 0, 0)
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
# window (left of the back wall) with a city outside
plane((2.2, 1.4), OF + V(-1.6, 3.89, 1.75), M("#a9d6ff", "glow", emit=0.8), rot=(90, 0, 0), name="o_glass")
for k in range(4):
    box((0.4 + k % 2 * 0.2, 0.02, 0.5 + k * 0.17), OF + V(-2.4 + k * 0.5, 3.885, 1.05), M("#7d93b0", "glow", emit=0.35), bevel=0, name="city")
for dx, dz, w, h in ((0, 0, 2.36, 0.08), (0, 1.48, 2.36, 0.08), (-1.14, 0, 0.08, 1.56), (1.14, 0, 0.08, 1.56), (0, 0, 0.05, 1.5)):
    box((w, 0.08, h), OF + V(-1.6 + dx, 3.86, 1.03 + dz), M("#f6f6f6", "paint"), bevel=0.01, name="o_frame")
# whiteboard on the back wall, right
box((2.3, 0.05, 1.35), OF + V(2.3, 3.87, 0.95), M("#fbfbfb", "paint"), bevel=0.02, name="whiteboard")
box((2.4, 0.08, 0.06), OF + V(2.3, 3.84, 0.92), M("#9aa1ab", "metal"), bevel=0.01, name="wb_tray")
for img_, a_, b_ in (("graph0", 51.2, 52.0), ("graph1", 52.0, None)):
    pg = _cutout(os.path.join(STORY, "screens", img_ + ".png"), (2.1, 1.4), (1.05, 0.7), "board_" + img_)
    pg.location = OF + V(2.3, 3.835, 1.62); show_at(pg, a_, b_)
# door on the left wall (Bayu and Hendra come back through it)
box((0.06, 1.0, 2.15), OF + V(-3.98, 0.3, 0), M("#8a5a34", "wood"), bevel=0.02, name="o_door")
ball(0.05, OF + V(-3.94, -0.05, 1.05), M("#d9b44a", "metal"), name="knob")
# desks: Rina's (left), Hendra's (right); monitors, mugs, plant, clock, posters
for dx, dy in ((-2.3, 2.6), (1.0, 2.5)):
    box((1.6, 0.8, 0.06), OF + V(dx, dy, 0.74), M("#b98a5a", "wood"), bevel=0.02, name="desk_top")
    for sx in (-0.72, 0.72):
        box((0.06, 0.7, 0.74), OF + V(dx + sx, dy, 0), M("#6b4a30", "wood"), bevel=0.01, name="desk_leg")
    box((0.6, 0.05, 0.38), OF + V(dx + 0.25, dy + 0.2, 0.95), M("#1e232c", "paint"), bevel=0.02, name="monitor")
    plane((0.54, 0.32), OF + V(dx + 0.25, dy + 0.17, 1.14), M("#7fb0e8", "glow", emit=0.6), rot=(90, 0, 0), name="screen")
    box((0.08, 0.08, 0.18), OF + V(dx + 0.25, dy + 0.2, 0.8), M("#1e232c", "paint"), bevel=0.01, name="stand")
    cyl(0.05, 0.1, OF + V(dx - 0.5, dy - 0.1, 0.8), M("#ffffff", "paint"), name="mug")
cyl(0.2, 0.35, OF + V(3.5, 3.4, 0), M("#c96f3c", "paint"), r2=0.24, name="pot")
for dx, dz, r in ((0, 0.55, 0.28), (-0.15, 0.45, 0.2), (0.16, 0.48, 0.2), (0.03, 0.78, 0.18)):
    ball(r, OF + V(3.5 + dx, 3.4, 0.35 + dz), M("#4f9a4a", "paint"), squash=(1, 1, 1.2), name="leaf")
cyl(0.24, 0.04, OF + V(0.0, 3.86, 2.3), M("#ffffff", "paint"), axis="Y", name="clock")
plane((0.6, 0.8), OF + V(-3.98, 2.2, 1.6), M("#f2b43a", "paint"), rot=(90, 0, 90), name="poster")
text3d("RAPAT 09.00", OF + V(-3.96, 2.2, 1.6), size=0.08, mat=M(INK, "paint"), depth=0.002, rot=(90, 0, 90))
light("AREA", OF + V(-1.2, 1.0, 2.85), energy=170, color=(1.0, 0.97, 0.92), radius=2.4, reach=10)
light("AREA", OF + V(1.8, 1.4, 2.85), energy=150, color=(1.0, 0.97, 0.92), radius=2.4, reach=10)
light("AREA", OF + V(-1.6, 3.6, 1.8), energy=40, color=(0.85, 0.93, 1.0), radius=1.6, reach=6, rot=(-90, 0, 0))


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
                    if len(cyc) == 2 and not walking:      # a talking pair: open the mouth only on the character's words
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
                on = (p is not None) and (k == cid or k == "__blob")
                if vis_prev.get(k) != on:
                    ob.hide_render = not on; ob.keyframe_insert("hide_render", frame=f); vis_prev[k] = on
        for ob in list(self.planes.values()) + [self.blob]:
            _constant(ob)
        _constant(self.root)


def _fcurves(ob):
    ad = ob.animation_data
    if not ad or not ad.action: return []
    try: return list(ad.action.fcurves)
    except Exception: return []


CAST = {n: Card(n, segs) for n, segs in PLAN["actors"].items() if segs}
# create every plane up front (so each gets a hidden key at frame 1), then bake
for c in CAST.values():
    for s in c.segs:
        for cid in (s.get("cycle") or [s["card"]]): c.plane(cid)
for c in CAST.values():
    c.bake()

# ================================================================= shots (seconds). yaw 0 = camera south of the aim looking north
OFp = lambda x, y, z: (60 + x, y, z)
Cam(0.0, 1.75, OFp(0.05, 1.0, 1.25), yaw=0, dist=3.0, pitch=4, lens=17, look="office", into="cut", creep=None, name="hook").hook(0.35)
Cam(1.75, 4.0, OFp(-0.3, 0.7, 0.75), yaw=-14, dist=2.3, pitch=-10, lens=16, look="office", into="cut", creep=None, name="basket").push(0.25, dur=2.0)
Cam(4.0, 6.2, (-1.2, -0.8, 2.6), yaw=-12, dist=8.5, pitch=8, lens=16, look="street", into="cut", creep=None, name="street").crane(-12, rise=-1.2, dur=2.2)
Cam(6.2, 9.5, (-1.75, 1.1, 1.25), yaw=165, dist=3.6, pitch=2, lens=15, look="store", into="cut", creep=None, name="entrance").push(0.2, dur=1.6).arc(-8, dur=1.6)
Cam(9.5, 11.7, (-2.45, 7.5, 1.3), yaw=0, dist=6.5, pitch=4, lens=18, look="store", into="cut", creep=None, name="aisle").fly(1.0, dur=2.2, shape="linear")
Cam(11.7, 13.9, (-2.45, 3.6, 1.2), yaw=-62, dist=2.6, pitch=4, lens=16, look="store", into="cut", creep=None, name="chips").arc(-8, dur=2.0)
Cam(13.9, 14.95, (-2.6, 5.4, 1.2), yaw=-40, dist=1.9, pitch=6, lens=17, look="store", into="cut", creep=None, name="choc").push(0.2, dur=1.0)
Cam(14.95, 17.3, (-3.0, 7.2, 1.45), yaw=-55, dist=2.2, pitch=2, lens=16, look="store", into="cut", creep=None, name="diskon").push(0.2, dur=0.8).arc(16, dur=1.4)
Cam(17.3, 19.5, (-2.45, 1.6, 1.2), yaw=-115, dist=3.9, pitch=6, lens=16, look="store", into="cut", creep=None, name="till").push(0.15, dur=2.0)
Cam(19.5, 22.4, (-2.3, 2.3, 1.05), yaw=-150, dist=1.5, pitch=8, lens=17, look="store", into="cut", creep=None, name="receipt").pull(0.35, dur=2.6)
Cam(22.4, 26.0, OFp(-0.3, 1.3, 1.15), yaw=8, dist=4.1, pitch=4, lens=14, look="office", into="cut", creep=None, name="mock").push(0.15, dur=2.0).arc(-8, dur=1.5)
Cam(26.0, 29.4, OFp(0.7, 1.2, 1.45), yaw=-12, dist=1.6, pitch=-4, lens=17, look="office", into="cut", creep=None, name="trap").push(0.25, dur=1.5).roll_to(-4, dur=1.2)
Cam(29.4, 32.5, OFp(-1.7, 2.1, 1.4), yaw=22, dist=1.7, pitch=2, lens=17, look="office", into="cut", creep=None, name="half").push(0.2, dur=2.5)
Cam(32.5, 37.8, (2.6, 15.6, 1.6), yaw=150, dist=8.0, pitch=10, lens=15, look="street", into="cut", creep=None, name="truck").arc(-14, dur=5.0, shape="ease")
Cam(37.8, 39.6, (-1.6, 11.9, 1.0), yaw=200, dist=2.4, pitch=8, lens=16, look="cold", into="cut", creep=None, name="cold").track(-0.6, dur=1.8)
Cam(39.6, 43.6, (0.6, 9.5, 0.0), yaw=0, dist=17.5, pitch=84, lens=18, look="store", into="cut", creep=None, name="map_short").push(0.06, dur=4.0)
Cam(43.6, 45.6, OFp(0.7, 2.4, 1.35), yaw=-10, dist=3.2, pitch=2, lens=16, look="office", into="cut", creep=None, name="but").push(0.2, dur=1.8)
Cam(45.6, 51.2, (0.0, 4.6, 0.0), yaw=0, dist=15.0, pitch=84, lens=18, look="store", into="cut", creep=None, name="map_long").push(0.08, dur=5.5)
Cam(51.2, 53.8, OFp(2.7, 3.4, 1.45), yaw=-6, dist=3.0, pitch=2, lens=16, look="office", into="cut", creep=None, name="graph").push(0.15, dur=2.4)
Cam(53.8, 57.9, (0.0, 1.0, 1.4), yaw=0, dist=1.2, pitch=2, lens=16, look="store", into="cut", creep=None, name="far").fly(5.5, dur=4.0, shape="ease")
Cam(57.9, 61.8, (-1.5, 1.9, 0.8), yaw=0, dist=1.4, pitch=10, lens=17, look="store", into="cut", creep=None, name="tempt").track(2.6, dur=3.8, shape="ease")
Cam(61.8, 63.9, OFp(-1.6, 2.1, 1.35), yaw=12, dist=2.2, pitch=2, lens=16, look="office", into="cut", creep=None, name="list").push(0.25, dur=2.0)
Cam(63.9, 65.1, (-1.0, 8.7, 1.2), yaw=-25, dist=2.0, pitch=4, lens=16, look="store", into="cut", creep=None, name="grab").push(0.15, dur=1.1)
Cam(65.1, 66.9, (-2.45, 1.8, 1.15), yaw=-125, dist=2.4, pitch=6, lens=16, look="store", into="cut", creep=None, name="pay").arc(-10, dur=1.7)
Cam(66.9, 69.5, OFp(0.5, 1.3, 1.35), yaw=-14, dist=2.2, pitch=-6, lens=16, look="office", into="cut", creep=None, name="boast").push(0.2, dur=2.4)
Cam(69.5, 71.8, OFp(-1.2, 1.2, 1.2), yaw=-30, dist=3.8, pitch=4, lens=15, look="office", into="cut", creep=None, name="back").arc(10, dur=2.2)
Cam(71.8, 74.1, OFp(-0.45, 1.2, 0.95), yaw=4, dist=4.3, pitch=2, lens=16, look="office", into="cut", creep=None, name="two_baskets").hook(0.25, dur=0.6).push(0.08, dur=1.5)

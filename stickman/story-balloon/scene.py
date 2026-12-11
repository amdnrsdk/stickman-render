# Balloon Post of Paris (1870-71). Kit v3 art look, History Rush extras:
# year-and-place label boards, a drawn map shot, a real CC0 painting frame.
from studio import *
from mathutils import Matrix
from studio import _constant

PARIS, WALL, STATION = V(0, 0, 0), V(1000, 0, 0), V(0, 1000, 0)
FIELD, TOURS, MAPS = V(-1000, 0, 0), V(0, -1000, 0), V(1000, 1000, 0)
PHOTO = V(-1000, 1000, 0)
Z = 0.06
use_painted(True)
OPTS["toon"] = True
OPTS["house_extras"] = True
OPTS["win_glow"], OPTS["win_col"] = 1.3, "#ffbf70"
use_v3_look(patch=0.1)
ink_comp()
haze(0.3, start=14, depth=130, falloff="LINEAR"); haze_reach(400)
OPTS["paint_drawn"] = 0.5
OPTS["win_dress"] = 2
OPTS["head_warm"] = True; OPTS["ink_grow"] = 11; OPTS["head_shade"] = 0.7
OPTS["paint_cobble"] = "stones"; OPTS["brick_k"] = 1.7
OPTS["art_calm"] = {"brick": (0.62, 0.74), "cobble": (0.66, 0.85, 1.12)}
OPTS["art_swap"] = {"coat_stand": ("coat_stand_b", 0.9), "drum": "drum_b", "dog": "dog_b"}
OPTS["art_blob"] = 0.6; OPTS["art_blob_len"] = 0.95
use_art(sheets={"brick": ("brick_wall", 2.9), "cobble": ("cobble_ground", 1.7)}, round=2)
PAD = 6 / FPS

def _n(w):
    return "".join(ch for ch in w.lower() if ch.isalnum())

def W(i, word, k=1):
    hits = [w for w in T.words if w["line"] == i and w["n"] == _n(word)]
    if len(hits) < k:
        raise KeyError(f"'{word}' #{k} not in line {i}: {[w['w'] for w in T.words if w['line'] == i]}")
    return hits[k - 1]["s"]

def ct(t):
    return round(t * FPS) / FPS

def on_cut(t):
    return ct(t) - 0.005

def window_vis(c, t_on=None, t_off=None, props=()):
    on = on_cut(t_on) - PAD if (t_on is not None and t_on > 0) else None
    off = None if t_off is None else on_cut(t_off) + PAD
    if on is not None:
        c.show(on)
    if off is not None:
        c.hide(off)
    for p in props:
        if p is not None:
            show_at(p, on, off)

def label_board(O, x, y, line1, line2, t_on, t_off, w=4.4, ts=1.0):
    parts = [box((w, 0.1, 1.5), O + V(x, y, 0.6), M("#2b2620", "planks", scale=0.4), bevel=0.02, name="label_board"),
             box((w + 0.16, 0.12, 0.1), O + V(x, y, 2.07), M("#d9ac3c", "gold"), bevel=0.01, name="label_trim"),
             text3d(line1, O + V(x, y - 0.07, 1.72), size=0.34 * ts, mat=M("#f4ecd8", emit=0.25), depth=0.008, name="label_l1"),
             text3d(line2, O + V(x, y - 0.07, 1.18), size=0.24 * ts, mat=M("#e8c46a", emit=0.2), depth=0.008, name="label_l2")]
    for sx in (-w * 0.38, w * 0.38):
        parts.append(box((0.12, 0.12, 1.4), O + V(x + sx, y + 0.05, 0), M("#3b2a1e", "wood"), name="label_post"))
    g = group(parts, "label_board")
    show_at(g, on_cut(t_on) - PAD, on_cut(t_off) + PAD)
    return g

BRICK = M("#a26150", "brick", scale=0.9, key="wall_brick_red_v3")
BRICK_Y = M("#c99a5e", "brick", scale=0.9, key="wall_brick_yellow")
CREAM = M("#efe4cc"); STONE = M("#b9ab92", "stone", scale=1.4, key="wall_stone")
SLATE = M("#4b5262", "brick", scale=0.45, color2="#3a404c")
GOLD = M("#d9ac3c", "gold"); COBBLE = M("#c4aa7c", "cobble", scale=0.78)
PAPER = M("#f2ecdc"); RWOOD = M("#6b4423", "wood", scale=0.3)
REDC = M("#c23a2e", "fabric"); NAVY = M("#22409a", "fabric")
CANVAS = M("#e8dcc0", "fabric"); MUD = M("#6b543a", "dirt", scale=1.2)

def balloon(at, scale=1.0, col="#c23a2e", col2="#f2ecdc", name="balloon"):
    """gas balloon from shapes: striped envelope, net ropes, basket, mail sacks.
    Group origin at basket base centre; key_move the group to fly it."""
    s = scale
    parts = []
    parts.append(ball(1.55 * s, at + V(0, 0, 3.35 * s), M(col, "fabric"), squash=(1, 1, 1.18), seg=28, name=name + "_env"))
    # cream horizontal bands (gore stripes read as fangs in hook still v2)
    for dz, rr in ((0.85, 1.42), (-0.85, 1.42)):
        band = [at + V(math.cos(a) * rr * s, math.sin(a) * rr * s, (3.35 + dz) * s) for a in [i * 0.42 for i in range(16)]]
        band.append(band[0])
        parts.append(tube(band, 0.07 * s, M(col2, "fabric"), name=name + "_band2"))
    parts.append(ball(0.55 * s, at + V(0, 0, 5.05 * s), M(col2, "fabric"), squash=(1, 1, 0.55), seg=16, name=name + "_cap"))
    parts.append(cone(0.42 * s, 0.7 * s, at + V(0, 0, 1.25 * s), M(col, "fabric"), seg=20, name=name + "_throat"))
    # basket: woven box with rim and mail sacks
    parts.append(box((1.05 * s, 1.05 * s, 0.85 * s), at + V(0, 0, 0), M("#8a6238", "wood", scale=0.35), bevel=0.04, name=name + "_basket"))
    parts.append(box((1.18 * s, 1.18 * s, 0.12 * s), at + V(0, 0, 0.82 * s), RWOOD, bevel=0.02, name=name + "_rim"))
    for dx, dy in ((-0.28, -0.2), (0.3, 0.15), (0.05, -0.35)):
        parts.append(ball(0.30 * s, at + V(dx * s, dy * s, 0.92 * s), CANVAS, squash=(1, 1, 0.75), seg=14, name=name + "_sack"))
    # ropes basket corners to envelope equator
    for dx, dy in ((-0.5, -0.5), (0.5, -0.5), (-0.5, 0.5), (0.5, 0.5)):
        parts.append(tube([at + V(dx * s, dy * s, 0.85 * s), at + V(dx * 2.2 * s, dy * 2.2 * s, 2.2 * s),
                           at + V(dx * 2.9 * s, dy * 2.9 * s, 3.3 * s)], 0.022 * s, M("#3a2a1a"), name=name + "_rope"))
    # equator band
    ring = [at + V(math.cos(a) * 1.57 * s, math.sin(a) * 1.57 * s, 3.35 * s) for a in [i * 0.42 for i in range(16)]]
    ring.append(ring[0])
    parts.append(tube(ring, 0.035 * s, M("#3a2a1a"), name=name + "_band"))
    return group(parts, name, at=at)

def plain_crate(at, s=0.7, rot=0):
    return box((s, s, s * 0.8), at, M("#b98a5a", "planks", scale=0.5), bevel=0.02, rot=(0, 0, rot), name="plain_crate")

def mail_sacks(O, spots, t_on=None, t_off=None):
    out = []
    for (x, y) in spots:
        a = art_card("sack", O + V(x, y, Z), h=0.68, billboard=True, depth=0.4)
        if a is not None:
            out.append(a)
    if t_on is not None:
        for o in out:
            show_at(o, on_cut(t_on) - PAD, on_cut(t_off) + PAD)
    return out

def pigeon_at(O, x, y, z=Z, h=0.34, kind="pigeon_stand", flip=False):
    return art_card(kind, O + V(x, y, z), h=h, billboard=True, flip=flip)

def crowd_row(O, names, spots, t_on, t_off, react=()):
    out = []
    for nm, (x, y, fc) in zip(names, spots):
        c = char(nm, O + V(x, y, Z), face=fc, expr="neutral")
        c.bounce(t_on + 0.3, t_off, amp=0.015, hz=3.4)
        for tt, ex in react:
            c.expr(tt, ex)
        window_vis(c, t_on, t_off)
        out.append(c)
    return out

# ================================================================= PARIS square
terrain(PARIS, size=(170, 170), hills=0.4, seed=3)
box((42, 28, 0.06), PARIS + V(0, -2, 0), COBBLE, bevel=0, name="paris_square")
# town hall block with clock tower
box((26, 7, 8), PARIS + V(0, 17, 0), BRICK, bevel=0.05, name="townhall")
prism([(-4.2, 7.9), (4.2, 7.9), (0, 11.0)], 26.6, PARIS + V(0, 17, 0), SLATE, axis="X", name="townhall_roof")
box((4.6, 4.6, 15), PARIS + V(0, 17, 0), BRICK_Y, bevel=0.05, name="clock_tower")
prism([(-3.4, 14.9), (3.4, 14.9), (0, 19.5)], 5.2, PARIS + V(0, 17, 0), SLATE, axis="X", name="tower_roof")
art_card("tower_clock", PARIS + V(0, 14.55, 10.5), w=3.2)
for z in (2.0, 5.2):
    for x in range(-11, 12, 3):
        if z == 2.0 and abs(x) < 2:
            continue
        window(PARIS + V(x, 13.45, z), w=0.95, h=1.6, frame="#efe4cc")
door(PARIS + V(0, 13.45, 0.5), w=2.0, h=2.9, color="#3a2a1a", frame="#efe4cc")
house(PARIS + V(-19, 10, 0), w=6.5, d=4.5, h=4.2, wall="#d9c7a5", roof=PAL["roof_red"], seed=5, floors=2)
house(PARIS + V(19, 10, 0), w=6.5, d=4.5, h=4.2, wall="#c9b48a", roof=PAL["roof_slate"], seed=6, floors=2)
house(PARIS + V(-20, -6, 0), w=5.5, d=4.0, h=3.6, wall="#e2d2ae", roof=PAL["roof_red"], seed=7)
house(PARIS + V(20, -6, 0), w=5.5, d=4.0, h=3.6, wall="#d9c7a5", roof=PAL["roof_slate"], seed=8)
flag(PARIS + V(9, 9, Z), h=8.5, color="#22409a", color2="#d63a2c")
for x in (-15, 15):
    tree(PARIS + V(x, -10, Z), kind="round", h=5.5, seed=int(abs(x * 3)))
for x in (-7, 7):
    lamp_post(PARIS + V(x, -9, Z), lit=False)
bench(PARIS + V(-11, -8, Z), rot=180); bench(PARIS + V(11, -8, Z), rot=180)
cart(PARIS + V(13, -5, Z), rot=20); barrel(PARIS + V(14.6, -6, Z)); plain_crate(PARIS + V(-13, -5, Z), rot=12)
art_backdrop("far_town", PARIS, yaw=90, dist=160, width=230, z=-1.0)
mountains(PARIS, n=12, dist=(340, 470), h=(70, 140), seed=4)
toon_clouds(PARIS, seed=5)
scatter(PARIS + V(0, -11, 0), size=(46, 6), n=220, seed=11)
art_scatter(("tuft_a", "weed", "tuft_flowers"), PARIS + V(-9, -10, Z), size=(16, 4), n=12, h=(0.2, 0.36), seed=31)
art_scatter(("pigeon_walk", "pigeon_peck", "pigeon_look"), PARIS + V(5, -7, Z), size=(9, 4), n=6, h=(0.2, 0.28), seed=32)
label_board(PARIS, -3.9, 4.2, "1870", "PARIS, FRANCE", W(1, "You"), W(1, "Paris"), w=4.4)

# hook balloon over square + pilot/postman below (shots 1-2, 5-6, 17-18 reuse set)
bal_hook = balloon(PARIS + V(0, 1.5, 2.6), scale=0.95, name="bal_hook")
key_move(bal_hook, 0.0, W(0, "pigeons"), to=PARIS + V(1.2, 1.5, 4.0), kind="out")
show_at(bal_hook, None, on_cut(W(1, "You")) + PAD)
post_hook = char("postman", PARIS + V(-1.6, -3.2, Z), face=1, expr="grin")
post_hook.gesture(0.1, W(0, "balloon"), "point"); post_hook.expr(W(0, "pigeons"), "happy")
window_vis(post_hook, None, W(1, "You"))
pilot_hook = char("pilot", PARIS + V(1.7, -3.2, Z), face=-1, expr="grin")
pilot_hook.gesture(W(0, "mail"), W(1, "You"), "wave")
window_vis(pilot_hook, None, W(1, "You"))
pig_hook = pigeon_at(PARIS, 0.2, -3.6, h=0.42, kind="pigeon_look")
show_at(pig_hook, None, on_cut(W(1, "You")) + PAD)
crowd_row(PARIS, ["crowd_01", "crowd_02", "crowd_03", "crowd_04"],
          [(-5.5, -4.5, 1), (-4.2, -5.5, 1), (4.4, -5.2, -1), (5.8, -4.2, -1)],
          0.0, W(1, "You"), react=[(W(0, "balloon"), "grin")])
mail_sacks(PARIS, [(-3.2, -4.2), (3.4, -4.4)], 0.0, W(1, "You"))

# Paris wide + cut lines (shots 3-4): postman, broken telegraph pole, empty cart road
post_wide = char("postman", PARIS + V(-2.0, -3.0, Z), face=1, expr="worried")
post_wide.gesture(W(1, "surrounded"), W(2, "Trains"), "shrug")
window_vis(post_wide, W(1, "You"), W(2, "Trains"))
crowd_row(PARIS, ["crowd_05", "crowd_06", "crowd_07", "crowd_08"],
          [(-6, -4.5, 1), (-4.6, -5.4, 1), (3.8, -5.0, -1), (5.4, -4.0, -1)],
          W(1, "You"), W(2, "Trains"), react=[(W(1, "cut"), "worried")])
for x in (-8, -4, 0, 4, 8):
    cyl(0.09, 5.2, PARIS + V(x, 6.5, Z), RWOOD, seg=10, name="telegraph_pole")
    box((1.3, 0.08, 0.08), PARIS + V(x, 6.5, Z + 4.7), RWOOD, bevel=0.01, name="telegraph_bar")
tube([PARIS + V(-8, 6.5, Z + 4.7), PARIS + V(-4, 6.5, Z + 4.35), PARIS + V(-1.5, 6.5, Z + 2.2)], 0.02, M("#222222"), name="wire_cut")
tube([PARIS + V(8, 6.5, Z + 4.7), PARIS + V(4, 6.5, Z + 4.4), PARIS + V(1.8, 6.5, Z + 2.6)], 0.02, M("#222222"), name="wire_cut2")
# skeptic close (shot 5)
skep = char("skeptic", PARIS + V(0, -3.0, Z), face=1, expr="smug")
skep.gesture(W(3, "Balloons"), W(4, "But"), "shrug"); skep.expr(W(3, "steered"), "angry")
window_vis(skep, W(2, "Trains"), W(4, "But"))
pilot_skep = char("pilot", PARIS + V(1.8, -3.4, Z), face=-1, expr="determined")
pilot_skep.expr(W(3, "steered"), "grin")
window_vis(pilot_skep, W(2, "Trains"), W(4, "But"))
bal_ground = balloon(PARIS + V(-3.4, 0.5, 0.9), scale=0.95, col="#22409a", name="bal_ground")
show_at(bal_ground, on_cut(W(2, "Trains")) - PAD, on_cut(W(4, "But")) + PAD)
mail_sacks(PARIS, [(2.9, -4.3)], W(2, "Trains"), W(4, "But"))

# Neptune launch (shots 6-7) + Gambetta launch (shots 10-11) reuse square, balloon rises
bal_nep = balloon(PARIS + V(0, 0.5, 0.9), scale=1.05, name="bal_neptune")
key_move(bal_nep, W(4, "rose"), W(5, "Three"), to=PARIS + V(2.5, 0.5, 5.4), kind="out")
show_at(bal_nep, on_cut(W(4, "But")) - PAD, on_cut(W(5, "Three")) + PAD)
post_nep = char("postman", PARIS + V(-2.2, -3.4, Z), face=1, expr="grin")
post_nep.gesture(W(4, "rose"), W(5, "Three"), "wave")
window_vis(post_nep, W(4, "But"), W(5, "Three"))
crowd_row(PARIS, ["crowd_09", "crowd_10", "crowd_11", "crowd_12"],
          [(-5.5, -4.6, 1), (-4.0, -5.6, 1), (4.2, -5.4, -1), (5.7, -4.4, -1)],
          W(4, "But"), W(5, "Three"), react=[(W(4, "rose"), "grin")])
label_board(PARIS, -4.6, 3.6, "23 SEPTEMBER 1870", "MONTMARTRE, PARIS", W(4, "But"), W(4, "rose"), w=4.8, ts=0.82)
bal_gam = balloon(PARIS + V(0, 0.5, 0.9), scale=1.05, col="#22409a", col2="#d63a2c", name="bal_gambetta")
key_move(bal_gam, W(7, "escaped"), W(8, "By"), to=PARIS + V(-2.5, 0.5, 5.4), kind="out")
show_at(bal_gam, on_cut(W(7, "On")) - PAD, on_cut(W(8, "By")) + PAD)
gam = char("gambetta", PARIS + V(-2.7, -3.2, Z), face=1, expr="determined")
gam.gesture(W(7, "escaped"), W(8, "By"), "wave"); gam.expr(W(7, "resistance"), "grin")
window_vis(gam, W(7, "On"), W(8, "By"))
crowd_row(PARIS, ["crowd_13", "crowd_14", "crowd_01", "crowd_02"],
          [(-5.6, -4.6, 1), (-4.1, -5.6, 1), (4.3, -5.4, -1), (5.8, -4.4, -1)],
          W(7, "On"), W(8, "By"), react=[(W(7, "escaped"), "grin")])
label_board(PARIS, 4.6, 3.6, "7 OCTOBER 1870", "PARIS, FRANCE", W(7, "On"), W(7, "escaped"), w=4.6, ts=0.9)

# ending square (shots 31-32): balloon + pigeon + postman golden
bal_end = balloon(PARIS + V(0.5, 1.0, 2.6), scale=1.1, name="bal_end")
key_move(bal_end, W(16, "The"), T.dur, to=PARIS + V(2.2, 1.0, 4.6), kind="out")
show_at(bal_end, on_cut(W(16, "The")) - PAD, None)
post_end = char("postman", PARIS + V(-1.7, -3.2, Z), face=1, expr="grin")
post_end.gesture(W(16, "letters"), T.dur, "wave")
window_vis(post_end, W(16, "The"), None)
gam_end = char("gambetta", PARIS + V(1.8, -3.2, Z), face=-1, expr="happy")
window_vis(gam_end, W(16, "The"), None)
pig_end = pigeon_at(PARIS, 0.1, -3.7, h=0.42, kind="pigeon_look")
show_at(pig_end, on_cut(W(16, "The")) - PAD, None)
crowd_row(PARIS, ["crowd_03", "crowd_04", "crowd_05", "crowd_06"],
          [(-5.5, -4.6, 1), (-4.0, -5.6, 1), (4.4, -5.4, -1), (5.9, -4.4, -1)],
          W(16, "The"), T.dur, react=[(W(16, "flew"), "grin")])

# ================================================================= WALL: Prussian siege lines
terrain(WALL, size=(170, 170), hills=0.5, seed=6)
box((44, 26, 0.06), WALL + V(0, -2, 0), MUD, bevel=0, name="siege_ground")
# city wall + gate behind, sandbags, cannon shapes, tents
box((34, 1.2, 6.5), WALL + V(0, 13, 0), STONE, bevel=0.04, name="city_wall")
for x in range(-15, 16, 3):
    box((1.4, 1.3, 1.1), WALL + V(x, 13, 6.5), STONE, bevel=0.03, name="crenel")
box((5, 1.4, 7.5), WALL + V(-13, 13, 0), BRICK_Y, bevel=0.04, name="wall_tower")
box((5, 1.4, 7.5), WALL + V(13, 13, 0), BRICK_Y, bevel=0.04, name="wall_tower2")
door(WALL + V(0, 12.35, 0.5), w=2.6, h=3.6, color="#2a1c12", frame="#efe4cc")
for k in range(7):
    art_card("sandbags", WALL + V(-12 + k * 4.0, 7.5, Z), w=2.6, billboard=True, depth=0.6)
for x in (-9, 9):
    cyl(0.28, 2.6, WALL + V(x, 4.5, Z + 0.75), M("#2a2c31", "metal", rough=0.35), axis="Y", seg=18, name="cannon")
    ball(0.55, WALL + V(x - 0.85, 5.3, Z + 0.55), RWOOD, squash=(0.25, 1, 1), seg=16, name="cannon_wheel")
    ball(0.55, WALL + V(x + 0.85, 5.3, Z + 0.55), RWOOD, squash=(0.25, 1, 1), seg=16, name="cannon_wheel2")
    prism([(-1.8, 0), (1.8, 0), (0, 2.2)], 3.2, WALL + V(x * 1.7, 9.5, Z), CANVAS, axis="Y", name="tent")
house(WALL + V(-20, 8, 0), w=6, d=4.5, h=3.8, wall="#d9c7a5", roof=PAL["roof_slate"], seed=12)
house(WALL + V(20, 8, 0), w=6, d=4.5, h=3.8, wall="#c9b48a", roof=PAL["roof_red"], seed=13)
for x in (-16, 16):
    tree(WALL + V(x, -9, Z), kind="pine", h=6.0, seed=int(abs(x)))
fence(WALL + V(-18, -11, Z), WALL + V(18, -11, Z))
barrel(WALL + V(12, -6, Z)); plain_crate(WALL + V(-12, -6, Z), rot=10)
plain_crate(WALL + V(-4.6, -7.6, Z), s=0.95, rot=14); barrel(WALL + V(4.7, -7.9, Z))
art_card("sandbags", WALL + V(-6.8, -8.2, Z), w=2.4, billboard=True, depth=0.6)
art_card("sandbags", WALL + V(6.9, -8.4, Z), w=2.4, billboard=True, depth=0.6, flip=True)
art_backdrop("far_trees", WALL, yaw=90, dist=155, width=220, z=-1.0)
mountains(WALL, n=12, dist=(340, 470), h=(70, 140), seed=7)
toon_clouds(WALL, seed=8)
scatter(WALL + V(0, -10, 0), size=(44, 6), n=240, seed=12)
art_scatter(("tuft_a", "weed"), WALL + V(0, -9, Z), size=(24, 4), n=14, h=(0.2, 0.36), seed=33)
label_board(WALL, -3.3, 3.2, "1870", "THE SIEGE LINES", W(1, "September"), W(2, "Trains"))
# Prussians marching / watching (shots 3, 12, 29-30)
prus = []
for k in range(6):
    c = char(f"prussian_0{k + 1}", WALL + V(-5 + k * 2.0, -3.2 - (k % 2) * 1.4, Z), face=1, expr="determined")
    c.carry("musket", side="l", lean=20.0)
    c.march(W(1, "surrounded"), W(2, "Trains"))
    c.expr(W(1, "cut"), "smug")
    window_vis(c, W(1, "You"), W(2, "Trains"))
    prus.append(c)
# balloon drifting over lines, Prussians look up (shot 12, line 8-9)
bal_over = balloon(WALL + V(-4, 2, 5.5), scale=1.0, name="bal_over")
key_move(bal_over, W(8, "sixty"), W(9, "But"), to=WALL + V(4, 2, 7.0), kind="inout")
show_at(bal_over, on_cut(W(8, "By")) - PAD, on_cut(W(9, "But")) + PAD)
for k in range(4):
    c = char(f"prussian_0{k + 1}", WALL + V(-3.6 + k * 2.4, -3.4, Z), face=1, expr="shocked")
    c.carry("musket", side="l", lean=20.0)
    c.gesture(W(8, "balloons"), W(9, "But"), "point")
    window_vis(c, W(8, "By"), W(9, "But"))
mail_sacks(WALL, [(-6.5, -4.6), (6.5, -4.6)], W(8, "By"), W(9, "But"))
# surrender gate (shots 29-30): French walk out, Prussians stand, flag lowered look
for k in range(4):
    c = char(f"french_0{k + 1}", WALL + V(-3.6 + k * 2.4, -3.0, Z), face=1, expr="sad")
    c.walk(W(15, "surrendered"), W(16, "The"), WALL + V(-1.5 + k * 2.2, -4.6, Z))
    c.expr(W(15, "hungry"), "worried")
    window_vis(c, W(15, "Paris"), W(16, "The"))
for k in range(3):
    c = char(f"prussian_0{k + 5}", WALL + V(4.8 + k * 2.0, -5.2, Z), face=-1, expr="neutral")
    c.carry("musket", side="l", lean=20.0)
    window_vis(c, W(15, "Paris"), W(16, "The"))
label_board(WALL, -3.4, 3.2, "28 JANUARY 1871", "PARIS, FRANCE", W(15, "Paris"), W(15, "after"), w=4.8, ts=0.85)

# ================================================================= STATION workshop
terrain(STATION, size=(170, 170), hills=0.35, seed=9)
box((44, 30, 0.06), STATION + V(0, -1, 0), COBBLE, bevel=0, name="station_floor")
# station facade with big arch, glass roof beams
box((30, 6, 9), STATION + V(0, 16, 0), BRICK_Y, bevel=0.05, name="station")
prism([(-4.6, 8.9), (4.6, 8.9), (0, 12.6)], 30.6, STATION + V(0, 16, 0), SLATE, axis="X", name="station_roof")
arch(STATION + V(0, 12.9, Z), w=7.5, h=7.0, depth=0.6, color="#efe4cc")
for x in (-11, -7.5, 7.5, 11):
    window(STATION + V(x, 12.95, 3.2), w=1.6, h=3.4, frame="#efe4cc")
text3d("GARE DU NORD", STATION + V(0, 12.85, 8.2), size=0.62, mat=M("#f4ecd8", emit=0.25), depth=0.01, name="station_sign")
house(STATION + V(-20, 9, 0), w=6, d=4.5, h=4.0, wall="#d9c7a5", roof=PAL["roof_red"], seed=15, floors=2)
house(STATION + V(20, 9, 0), w=6, d=4.5, h=4.0, wall="#c9b48a", roof=PAL["roof_slate"], seed=16, floors=2)
# rails
for dx in (-0.75, 0.75):
    box((0.12, 30, 0.12), STATION + V(11 + dx, -2, Z + 0.12), M("#3a3a44", "metal"), bevel=0, name="rail")
for y in range(-14, 12, 2):
    box((2.2, 0.35, 0.08), STATION + V(11, y, Z), RWOOD, bevel=0.01, name="sleeper")
art_card("locomotive", STATION + V(11, 7.5, Z), w=7.5)
for x in (-14, 14):
    lamp_post(STATION + V(x, -9, Z), lit=False)
    tree(STATION + V(x * 1.25, -6, Z), kind="round", h=5.2, seed=int(abs(x)))
bench(STATION + V(-10, -8, Z), rot=180)
cart(STATION + V(-13, -4, Z), rot=-15); barrel(STATION + V(14, -5, Z)); plain_crate(STATION + V(-8, -6, Z), rot=8)
art_backdrop("far_town", STATION, yaw=90, dist=160, width=230, z=-1.0)
mountains(STATION, n=12, dist=(340, 470), h=(70, 140), seed=10)
toon_clouds(STATION, seed=11)
scatter(STATION + V(-8, -11, 0), size=(30, 6), n=200, seed=13)
art_scatter(("pigeon_walk", "pigeon_peck"), STATION + V(-5, -8, Z), size=(10, 4), n=5, h=(0.2, 0.28), seed=34)
label_board(STATION, -3.6, 4.0, "1870", "A PARIS RAILWAY STATION", W(6, "Then"), W(6, "built"), w=4.8, ts=0.8)
# sewing table: long table, calico sheet, seamstress + workers (shots 8-9)
box((6.4, 1.5, 0.14), STATION + V(-1.5, -3.6, 0.92), RWOOD, bevel=0.02, name="sew_table")
for dx in (-2.9, 2.9):
    box((0.14, 1.3, 0.92), STATION + V(-1.5 + dx, -3.6, Z), RWOOD, bevel=0.01, name="sew_leg")
box((5.6, 1.25, 0.07), STATION + V(-1.5, -3.6, 1.06), M("#c23a2e", "fabric"), bevel=0.02, name="calico")
box((1.8, 1.25, 0.09), STATION + V(-3.2, -3.6, 1.08), CANVAS, bevel=0.02, name="calico_cream")
seam = char("seamstress", STATION + V(-3.4, -5.2, Z), face=1, expr="determined")
seam.gesture(W(6, "built"), W(7, "On"), "reach"); seam.expr(W(6, "launched"), "grin")
window_vis(seam, W(6, "Then"), W(7, "On"))
for k, nm in enumerate(["crowd_07", "crowd_08", "crowd_09"]):
    c = char(nm, STATION + V(-0.6 + k * 1.9, -5.3, Z), face=1 if k < 2 else -1, expr="neutral")
    c.gesture(W(6, "balloons"), W(7, "On"), "reach")
    c.expr(W(6, "wind"), "grin")
    window_vis(c, W(6, "Then"), W(7, "On"))
bal_shop = balloon(STATION + V(5.2, 0.5, 1.0), scale=1.05, col="#2e6e5e", name="bal_shop")
key_move(bal_shop, W(6, "launched"), W(7, "On"), to=STATION + V(6.4, 0.5, 4.2), kind="out")
show_at(bal_shop, on_cut(W(6, "Then")) - PAD, on_cut(W(7, "On")) + PAD)
mail_sacks(STATION, [(-6.2, -4.8), (2.8, -6.2)], W(6, "Then"), W(7, "On"))
# many balloons tally (shot 13, line 8): three balloons rising + postman counting sacks
for k, (x, col) in enumerate([(-5.5, "#c23a2e"), (0, "#22409a"), (5.5, "#2e6e5e")]):
    b = balloon(STATION + V(x, 1.5, 2.0 + k * 0.7), scale=0.92, col=col, name=f"bal_tally{k}")
    key_move(b, W(8, "By"), W(8, "letters"), to=STATION + V(x + 1.5, 1.5, 5.2 + k * 0.7), kind="out")
    show_at(b, on_cut(W(8, "By")) - PAD, on_cut(W(9, "But")) + PAD)
post_tally = char("postman", STATION + V(-1.8, -5.8, Z), face=1, expr="grin")
post_tally.gesture(W(8, "sixty"), W(9, "But"), "point")
window_vis(post_tally, W(8, "By"), W(9, "But"))
seam_tally = char("seamstress", STATION + V(1.9, -5.8, Z), face=-1, expr="happy")
seam_tally.gesture(W(8, "million"), W(9, "But"), "wave")
window_vis(seam_tally, W(8, "By"), W(9, "But"))
mail_sacks(STATION, [(-4.4, -4.6), (4.2, -4.6), (0.2, -5.8)], W(8, "By"), W(9, "But"))

# ================================================================= FIELD: landing + pigeon release
terrain(FIELD, size=(180, 180), hills=0.6, seed=14)
box((46, 30, 0.06), FIELD + V(0, -2, 0), M("#7a9a4a", "grass", scale=1.0), bevel=0, name="field_ground")
house(FIELD + V(-17, 11, 0), w=6.5, d=4.5, h=3.8, wall="#e2d2ae", roof=PAL["roof_red"], seed=21)
house(FIELD + V(17, 11, 0), w=6.5, d=4.5, h=3.8, wall="#d9c7a5", roof=PAL["roof_slate"], seed=22)
box((7, 5, 6), FIELD + V(0, 15, 0), BRICK, bevel=0.04, name="church")
prism([(-3.2, 5.9), (3.2, 5.9), (0, 9.2)], 7.6, FIELD + V(0, 15, 0), SLATE, axis="X", name="church_roof")
box((2.2, 2.2, 10), FIELD + V(0, 15, 0), BRICK_Y, bevel=0.04, name="church_tower")
prism([(-1.7, 9.9), (1.7, 9.9), (0, 13.2)], 2.8, FIELD + V(0, 15, 0), SLATE, axis="X", name="spire")
for x in (-14, -8, 8, 14):
    tree(FIELD + V(x, -8, Z), kind="round" if x % 2 == 0 else "pine", h=5.6, seed=int(abs(x * 2)))
fence(FIELD + V(-19, -11, Z), FIELD + V(19, -11, Z))
cart(FIELD + V(12, -5, Z), rot=25); barrel(FIELD + V(-12, -6, Z)); plain_crate(FIELD + V(13.5, -6.5, Z), rot=-8)
art_card("hay_bales", FIELD + V(-9, 2, Z), w=3.2, billboard=True)
art_card("hay_bales", FIELD + V(10, 3, Z), w=2.8, billboard=True, flip=True)
art_backdrop("far_trees", FIELD, yaw=90, dist=155, width=220, z=-1.0)
mountains(FIELD, n=14, dist=(340, 470), h=(80, 150), seed=15)
toon_clouds(FIELD, seed=16)
scatter(FIELD + V(0, -10, 0), size=(46, 8), n=320, seed=17)
art_scatter(("tuft_a", "tuft_flowers", "tuft_daisies", "weed"), FIELD + V(0, -8, Z), size=(26, 5), n=20, h=(0.2, 0.4), seed=35)
art_scatter(("pigeon_walk", "pigeon_look", "pigeon_peck"), FIELD + V(4, -6, Z), size=(10, 4), n=6, h=(0.2, 0.3), seed=36)
label_board(FIELD, 4.8, 4.0, "1870", "BEYOND THE LINES", W(5, "Three"), W(5, "landed"), w=4.6, ts=0.9)
# Neptune landing (shots 7-8)
bal_land = balloon(FIELD + V(-1, 1.0, 4.8), scale=1.15, name="bal_land")
key_move(bal_land, W(5, "Three"), W(6, "Then"), to=FIELD + V(0.5, 1.0, 1.0), kind="inout")
show_at(bal_land, on_cut(W(5, "Three")) - PAD, on_cut(W(6, "Then")) + PAD)
pilot_land = char("pilot", FIELD + V(-2.4, -3.2, Z), face=1, expr="grin")
pilot_land.gesture(W(5, "landed"), W(6, "Then"), "wave")
window_vis(pilot_land, W(5, "Three"), W(6, "Then"))
crowd_row(FIELD, ["crowd_10", "crowd_11", "crowd_12"],
          [(2.6, -3.6, -1), (4.1, -4.6, -1), (-4.6, -4.6, 1)],
          W(5, "Three"), W(6, "Then"), react=[(W(5, "safely"), "grin")])
mail_sacks(FIELD, [(-0.4, -4.8), (1.6, -5.4)], W(5, "Three"), W(6, "Then"))
# one-way drift + pigeon baskets (shots 14-17, lines 9-10)
bal_drift = balloon(FIELD + V(-6, 2.5, 5.2), scale=1.0, col="#22409a", name="bal_drift")
key_move(bal_drift, W(9, "But"), W(10, "So"), to=FIELD + V(6, 2.5, 6.4), kind="inout")
show_at(bal_drift, on_cut(W(9, "But")) - PAD, on_cut(W(10, "So")) + PAD)
pilot_drift = char("pilot", FIELD + V(-1.4, -3.2, Z), face=1, expr="worried")
pilot_drift.gesture(W(9, "drifted"), W(10, "So"), "shrug"); pilot_drift.expr(W(9, "reliably"), "determined")
window_vis(pilot_drift, W(9, "But"), W(10, "So"))
post_drift = char("postman", FIELD + V(1.5, -3.2, Z), face=-1, expr="determined")
post_drift.gesture(W(9, "back"), W(10, "So"), "point")
window_vis(post_drift, W(9, "But"), W(10, "So"))
# pigeon baskets: crate boxes with pigeons on top, balloon loading (line 10)
bal_pig = balloon(FIELD + V(4.6, 1.0, 1.0), scale=1.05, col="#2e6e5e", name="bal_pigeons")
key_move(bal_pig, W(10, "baskets"), W(11, "Outside"), to=FIELD + V(5.8, 1.0, 3.6), kind="out")
show_at(bal_pig, on_cut(W(10, "So")) - PAD, on_cut(W(11, "Outside")) + PAD)
for k, (x, y) in enumerate([(-3.4, -4.4), (-1.6, -5.0), (0.4, -4.4)]):
    plain_crate(FIELD + V(x, y, Z), s=0.85, rot=k * 12 - 10)
    p = pigeon_at(FIELD, x, y, z=Z + 0.85, h=0.55, kind=["pigeon_look", "pigeon_stand", "pigeon_walk"][k])
    show_at(p, on_cut(W(10, "So")) - PAD, on_cut(W(11, "Outside")) + PAD)
post_pig = char("postman", FIELD + V(-2.6, -2.8, Z), face=1, expr="grin")
post_pig.gesture(W(10, "pigeons"), W(11, "Outside"), "point")
window_vis(post_pig, W(10, "So"), W(11, "Outside"))
pilot_pig = char("pilot", FIELD + V(2.2, -2.8, Z), face=-1, expr="happy")
pilot_pig.gesture(W(10, "baskets"), W(11, "Outside"), "wave")
window_vis(pilot_pig, W(10, "So"), W(11, "Outside"))

# ================================================================= TOURS: Dagron + pigeon loft
terrain(TOURS, size=(170, 170), hills=0.35, seed=18)
box((44, 30, 0.06), TOURS + V(0, -1, 0), COBBLE, bevel=0, name="tours_square")
box((28, 7, 8.5), TOURS + V(0, 16, 0), BRICK_Y, bevel=0.05, name="post_office")
prism([(-4.4, 8.4), (4.4, 8.4), (0, 11.6)], 28.6, TOURS + V(0, 16, 0), SLATE, axis="X", name="post_roof")
text3d("POST OFFICE", TOURS + V(0, 12.45, 7.4), size=0.66, mat=M("#f4ecd8", emit=0.25), depth=0.01, name="post_sign")
for z in (2.2, 5.4):
    for x in range(-12, 13, 3):
        if z == 2.2 and abs(x) < 2:
            continue
        window(TOURS + V(x, 12.45, z), w=1.0, h=1.7, frame="#efe4cc")
door(TOURS + V(0, 12.45, 0.5), w=2.0, h=2.9, color="#3a2a1a", frame="#efe4cc")
house(TOURS + V(-19, 9, 0), w=6.5, d=4.5, h=4.2, wall="#d9c7a5", roof=PAL["roof_red"], seed=25, floors=2)
house(TOURS + V(19, 9, 0), w=6.5, d=4.5, h=4.2, wall="#c9b48a", roof=PAL["roof_slate"], seed=26, floors=2)
# pigeon loft tower with holes + pigeons
box((3.4, 3.4, 8.5), TOURS + V(11, 6, 0), BRICK, bevel=0.04, name="loft")
prism([(-2.4, 8.4), (2.4, 8.4), (0, 11.0)], 4.2, TOURS + V(11, 6, 0), SLATE, axis="X", name="loft_roof")
for zz in (5.2, 6.4, 7.6):
    for xx in (10.1, 11.0, 11.9):
        box((0.42, 0.1, 0.42), TOURS + V(xx, 4.25, zz), M("#241a12"), bevel=0.01, name="loft_hole")
for x in (-14, 14):
    tree(TOURS + V(x, -9, Z), kind="round", h=5.4, seed=int(abs(x * 2)))
    lamp_post(TOURS + V(x * 0.55, -9, Z), lit=False)
bench(TOURS + V(-10, -8, Z), rot=180)
cart(TOURS + V(-13, -4, Z), rot=15); barrel(TOURS + V(13, -6, Z)); plain_crate(TOURS + V(-8, -6, Z), rot=-10)
art_backdrop("far_town", TOURS, yaw=90, dist=160, width=230, z=-1.0)
mountains(TOURS, n=12, dist=(340, 470), h=(70, 140), seed=19)
toon_clouds(TOURS, seed=20)
scatter(TOURS + V(0, -11, 0), size=(44, 6), n=220, seed=21)
art_scatter(("pigeon_walk", "pigeon_peck", "pigeon_look", "pigeon_stand"), TOURS + V(3, -7, Z), size=(14, 5), n=9, h=(0.22, 0.32), seed=37)
label_board(TOURS, -4.1, 4.0, "1870", "TOURS, FRANCE", W(11, "Outside"), W(11, "photographed"), w=4.4)
# Dagron camera table: camera tripod card, tiny film sheet, big page (shots 18-21)
art_card("camera_tripod", TOURS + V(2.6, -3.4, Z), h=1.7, billboard=True)
box((3.6, 1.3, 0.14), TOURS + V(-1.6, -3.8, 0.92), RWOOD, bevel=0.02, name="dag_table")
for dx in (-1.6, 1.6):
    box((0.14, 1.1, 0.92), TOURS + V(-1.6 + dx, -3.8, Z), RWOOD, bevel=0.01, name="dag_leg")
box((1.5, 0.06, 1.05), TOURS + V(-2.5, -3.9, 1.06), PAPER, bevel=0.01, rot=(0, 0, -6), name="big_page")
for r in range(4):
    box((1.25, 0.03, 0.07), TOURS + V(-2.5, -3.95, 1.22 + r * 0.2), M("#4a4a55"), bevel=0, name="page_line")
box((0.34, 0.04, 0.26), TOURS + V(-0.7, -3.9, 1.1), M("#d8e8f2", emit=0.35), bevel=0.005, name="tiny_film")
dag = char("dagron", TOURS + V(-0.2, -5.4, Z), face=1, expr="determined")
dag.gesture(W(12, "Photographer"), W(12, "pages"), "point"); dag.expr(W(12, "thousands"), "grin")
window_vis(dag, W(11, "Outside"), W(13, "Only"))
post_dag = char("postman", TOURS + V(1.8, -5.4, Z), face=-1, expr="shocked")
post_dag.expr(W(11, "tiny"), "grin"); post_dag.gesture(W(12, "pigeon"), W(13, "Only"), "point")
window_vis(post_dag, W(11, "Outside"), W(13, "Only"))
pig_dag = pigeon_at(TOURS, 0.9, -4.2, z=Z + 0.85, h=0.44, kind="pigeon_look")
plain_crate(TOURS + V(0.9, -4.2, Z), s=0.85, rot=6)
show_at(pig_dag, on_cut(W(11, "Outside")) - PAD, on_cut(W(13, "Only")) + PAD)
# pigeons released, few return (shots 22-25, lines 13-14): flying birds cross frame
for k in range(5):
    b = art_card(["bird_fly_a", "bird_fly_b", "bird_fly_c", "bird_fly_d", "bird_fly_b"][k],
                 TOURS + V(-7 + k * 1.6, 0.5, 4.6 + (k % 3) * 0.8), h=0.85, billboard=True, shadow=False)
    if b is not None:
        key_move(b, W(13, "Only"), W(14, "Yet"), to=TOURS + V(5 + k * 1.4, 0.5, 5.6 + (k % 3) * 0.8), kind="inout")
        show_at(b, on_cut(W(13, "Only")) - PAD, on_cut(W(14, "Yet")) + PAD)
post_rel = char("postman", TOURS + V(-2.0, -5.4, Z), face=1, expr="worried")
post_rel.gesture(W(13, "pigeons"), W(14, "Yet"), "wave"); post_rel.expr(W(13, "reached"), "sad")
window_vis(post_rel, W(13, "Only"), W(14, "Yet"))
dag_rel = char("dagron", TOURS + V(0.2, -5.4, Z), face=1, expr="determined")
dag_rel.gesture(W(13, "fifty"), W(14, "Yet"), "point")
window_vis(dag_rel, W(13, "Only"), W(14, "Yet"))
crowd_row(TOURS, ["crowd_01", "crowd_02", "crowd_03"],
          [(3.2, -3.8, -1), (4.7, -4.8, -1), (-4.8, -4.8, 1)],
          W(13, "Only"), W(14, "Yet"), react=[(W(13, "reached"), "worried")])
# delivered messages: clerks with letters, pigeon hero (shots 26-28, line 14-15)
for k, nm in enumerate(["crowd_04", "crowd_05", "crowd_06", "crowd_07"]):
    c = char(nm, TOURS + V(-4.8 + k * 2.6, -3.6 - (k % 2), Z), face=1, expr="grin")
    c.gesture(W(14, "delivered"), W(15, "Paris"), "wave")
    window_vis(c, W(14, "Yet"), W(15, "Paris"))
post_del = char("postman", TOURS + V(0.4, -2.6, Z), face=1, expr="grin")
post_del.gesture(W(14, "sixty"), W(15, "Paris"), "raise")
window_vis(post_del, W(14, "Yet"), W(15, "Paris"))
pig_hero = pigeon_at(TOURS, 0.8, -5.2, z=Z + 0.8, h=0.74, kind="pigeon_look", flip=True)
plain_crate(TOURS + V(0.8, -5.2, Z), s=0.85, rot=-6)
show_at(pig_hero, on_cut(W(14, "Yet")) - PAD, on_cut(W(15, "Paris")) + PAD)
mail_sacks(TOURS, [(-6.4, -5.2), (5.6, -5.2), (-1.8, -6.0), (-3.0, -7.4), (3.2, -7.6)], W(14, "Yet"), W(15, "Paris"))

# ================================================================= MAPS: France, Paris ringed, Tours, balloon/pigeon routes
terrain(MAPS, size=(120, 120), hills=0.3, seed=40)
box((22, 15, 0.6), MAPS + V(0, 0, 0), M("#8a7a5a", "dirt", scale=1.0), bevel=0, name="map_ground")
map_parts = [box((7.6, 0.15, 5.0), MAPS + V(0, 0.1, 0.1), M("#2e4a5a", "paint", var=0.06), bevel=0.02, name="map_board"),
             box((7.8, 0.2, 0.15), MAPS + V(0, 0.1, 5.15), GOLD, bevel=0.01, name="map_trim"),
             text3d("FRANCE  -  THE SIEGE, 1870", MAPS + V(0, 0.02, 4.62), size=0.3, mat=M("#f4ecd8", emit=0.25), depth=0.008, name="map_title")]
for sx in (-4.0, 4.0):
    map_parts.append(box((0.18, 0.18, 2.6), MAPS + V(sx, 0.15, 0.0), M("#3b2a1e", "wood"), name="map_post"))
france = [(-2.6, 3.0), (-2.3, 3.7), (-1.4, 4.0), (-0.2, 3.9), (0.8, 3.5), (1.4, 3.0), (2.0, 2.4), (2.1, 1.6),
          (1.4, 1.0), (0.4, 0.8), (-0.6, 0.9), (-1.6, 1.3), (-2.3, 1.9), (-2.7, 2.5), (-2.6, 3.0)]
map_parts.append(tube([MAPS + V(x, 0.0, z) for (x, z) in france], 0.045, M("#f4ecd8"), name="france_outline"))
# siege ring around Paris + routes out (balloon, red) and back (pigeon, gold)
ring = [MAPS + V(-0.7 + math.cos(a) * 0.55, 0.0, 3.35 + math.sin(a) * 0.55) for a in [i * 0.5 for i in range(13)]]
map_parts.append(tube(ring, 0.05, M("#d63a2c"), name="siege_ring"))
map_parts.append(tube([MAPS + V(-0.7, 0.0, 3.35), MAPS + V(-1.5, 0.0, 2.7), MAPS + V(-1.9, 0.0, 2.0)], 0.05, M("#e88a7a"), name="balloon_route"))
map_parts.append(tube([MAPS + V(-1.9, 0.0, 2.0), MAPS + V(-1.3, 0.0, 2.75), MAPS + V(-0.75, 0.0, 3.28)], 0.04, M("#e8c46a"), name="pigeon_route"))
for (nm, x, z, col, lx) in (("PARIS", -0.7, 3.35, "#d9ac3c", 0.85), ("TOURS", -1.9, 2.0, "#7ac2e8", 0.8)):
    map_parts.append(ball(0.1, MAPS + V(x, 0.0, z), M(col), seg=12, name="map_dot"))
    map_parts.append(text3d(nm, MAPS + V(x + lx, 0.0, z - 0.05), size=0.19, mat=M("#f4ecd8"), depth=0.004, name="map_label"))
map_parts.append(text3d("BALLOONS OUT", MAPS + V(-1.82, 0.0, 3.05), size=0.16, mat=M("#e88a7a"), depth=0.004, name="map_bl"))
map_parts.append(text3d("PIGEONS BACK", MAPS + V(0.55, 0.0, 2.35), size=0.16, mat=M("#e8c46a"), depth=0.004, name="map_pl"))
map_parts.append(text3d("PRUSSIAN RING", MAPS + V(1.35, 0.0, 3.85), size=0.16, mat=M("#e88a7a"), depth=0.004, name="map_rl"))
map_g = group(map_parts, "map_card")
show_at(map_g, on_cut(W(1, "Paris")) - PAD, on_cut(W(1, "September")) + PAD)
for x in (-6, 6):
    lamp_post(MAPS + V(x, -3, Z), lit=False)
mountains(MAPS, n=10, dist=(330, 460), h=(80, 150), seed=41)
toon_clouds(MAPS, seed=42)
scatter(MAPS + V(0, -6, 0), size=(24, 6), n=160, seed=43)

# ================================================================= PHOTO: real CC0 painting frame
def photo_card(path, at, w=4.2):
    import bmesh as _bm
    im = bpy.data.images.load(path)
    h = w * im.size[1] / max(1, im.size[0])
    m = bpy.data.materials.new("gambetta_painting")
    m.use_nodes = True
    bsdf = m.node_tree.nodes["Principled BSDF"]
    tex = m.node_tree.nodes.new("ShaderNodeTexImage"); tex.image = im
    m.node_tree.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    try:
        bsdf.inputs["Roughness"].default_value = 0.9
    except Exception:
        pass
    bm = _bm.new()
    vs = [bm.verts.new((-w / 2, 0, 0)), bm.verts.new((w / 2, 0, 0)),
          bm.verts.new((w / 2, 0, h)), bm.verts.new((-w / 2, 0, h))]
    f = bm.faces.new(vs); uvl = bm.loops.layers.uv.new("UVMap")
    for loop, co in zip(f.loops, ((0, 0), (1, 0), (1, 1), (0, 1))):
        loop[uvl].uv = co
    me = bpy.data.meshes.new("gambetta_painting"); bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new("gambetta_painting", me)
    bpy.context.scene.collection.objects.link(ob)
    ob.data.materials.append(m)
    ob.location = at
    return ob, h

terrain(PHOTO, size=(120, 120), hills=0.3, seed=50)
box((22, 15, 0.06), PHOTO + V(0, 0, 0), M("#8a7a5a", "dirt", scale=1.0), bevel=0, name="photo_ground")
box((13, 0.4, 7.0), PHOTO + V(0, 2.4, 0), M("#3a3632", "paint", var=0.05), bevel=0.02, name="photo_wall")
_photo_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "photo_gambetta_painting.jpg")
_photo, _ph = photo_card(_photo_path, PHOTO + V(0, 2.15, 1.55), w=4.4)
_frame = [box((4.6, 0.06, 0.12), PHOTO + V(0, 2.13, 1.55 + _ph + 0.06), GOLD, bevel=0.01, name="frame_top"),
          box((4.6, 0.06, 0.12), PHOTO + V(0, 2.13, 1.49), GOLD, bevel=0.01, name="frame_bottom"),
          box((0.12, 0.06, _ph + 0.24), PHOTO + V(-2.26, 2.13, 1.43), GOLD, bevel=0.01, name="frame_l"),
          box((0.12, 0.06, _ph + 0.24), PHOTO + V(2.26, 2.13, 1.43), GOLD, bevel=0.01, name="frame_r"),
          text3d("GAMBETTA LEAVES PARIS, 7 OCT 1870", PHOTO + V(0, 2.13, 1.12), size=0.2, mat=M("#f4ecd8", emit=0.25), depth=0.006, name="photo_cap"),
          text3d("PAINTING, c. 1871  -  CC0", PHOTO + V(0, 2.13, 0.72), size=0.17, mat=M("#e8c46a", emit=0.2), depth=0.006, name="photo_cap2")]
photo_g = group(_frame, "photo_frame")
show_at(_photo, on_cut(W(7, "resistance")) - PAD, on_cut(W(8, "By")) + PAD)
show_at(photo_g, on_cut(W(7, "resistance")) - PAD, on_cut(W(8, "By")) + PAD)
for sx in (-1, 1):
    box((0.1, 0.1, 1.0), PHOTO + V(sx * 3.0, -0.6, Z), M("#3a3a3a", "metal"), name="rope_post")
    ball(0.06, PHOTO + V(sx * 3.0, -0.6, 1.05), GOLD, seg=10, name="rope_tip")
tube([PHOTO + V(-3.0, -0.6, 1.0), PHOTO + V(0, -0.6, 0.75), PHOTO + V(3.0, -0.6, 1.0)], 0.025, M("#7a1a20"), name="rope")
gam_photo = char("gambetta", PHOTO + V(-3.6, -1.2, Z), face=1, expr="happy")
window_vis(gam_photo, W(7, "resistance"), W(8, "By"))
crowd_photo = char("crowd_08", PHOTO + V(3.6, -1.2, Z), face=-1, expr="grin")
window_vis(crowd_photo, W(7, "resistance"), W(8, "By"))
light("POINT", PHOTO + V(0, -1.0, 4.5), energy=120, color=(1, 0.9, 0.75), radius=0.3, reach=10)
mountains(PHOTO, n=10, dist=(330, 460), h=(80, 150), seed=51)
toon_clouds(PHOTO, seed=52)

# ================================================================= shots
P = lambda o, x, y, z: o + V(x, y, z)
S, I, SD = "story_day", "story_room", "story_late"
SM, SG, SN = "story_morning", "story_gold", "story_night"

c01 = Cam(0.0, W(0, "pigeons"), P(PARIS, 0, -1.0, 2.6), size="full", height="chest", yaw=14, dist=8.6, pitch=-2, screen=(0.5, 0.5), look=S, name="hook").push(0.15).arc(-10)
c02 = Cam(W(0, "pigeons"), W(1, "You"), P(PARIS, 0, -3.2, 1.1), size="full", height="chest", yaw=-14, into="cut", look=S, name="answers", dist=5.4)
c03 = Cam(W(1, "You"), W(1, "Paris"), P(PARIS, -2.8, -0.6, 1.6), size="set", yaw=-8, dist=6.6, pitch=-1, look=SM, name="paris")
c03.move(dur=1.4, x=0.8, y=-1.2, push=0.35, shape="tail")
c04 = Cam(W(1, "Paris"), W(1, "September"), P(MAPS, 0, 0, 2.7), size="medium", height="eye", yaw=0, dist=7.6, into="cut", look=S, name="map").push(0.15)
c05 = Cam(W(1, "September"), W(2, "Trains"), P(WALL, -0.6, -2.9, 1.15), size="full", height="chest", yaw=-12, dist=5.9, pitch=-2, look=S, name="prussians").arc(8)
c06 = Cam(W(2, "Trains"), W(3, "Balloons"), P(PARIS, -0.2, -2.2, 1.7), size="full", height="chest", yaw=-14, into="cut", look=S, name="cut_lines", dist=7.4).arc(8)
c06b = Cam(W(3, "Balloons"), W(4, "But"), skep, size="mcu", height="chest", yaw=14, into="cut", look=S, name="skeptic", dist=3.4)
c06b.snap(push=0.2, dur=0.8)
c07 = Cam(W(4, "But"), W(4, "rose"), P(PARIS, -1.5, -1.5, 2.0), size="full", height="chest", yaw=16, dist=7.5, look=SM, name="neptune_label").arc(-8)
c08 = Cam(W(4, "rose"), W(5, "Three"), P(PARIS, 0.4, 0.0, 5.0), size="full", height="chest", yaw=-12, dist=11.5, pitch=-10, look=S, name="neptune_rise").push(0.08)
c09 = Cam(W(5, "Three"), W(6, "Then"), P(FIELD, 0, -0.5, 2.4), size="full", height="chest", yaw=20, dist=8.0, look=S, name="landing").arc(10)
c10 = Cam(W(6, "Then"), W(6, "balloons"), P(STATION, -1.5, -1.2, 2.0), size="set", yaw=-10, dist=11.2, pitch=-1, look=SM, name="station")
c10.move(dur=1.4, x=0.6, y=-1.2, push=0.3, shape="tail")
c11 = Cam(W(6, "balloons"), W(7, "On"), P(STATION, 0.6, -3.6, 1.2), size="full", height="chest", yaw=-14, dist=7.0, look=S, name="sewing").arc(10)
c12 = Cam(W(7, "On"), W(7, "escaped"), P(PARIS, -0.5, -1.0, 2.4), size="full", height="chest", yaw=-14, dist=8.8, into="cut", look=S, name="gambetta_label").arc(8)
c13 = Cam(W(7, "escaped"), W(7, "resistance"), P(PARIS, -1.0, 0.0, 4.8), size="full", height="chest", yaw=12, dist=11.0, pitch=-9, look=S, name="gambetta_rise").push(0.08)
c14 = Cam(W(7, "resistance"), W(8, "By"), P(PHOTO, 0, 2.15, 2.9), size="medium", height="eye", yaw=0, dist=6.4, into="cut", look=I, name="painting").push(0.1)
c15 = Cam(W(8, "By"), W(9, "But"), P(STATION, 0, -0.5, 3.4), size="full", height="chest", yaw=-16, dist=10.5, look=S, name="tally").arc(10)
c16 = Cam(W(9, "But"), W(10, "So"), P(FIELD, 0, 0.5, 3.4), size="full", height="chest", yaw=14, dist=10.0, look=SD, name="drift").arc(-10)
c17 = Cam(W(10, "So"), W(11, "Outside"), P(FIELD, 0, -2.4, 1.9), size="full", height="chest", yaw=-14, dist=9.6, look=S, name="pigeon_baskets").push(0.2)
c18 = Cam(W(11, "Outside"), W(11, "photographed"), P(TOURS, -1, -1, 2.4), size="set", yaw=-14, dist=11, pitch=-4, look=SM, name="tours")
c18.move(dur=1.4, x=1.4, y=-1.8, push=0.5, shape="tail")
c19 = Cam(W(11, "photographed"), W(12, "Photographer"), P(TOURS, 0.8, -4.2, 1.2), size="full", height="chest", yaw=9, dist=5.7, pitch=-4, look=S, name="tiny_film").push(0.14)
c20 = Cam(W(12, "Photographer"), W(12, "pages"), P(TOURS, 0.8, -4.2, 1.2), size="full", height="chest", yaw=-12, into="cut", look=S, name="dagron", dist=6.4)
c21 = Cam(W(12, "pages"), W(13, "Only"), P(TOURS, 0.6, -3.9, 1.3), size="full", height="chest", yaw=-18, dist=6.0, look=S, name="thousands").arc(10)
c22 = Cam(W(13, "Only"), W(13, "reached"), P(TOURS, 0, -1.5, 2.8), size="full", height="chest", yaw=16, dist=8.5, look=SD, name="release").arc(-10)
c23 = Cam(W(13, "reached"), W(14, "Yet"), P(TOURS, -0.8, -4.6, 1.1), size="full", height="chest", yaw=-14, dist=6.4, look=SD, name="few_return").push(0.2)
c24 = Cam(W(14, "Yet"), W(14, "sixty"), P(TOURS, 0.7, -4.5, 1.2), size="full", height="chest", yaw=8, into="cut", look=S, name="hero_pigeon", dist=4.7, pitch=-7)
c25 = Cam(W(14, "sixty"), W(15, "Paris"), P(TOURS, 0, -3.6, 1.2), size="full", height="chest", yaw=-16, dist=8.6, look=S, name="delivered").arc(10)
c26 = Cam(W(15, "Paris"), W(15, "after"), P(WALL, -1.7, -2.3, 1.5), size="full", height="chest", yaw=9, dist=6.6, pitch=-2, into="cut", look=SD, name="gate_label").arc(-6)
c27 = Cam(W(15, "after"), W(16, "The"), P(WALL, 0.3, -3.7, 1.1), size="full", height="chest", yaw=-12, dist=5.5, pitch=0, look=SD, name="surrender").push(0.1)
c28 = Cam(W(16, "The"), W(16, "letters"), P(PARIS, 0, -1.6, 3.0), size="full", height="chest", yaw=14, dist=7.6, into="cut", look=SG, name="trapped").arc(-8)
c29 = Cam(W(16, "letters"), T.dur, P(PARIS, 0.4, -1.8, 2.6), size="wide", height="chest", yaw=-18, dist=7.5, look=SG, name="punchline")
c29.move(at=W(16, "letters") + 0.05, dur=1.4, pull=1.6, pitch=10, z=2.0)

# ink_comp at top draws lines; ink_outlines shells render black in Cycles (hook still v1)

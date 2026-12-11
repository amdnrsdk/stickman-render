# Sergeant Stubby (1917-18): the stray dog who became a sergeant. Kit v3 art look.
# Nine sets 1000 m apart (each shot only sees one):
#   YALE = army camp at Yale Field, Connecticut (hook tease, camp, drills, punchline)
#   SHIP = SS Minnesota troop transport (deck)
#   TRENCH = Chemin des Dames front + France camp corner (commander, gas, battles, Seicheprey)
#   NML  = no-man's-land (wounded men, medics)
#   ARG  = Argonne forest edge (the spy)
#   HOSP = field hospital tent (recovery)
#   WASH = Washington: White House facade + Smithsonian display case
#   MAPS = drawn map card of France / the Western Front 1918
#   PHOTO = the real public-domain photograph of Stubby in his medal coat (c. 1920)
# Every time is tied to a spoken word with W(line, "word"). Stubby is the pack cut-out
# dog_b, placed with art_card, one card per set, feet always on the ground.
from studio import *
from mathutils import Matrix
from studio import _constant, _attr_mat, _jit, _rgb, _is_pbr, _art

YALE, SHIP, TRENCH = V(0, 0, 0), V(1000, 0, 0), V(0, 1000, 0)
NML, ARG, HOSP = V(-1000, 0, 0), V(0, -1000, 0), V(1000, 1000, 0)
WASH, MAPS, PHOTO = V(-1000, 1000, 0), V(1000, -1000, 0), V(-1000, -1000, 0)
Z = 0.06            # top of parade grounds, decks and duckboards: where feet stand
use_painted(True)
OPTS["toon"] = True
OPTS["house_extras"] = True
OPTS["win_glow"], OPTS["win_col"] = 1.3, "#ffbf70"
haze(0.34, start=10, depth=90, falloff="LINEAR")
OPTS["win_lit_frac"] = 0.4
try: bpy.context.scene.eevee.shadow_pool_size = "2048"
except Exception: pass
use_v3_look(patch=0.1)
ink_comp()                         # skipped on Blender 4.5 (no 5.2 compositor group): harmless
haze(0.3, start=14, depth=130, falloff="LINEAR"); haze_reach(400)
OPTS["paint_drawn"] = 0.5
OPTS["win_dress"] = True
OPTS["head_shade"] = 0.8
OPTS["char_sun_shadow"] = True
OPTS["win_lit_frac"] = 0.0
OPTS["paint_ground"] = 0.36
OPTS["head_warm"] = True; OPTS["ink_grow"] = 11; OPTS["head_shade"] = 0.7
OPTS["paint_cobble"] = "stones"; OPTS["brick_k"] = 1.7
OPTS["win_dress"] = 2; OPTS["throne_v4"] = True; OPTS["statue_toon"] = True; OPTS["lantern_v4"] = True
OPTS["art_calm"] = {"brick": (0.62, 0.74), "cobble": (0.66, 0.85, 1.12)}
OPTS["art_swap"] = {"coat_stand": ("coat_stand_b", 0.9), "drum": "drum_b", "dog": "dog_b"}
OPTS["art_blob"] = 0.6; OPTS["art_blob_len"] = 0.95
use_art(sheets={"brick": ("brick_wall", 2.9), "cobble": ("cobble_ground", 1.7)}, round=2)
PAD = 6 / FPS       # a dissolve shows both shots for a few frames each side of the edit


# ---------------------------------------------------------------- helpers
def _n(w):
    return "".join(ch for ch in w.lower() if ch.isalnum())


def W(i, word, k=1):
    """start of `word` (the k-th time) inside script line i"""
    hits = [w for w in T.words if w["line"] == i and w["n"] == _n(word)]
    if len(hits) < k:
        raise KeyError(f"'{word}' #{k} not in line {i}: {[w['w'] for w in T.words if w['line'] == i]}")
    return hits[k - 1]["s"]


def WE(i, word, k=1):
    hits = [w for w in T.words if w["line"] == i and w["n"] == _n(word)]
    return hits[k - 1]["e"]


def ct(t):
    return round(t * FPS) / FPS


def tele(c, t, to):
    tc = ct(t)
    c.move(tc - 0.02, tc - 0.01, V(to))


def ce(t):
    return ct(t) - 0.03


def on_cut(t):
    return ct(t) - 0.005


def window_vis(c, t_on=None, t_off=None, props=(), early_off=False):
    on = on_cut(t_on) - PAD if (t_on is not None and t_on > 0) else None
    off = None if t_off is None else (on_cut(t_off) - PAD if early_off else on_cut(t_off) + PAD)
    if on is not None:
        c.show(on)
    if off is not None:
        c.hide(off)
    for p in props:
        show_at(p, on, off)


def attach(objs, c, local, unflip=False):
    g = group(objs, "held")
    g.parent = getattr(c, "flip", c.root)
    g.matrix_parent_inverse = Matrix()
    g.location = local
    if unflip and c.face0 < 0:
        g.scale = (-1, 1, 1)
    return g


def give_rifle(c):
    """a drawn musket at the shoulder (art look); returns a stub group for window_vis props"""
    c.carry("musket", side="l", lean=20.0)
    return group([], "rifle_stub")


def stubby(at, t_on=None, t_off=None, h=0.55, flip=False):
    """Stubby: the pack cut-out dog_b, feet on the ground at `at`, shown only t_on..t_off"""
    d = art_card("dog_b", at, h=h, billboard=True, flip=flip)
    if d is not None:
        show_at(d, (on_cut(t_on) - PAD) if t_on else None, (on_cut(t_off) + PAD) if t_off else None)
    return d


def label_board(O, x, y, line1, line2, t_on, t_off, w=4.6, z0=0.0, ts=1.0):
    """a History Rush year-and-place label standing in the set, visible only during its shot.
    z0 lifts the whole board (ship deck: the rail grazes the second line at deck level).
    ts scales the text (a long second line under a close camera needs ts < 1)."""
    parts = [box((w, 0.1, 1.5), O + V(x, y, 0.6 + z0), M("#2b2620", "planks", scale=0.4), bevel=0.02, name="label_board"),
             box((w + 0.16, 0.12, 0.1), O + V(x, y, 2.07 + z0), M("#d9ac3c", "gold"), bevel=0.01, name="label_trim"),
             text3d(line1, O + V(x, y - 0.07, 1.72 + z0), size=0.34 * ts, mat=M("#f4ecd8", emit=0.25), depth=0.008, name="label_l1"),
             text3d(line2, O + V(x, y - 0.07, 1.18 + z0), size=0.24 * ts, mat=M("#e8c46a", emit=0.2), depth=0.008, name="label_l2")]
    for sx in (-w * 0.38, w * 0.38):
        parts.append(box((0.12, 0.12, 1.4 + z0), O + V(x + sx, y + 0.05, z0 / 2), M("#3b2a1e", "wood"), name="label_post"))
    g = group(parts, "label_board")
    show_at(g, on_cut(t_on) - PAD, on_cut(t_off) + PAD)
    return g


def puff_burst(at, t, n=9, size=0.12, seed=3):
    """a cartoon puff of smoke (shrapnel burst, a slammed door)"""
    rr = rnd(seed)
    PUFF = M("#f6f6f6", "paint", var=0.05, emit=0.5)
    for i in range(n):
        a = i / n * 6.28 + rr.uniform(-0.3, 0.3)
        p0 = V(at) + V(math.cos(a) * 0.3, -0.12, 0.3 + rr.uniform(0, 1.3))
        r_ = size * rr.uniform(0.7, 1.1)
        b = art_card("puff", p0, h=r_ * 2.6, billboard=True, shadow=False) or ball(r_, p0, PUFF, seg=10, name="puff")
        b.scale = (0.001,) * 3; b.keyframe_insert("scale", frame=max(1, fr(t) - 1))
        b.scale = (0.4,) * 3
        key_move(b, t, t + 0.45, to=p0 + V(math.cos(a) * 0.35, -0.1, 0.2), scale=(1.2, 1.2, 1.2), kind="out")
        b.scale = (0.001,) * 3; b.keyframe_insert("scale", frame=fr(t + 0.55))


BRICK = M("#a26150", "brick", scale=0.9, key="wall_brick_red_v3")
BRICK_Y = M("#c99a5e", "brick", scale=0.9, key="wall_brick_yellow")
CREAM = M("#efe4cc")
STONE = M("#b9ab92", "stone", scale=1.4, key="wall_stone")
DSTONE = M("#8f8a82", "stone", scale=1.2)
SLATE = M("#4b5262", "brick", scale=0.45, color2="#3a404c")
GOLD = M("#d9ac3c", "gold")
COBBLE = M("#c4aa7c", "cobble", scale=0.78)
INK = M("#151517")
PAPER = M("#f2ecdc")
RWOOD = M("#6b4423", "wood", scale=0.3)
GUNM = M("#2a2c31", "metal", rough=0.35)
NAVY = M("#22409a", "fabric")
REDC = M("#d63a2c", "fabric")
OLIVE = M("#6b6b4a", "fabric")
SANDBAG = M("#8a7a5a", "dirt", scale=0.8)
MUD = M("#6b543a", "dirt", scale=1.2)
CANVAS = M("#e8e0cc", "fabric")
WHITEH = M("#f2ede2", "paint", var=0.06)


# ====================================================================== YALE: the army camp at Yale Field
terrain(YALE, size=(160, 160), hills=0.5, seed=3)
box((38, 24, 0.06), YALE + V(0, -3, 0), M("#b89a6a", "dirt", scale=1.0), bevel=0, name="parade_ground")
box((30, 8, 0.06), YALE + V(0, 16, 0), COBBLE, bevel=0, name="barracks_apron")
# the barracks: long yellow-brick block with a slate roof, door and windows
box((30, 8, 7), YALE + V(0, 18, 0), BRICK_Y, bevel=0.05, name="barracks")
prism([(-4.4, 6.9), (4.4, 6.9), (0, 10.2)], 30.6, YALE + V(0, 18, 0), SLATE, axis="X", name="barracks_roof")
box((30.2, 8.2, 0.25), YALE + V(0, 18, 3.4), CREAM, bevel=0.02, name="barracks_band")
for z in (1.6, 4.6):
    for x in range(-13, 14, 3):
        if z == 1.6 and abs(x) < 2:
            continue
        window(YALE + V(x, 13.95, z), w=0.9, h=1.5, frame="#efe4cc")
door(YALE + V(0, 13.95, 0.5), w=1.8, h=2.6, color="#3a2a1a", frame="#efe4cc")
house(YALE + V(-20, 12, 0), w=6.0, d=4.5, h=3.4, wall="#d9c7a5", roof=PAL["roof_red"], seed=5)
house(YALE + V(20, 12, 0), w=6.0, d=4.5, h=3.4, wall="#c9b48a", roof=PAL["roof_slate"], seed=6)
flag(YALE + V(10, 8, Z), h=8.0, color="#b8322a", color2="#f4ecd8")
for x in (-16, 17):
    tree(YALE + V(x, -9, Z), kind="round", h=5.5, seed=int(abs(x * 3)))
for x in (-18, 15):
    tree(YALE + V(x, 7, Z), kind="pine", h=6.0, seed=int(abs(x * 5)))
for x in (-6, 6):
    lamp_post(YALE + V(x, -8, Z), lit=False)
bench(YALE + V(-12, -7, Z), rot=180)
fence(YALE + V(-19, -12, Z), YALE + V(19, -12, Z))
cart(YALE + V(14, -6, Z), rot=20); barrel(YALE + V(15.5, -7, Z)); barrel(YALE + V(16.2, -6.2, Z))
crate(YALE + V(12.5, -7.5, Z), rot=15); crate(YALE + V(-14, -6, Z), s=0.6, rot=-10)
art_backdrop("far_trees", YALE, yaw=90, dist=150, width=220, z=-1.0)
mountains(YALE, n=14, dist=(330, 460), h=(80, 150), seed=4)
toon_clouds(YALE, seed=5)
scatter(YALE + V(0, -10, 0), size=(50, 6), n=260, seed=11)
art_scatter(("tuft_a", "weed", "tuft_flowers", "tuft_daisies"), YALE + V(-8, -9, Z), size=(16, 4), n=14, h=(0.2, 0.38), seed=31)
art_scatter(("pigeon_walk", "pigeon_peck", "pigeon_look"), YALE + V(4, -6, Z), size=(8, 4), n=5, h=(0.16, 0.22), seed=32)
label_board(YALE, 0.5, -6.7, "1917", "YALE FIELD, CONNECTICUT", W(1, "You"), W(1, "puppy"))

# --- people at Yale
# shot 2: the sergeant tease (officer + Stubby, Conroy proud beside them)
# trio grouped tight (span 1.8 m) so one full framing holds all three + the dog
off_cer = char("officer", YALE + V(0.9, -2.5, Z), face=-1, expr="grin")
off_cer.gesture(W(0, "made"), W(0, "sergeant") + 0.2, "raise")
off_cer.expr(W(0, "army"), "happy")
window_vis(off_cer, W(0, "spy"), W(1, "You"))
con_cer = char("conroy", YALE + V(-0.9, -2.5, Z), face=1, expr="grin")
con_cer.gesture(W(0, "made"), W(1, "You"), "hips")
window_vis(con_cer, W(0, "spy"), W(1, "You"))
dog_cer = stubby(YALE + V(0.0, -3.0, Z), W(0, "spy"), W(1, "You"), h=0.55)
# FIX (QA s03 v3, parent): the establishing shot was still just an empty label
# board — the camp had no story in it. Conroy and the puppy now enter the yard
# in this shot (Conroy at (-1.5,-4.0) reaching toward the puppy at (-3.5,-3.5),
# facing each other), so the frame shows the two of them arriving at camp, not
# a bare sign. They are shot-3-only instances; shot 4's con_a/dog_wander take
# over from W(1, "puppy").
# FIX (QA s03 v5, verification batch): v4 still hid Conroy + the puppy behind
# the label board — they stood at y -4.0/-3.5, NORTH of the board (y -6.7),
# while camera c3 sits SOUTH of it (target y -2, dist 15, yaw -20), so the
# board occluded them. They now stand SOUTH of the board (y -8.5/-8.0), on
# the camera side, in front of the board. No collision: lamp posts are at
# x -6/+6, trees at y -9 x -16/+17, tufts here are 0.2-0.38 m ground plants.
con_s03 = char("conroy", YALE + V(-1.5, -8.5, Z), face=-1, expr="happy")
con_s03.gesture(W(1, "You"), W(1, "puppy"), "reach")
window_vis(con_s03, W(1, "You"), W(1, "puppy"))
# FIX (QA s03 v7, s03-fix): v6 hid the puppy outside the LEFT frame edge —
# at (-2.5,-8.0), 1 m west of Conroy, it fell outside because Conroy himself
# is at the left frame edge. Move the puppy EAST of Conroy to (-0.5,-8.0),
# between Conroy and the board, so the frame reads left to right: Conroy
# pointing, then the puppy, then the board.
dog_s03 = stubby(YALE + V(-0.5, -8.0, Z), W(1, "You"), W(1, "puppy"), h=0.55)
# The two background soldiers stand in the open yard at y -5/-5.5, flanking the
# sign (moved from y -8, where the label board hid them).
for _nm, _x, _y, _fc in (("crowd_07", -5.0, -5.0, 1), ("crowd_12", 5.0, -5.5, -1)):
    _s = char(_nm, YALE + V(_x, _y, Z), face=_fc, expr="neutral")
    _s.expr(W(1, "July"), "happy")
    window_vis(_s, W(1, "You"), W(1, "puppy"))
# shot 4: the puppy wanders in (its own card, walking to Conroy)
dog_wander = art_card("dog_b", YALE + V(-9, -6, Z), h=0.5, billboard=True)
key_move(dog_wander, W(1, "puppy"), W(2, "Private"), to=YALE + V(-3.2, -3.8, Z), kind="linear")
show_at(dog_wander, on_cut(W(1, "puppy")) - PAD, on_cut(W(2, "Private")) + PAD)
con_a = char("conroy", YALE + V(-2.2, -3.0, Z), face=1, expr="happy")
con_a.gesture(W(1, "wandered"), W(2, "Private"), "reach")
con_a.expr(W(1, "puppy"), "grin")
window_vis(con_a, W(1, "puppy"), W(2, "Private"))
# shots 5-6: Conroy takes him in, names him Stubby
con_b = char("conroy", YALE + V(-2.0, -3.0, Z), face=1, expr="happy")
con_b.expr(W(2, "named"), "grin"); con_b.gesture(W(2, "took"), W(2, "Stubby"), "point")
window_vis(con_b, W(2, "Private"), W(3, "Dogs"))
dog_b = stubby(YALE + V(-0.9, -3.4, Z), W(2, "Private"), W(3, "Dogs"), h=0.55)
# shot 7: the ban (dialogue line, officer only)
off_ban = char("officer", YALE + V(2.0, -3.0, Z), face=-1, expr="angry")
off_ban.say(*T.line(3))
off_ban.gesture(W(3, "Dogs"), W(3, "war"), "point")
off_ban.expr(W(3, "war"), "smug")
window_vis(off_ban, W(3, "Dogs"), W(4, "But"))
# shots 8-9: drills and the salute
drill = []
for i in range(6):
    nm = f"doughboy_{i + 1:02d}"
    x = -5.0 + 2.0 * (i % 3); y = -6.0 - 1.6 * (i // 3)
    s = char(nm, YALE + V(x, y, Z), face=1, expr="determined")
    s.march(W(4, "But"), W(4, "salute"))
    s.expr(W(4, "drills"), "determined")
    window_vis(s, W(4, "But"), W(5, "Then"), props=[give_rifle(s)])
    drill.append(s)
con_drill = char("conroy", YALE + V(-6.5, -5.0, Z), face=1, expr="determined")
con_drill.march(W(4, "But"), W(4, "bugle"))
con_drill.gesture(W(4, "drills"), W(4, "bugle"), "point")
window_vis(con_drill, W(4, "But"), W(4, "bugle"))
con_sal = char("conroy", YALE + V(-1.0, -3.0, Z), face=1, expr="grin")
# FIX (QA s09 v2): the salute started on "and" (16.838), only 0.02 s before
# mid-shot, so the arm was still down in the still. Start it on "calls" (16.398)
# so it is raised at mid-shot; it still lands on "salute" in the video.
con_sal.gesture(W(4, "calls"), W(5, "Then"), "salute")
con_sal.expr(W(4, "salute"), "happy")
window_vis(con_sal, W(4, "bugle"), W(5, "Then"))
dog_sal = stubby(YALE + V(-2.2, -3.4, Z), W(4, "bugle"), W(5, "Then"), h=0.55)
off_watch = char("officer", YALE + V(3.0, -2.5, Z), face=-1, expr="happy")
off_watch.expr(W(4, "salute"), "grin")
window_vis(off_watch, W(4, "bugle"), W(5, "Then"))
# camp crowd watching the drills
for k_, (nm, x, y, fc) in enumerate([("crowd_01", -12, -4, 1), ("crowd_02", -13, -7, 1), ("crowd_03", 12, -4, -1),
                                      ("crowd_04", 13, -7, -1), ("crowd_05", -8, -10, 1), ("crowd_06", 8, -10, -1)]):
    f = char(nm, YALE + V(x, y, Z), face=fc, expr="neutral")
    f.expr(W(2, "Stubby"), ["happy", "grin", "happy", "laugh", "grin", "happy"][k_])
    f.expr(W(4, "salute"), "grin")
    if k_ % 3 == 0:
        f.gesture(W(2, "Stubby"), W(3, "Dogs"), "point")
    window_vis(f, None, W(5, "Then"), early_off=True)
# shots 33-34: the punchline, back at camp (Conroy and Stubby walk in together)
con_end = char("conroy", YALE + V(-9, -4, Z), face=1, expr="happy")
con_end.walk(W(17, "A"), ce(W(17, "sergeant")), YALE + V(-2.0, -3.0, Z), hz=1.3)
con_end.expr(W(17, "walked", 2), "grin")
window_vis(con_end, W(17, "A"), T.dur)
dog_end = art_card("dog_b", YALE + V(-9.8, -5, Z), h=0.55, billboard=True)
key_move(dog_end, W(17, "A"), W(17, "sergeant"), to=YALE + V(-3.4, -3.6, Z), kind="linear")
show_at(dog_end, on_cut(W(17, "A")) - PAD, None)


# ====================================================================== SHIP: the SS Minnesota (deck)
water(SHIP + V(0, 0, -0.4), size=(400, 300))
box((34, 8.5, 2.5), SHIP + V(0, 0, -2.5), M("#2a2c31", "metal", rough=0.5), bevel=0.05, name="hull")
box((34, 9, 0.5), SHIP + V(0, 0, -0.44), M("#8a6440", "planks", scale=0.5), bevel=0.02, name="deck")
for x in range(-14, 15, 3):
    cyl(0.14, 0.1, SHIP + V(x, -4.28, -0.15), M("#1c1c1f", "metal"), axis="Y", seg=16, origin="center", name="porthole")
box((4, 3, 3.5), SHIP + V(-12, 2.5, Z), M("#e8e0cc", "paint", var=0.08), bevel=0.04, name="bridge")
box((4.2, 3.2, 0.3), SHIP + V(-12, 2.5, 3.6), SLATE, bevel=0.02, name="bridge_roof")
for x in (-13.2, -10.8):
    window(SHIP + V(x, 0.95, 2.0), w=0.9, h=1.0, frame="#efe4cc")
for fx in (-4, 2):
    cyl(0.8, 4.5, SHIP + V(fx, 2.5, Z), M("#b8322a", "paint"), seg=20, name="funnel")
    cyl(0.84, 0.4, SHIP + V(fx, 2.5, 4.6), M("#1c1c1f", "metal"), seg=20, name="funnel_top")
cyl(0.06, 7.0, SHIP + V(9, 2.5, Z), M("#d8d2c4", "metal"), seg=10, name="mast")
flag(SHIP + V(9, 2.5, 6.2), h=1.2, color="#b8322a", color2="#f4ecd8")
for y in (-4.3, 4.3):
    box((32, 0.08, 0.08), SHIP + V(0, y, 1.0), M("#3a3a3a", "metal"), bevel=0.01, name="rail")
    for x in range(-15, 16, 3):
        box((0.07, 0.07, 0.95), SHIP + V(x, y, 0.06), M("#3a3a3a", "metal"), name="rail_post")
smoke(SHIP + V(-4, 2.5, 4.8), height=7.0, n=14, color="#6a6a6a", drift=(-2.5, 0.5), seed=21)
smoke(SHIP + V(2, 2.5, 4.8), height=6.0, n=12, color="#7a7a7a", drift=(-2.0, 0.5), seed=22)
crate(SHIP + V(11, -2.5, Z), s=0.7, rot=12); barrel(SHIP + V(12.5, -1.5, Z)); crate(SHIP + V(-8, -2.8, Z), s=0.6, rot=-8)
box((3.0, 1.2, 0.8), SHIP + V(6, 3.0, Z), M("#e8e0cc", "paint"), bevel=0.04, name="lifeboat")
toon_clouds(SHIP, seed=8)
# FIX (QA s10 v6, final fix round): v5 flipped the gulls to the WRONG side —
# the comment said "near (south), y +3..+5" but south is -Y (camera c10 sits
# at y -15.4), so y +3..+5 is the FAR (north) side at deck level. Flip the
# sign: gulls now fly at y -3..-5, between the ship and the lens, low over
# the water. Plus wave streaks + a buoy in the foreground water so the lower
# half of the frame is no longer empty blue.
for _gi, (_gf, _gx, _gy, _gz, _hx, _hy, _hz) in enumerate([
        ("bird_fly_a", -4, -3, 1.0, -2, -5, 1.2),
        ("bird_fly_b", 0, -5, 1.3, 2, -4, 1.0),
        ("bird_fly_c", 3, -3, 0.9, 5, -4, 1.1)]):
    _g = art_card(_gf, SHIP + V(_gx, _gy, _gz), h=0.9, billboard=True)
    key_move(_g, W(5, "Then"), W(5, "smuggled"), to=SHIP + V(_hx, _hy, _hz), kind="linear")
    show_at(_g, W(5, "Then"), W(5, "smuggled"))
# wave streaks on the foreground water (surface z -0.4) + one red buoy
for _wx, _wy, _wl, _wr in ((-6, -8, 2.6, 12), (2, -10, 3.0, -8), (-1, -6.5, 2.0, 5), (6, -7.5, 2.4, -14)):
    box((_wl, 0.12, 0.03), SHIP + V(_wx, _wy, -0.36), M("#eef4f4", "foam"), bevel=0.01, rot=(0, 0, _wr), name="wave")
cyl(0.22, 0.5, SHIP + V(-8.5, -10, -0.4), M("#b8322a", "paint"), seg=16, name="buoy")
cone(0.18, 0.35, SHIP + V(-8.5, -10, 0.1), M("#f4ecd8", "paint"), seg=16, name="buoy_top")
label_board(SHIP, 5, -3.5, "OCTOBER 1917", "SS MINNESOTA", W(5, "Then"), W(5, "smuggled"), z0=0.7)

# --- people aboard
ship_boys = []
for i, (nm, x, y) in enumerate([("doughboy_01", 6, -2), ("doughboy_02", 8, -2), ("doughboy_03", -6, 2), ("doughboy_04", -8, 2)]):
    s = char(nm, SHIP + V(x, y, Z), face=1 if i % 2 == 0 else -1, expr="happy")
    s.expr(W(5, "France"), "grin")
    window_vis(s, W(5, "Then"), W(6, "In"), props=[give_rifle(s)])
    ship_boys.append(s)
con_ship = char("conroy", SHIP + V(-4, -1, Z), face=1, expr="determined")
# FIX (QA s11): phase 2.0 puts the legs apart (not X-crossed) at mid-shot 21.293 s
# (conroy's default phase 0.25 lands sin(ph) ~ -0.98 there, max leg swing = X)
con_ship.walk(W(5, "smuggled"), ce(W(6, "In")), SHIP + V(3, -1, Z), hz=1.3, phase=2.0)
con_ship.expr(W(5, "aboard"), "grin"); con_ship.gesture(W(5, "aboard"), W(6, "In"), "point")
window_vis(con_ship, W(5, "smuggled"), W(6, "In"))
dog_ship = art_card("dog_b", SHIP + V(-5.5, -1.6, Z), h=0.5, billboard=True)
key_move(dog_ship, W(5, "smuggled"), W(6, "In"), to=SHIP + V(1.8, -1.6, Z), kind="linear")
show_at(dog_ship, on_cut(W(5, "smuggled")) - PAD, on_cut(W(6, "In")) + PAD)


# ====================================================================== TRENCH: Chemin des Dames (front + France camp corner)
terrain(TRENCH, size=(160, 160), color="#6b543a", kind="dirt", hills=0.5, seed=6)
box((30, 2.2, 0.12), TRENCH + V(0, 0, 0), M("#7a5a38", "planks", scale=0.5), bevel=0, name="duckboards")
for sy in (-1, 1):
    box((30, 1.4, 1.7), TRENCH + V(0, sy * 2.8, 0), SANDBAG, bevel=0.05, name="parapet")
    box((30, 0.8, 0.5), TRENCH + V(0, sy * 1.9, 0), SANDBAG, bevel=0.03, name="firing_step")
    for k in range(6):
        art_card("sandbags", TRENCH + V(-12.5 + k * 5.0, sy * 2.8, 1.7), w=2.4, rot=(180 if sy < 0 else 0), shadow=False)
for (x, y) in [(-10, 5.5), (8, 6.0)]:
    tree(TRENCH + V(x, y, Z), kind="round", h=4.5, seed=int(abs(x * 7)))
trunk = cyl(0.22, 3.2, TRENCH + V(-4, 5.0, 0), M("#3b2a1e", "wood"), seg=10, name="shattered_trunk")
trunk.rotation_euler = (math.radians(28), 0, math.radians(12))
for (x, y) in [(-8, -5.5), (4, -7.0), (11, -5.0)]:
    ball(0.9, TRENCH + V(x, y, -0.25), M("#4a3a28", "dirt"), squash=(1.4, 1.2, 0.35), seg=16, name="crater")
    ball(0.5, TRENCH + V(x, y, -0.1), M("#3a2c1c", "dirt"), squash=(1.2, 1.0, 0.3), seg=14, name="crater_dark")
# barbed wire out in front of the parapet
for x in range(-14, 15, 4):
    cyl(0.05, 1.1, TRENCH + V(x, -5.5, Z), M("#3a3a3a", "metal"), seg=6, name="wire_post")
tube([TRENCH + V(x, -5.5, 0.4 + 0.35 * ((x // 2) % 2)) for x in range(-14, 15, 2)], 0.02, M("#222222"), name="wire")
tube([TRENCH + V(x, -5.5, 0.9 - 0.3 * ((x // 2) % 2)) for x in range(-14, 15, 2)], 0.02, M("#2a2a2a"), name="wire2")
smoke(TRENCH + V(-22, 12, 0), height=12.0, n=16, color="#5a5550", drift=(-3, 1), seed=31)
smoke(TRENCH + V(30, 22, 0), height=10.0, n=14, color="#6a655e", drift=(2, 1), seed=32)
mountains(TRENCH, n=14, dist=(330, 460), h=(80, 150), seed=9)
toon_clouds(TRENCH, seed=10)
art_backdrop("far_trees", TRENCH, yaw=90, dist=150, width=220, z=-1.0)
scatter(TRENCH + V(0, -8, 0), size=(50, 6), n=200, seed=15, kinds=("tuft", "tuft", "pebble"))
label_board(TRENCH, 0, 2.1, "1918", "CHEMIN DES DAMES, FRANCE", W(7, "front"), W(8, "Over"))
label_board(TRENCH, -12, -4.0, "20 APRIL 1918", "SEICHEPREY, FRANCE", W(14, "On"), W(14, "wounded"))
# gas: a green-yellow smoke bank and a low fog volume over the trench (only for the gas shots)
gas_smoke = smoke(TRENCH + V(-5, 0, 0.5), height=3.0, n=14, color="#8a9a4a", drift=(2.5, 0), r=(0.4, 1.4), seed=41)
show_at(gas_smoke, on_cut(W(9, "gas")) - PAD, on_cut(W(10, "Weeks")) + PAD)
gas_fog = fog(density=0.015, color=(0.72, 0.78, 0.42), at=TRENCH + V(0, 0, 0), size=(26, 8, 3.0))
show_at(gas_fog, on_cut(W(9, "gas")) - PAD, on_cut(W(10, "Weeks")) + PAD)
# France camp corner (the commander finds him): a tent, crates, a lamp
# FIX (QA s12 v2): the gable still read as a blank white wall filling the frame
# (tent 3.5 m behind the officer in a medium shot) with a storm-cloud smoke blob
# over its peak. Tent moved back to (21,5.5) so it reads whole, a dark door flap
# breaks the blank gable, and the east smoke column moved to (30,22) so it no
# longer sits over the tent in this framing.
tent = prism([(-2.4, 0), (2.4, 0), (0, 2.6)], 3.4, TRENCH + V(21, 5.5, 0), CANVAS, axis="Y", name="france_tent")
box((4.8, 0.15, 1.0), TRENCH + V(21, 3.8, 0), CANVAS, bevel=0, name="tent_skirt")
box((0.9, 0.08, 1.6), TRENCH + V(21, 3.76, 0), M("#3a2a1a", "wood", scale=0.3), bevel=0, name="tent_door")
crate(TRENCH + V(16.5, 3.5, Z), s=0.7, rot=10); barrel(TRENCH + V(15.8, 4.8, Z))
lamp_post(TRENCH + V(15, 2.5, Z), lit=False)
tree(TRENCH + V(24, 7, Z), kind="pine", h=5.5, seed=44)

# --- people at the front
off_france = char("officer", TRENCH + V(18.5, 0.5, Z), face=-1, expr="shocked")
off_france.expr(W(6, "found"), "shocked"); off_france.gesture(W(6, "found"), W(6, "stay"), "point")
off_france.expr(W(6, "stay"), "grin")
# FIX (QA s13 v2): the officer's salute started on "saluted" (25.403), just after
# mid-shot (25.288), so the still caught his arm still down. Start it on "after"
# (25.083) so it is raised at mid-shot.
off_france.gesture(W(6, "after"), W(7, "On"), "salute")
window_vis(off_france, W(6, "In"), W(7, "On"))
con_france = char("conroy", TRENCH + V(16.5, -0.5, Z), face=1, expr="worried")
con_france.expr(W(6, "stay"), "happy"); con_france.gesture(W(6, "after"), W(6, "saluted"), "point")
window_vis(con_france, W(6, "In"), W(7, "On"))
dog_france = stubby(TRENCH + V(17.4, 0.2, Z), W(6, "In"), W(7, "On"), h=0.55)
# the front: Conroy + six doughboys in the trench
con_trench = char("conroy", TRENCH + V(-2, 0, Z), face=1, expr="determined")
con_trench.expr(W(9, "gas"), "shocked"); con_trench.expr(W(9, "recovered"), "determined")
con_trench.gesture(W(10, "wake"), W(11, "He"), "raise")
window_vis(con_trench, W(7, "front"), W(11, "He"))
trench_boys = []
for i in range(6):
    nm = f"doughboy_{i + 1:02d}"
    x = -9.0 + 3.2 * i; y = 0.4 if i % 2 == 0 else -0.4
    s = char(nm, TRENCH + V(x, y, Z), face=1 if i % 2 == 0 else -1, expr="determined")
    s.march(W(8, "Over"), W(8, "seventeen"))
    s.expr(W(9, "gas"), "shocked"); s.expr(W(9, "recovered"), "determined")
    s.expr(W(10, "wake"), "worried"); s.gesture(W(10, "wake"), W(11, "He"), "raise")
    window_vis(s, W(7, "front"), W(11, "He"), props=[give_rifle(s)])
    trench_boys.append(s)
dog_trench = art_card("dog_b", TRENCH + V(-3.5, 0.4, Z), h=0.55, billboard=True)
key_move(dog_trench, W(10, "Weeks"), W(10, "barking"), to=TRENCH + V(6.0, 0.4, Z), kind="linear")
show_at(dog_trench, on_cut(W(7, "front")) - PAD, on_cut(W(11, "He")) + PAD)
# Seicheprey: shrapnel bursts beside Stubby, Conroy rushes to him
con_seich = char("conroy", TRENCH + V(-4, 0, Z), face=1, expr="determined")
con_seich.expr(W(14, "shrapnel"), "shocked"); con_seich.expr(W(14, "wounded"), "worried")
con_seich.gesture(W(14, "wounded"), W(15, "After"), "reach")
window_vis(con_seich, W(14, "On"), W(15, "After"))
dog_seich = stubby(TRENCH + V(-2.5, 0.4, Z), W(14, "On"), W(15, "After"), h=0.55)
puff_burst(TRENCH + V(-2.5, 0.4, Z), W(14, "shrapnel"), n=12, size=0.16, seed=51)
for i, nm in enumerate(["doughboy_07", "doughboy_08"]):
    s = char(nm, TRENCH + V(2 + 2.5 * i, -0.5, Z), face=1, expr="worried")
    s.expr(W(14, "shrapnel"), "shocked")
    window_vis(s, W(14, "On"), W(15, "After"), props=[give_rifle(s)])


# ====================================================================== NML: no-man's-land (wounded men, medics)
terrain(NML, size=(140, 140), color="#5a4630", kind="dirt", hills=0.6, seed=12)
box((34, 24, 0.06), NML + V(0, 0, 0), MUD, bevel=0, name="mud_field")
for (x, y) in [(-9, -6), (-2, 7), (7, -7), (11, 5)]:
    ball(1.1, NML + V(x, y, -0.3), M("#4a3a28", "dirt"), squash=(1.5, 1.2, 0.3), seg=16, name="crater")
    ball(0.6, NML + V(x, y, -0.12), M("#33261a", "dirt"), squash=(1.2, 1.0, 0.28), seg=14, name="crater_dark")
for x in range(-12, 13, 4):
    cyl(0.05, 1.0, NML + V(x, -6, Z), M("#3a3a3a", "metal"), seg=6, name="wire_post")
tube([NML + V(x, -6, 0.4 + 0.3 * ((x // 2) % 2)) for x in range(-12, 13, 2)], 0.02, M("#222222"), name="wire")
trunk2 = cyl(0.2, 2.8, NML + V(-6, 6, 0), M("#2e2018", "wood"), seg=10, name="dead_tree")
trunk2.rotation_euler = (math.radians(35), 0, math.radians(-20))
for (x, y) in [(-12, 3), (10, 8)]:
    tree(NML + V(x, y, Z), kind="round", h=4.0, seed=int(abs(x * 3)))
art_card("sandbags", NML + V(2, 1.2, Z), w=2.6, billboard=True, depth=0.6)
art_card("sandbags", NML + V(-4, -3, Z), w=2.2, billboard=True, flip=True, depth=0.6)
smoke(NML + V(-20, 12, 0), height=11.0, n=14, color="#5a5550", drift=(-2, 1), seed=61)
mountains(NML, n=14, dist=(330, 460), h=(80, 150), seed=13)
toon_clouds(NML, seed=14)
art_backdrop("far_trees", NML, yaw=90, dist=150, width=220, z=-1.0)
scatter(NML + V(0, -9, 0), size=(40, 5), n=140, seed=16, kinds=("tuft", "pebble", "pebble"))

# --- people in no-man's-land
wounded = char("doughboy_07", NML + V(2, 0.2, Z), face=1, expr="worried")
wounded.tilt(W(11, "found"), W(12, "In"), 12)
wounded.expr(W(11, "medics"), "happy")
window_vis(wounded, W(11, "He"), W(12, "In"))
medic_nml = char("medic", NML + V(4.5, -0.5, Z), face=-1, expr="determined")
medic_nml.walk(W(11, "barked"), ce(W(12, "In")), NML + V(2.5, 0.3, Z), hz=1.4, phase=1.86)
medic_nml.gesture(W(11, "medics"), W(12, "In"), "reach")
window_vis(medic_nml, W(11, "barked"), W(12, "In"))
con_nml = char("conroy", NML + V(-3, -0.5, Z), face=1, expr="determined")
con_nml.gesture(W(11, "found"), W(11, "barked"), "point")
con_nml.expr(W(11, "medics"), "grin")
window_vis(con_nml, W(11, "He"), W(12, "In"))
dog_nml = art_card("dog_b", NML + V(-1.5, 0.6, Z), h=0.55, billboard=True)
key_move(dog_nml, W(11, "found"), W(11, "barked"), to=NML + V(1.2, 0.8, Z), kind="linear")
show_at(dog_nml, on_cut(W(11, "He")) - PAD, on_cut(W(12, "In")) + PAD)


# ====================================================================== ARG: Argonne forest edge (the spy)
terrain(ARG, size=(150, 150), hills=0.6, seed=18)
box((30, 20, 0.06), ARG + V(0, 0, 0), M("#7a6a42", "dirt", scale=1.0), bevel=0, name="forest_floor")
for (x, y, kd, h) in [(-12, 6, "pine", 8.0), (-8, 8, "round", 6.5), (-4, 9, "pine", 9.0), (2, 8, "round", 7.0),
                      (8, 7, "pine", 8.5), (12, 6, "round", 6.0), (-14, -2, "pine", 7.5), (14, -1, "round", 6.5),
                      (-10, -7, "round", 5.5), (10, -6, "pine", 7.0), (0, 10, "pine", 9.5), (6, -8, "round", 5.0)]:
    tree(ARG + V(x, y, Z), kind=kd, h=h, seed=int(abs(x * 7 + y)))
box((16, 1.4, 1.6), ARG + V(0, 3.0, 0), SANDBAG, bevel=0.05, name="arg_parapet")
for k in range(4):
    art_card("sandbags", ARG + V(-6 + k * 4.0, 3.0, 1.6), w=2.2, shadow=False)
# FIX (QA s23, bill): trench context behind the spy — barbed wire on the parapet
# top (posts + a zigzag wire line) and a shattered trunk, so the background reads
# as a trench, not a garden wall.
for _wx in range(-6, 7, 3):
    cyl(0.04, 0.7, ARG + V(_wx, 3.0, 1.6), M("#3a3a3a", "metal"), seg=6, name="arg_wire_post")
tube([ARG + V(x, 3.0, 2.25 + 0.12 * ((x // 2) % 2)) for x in range(-7, 8, 2)], 0.02, M("#222222"), name="arg_wire")
_arg_stump = cyl(0.2, 2.6, ARG + V(-7, 5.5, 0), M("#2e2018", "wood"), seg=10, name="arg_stump")
_arg_stump.rotation_euler = (math.radians(32), 0, math.radians(-15))
for (x, y) in [(-6, -3), (7, -3), (3, 5)]:
    bush(ARG + V(x, y, Z), r=0.8)
mountains(ARG, n=14, dist=(330, 460), h=(80, 150), seed=19)
toon_clouds(ARG, seed=20)
art_backdrop("far_trees", ARG, yaw=90, dist=140, width=230, z=-1.0)
scatter(ARG + V(0, -6, 0), size=(36, 8), n=220, seed=21)
art_scatter(("tuft_a", "weed", "tuft_flowers"), ARG + V(-4, -4, Z), size=(14, 5), n=12, h=(0.2, 0.36), seed=34)
# FIX (QA s23 v1): the label at (0,3) sat INSIDE the Argonne parapet box
# (16,1.4,1.6 at (0,3.0)), so it never appeared. Moved to (2,2.2) just south of
# the parapet face, lifted z0=1.6 so the board rides above the parapet top and
# reads over the spy's head in both s23 (medium) and s24 (full, yaw 30).
# FIX (QA s23 v2): the Argonne label text ("ARGONNE FOREST, FRANCE", ~4.8 m
# wide) overflowed the medium camera's window at that depth and the "A" was cut
# off the left edge. ts=0.7 shrinks the text to ~3.4 m so the whole line fits
# in BOTH the s23 medium view and the s24 wide yaw-30 view (ts=0.85 still lost
# the "CE" in s24, ts=0.75 still lost the "E").
label_board(ARG, 2, 2.2, "1918", "ARGONNE FOREST, FRANCE", W(12, "In"), W(13, "For"), z0=1.6, ts=0.7)

# --- the spy, twice: the hook flash-forward, then the real catch
spy_hook = char("spy", ARG + V(0.5, 0, Z), face=1, expr="determined")
spy_hook.expr(W(0, "caught"), "shocked"); spy_hook.gesture(W(0, "caught"), W(0, "spy") + 0.2, "raise")
window_vis(spy_hook, None, W(0, "spy"))
dog_hook = art_card("dog_b", ARG + V(2.2, -1.2, Z), h=0.55, billboard=True)
key_move(dog_hook, W(0, "dog"), W(0, "caught"), to=ARG + V(0.9, -0.5, Z), kind="linear")
show_at(dog_hook, None, on_cut(W(0, "spy")) + PAD)
con_hook = char("conroy", ARG + V(-3.5, -0.5, Z), face=1, expr="determined")
con_hook.gesture(W(0, "caught"), W(0, "spy"), "point")
window_vis(con_hook, None, W(0, "spy"))
# the real catch: the spy mapping the trenches
spy_arg = char("spy", ARG + V(2, 0, Z), face=1, expr="neutral")
# FIX (QA s23/s24, bill): the spy's board was a blank grey paper with only the
# word MAP — it read as a placeholder. It is now a drawn trench map: a zigzag
# trench line, a blue river, a red X marking a position, two location dots, an
# arrow, and a yellow pencil lying diagonally across the paper. The word MAP is
# gone; the lines say "map" on their own.
spy_map = attach([box((0.5, 0.02, 0.35), V(0, 0, 0), PAPER, bevel=0.003, name="map_paper"),
                  tube([V(-0.20, -0.014, 0.28), V(-0.07, -0.014, 0.22), V(0.06, -0.014, 0.27), V(0.19, -0.014, 0.20)], 0.011, INK, name="map_trench"),
                  tube([V(-0.20, -0.014, 0.10), V(-0.05, -0.014, 0.14), V(0.10, -0.014, 0.08), V(0.20, -0.014, 0.12)], 0.009, M("#2e5a8a"), name="map_river"),
                  tube([V(-0.19, -0.014, 0.17), V(-0.09, -0.014, 0.17)], 0.008, INK, name="map_arrow"),
                  prism([(0, 0.014), (0, -0.014), (0.028, 0)], 0.005, V(-0.08, -0.014, 0.156), INK, axis="Y", name="map_arrowhead"),
                  tube([V(0.10, -0.014, 0.10), V(0.17, -0.014, 0.04)], 0.009, REDC, name="map_x1"),
                  tube([V(0.17, -0.014, 0.10), V(0.10, -0.014, 0.04)], 0.009, REDC, name="map_x2"),
                  ball(0.013, V(-0.13, -0.014, 0.06), REDC, seg=10, name="map_dot1"),
                  ball(0.013, V(-0.02, -0.014, 0.20), GOLD, seg=10, name="map_dot2"),
                  tube([V(0.20, -0.016, 0.30), V(0.27, -0.016, 0.15)], 0.010, M("#d9ac3c"), name="map_pencil"),
                  ball(0.009, V(0.27, -0.016, 0.15), INK, seg=8, name="map_pencil_tip")], spy_arg, (0.0, -0.07, 0.6))
# FIX (QA s23, bill): the spy must READ as mapping the trench, not standing with
# a board. He hunches forward over the map (-14 deg) while he draws it.
spy_arg.tilt(W(12, "In"), W(12, "caught"), -14)
spy_arg.expr(W(12, "caught"), "shocked"); spy_arg.gesture(W(12, "caught"), W(13, "For"), "raise")
# FIX (QA s24 v2, bill): the spy must react TO the dog — he bends forward/down
# toward the bite (-16 deg, stronger than the first -10 which did not read) while
# his arms go up, instead of standing straight.
spy_arg.tilt(W(12, "caught"), W(13, "For"), -16)
window_vis(spy_arg, W(12, "In"), W(13, "For"), props=[spy_map])
dog_arg = art_card("dog_b", ARG + V(4.0, -1.2, Z), h=0.55, billboard=True, flip=True)
# FIX (QA s24 v4, bill): the move ended on "biting" (45.647), 0.7 s AFTER the
# mid-shot (44.947), so at the still the dog was still mid-run, 0.7 m away —
# that is why v3 and v4 looked identical. The run now ends on "spy" (44.007),
# so the dog is AT the leg by the mid-shot and holds on through "biting".
key_move(dog_arg, W(12, "caught"), W(12, "spy"), to=ARG + V(2.2, 0.0, Z), kind="linear")
show_at(dog_arg, on_cut(W(12, "caught")) - PAD, on_cut(W(13, "For")) + PAD)
con_arg = char("conroy", ARG + V(-3, -0.5, Z), face=1, expr="determined")
con_arg.walk(W(12, "caught"), ce(W(13, "For")), ARG + V(-0.5, -0.3, Z), hz=1.4)
con_arg.gesture(W(12, "biting"), W(13, "For"), "point")
window_vis(con_arg, W(12, "caught"), W(13, "For"))
for i, nm in enumerate(["doughboy_08", "doughboy_09"]):
    s = char(nm, ARG + V(-5 - 1.5 * i, 1.0 - 1.5 * i, Z), face=1, expr="determined")
    s.walk(W(12, "caught"), ce(W(13, "For")), ARG + V(-2 - 1.2 * i, 0.6 - 1.0 * i, Z), hz=1.4)
    s.expr(W(12, "biting"), "grin")
    window_vis(s, W(12, "caught"), W(13, "For"), props=[give_rifle(s)])
# the sergeant ceremony, back at the Argonne edge: the officer pins the stripe
off_serg = char("officer", ARG + V(1.5, -1.5, Z), face=-1, expr="happy")
off_serg.gesture(W(13, "made"), W(13, "sergeant"), "point")
off_serg.expr(W(13, "sergeant"), "grin")
window_vis(off_serg, W(13, "For"), W(14, "On"))
con_serg = char("conroy", ARG + V(-1.5, -1.5, Z), face=1, expr="grin")
con_serg.gesture(W(13, "army"), W(13, "first"), "raise")
window_vis(con_serg, W(13, "For"), W(14, "On"))
dog_serg = stubby(ARG + V(0, -2.0, Z), W(13, "For"), W(14, "On"), h=0.55)
medal_crate = crate(ARG + V(0, -1.55, Z), s=0.7, rot=5)
show_at(medal_crate, on_cut(W(13, "For")) - PAD, on_cut(W(14, "On")) + PAD)
# FIX (QA s26 v2): the three flat medals (r 0.05) lying on the crate top were
# hidden behind the apple card and the dog — no medal was visible in the still.
# The medals are now three upright gold discs (r 0.09, faces to camera) on a
# dark cloth on the ground at the dog's east side, where he is looking, so they
# read as "medals laid out before him".
for _mk in range(3):
    _med = cyl(0.09, 0.012, ARG + V(0.3 + _mk * 0.25, -2.1, 0.1), GOLD, seg=16, axis="Y", origin="center", name="medal_up")
    show_at(_med, on_cut(W(13, "For")) - PAD, on_cut(W(14, "On")) + PAD)
_cloth = box((0.95, 0.4, 0.02), ARG + V(0.55, -2.1, 0.0), M("#5a1f1f", "fabric"), bevel=0.005, name="medal_cloth")
show_at(_cloth, on_cut(W(13, "For")) - PAD, on_cut(W(14, "On")) + PAD)


# ====================================================================== HOSP: the field hospital tent
terrain(HOSP, size=(140, 140), hills=0.5, seed=24)
box((30, 20, 0.06), HOSP + V(0, 0, 0), M("#a8906a", "dirt", scale=1.0), bevel=0, name="hospital_ground")
tent_h = prism([(-2.6, 0), (2.6, 0), (0, 2.8)], 4.0, HOSP + V(0, 4, 0), CANVAS, axis="Y", name="hospital_tent")
box((5.2, 0.15, 1.1), HOSP + V(0, 1.95, 0), CANVAS, bevel=0, name="tent_skirt")
box((0.9, 0.05, 0.3), HOSP + V(0, 1.97, 1.6), M("#b8322a", "paint"), bevel=0, name="cross_h")
box((0.3, 0.05, 0.9), HOSP + V(0, 1.97, 1.6), M("#b8322a", "paint"), bevel=0, name="cross_v")
tent2 = prism([(-1.8, 0), (1.8, 0), (0, 2.0)], 2.8, HOSP + V(-9, 6, 0), CANVAS, axis="X", name="tent2")
box((0.7, 0.05, 0.24), HOSP + V(-9, 4.55, 1.2), M("#b8322a", "paint"), bevel=0, name="cross2_h")
box((0.24, 0.05, 0.7), HOSP + V(-9, 4.55, 1.2), M("#b8322a", "paint"), bevel=0, name="cross2_v")
# the stretcher
box((1.9, 0.75, 0.1), HOSP + V(3, -1, 0.35), CANVAS, bevel=0.01, name="stretcher")
for (sx, sy) in ((-0.8, -0.3), (0.8, -0.3), (-0.8, 0.3), (0.8, 0.3)):
    box((0.07, 0.07, 0.35), HOSP + V(3 + sx, -1 + sy, 0), RWOOD, name="stretcher_leg")
crate(HOSP + V(-3, -2, Z), s=0.7, rot=8); barrel(HOSP + V(-4.2, -1.2, Z))
lamp_post(HOSP + V(6, -3, Z), lit=True)
for (x, y) in [(-12, -4), (11, 5), (12, -5)]:
    tree(HOSP + V(x, y, Z), kind="round", h=5.0, seed=int(abs(x * 3)))
mountains(HOSP, n=14, dist=(330, 460), h=(80, 150), seed=25)
toon_clouds(HOSP, seed=26)
art_backdrop("far_trees", HOSP, yaw=90, dist=150, width=220, z=-1.0)
scatter(HOSP + V(0, -7, 0), size=(40, 5), n=160, seed=27)

# --- people at the hospital
wounded_h = char("doughboy_10", HOSP + V(3, -0.6, Z), face=1, expr="sad")
wounded_h.tilt(W(14, "wounded"), W(15, "After"), 10)
wounded_h.expr(W(14, "recovered"), "happy")
window_vis(wounded_h, W(14, "wounded"), W(15, "After"))
medic_h = char("medic", HOSP + V(4.6, -0.8, Z), face=-1, expr="determined")
medic_h.gesture(W(14, "wounded"), W(15, "After"), "reach")
medic_h.expr(W(14, "recovered"), "grin")
window_vis(medic_h, W(14, "wounded"), W(15, "After"))
con_hosp = char("conroy", HOSP + V(1.0, -2.0, Z), face=1, expr="worried")
con_hosp.expr(W(14, "recovered"), "grin")
window_vis(con_hosp, W(14, "wounded"), W(15, "After"))
dog_hosp = stubby(HOSP + V(2.0, -1.6, Z), W(14, "wounded"), W(15, "After"), h=0.55)


# ====================================================================== WASH: Washington (White House facade + Smithsonian case)
terrain(WASH, size=(160, 160), hills=0.4, seed=30)
box((40, 26, 0.06), WASH + V(0, -2, 0), M("#7aa04a", "grass", scale=2.0), bevel=0, name="lawn")
box((16, 7, 8), WASH + V(0, 12, 0), WHITEH, bevel=0.05, name="white_house")
# FIX (QA s29 v1): the pediment prism had axis "X", so from the south camera only
# its long rectangular side showed — the roofline read flat, no classic triangle.
# Rebuilt as a shallow triangle facing south (axis "Y", 1.6 deep) on the portico,
# sitting on the column capitals. Kept: parent approved s29/s30 as-is otherwise,
# and the new pediment is verified good in the s32 still.
prism([(-3.8, 0), (3.8, 0), (0, 2.3)], 1.6, WASH + V(0, 8.2, 7.9), M("#e8e0cc", "paint"), axis="Y", name="pediment")
for x in (-6, -2, 2, 6):
    cyl(0.35, 7.5, WASH + V(x, 8.2, 0), M("#f6f1e6", "paint"), seg=16, name="column")
    box((1.0, 1.0, 0.3), WASH + V(x, 8.2, 7.5), M("#e8e0cc", "paint"), bevel=0.02, name="capital")
for z in (2.0, 5.0):
    for x in (-6, -3, 3, 6):
        window(WASH + V(x, 8.45, z), w=1.0, h=1.6, frame="#efe4cc")
door(WASH + V(0, 8.45, 0.5), w=1.8, h=2.8, color="#2a2a2a", frame="#efe4cc")
for sx in (-1, 1):
    box((3.0, 1.0, 0.25), WASH + V(sx * 5.5, 7.6, 0), STONE, bevel=0.03, name="steps")
    box((2.4, 0.7, 0.5), WASH + V(sx * 5.5, 7.3, 0), STONE, bevel=0.03, name="steps2")
flag(WASH + V(11, 7, Z), h=8.0, color="#b8322a", color2="#f4ecd8")
for (x, y) in [(-14, -6), (14, -7), (-16, 6)]:
    tree(WASH + V(x, y, Z), kind="round", h=6.0, seed=int(abs(x * 3)))
for x in (-8, 8):
    lamp_post(WASH + V(x, -8, Z), lit=False)
bench(WASH + V(-10, -5, Z), rot=180)
mountains(WASH, n=14, dist=(330, 460), h=(80, 150), seed=31)
toon_clouds(WASH, seed=32)
skyline(WASH, n=24, dist=(70, 105), seed=33)
scatter(WASH + V(0, -9, 0), size=(44, 6), n=220, seed=34)
art_scatter(("tuft_a", "tuft_flowers", "tuft_daisies"), WASH + V(6, -6, Z), size=(12, 4), n=10, h=(0.2, 0.36), seed=35)
# the Smithsonian display case: Stubby on a pedestal with his medals
box((1.8, 1.3, 1.0), WASH + V(-7, -3, 0), M("#3a2a1e", "wood"), bevel=0.03, name="pedestal")
box((1.9, 1.4, 0.08), WASH + V(-7, -3, 1.0), M("#8a7a5a", "stone"), bevel=0.01, name="pedestal_top")
for k in range(4):
    cyl(0.08, 0.015, WASH + V(-7.6 + k * 0.4, -2.9, 1.08), GOLD, seg=16, origin="center", name="case_medal")
# FIX (QA s32 v3, parent): the v3 plate rendered BLANK — the text was never on
# it. Root cause: the text sat at y -3.62, but the pedestal front face is at
# y -3.65 and the plate's south face at y -3.67, so the letters were buried
# 0.05 m INSIDE the plate/pedestal (v2's "dark on dark" diagnosis was wrong).
# The text now sits at y -3.70, 0.03 m in front of the plate, so the title
# SERGEANT STUBBY + SMITHSONIAN - 1926 reads on the light stone.
box((1.5, 0.02, 0.55), WASH + V(-7, -3.66, 0.15), M("#d8cbb0", "stone"), bevel=0.01, name="case_plaque")
text3d("SERGEANT STUBBY", WASH + V(-7, -3.70, 0.55), size=0.13, mat=M("#2a2a2a"), depth=0.006, name="case_word")
text3d("SMITHSONIAN  -  1926", WASH + V(-7, -3.70, 0.32), size=0.09, mat=M("#2a2a2a"), depth=0.006, name="case_word2")
dog_case = stubby(WASH + V(-7, -3.0, 1.08), W(16, "rests"), T.dur, h=0.5)
# NOTE (QA s32 v1): no freestanding label board here — at (-11.5,-5.5) it sat
# behind the s32 camera's view (azimuth -83 deg) and never appeared. The year
# and place now ride on the case plaque itself ("SMITHSONIAN - 1926", above).

# --- people in Washington
con_wash = char("conroy", WASH + V(-1.5, -2.5, Z), face=1, expr="happy")
con_wash.gesture(W(15, "met"), W(16, "He"), "wave")
con_wash.expr(W(15, "Wilson"), "grin")
window_vis(con_wash, W(15, "After"), W(16, "He"))
dog_wash = stubby(WASH + V(-0.4, -3.0, Z), W(15, "After"), W(16, "He"), h=0.55)
for k_, (nm, x, y, fc) in enumerate([("crowd_01", -5, -4, 1), ("crowd_02", -4, -5.5, 1), ("crowd_03", 4, -4, -1), ("crowd_04", 5, -5.5, -1)]):
    f = char(nm, WASH + V(x, y, Z), face=fc, expr="happy")
    f.expr(W(15, "Wilson"), ["grin", "laugh", "happy", "grin"][k_])
    if k_ % 2 == 0:
        f.gesture(W(15, "met"), W(16, "He"), "wave")
    window_vis(f, W(15, "After"), W(16, "He"))


# ====================================================================== MAPS: the drawn map card (France, Western Front 1918)
terrain(MAPS, size=(120, 120), hills=0.3, seed=40)
box((20, 14, 0.6), MAPS + V(0, 0, 0), M("#8a7a5a", "dirt", scale=1.0), bevel=0, name="map_ground")
map_parts = [box((7.2, 0.15, 4.8), MAPS + V(0, 0.1, 0.1), M("#2e4a5a", "paint", var=0.06), bevel=0.02, name="map_board"),
             box((7.4, 0.2, 0.15), MAPS + V(0, 0.1, 4.95), M("#d9ac3c", "gold"), bevel=0.01, name="map_trim"),
             text3d("FRANCE  -  THE WESTERN FRONT, 1918", MAPS + V(0, 0.02, 4.45), size=0.3, mat=M("#f4ecd8", emit=0.25), depth=0.008, name="map_title")]
for sx in (-3.8, 3.8):
    # FIX (QA s14): posts outside the board's width so they read as legs from the
    # front (they were inside the board's y-range and hidden behind its face)
    map_parts.append(box((0.18, 0.18, 2.6), MAPS + V(sx, 0.15, 0.0), M("#3b2a1e", "wood"), name="map_post"))
france = [(-2.6, 3.0), (-2.3, 3.7), (-1.4, 4.0), (-0.2, 3.9), (0.8, 3.5), (1.4, 3.0), (2.0, 2.4), (2.1, 1.6),
          (1.4, 1.0), (0.4, 0.8), (-0.6, 0.9), (-1.6, 1.3), (-2.3, 1.9), (-2.7, 2.5), (-2.6, 3.0)]
map_parts.append(tube([MAPS + V(x, 0.0, z) for (x, z) in france], 0.045, M("#f4ecd8"), name="france_outline"))
map_parts.append(tube([MAPS + V(-2.0, 0.0, 3.35), MAPS + V(-0.8, 0.0, 3.5), MAPS + V(0.4, 0.0, 3.55), MAPS + V(1.5, 0.0, 3.35)],
                      0.06, M("#d63a2c"), name="front_line"))
# FIX (QA s14 v3): the front line's right end dived to (1.5,3.0) and crossed the
# CHEMIN label (its "C" hid behind the line) and the ARGONNE dot sat on its "A".
# The line now stays flat at z >= 3.35 and both labels move right (lx up), clear
# of the line and their dots.
for (nm, x, z, col, lx) in (("PARIS", -0.7, 3.45, "#d9ac3c", 0.75), ("CHEMIN DES DAMES", 0.35, 3.6, "#d63a2c", 1.25),
                            ("ARGONNE", 0.95, 3.3, "#d63a2c", 1.05), ("SEICHEPREY", 1.35, 3.1, "#d63a2c", 0.85)):
    map_parts.append(ball(0.09, MAPS + V(x, 0.0, z), M(col), seg=12, name="map_dot"))
    map_parts.append(text3d(nm, MAPS + V(x + lx, 0.0, z - 0.05), size=0.17, mat=M("#f4ecd8"), depth=0.004, name="map_label"))
map_parts.append(text3d("FRONT LINE", MAPS + V(-1.4, 0.0, 3.05), size=0.17, mat=M("#e88a7a"), depth=0.004, name="map_fl"))
map_g = group(map_parts, "map_card")
show_at(map_g, on_cut(W(7, "On")) - PAD, on_cut(W(7, "front")) + PAD)
for x in (-6, 6):
    lamp_post(MAPS + V(x, -3, Z), lit=False)
mountains(MAPS, n=10, dist=(330, 460), h=(80, 150), seed=41)
toon_clouds(MAPS, seed=42)


# ====================================================================== PHOTO: the real photograph of Stubby
def photo_card(path, at, w=3.4):
    """one real photograph as a flat card: the image as a texture on a UV quad, facing -Y"""
    import bmesh as _bm
    im = bpy.data.images.load(path)
    h = w * im.size[1] / max(1, im.size[0])
    m = bpy.data.materials.new("stubby_photo")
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
    me = bpy.data.meshes.new("stubby_photo"); bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new("stubby_photo", me)
    bpy.context.scene.collection.objects.link(ob)
    ob.data.materials.append(m)
    ob.location = at
    return ob, h


terrain(PHOTO, size=(120, 120), hills=0.3, seed=50)
box((20, 14, 0.06), PHOTO + V(0, 0, 0), M("#8a7a5a", "dirt", scale=1.0), bevel=0, name="photo_ground")
box((12, 0.4, 6.5), PHOTO + V(0, 2.2, 0), M("#3a3632", "paint", var=0.05), bevel=0.02, name="photo_wall")
_photo_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "photo_stubby_2010.jpg")
_photo, _ph = photo_card(_photo_path, PHOTO + V(0, 1.95, 1.15), w=3.4)
_frame = [box((3.6, 0.06, 0.12), PHOTO + V(0, 1.93, 1.15 + _ph + 0.06), GOLD, bevel=0.01, name="frame_top"),
          box((3.6, 0.06, 0.12), PHOTO + V(0, 1.93, 1.09), GOLD, bevel=0.01, name="frame_bottom"),
          box((0.12, 0.06, _ph + 0.24), PHOTO + V(-1.76, 1.93, 1.03), GOLD, bevel=0.01, name="frame_l"),
          box((0.12, 0.06, _ph + 0.24), PHOTO + V(1.76, 1.93, 1.03), GOLD, bevel=0.01, name="frame_r"),
          text3d("SERGEANT STUBBY, c. 1920", PHOTO + V(0, 1.93, 0.82), size=0.22, mat=M("#f4ecd8", emit=0.25), depth=0.006, name="photo_cap"),
          text3d("REAL PHOTOGRAPH  -  PUBLIC DOMAIN", PHOTO + V(0, 1.93, 0.42), size=0.16, mat=M("#e8c46a", emit=0.2), depth=0.006, name="photo_cap2")]
photo_g = group(_frame, "photo_frame")
show_at(_photo, on_cut(W(16, "He")) - PAD, on_cut(W(16, "rests")) + PAD)
show_at(photo_g, on_cut(W(16, "He")) - PAD, on_cut(W(16, "rests")) + PAD)
for sx in (-1, 1):
    box((0.1, 0.1, 1.0), PHOTO + V(sx * 2.6, -0.6, Z), M("#3a3a3a", "metal"), name="rope_post")
    ball(0.06, PHOTO + V(sx * 2.6, -0.6, 1.05), GOLD, seg=10, name="rope_tip")
tube([PHOTO + V(-2.6, -0.6, 1.0), PHOTO + V(0, -0.6, 0.75), PHOTO + V(2.6, -0.6, 1.0)], 0.025, M("#7a1a20"), name="rope")
con_photo = char("conroy", PHOTO + V(-4.2, -1.2, Z), face=1, expr="happy")
con_photo.expr(W(16, "died"), "sad"); con_photo.expr(W(16, "rests"), "happy")
window_vis(con_photo, W(16, "He"), W(16, "rests"))
crowd_photo = char("crowd_05", PHOTO + V(4.2, -1.2, Z), face=-1, expr="grin")
window_vis(crowd_photo, W(16, "He"), W(16, "rests"))
light("POINT", PHOTO + V(0, -1.0, 4.5), energy=120, color=(1, 0.9, 0.75), radius=0.3, reach=10)


# ====================================================================== the shots (v2 camera: always moving, dissolves, hard cuts on the punches)
# Hard cuts where the script punches: the sergeant tease, the ban, the salute working, the spy caught,
# the shrapnel, the real photograph, the punchline.
P = lambda o, x, y, z: o + V(x, y, z)
S, I, SD = "story_day", "story_room", "story_late"
SM, SG, SN = "story_morning", "story_gold", "story_night"
LOOKS["stubby_late"] = dict(LOOKS["story_late"], azim=-62, elev=20)

# 1 the hook (0.00): Stubby lunges at the German spy in the Argonne, Conroy behind him
# aim between spy and dog so both read whole: the first framing was so tight the dog was cropped to a head
c1 = Cam(0.0, W(0, "spy"), P(ARG, 0.9, -0.6, 0.8), size="full", height="chest", yaw=25, dist=4.6, pitch=-3, screen=(0.5, 0.48), look=S, name="hook").push(0.15).arc(-10)
# 2 HARD CUT "and the army made him a sergeant": the officer and a proud Conroy with Stubby at camp
# FIX (QA s02 v2): full at dist 2.6 only covers +-1.25 m, the trio spans +-1.25 m
# so both men were cut at the edges. dist 3.8 (half-width ~1.8 m) fits all three,
# no push (the push dollied in and re-tightened the frame mid-shot).
c2 = Cam(W(0, "spy"), W(1, "You"), P(YALE, 0.0, -2.6, 1.2), size="full", height="chest", yaw=-15, into="cut", look=S, name="sergeant", dist=3.8)
# 3 Yale Field, 1917: the camp, the barracks, the flag, the label board
c3 = Cam(W(1, "You"), W(1, "puppy"), P(YALE, 0, -2, 2.0), size="set", yaw=-20, dist=15, pitch=-4, look=SM, name="yale")
# FIX (QA s03): the old move drove the camera underground (z -1.2 + pitch -8 at dist 9.4
# put the lens at z -1.15, below the terrain). Lateral move + push only now.
c3.move(dur=1.6, x=1.5, y=-2.0, push=0.6, shape="tail")
# 4 the puppy wanders in toward Conroy
c4 = Cam(W(1, "puppy"), W(2, "Private"), con_a, size="medium", height="chest", yaw=18, look=S, name="wander").arc(12)
# 5 Conroy takes him in
# FIX (QA s05 v2): medium (dist 2.0, half-width ~0.96 m) cut the dog at the right
# edge and kept Conroy's head big enough that the helmet read as a bowl.
# full at dist 3.0 (half-width ~1.45 m) fits Conroy + dog with margin, no push.
c5 = Cam(W(2, "Private"), W(2, "named"), P(YALE, -1.45, -3.2, 1.2), size="full", height="chest", yaw=10, look=S, name="took_in", dist=3.0)
# 6 close on Stubby as he gets his name
c6 = Cam(W(2, "named"), W(3, "Dogs"), P(YALE, -0.9, -3.4, 0.5), size="cu", height="low", yaw=-10, dist=1.6, look=S, name="stubby_close").push(0.2)
# 7 HARD CUT "Dogs don't go to war": the officer, angry, pointing
c7 = Cam(W(3, "Dogs"), W(4, "But"), off_ban, size="mcu", height="chest", yaw=-12, into="cut", look=S, name="ban")
c7.snap(push=0.25, dur=0.8).shake(W(3, "Dogs") + 0.15)
# 8 the drills: six doughboys marching on the spot
# FIX (QA s08 v2): aim drill[1] + dist 5.0 still cut the nearest boy's head at the
# top-left edge. Aim the 6-boy centroid (-3,-6.8) and pull to dist 6.0.
c8 = Cam(W(4, "But"), W(4, "bugle"), P(YALE, -3, -6.8, 1.2), size="full", height="chest", yaw=-24, dist=6.0, look=S, name="drill").arc(-8)
# 9 the salute: Conroy salutes, Stubby sits beside him, the officer watches and grins
# FIX (QA s09 v3): full/dist 3.4 at yaw 15 put the lens at y -6.6, INSIDE the
# drill formation (front row y -6.0, back row -7.6) — a doughboy's back filled
# 65% of the frame and hid Conroy and the dog. yaw 60 moves the lens south-east
# of the aim, so the formation sits in the left background and Conroy + Stubby
# are clear in the middle of the frame.
c9 = Cam(W(4, "bugle"), W(5, "Then"), P(YALE, -1.6, -3.2, 1.2), size="full", height="chest", yaw=60, look=S, name="salute", dist=3.4).push(0.1).arc(8)
# 10 the SS Minnesota: the ship on the water, funnels smoking, the label board on deck
c10 = Cam(W(5, "Then"), W(5, "smuggled"), P(SHIP, 0, 0, 2.0), size="set", yaw=-25, dist=17, pitch=-4, look=S, name="ship")
# FIX (QA s10): same underground-camera bug as s03 (old move had z -1.0, pitch -6).
c10.move(dur=1.8, x=2.0, y=-2.5, push=0.5, shape="tail")
# 11 Conroy smuggles Stubby along the deck, the dog trotting behind him
c11 = Cam(W(5, "smuggled"), W(6, "In"), con_ship, size="medium", height="chest", yaw=-20, look=S, name="smuggled").follow(con_ship, lag=0.2).arc(10)
# 12 in France: the commander finds him, shocked
# FIX (QA s12 v3): the officer reads great (shocked, pointing, tent + door fixed),
# but his pointing fist is half-cut at the left edge — medium dist 2.0 minus the
# 0.3 push leaves only ~0.8 m half-width for a 0.8 m arm. dist 2.6 gives the arm
# room; the tent stays in frame behind him.
c12 = Cam(W(6, "In"), W(6, "stay"), off_france, size="medium", height="chest", yaw=-15, look=S, name="found", dist=2.6).push(0.3)
# FIX (QA s13 v2): full at dist 2.6 (half-width ~1.25 m) cut both men at the
# edges (they stand +-1.0 m from the aim). dist 4.0 fits the whole trio.
c13 = Cam(W(6, "stay"), W(7, "On"), P(TRENCH, 17.5, 0.0, 1.0), size="full", height="chest", yaw=12, dist=4.0, into="cut", look=S, name="saluted").push(0.2)
# 14 the map: France and the Western Front, 1918
# FIX (QA s14 v2): dist 11 + aim z 2.5 left ~45% bare ground below the board and
# the red front line crossed the CHEMIN/ARGONNE labels. dist 9.5 + aim z 2.9
# tightens the frame on the board; the line's east end dips to z 3.0, clear of
# the labels. (Line end changed below.)
# FIX (QA s14 v3): at dist 9.5 the map board filled only the middle third and
# the foreground dirt took 45% of the frame. dist 7.0 + aim z 2.4 bring the board
# up to ~half the frame; the title (5.3 m) still fits the 6.7 m frame width.
# FIX (QA s14 v5, final fix round): v4 still cut the title left-right and
# SEICHEPREY ("judul 5,3 m muat di frame 6,7 m" was wrong). Widen the camera
# dist 7.0 -> 8.5 so title + all labels fit, and raise aim z 2.4 -> 3.0 so
# the empty ground below shrinks.
c14 = Cam(W(7, "On"), W(7, "front"), P(MAPS, 0, 0, 3.0), size="medium", height="eye", yaw=0, dist=8.5, look=S, name="map").push(0.2)
# 15 the front at Chemin des Dames: the trench, the wire, the label board
c15 = Cam(W(7, "front"), W(8, "Over"), P(TRENCH, 0, 0, 1.5), size="wide", height="high", yaw=-30, dist=10.0, look=S, name="front").arc(12)
# 16 seventeen battles: the squad marching in the trench
c16 = Cam(W(8, "Over"), W(8, "seventeen"), trench_boys[2], size="full", height="high", yaw=22, dist=3.0, look=S, name="battles").arc(-12)
# 17 Stubby with the squad, determined
c17 = Cam(W(8, "seventeen"), W(9, "Then"), P(TRENCH, -3.5, 0.4, 0.6), size="medium", height="high", yaw=20, dist=3.0, look=S, name="stubby_front").push(0.3)
# 18 gas: the smoke bank, shocked faces, then recovery
c18 = Cam(W(9, "Then"), W(10, "Weeks"), con_trench, size="full", height="chest", yaw=-20, look="stubby_late", name="gas").push(0.4).arc(8)
# 19 Stubby runs barking through the trench to wake them
c19 = Cam(W(10, "Weeks"), W(10, "barking"), P(TRENCH, 1.0, 0.4, 0.6), size="medium", height="high", yaw=-15, dist=4.0, look="stubby_late", name="gas_alarm").push(0.35)
# 20 the men wake, worried, reaching for their masks
c20 = Cam(W(10, "barking"), W(11, "He"), P(TRENCH, 6.5, 0, 0.8), size="mcu", height="chest", yaw=25, look=S, name="wake").push(0.25)
# 21 no-man's-land: Stubby finds the wounded man
c21 = Cam(W(11, "He"), W(11, "barked"), P(NML, 0, 0, 0.8), size="wide", height="high", yaw=-20, dist=7.0, look=S, name="nml").arc(10)
# 22 the medic arrives at the wounded man
# FIX (QA s22 v3): following the medic at yaw -60 kept him centred but put the
# wounded man at the left edge (a sliver of sleeve + sandbag) and the dog out of
# frame entirely — the trio's west-east spread fell along the view axis. Aim the
# trio centroid (1.9,0.43) from due south (yaw 0), so west-east is purely
# lateral: dog left, wounded centre-left, medic right, all inside a 4.5 m frame.
# The follow is dropped (it dragged the aim east as the medic walked in).
c22 = Cam(W(11, "barked"), W(12, "In"), P(NML, 1.9, 0.43, 0.8), size="full", height="chest", yaw=0, look=S, name="medic", dist=6.0)
# 23 the Argonne: the spy mapping the trenches
c23 = Cam(W(12, "In"), W(12, "caught"), spy_arg, size="medium", height="chest", yaw=-10, look=S, name="spy").push(0.3).arc(-8)
# 24 HARD CUT "caught": Stubby on the spy's legs, Conroy and two doughboys closing in
# FIX (QA s24 v1): at full/dist 2.6 the camera sat 1.4 m from the dog, which was
# biting the spy's legs below the bottom of the frame (only an ear showed at the
# corner). Wide (dist 4.2) pulls the lens back so the dog reads at the spy's feet.
c24 = Cam(W(12, "caught"), W(13, "For"), spy_arg, size="wide", height="chest", yaw=30, into="cut", look=S, name="caught")
c24.snap(push=0.3, dur=0.8).shake(W(12, "caught") + 0.12)
# 25 the sergeant ceremony: the officer, Conroy, Stubby
c25 = Cam(W(13, "For"), W(13, "first"), off_serg, size="medium", height="chest", yaw=-15, look=SG, name="sergeant2").arc(10)
# 26 close on Stubby with his medals laid out before him
# FIX (QA s26 v2): chest height still left a foreground weed over the dog's legs
# and the medals invisible. Eye height (1.5 m) pitches the lens down ~24 deg so
# near tufts fall below the frame bottom; dist 2.0 and aim (0.25,-2.05) keep the
# dog, the crate and the new upright medals on their cloth in frame together.
c26 = Cam(W(13, "first"), W(14, "On"), P(ARG, 0.25, -2.05, 0.5), size="cu", height="eye", yaw=8, dist=2.0, look=SG, name="medals").push(0.2)
# 27 HARD CUT "On 20 April 1918, at Seicheprey": shrapnel bursts beside Stubby
c27 = Cam(W(14, "On"), W(14, "wounded"), con_seich, size="full", height="high", yaw=-25, into="cut", look=S, name="seicheprey").shake(W(14, "shrapnel") + 0.1)
# 28 the field hospital: the medic tends Stubby, Conroy watches, Stubby recovers
c28 = Cam(W(14, "wounded"), W(15, "After"), wounded_h, size="medium", height="chest", yaw=10, look=S, name="hospital").push(0.3).arc(-8)
# 29 Washington: the White House facade in late light
c29 = Cam(W(15, "After"), W(15, "Wilson"), P(WASH, 0, 8, 3.0), size="set", yaw=-15, dist=18, pitch=-3, look="stubby_late", name="white_house")
# FIX (QA, pre-emptive): same underground-camera bug as s03/s10 (old move had z -1.0,
# pitch -6, which put the lens at z 0.12, grazing the lawn). Verified on the s29 still.
c29.move(dur=1.4, x=1.5, y=-2.0, push=0.5, shape="tail")
# 30 Stubby and Conroy with the crowd waving
c30 = Cam(W(15, "Wilson"), W(16, "He"), con_wash, size="medium", height="chest", yaw=20, look=S, name="presidents").arc(12)
# 31 HARD CUT: the real photograph, full frame
# FIX (QA s31 v1): both captions were cut left/right (title ~4.8 m wide vs a
# ~4.9 m frame, tightened further by push 0.4). Caption sizes 0.28->0.22 and
# 0.2->0.16, push 0.4->0.1, so the full attribution fits under the photograph.
c31 = Cam(W(16, "He"), W(16, "rests"), P(PHOTO, 0, 1.95, 2.6), size="medium", height="eye", yaw=0, dist=5.5, into="cut", look=I, name="photo").push(0.1)
# 32 the Smithsonian case: Stubby on his pedestal
c32 = Cam(W(16, "rests"), W(17, "A"), P(WASH, -7, -3, 1.5), size="mcu", height="chest", yaw=-10, dist=3.0, look=S, name="smithsonian").push(0.25)
# 33 HARD CUT, the punchline: Conroy and Stubby walk back into camp
c33 = Cam(W(17, "A"), W(17, "sergeant"), con_end, size="full", height="chest", yaw=-20, into="cut", look=S, name="punchline").follow(con_end, lag=0.25).arc(10)
# 34 the ending: back and up in golden light, dog and man together
# FIX (QA s34 v1): wide at dist 8.0 left Conroy 8% of frame height and the dog
# a 3% speck, and a south-edge yard prop blurred across the bottom 25% of the
# frame. dist 5.0 brings the pair to a readable ~13% (still a wide closing
# vista of yard + barracks + mountains) and moves the lens 3 m north, clear of
# the foreground prop.
c34 = Cam(W(17, "sergeant"), T.dur, P(YALE, -2, -3, 1.2), size="wide", height="chest", yaw=25, dist=5.0, look=SG, name="end")
c34.move(at=W(17, "sergeant") + 0.05, dur=1.2, pull=2.0, pitch=12, z=2.5)


# ---------------------------------------------------------------- crowds that react, foreground props, finishing dressing
def crowd_cluster(o, spots, t_on, t_off, seed, early_off=False, react=()):
    rr_ = random.Random(seed); out = []
    for k_, (x_, y_, fc_) in enumerate(spots):
        nm_ = f"crowd_{(seed * 7 + k_ * 5) % 14 + 1:02d}"
        c_ = char(nm_, o + V(x_, y_, Z), face=fc_, expr=rr_.choice(["neutral", "happy", "smug", "worried"]))
        base_ = t_on or 0.0
        for j_ in range(3):
            t0_ = base_ + rr_.uniform(0.2, 1.5) + j_ * 3.5
            c_.bounce(t0_, t0_ + rr_.uniform(0.8, 1.8), amp=0.018, hz=rr_.uniform(3.2, 4.4))
        if rr_.random() < 0.35:
            g_ = base_ + rr_.uniform(0.4, 2.5)
            c_.gesture(g_, g_ + rr_.uniform(0.9, 1.6), rr_.choice(["point", "wave", "shrug", "hips", "raise"]))
        for (tt_, ex_) in react:
            c_.expr(tt_ + rr_.uniform(0.0, 0.3), rr_.choice(ex_) if isinstance(ex_, tuple) else ex_)
        window_vis(c_, t_on, t_off, early_off=early_off)
        out.append(c_)
    return out


crowd_cluster(YALE, [(-16.5, -9.5, 1), (-15.4, -10.3, 1), (15.8, -2.6, -1), (16.9, -3.6, -1),
                     (-8.5, -12.5, 1), (4.6, -12.2, -1), (2.6, -14.2, -1)],
              None, W(5, "Then"), seed=3, early_off=True,
              react=[(W(2, "Stubby"), ("happy", "grin")), (W(4, "salute"), ("grin", "happy"))])
crowd_cluster(TRENCH, [(-14, 5.5, 1), (-12, 6.5, 1), (13, 5.5, -1), (14.5, 6.0, -1)],
              W(7, "front"), W(11, "He"), seed=6,
              react=[(W(9, "gas"), ("shocked", "worried")), (W(10, "wake"), ("worried", "determined"))])
crowd_cluster(WASH, [(-8, -6, 1), (-9, -7.5, 1), (8, -6.5, -1), (9.5, -7.5, -1)],
              W(15, "After"), W(16, "He"), seed=8,
              react=[(W(15, "Wilson"), ("happy", "grin", "laugh"))])


def fg_put(cam, kind, t, dist, sx, sy=0.93, seed=0):
    """a prop 1-4 m in front of the lens near the bottom corner of the frame, there only during its own shot"""
    p = cam.point(t, dist, sx, sy); at = V((p.x, p.y, Z))
    rr_ = random.Random(seed)
    if kind == "crates":
        obs = [crate(at, s=0.62, rot=rr_.uniform(-15, 15)), crate(at + V(0.08, 0.05, 0.62), s=0.5, rot=rr_.uniform(-25, 25))]
    elif kind == "barrels":
        obs = [barrel(at), barrel(at + V(0.62, 0.25, 0), r=0.28, h=0.75)]
    elif kind == "lamp":
        obs = [lamp_post(at, lit=False)]
    elif kind == "bush":
        obs = [bush(at, r=0.55, seed=seed)]
    elif kind == "sacks":
        obs = [art_card("sack", at, h=0.62, billboard=True, depth=0.4),
               art_card("sack", at + V(0.5, 0.18, 0), h=0.52, billboard=True, flip=True, depth=0.4),
               crate(at + V(-0.5, 0.25, 0), s=0.55)]
    else:
        raise ValueError(kind)
    for o_ in obs:
        if o_ is not None:
            show_at(o_, cam.t0 - PAD, cam.t1 + PAD)
    return obs


# FIX (QA s08 v3): the c8 foreground crates hid the left marching soldier (only
# his helmet and eyes peeked over the apples). The crates are dropped for this
# camera; the drill formation is the subject and needs all four men visible.
for (cam_, kind_, dist_, sx_, sd_) in ((c3, "lamp", 2.6, 0.9, 1),
                                       (c16, "sacks", 3.2, 0.12, 3), (c21, "barrels", 2.4, 0.1, 4),
                                       (c23, "bush", 2.4, 0.12, 9), (c29, "crates", 2.6, 0.9, 6),
                                       (c33, "barrels", 2.4, 0.1, 7)):
    fg_put(cam_, kind_, 0.5 * (cam_.t0 + cam_.t1), dist_, sx_, seed=sd_)

# a few more pigeons and tufts where the cameras look down
art_scatter(("pigeon_walk", "pigeon_peck"), TRENCH + V(6, -3, Z), size=(8, 3), n=4, h=(0.16, 0.22), seed=36)
art_scatter(("tuft_a", "weed"), ARG + V(5, -5, Z), size=(10, 4), n=10, h=(0.2, 0.34), seed=37)
art_scatter(("pigeon_walk", "pigeon_look"), WASH + V(-4, -6, Z), size=(8, 3), n=4, h=(0.16, 0.22), seed=38)
# FIX (QA s01 v2): densify the near foreground so the bottom of the hook frame
# is not bare mud (second tuft cluster + pigeons, clear of the lunge path at y -0.5..-1.2)
art_scatter(("tuft_a", "weed", "tuft_flowers"), ARG + V(0.5, -3, Z), size=(6, 3), n=8, h=(0.2, 0.34), seed=39)
art_scatter(("tuft_a", "weed", "tuft_flowers", "tuft_daisies"), ARG + V(1.5, -4.2, Z), size=(10, 3), n=12, h=(0.2, 0.36), seed=43)
art_scatter(("pigeon_walk", "pigeon_peck"), ARG + V(3.5, -3.6, Z), size=(6, 2), n=4, h=(0.16, 0.22), seed=44)

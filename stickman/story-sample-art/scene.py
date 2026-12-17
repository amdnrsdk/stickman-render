# Character sample (art pack only): the drawn costume cast of kit/art_v3b/ on one town square around 1900.
# No voice, no script words: timing.json only holds the duration (15 s). Five shots, one still each:
#   1.5 s  the whole square (wide)        4.5 s  the kaiser, mayor, captain, clerk and treasurer
#   7.5 s  the soldiers and the policeman  10.5 s  the townsfolk at the market stall   13.5 s  close-up on the kaiser
# Render the stills: BLENDER -b --factory-startup --python kit/render.py -- story-sample-art --v3b --stills 1.5,4.5,7.5,10.5,13.5
from studio import *

SQ = V(0, 0, 0)
Z = 0.06            # top of the plaza: where feet stand

# ---- the look: the shoemaker example's art route, shortened
use_painted(True)
OPTS["toon"] = True
OPTS["house_extras"] = True
try: bpy.context.scene.eevee.shadow_pool_size = "2048"
except Exception: pass
use_v3_look(patch=0.1)
ink_comp()
haze(0.3, start=14, depth=130, falloff="LINEAR"); haze_reach(400)
OPTS["paint_drawn"] = 0.5
OPTS["win_dress"] = 2
OPTS["head_warm"] = True; OPTS["ink_grow"] = 11; OPTS["head_shade"] = 0.7
OPTS["char_sun_shadow"] = True
OPTS["win_lit_frac"] = 0.0
OPTS["paint_cobble"] = "stones"
OPTS["art_calm"] = {"brick": (0.62, 0.74), "cobble": (0.66, 0.85, 1.12)}
OPTS["art_swap"] = {"dog": "dog_b", "drum": "drum_b"}
OPTS["art_blob"] = 0.6; OPTS["art_blob_len"] = 0.95
use_art(sheets={"brick": ("brick_wall", 2.9), "cobble": ("cobble_ground", 1.7)}, round=2)

STONE = M("#b9ab92", "stone", scale=1.4)
COBBLE = M("#c4aa7c", "cobble", scale=0.78)
DUR = T.dur

# ====================================================================== the set: a town square
box((60, 40, 0.06), SQ + V(0, -12, 0), COBBLE, bevel=0, name="plaza")
box((140, 90, 0.4), SQ + V(0, -10, -0.4), M(PAL["grass"], "grass", scale=3), bevel=0, name="ground")
terrain(SQ + V(0, 0, -0.4), size=(320, 320), hills=0.6, seed=3)
house_row(SQ + V(-34, 8, 0), n=14, seed=6)
house_row(SQ + V(-30, -36, 0), n=8, facing=90, seed=4)
house_row(SQ + V(30, 6, 0), n=8, facing=-90, seed=9)
for x in (-16, -4.5, 4.5, 16):
    lamp_post(SQ + V(x, -1.5, Z), lit=False)
for (x, y) in [(-22, -4), (-22, -16), (22, -4), (22, -16)]:
    cyl(1.0, 0.5, SQ + V(x, y, 0), STONE, seg=20, name="planter")
    tree(SQ + V(x, y, 0.5), kind="round", h=5.6, seed=int(x * 3 + y))
bench(SQ + V(-12, -12, Z)); bench(SQ + V(12, -12, Z), rot=180)
art_backdrop("far_town", SQ, yaw=90, dist=170, width=240)
mountains(SQ, n=14, dist=(330, 460), h=(80, 150), seed=4)
toon_clouds(SQ, seed=5)

put = lambda name, x, y, z=Z, **kw: art_card(name, SQ + V(x, y, z), **kw)
# the market corner (behind the townsfolk, right)
put("market_stall", 9.0, -2.4, h=3.0)
put("crate_apples", 6.6, -3.2, h=0.7, billboard=True)
put("sack", 11.4, -3.6, h=0.6, billboard=True)
put("barrel", 12.2, -3.0, h=1.0, billboard=True)
put("newspaper_stack", 6.0, -6.8, h=0.5, billboard=True)
put("camera_tripod", 10.2, -7.6, h=1.7, billboard=True, flip=True)
# the soldiers' corner (left): a sentry box, a drum, sandbags
put("sentry_box", -11.5, -2.6, h=2.8)
put("drum", -10.6, -4.8, h=0.6, billboard=True)        # beside the sandbags, out of the soldiers shot
put("sandbags", -12.0, -6.0, h=0.8, billboard=True)
# the middle: the poster pillar, flower pots, a well
put("poster_pillar", -2.6, -2.2, h=3.2, billboard=True)
put("flower_pot", -1.9, -8.4, h=0.7, billboard=True)
put("flower_pot", 2.2, -8.6, h=0.7, billboard=True, flip=True)
put("well", 3.4, -2.0, h=2.6, billboard=True)
put("dog", 1.6, -8.2, h=0.6, billboard=True, flip=True)
put("cat", 13.0, -8.0, h=0.5, billboard=True)
for (x_, y_, r_) in ((-3.6, -10.4, 0), (-4.2, -11.0, 180), (4.0, -11.2, 0), (-0.6, -12.6, 180), (5.4, -10.0, 180)):
    pigeon(SQ + V(x_, y_, Z), rot=r_)
FLORA = ("tuft_a", "weed", "tuft_flowers", "tuft_daisies")
art_scatter(FLORA, SQ + V(0, 7.2, Z), size=(56, 0.6), n=30, h=(0.2, 0.38), seed=31)
art_scatter(FLORA, SQ + V(0, -2.0, Z), size=(30, 1.0), n=14, h=(0.2, 0.34), seed=32)
for k_, (x_, y_, z_) in enumerate(((-12.5, 6.0, 20.5), (-9.9, 7.6, 22.4), (8.4, 6.6, 21.6), (11.6, 8.4, 23.3))):
    put(("bird_fly_a", "bird_fly_b", "bird_fly_c", "bird_fly_d")[k_], x_, y_, z_, h=0.6, billboard=True, shadow=False)

# ====================================================================== the people
# C1 the town hall party (middle)
kaiser = char("kaiser", SQ + V(0.0, -6.0, Z), face=1, expr="smug")
mayor = char("mayor", SQ + V(-1.3, -5.6, Z), face=1, expr="worried")
captain = char("captain", SQ + V(1.3, -5.7, Z), face=-1, expr="determined")
clerk = char("clerk", SQ + V(-2.4, -5.0, Z), face=1, expr="neutral")
treasurer = char("treasurer", SQ + V(2.5, -5.0, Z), face=-1, expr="shocked")
# C2 the soldiers and the policeman (left), a row that recedes
soldiers = [char(f"soldier_{i:02d}", SQ + V(-8.6 + i * 0.25, -7.4 + i * 1.0, Z), face=1, expr="determined") for i in range(1, 5)]
police = char("police", SQ + V(-10.0, -6.6, Z), face=1, expr="angry")     # left of the row, not in front of it
# C3 the townsfolk (right), at the market stall
cobbler = char("cobbler", SQ + V(6.4, -5.6, Z), face=1, expr="grin")
shopkeeper = char("shopkeeper", SQ + V(7.6, -5.0, Z), face=-1, expr="happy")
newsboy = char("newsboy", SQ + V(8.6, -6.2, Z), face=-1, expr="laugh")
photographer = char("photographer", SQ + V(9.8, -5.4, Z), face=-1, expr="smug")
# a few townsfolk in the back
crowd = [char(f"crowd_{i:02d}", SQ + V(x_, y_, Z), face=f_) for i, (x_, y_, f_) in
         enumerate(((-5.0, -3.0, 1), (-4.2, -3.4, -1), (5.0, -3.2, 1), (13.6, -4.4, -1), (-14.0, -8.6, 1), (14.4, -9.0, -1)), 1)]

# what they do (one change on every shot)
for s in soldiers:
    s.carry("musket")
    s.march(0.0, DUR, phase=0.0)
police.gesture(6.2, 9.2, "point"); police.say(6.4, 8.0)
captain.gesture(3.4, 6.2, "salute")
kaiser.gesture(3.2, 6.0, "hips"); kaiser.expr(12.4, "laugh"); kaiser.say(12.6, 14.2); kaiser.gesture(12.4, DUR, "wave")
mayor.gesture(3.6, 5.8, "shrug"); mayor.say(3.8, 5.0)
treasurer.gesture(3.4, 6.0, "cover")
cobbler.gesture(9.2, 12.0, "point"); cobbler.say(9.4, 10.8)
shopkeeper.gesture(9.0, 12.0, "hips")
newsboy.gesture(9.0, 12.0, "wave"); newsboy.bounce(9.0, 12.0, 0.06, 2.0, 2)
photographer.gesture(9.4, 12.0, "hold")
for k_, c_ in enumerate(crowd):
    c_.expr(0.0, ("happy", "grin", "neutral", "smug", "happy", "worried")[k_])
    c_.say(0.4 + k_ * 0.3, 1.6 + k_ * 0.3)

# ====================================================================== the shots (one still in the middle of each)
Cam(0.0, 3.0, SQ + V(0, -5.6, 1.1), size="wide", height="chest", yaw=0, dist=11.5, screen=(0.5, 0.55), look="story_day", name="square").push(0.9)
Cam(3.0, 6.0, kaiser, size="full", height="chest", yaw=-8, dist=4.6, screen=(0.5, 0.5), into="cut", look="story_day", name="party").arc(10)
Cam(6.0, 9.0, soldiers[1], size="full", height="chest", yaw=30, dist=5.2, screen=(0.5, 0.52), into="cut", look="story_day", name="soldiers").arc(-8)
Cam(9.0, 12.0, shopkeeper, size="full", height="chest", yaw=-24, dist=4.6, screen=(0.52, 0.5), into="cut", look="story_day", name="townsfolk").arc(8)
Cam(12.0, DUR, kaiser, size="medium", height="eye", yaw=6, dist=2.4, screen=(0.5, 0.52), into="cut", look="story_day", name="kaiser_cu").push(0.92)

ink_outlines()

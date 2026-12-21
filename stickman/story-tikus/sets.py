# "Tikus Tanpa Ekor" (endL, long video, 16:9): the static sets. exec'd by scene.py (same globals).
# Sets sit 1000 m apart along x. Each set's camera looks north (+y) unless noted.
#   AL  x =    0  night alley (lantern, cobbles, shuttered walls)
#   VQ  x = 1000  French quarter: boulevard + yellow villa (y 6..), dining room at VQ+300, bathroom at VQ+360
#   KP  x = 2000  kampung: small tiled houses, narrow ditch, Minh's door with two little bowls
#   SW  x = 3000  sewer: brick tunnel along +y, water channel in the middle, walkways at the sides
#   OF  x = 4000  Duval's office: desk, tail pile, wall chart, price board, window
#   FM  x = 5000  rat farm on the outskirts at dusk: bamboo cages, hut, fence
#   KT  x = 6000  modern office (the cobra-effect part)
#   VD  x = 7000  dark void stage for titles and diagrams

AL, VQ, KP, SW, OF, FM, KT, VD = 0, 1000, 2000, 3000, 4000, 5000, 6000, 7000
P = lambda X, x, y, z=0.0: V(X + x, y, z)


def wall_run(x0, x1, y, h, col, kind="paint", name="wall"):
    box((abs(x1 - x0), 0.25, h), V((x0 + x1) / 2, y, 0), M(col, kind, var=0.08), bevel=0.02, name=name)


# ================================================================= ALLEY (AL): looking north along the alley
box((4.4, 18, 0.1), P(AL, 0, 8, -0.1), M("#5d5a58", "cobble"), bevel=0, name="alley")
for sx in (-1, 1):
    box((0.4, 18, 4.6), P(AL, sx * 2.2, 8), M("#8f7f6a", "brick", scale=0.6), bevel=0.02, name="wall_alley")
    for j, y in enumerate((2.5, 6.0, 9.5, 13.0)):
        window(P(AL, sx * 1.98, y, 2.8), w=0.8, h=1.1, rot=-sx * 90, frame="#5a4a3a", lit=(j % 2 == 0 and sx > 0), shutters="#3f5e4f")
    for y in (4.2, 11.0):
        door(P(AL, sx * 1.99, y, 0.0), w=0.9, h=2.0, rot=-sx * 90, color="#4a3426", frame="#5a4a3a")
for y in (5.0, 10.0, 15.0):
    lantern(P(AL, 1.9, y, 3.0))
    light("POINT", P(AL, 1.4, y, 2.7), energy=140, color=(1.0, 0.72, 0.42), radius=0.25, reach=9, name="alley_lamp")
light("AREA", P(AL, 0, 3.0, 4.6), energy=120, color=(0.55, 0.65, 1.0), radius=3.0, reach=14, name="alley_moonfill")
box((4.4, 0.3, 5.0), P(AL, 0, 17.2), M("#6f6455", "brick", scale=0.6), bevel=0.02, name="alley_end")
for (x, y, r) in ((-0.9, 3.0, 0.7), (0.8, 6.5, 0.9), (-0.4, 9.0, 0.6)):
    puddle(P(AL, x, y, 0.005), r=r, seed=int(y * 3))
barrel(P(AL, -1.6, 6.8)); crate(P(AL, -1.55, 7.8), s=0.6); crate(P(AL, 1.55, 2.2), s=0.5)
tube([P(AL, -2.0, 7, 3.6), P(AL, 0, 7, 3.2), P(AL, 2.0, 7, 3.6)], 0.01, "#2a2a2a", name="laundry_line")
for k, c in enumerate(("#c9b38a", "#8aa0b8", "#b86a5a")):
    box((0.35, 0.02, 0.5), P(AL, -1.0 + k * 0.7, 7, 2.95 + 0.06 * (k % 2)), M(c, "fabric"), bevel=0, name="laundry")

# ================================================================= FRENCH QUARTER (VQ): boulevard, villa
box((60, 40, 0.1), P(VQ, 0, 10, -0.1), M("#9a9080", "cobble"), bevel=0, name="road")
box((60, 3.0, 0.15), P(VQ, 0, 5.8, 0), M("#cfc6b4", "stone"), bevel=0.02, name="pavement")
house(P(VQ, 0, 9.8), w=9.0, d=5.0, h=3.4, wall="#e8c86a", roof="#a8442f", floors=2, trim="#f6efdc", door_color="#3f2a1c", seed=4, chimney=False)
house(P(VQ, -9.8, 9.8), w=7.0, d=5.0, h=3.4, wall="#e9e0cc", roof="#8c3a2a", floors=2, trim="#f6efdc", seed=5)
house(P(VQ, 9.6, 9.8), w=7.0, d=5.0, h=3.4, wall="#d9a982", roof="#a8442f", floors=2, trim="#f6efdc", seed=6)
for x in (-6, -2, 2, 6):
    tree(P(VQ, x * 1.2, 4.9), kind="round", h=4.4, seed=int(x + 20))
for x in (-4.0, 4.0):
    lamp_post(P(VQ, x, 5.0), h=3.4, lit=False)
fence(P(VQ, -4.4, 7.1), P(VQ, -1.0, 7.1), h=0.9, color="#2b2d33", gap=0.25)
fence(P(VQ, 1.0, 7.1), P(VQ, 4.4, 7.1), h=0.9, color="#2b2d33", gap=0.25)
FL = P(VQ, -3.6, 7.25)
cyl(0.04, 4.2, FL, M("#d8d2c4", "metal"), seg=10, name="flag_pole")
for k, c in enumerate(("#2d4f9e", "#f4f2ec", "#c7323a")):
    box((0.34, 0.02, 0.66), FL + V(0.2 + k * 0.34, 0, 3.45), M(c, "fabric"), bevel=0, name="flag_cloth")
skyline(P(VQ, 0, 40), n=18, dist=(40, 70), seed=3, color="#c9b7a2")

# dining room (VQ + 30): looking north at the table, chandelier, drapes
DR = VQ + 300
tile_floor(P(DR, 0, 3), size=(9, 8), tile=0.6, a="#d8cfc0", b="#7d6a58")
box((9, 0.2, 4.0), P(DR, 0, 6.6), M("#c9d6c2", "paint", var=0.03), bevel=0, name="wall_dining")
for sx in (-1, 1):
    box((0.2, 8, 4.0), P(DR, sx * 4.5, 3), M("#c9d6c2", "paint", var=0.03), bevel=0, name="wall_dining_side")
    drapes(P(DR, sx * 2.6, 6.45, 0.0), w=1.6, h=3.4, color="#8a2a34")
portrait(P(DR, 0, 6.48, 2.3), w=1.0, h=1.25, seed=3)
box((3.6, 1.1, 0.06), P(DR, 0, 3.6, 0.76), M("#f6f4ee", "fabric"), bevel=0.02, name="tablecloth")
box((3.7, 1.2, 0.5), P(DR, 0, 3.6, 0.26), M("#f6f4ee", "fabric"), bevel=0.02, name="tablecloth_drop")
for k in range(5):
    x = -1.4 + k * 0.7
    cyl(0.13, 0.015, P(DR, x, 3.3, 0.79), M("#ffffff", "paint"), seg=24, name="plate_dish")
    cyl(0.03, 0.16, P(DR, x + 0.2, 3.5, 0.79), M("#dfe8f0", "glass", alpha=0.6), seg=16, name="glass_wine")
for x in (-0.9, 0.9):
    candle(P(DR, x, 3.7, 0.79), h=0.3, lit=True)
chandelier(P(DR, 0, 3.6, 4.0), r=0.7, drop=1.0, energy=160)
box((9, 8, 0.2), P(DR, 0, 3, 4.0), M("#efe6d2", "paint"), bevel=0, name="ceiling_dining")

# bathroom (VQ + 60): white tiles, an old high-tank toilet with a pull chain
BR = VQ + 360
tile_floor(P(BR, 0, 2.5), size=(5, 5), tile=0.4, a="#f2f2f0", b="#2c2f38")
box((5, 0.2, 3.4), P(BR, 0, 4.6), M("#e8f0f2", "paint", var=0.02), bevel=0, name="wall_bath")
box((5, 0.21, 1.3), P(BR, 0, 4.59), M("#ffffff", "paint"), bevel=0, name="wall_bath_tiles")
for sx in (-1, 1):
    box((0.2, 5, 3.4), P(BR, sx * 2.5, 2.5), M("#e8f0f2", "paint", var=0.02), bevel=0, name="wall_bath_side")
TOI = P(BR, 0.4, 3.9)
cyl(0.16, 0.36, TOI, M("#f8f8f6", "paint"), r2=0.24, seg=32, name="toilet_base")
cyl(0.27, 0.07, TOI + V(0, 0, 0.36), M("#f8f8f6", "paint"), seg=40, name="toilet_rim")
cyl(0.21, 0.02, TOI + V(0, 0, 0.415), M("#3a4a52", "paint"), seg=40, name="toilet_hole")
box((0.5, 0.06, 0.55), TOI + V(0, 0.32, 0.43), M("#5a3820", "wood"), bevel=0.02, name="toilet_lid")
box((0.55, 0.25, 0.3), TOI + V(0, 0.55, 2.1), M("#5a3820", "wood"), bevel=0.03, name="toilet_tank")
cyl(0.025, 1.7, TOI + V(0.2, 0.5, 0.4), M("#b8a36a", "metal"), seg=12, name="toilet_pipe")
tube([TOI + V(-0.2, 0.45, 2.1), TOI + V(-0.22, 0.4, 1.4)], 0.008, "#b8a36a", name="pull_chain")
ball(0.04, TOI + V(-0.22, 0.4, 1.36), M("#e8e2d2", "paint"), name="chain_knob")
box((0.9, 0.08, 2.1), P(BR, -1.5, 4.55), M("#6e4a30", "wood"), bevel=0.02, name="door_bath")
box((0.5, 0.04, 0.7), P(BR, -0.9, 4.5, 1.4), M("#cfe2ea", "glass", alpha=0.7), bevel=0.01, name="mirror")

# ================================================================= KAMPUNG (KP): small houses, a ditch, Minh's door
box((40, 30, 0.1), P(KP, 0, 10, -0.1), M("#8d7558", "dirt"), bevel=0, name="kampung_ground")
for (x, y, w, col, sd) in ((-6.5, 8.0, 3.6, "#d8c7a0", 1), (-2.2, 8.4, 3.2, "#cdb894", 2), (2.2, 8.0, 3.4, "#d9c9a6", 3), (6.6, 8.5, 3.6, "#c8b28c", 4)):
    house(P(KP, x, y), w=w, d=3.0, h=2.6, wall=col, roof="#7a4a32", floors=1, trim="#a07a52", door_color="#5a3a24", seed=sd, chimney=False)
box((40, 0.7, 0.06), P(KP, 0, 4.6, -0.03), M("#4c5a52", "water"), bevel=0, name="ditch_water")
for sy in (-1, 1):
    box((40, 0.18, 0.16), P(KP, 0, 4.6 + sy * 0.44, -0.05), M("#7d7468", "stone"), bevel=0.02, name="ditch_edge")
for k in range(5):
    box((0.9, 1.0, 0.06), P(KP, -8 + k * 4.0, 4.6, 0.02), M("#8a6a44", "planks"), bevel=0.01, name="ditch_plank")
for x in (-9, -4.5, 4.5, 9.5):
    tree(P(KP, x, 11.5), kind="palm", h=5.0, seed=int(x * 3 + 50))
# Minh's front: low table with two little bowls (his two children, never shown)
MT = P(KP, 1.2, 6.2)
box((0.9, 0.6, 0.05), MT + V(0, 0, 0.4), M("#7a5232", "wood"), bevel=0.01, name="low_table")
for sx in (-1, 1):
    box((0.05, 0.5, 0.4), MT + V(sx * 0.4, 0, 0), M("#6a4428", "wood"), bevel=0, name="low_table_leg")
for dx in (-0.18, 0.18):
    cyl(0.09, 0.07, MT + V(dx, 0, 0.45), M("#e8e2d2", "paint"), r2=0.06, seg=24, name="bowl")
    cyl(0.075, 0.005, MT + V(dx, 0, 0.515), M("#3a3027", "paint"), seg=24, name="bowl_empty")
crate(P(KP, -0.6, 6.6), s=0.5); crate(P(KP, 1.45, 5.3), s=0.45); barrel(P(KP, 3.6, 6.4), r=0.28, h=0.7)
lantern(P(KP, 2.2, 6.42, 2.2))

# ================================================================= SEWER (SW): brick tunnel along +y
box((3.6, 30, 0.1), P(SW, 0, 12, -0.62), M("#3a352f", "stone"), bevel=0, name="sewer_floor")
box((1.8, 30, 0.04), P(SW, 0, 12, -0.02), M("#3f4a40", "water"), bevel=0, name="sewer_water")
for sx in (-1, 1):
    box((0.85, 30, 0.6), P(SW, sx * 1.33, 12, -0.6), M("#6e5f50", "stone"), bevel=0.02, name="sewer_walkway")
    box((0.4, 30, 3.2), P(SW, sx * 1.95, 12, -0.6), M("#7a5a44", "brick", scale=0.5), bevel=0.02, name="sewer_wall")
box((4.4, 30, 0.4), P(SW, 0, 12, 2.6), M("#6a4e3a", "brick", scale=0.5), bevel=0.02, name="sewer_ceiling")
for y in range(0, 27, 3):
    arch(P(SW, 0, y + 0.5, -0.6), w=3.5, h=3.2, depth=0.35, color="#7a5a44", ring=0.28, seed=y)
for y in (4.0, 12.0, 20.0):
    lantern(P(SW, 1.72, y, 1.6))
for y in (2.0, 6.0, 10.0, 14.0, 18.0):
    sl_ = light("POINT", P(SW, 0.9, y, 1.7), energy=110, color=(1.0, 0.74, 0.45), radius=0.3, reach=8, name="sewer_lamp")
    _try(sl_.data, "specular_factor", 0.0)
light("AREA", P(SW, 0, 8, 2.4), energy=160, color=(0.6, 0.85, 0.6), radius=2.5, reach=14, rot=(0, 0, 0), name="sewer_fill")
for k in range(14):
    rr = rnd(100 + k)
    ball(0.04, P(SW, rr.uniform(-0.7, 0.7), rr.uniform(1, 20), 0.02), M("#8a8a5a", "paint"), squash=(1, 1, 0.3), name="sewer_scum")
fog(0.03, color=(0.55, 0.6, 0.5), at=P(SW, 0, 10, 1.0), size=(4, 24, 3))

# ================================================================= OFFICE (OF): Duval's office
box((10, 9, 0.1), P(OF, 0, 3, -0.1), M("#8a6440", "planks", scale=0.4), bevel=0, name="office_floor")
box((10, 0.2, 4.0), P(OF, 0, 6.2), M("#cfd8c8", "paint", var=0.03), bevel=0, name="wall_office")
box((10, 0.21, 1.1), P(OF, 0, 6.19), M("#6a4a30", "wood"), bevel=0, name="wall_office_panel")
for sx in (-1, 1):
    box((0.2, 9, 4.0), P(OF, sx * 5.0, 3), M("#cfd8c8", "paint", var=0.03), bevel=0, name="wall_office_side")
window(P(OF, -3.2, 6.08, 2.1), w=1.4, h=1.8, frame="#f2ece0", shutters="#3f6e5a")
bookcase(P(OF, 3.6, 5.95), w=1.6, h=2.4, seed=7)
box((1.5, 0.05, 1.1), P(OF, -1.3, 6.05, 1.85), M("#2a3a32", "paint"), bevel=0.02, name="price_board")
text3d("HARGA / EKOR", P(OF, -1.3, 6.0, 2.75), size=0.13, mat=M("#f4ecd8", "paint"), depth=0.01)
DK = P(OF, 0.2, 3.4)
box((2.4, 1.0, 0.08), DK + V(0, 0, 0.74), M("#5a3820", "wood"), bevel=0.02, name="desk_top")
box((2.3, 0.9, 0.74), DK, M("#4a2e1a", "wood"), bevel=0.02, name="desk_body")
papers(DK + V(-0.6, -0.1, 0.82), n=5, seed=4)
cyl(0.05, 0.12, DK + V(0.9, 0.1, 0.82), M("#2b2d33", "metal"), seg=12, name="inkpot")
# the wall chart: frame + axes; the rising line is drawn in scene.py
CH = P(OF, 1.4, 6.06, 2.4)
box((1.7, 0.04, 1.3), CH + V(0, 0, -0.65), M("#f6f1e2", "paint"), bevel=0.01, name="chart_board")
box((1.8, 0.03, 1.4), CH + V(0, 0.02, -0.7), M("#5a3820", "wood"), bevel=0.01, name="chart_frame")
box((0.02, 0.02, 1.0), CH + V(-0.7, -0.03, -0.5), M(INK, "paint"), bevel=0, name="chart_axis_y")
box((1.4, 0.02, 0.02), CH + V(0, -0.03, -0.5), M(INK, "paint"), bevel=0, name="chart_axis_x")
light("AREA", P(OF, -2.6, 4.5, 2.4), energy=260, color=(1.0, 0.95, 0.85), radius=1.6, reach=10, rot=(80, 0, 0))

# ================================================================= RAT FARM (FM): outskirts at dusk
box((50, 40, 0.1), P(FM, 0, 12, -0.1), M("#6f7a3e", "grass"), bevel=0, name="farm_ground")
house(P(FM, -3.8, 8.5), w=3.6, d=3.0, h=2.4, wall="#b89a6a", roof="#c9a85a", floors=1, trim="#8a6a44", seed=9, chimney=False)
fence(P(FM, -8, 3.0), P(FM, 8, 3.0), h=0.8, color="#8a6a44", gap=1.0)
CAGES = []
for (x, y, z) in ((-0.6, 6.0, 0), (0.6, 6.0, 0), (1.8, 6.0, 0), (-0.6, 6.0, 0.75), (0.6, 6.0, 0.75), (1.8, 6.0, 0.75), (3.2, 6.6, 0), (3.2, 6.6, 0.75)):
    c = P(FM, x, y, z)
    box((1.1, 0.8, 0.06), c, M("#a8864f", "wood"), bevel=0.01, name="cage_floor")
    box((1.1, 0.8, 0.05), c + V(0, 0, 0.66), M("#a8864f", "wood"), bevel=0.01, name="cage_roof")
    box((1.1, 0.04, 0.66), c + V(0, 0.38, 0), M("#8a6a3a", "wood"), bevel=0.0, name="cage_back")
    for k in range(9):
        cyl(0.012, 0.64, c + V(-0.52 + k * 0.13, -0.38, 0.03), M("#c9b07a", "wood"), seg=6, name="cage_bar")
    CAGES.append(c)
for x in (-12, -7, 8, 13):
    tree(P(FM, x, 14), kind="round", h=5.0, seed=int(x + 70))

# ================================================================= MODERN OFFICE (KT)
box((12, 10, 0.1), P(KT, 0, 3, -0.1), M("#b9b4aa", "paint"), bevel=0, name="kantor_floor")
box((12, 0.2, 3.4), P(KT, 0, 6.6), M("#e9eef2", "paint", var=0.02), bevel=0, name="wall_kantor")
for sx in (-1, 1):
    box((0.2, 10, 3.4), P(KT, sx * 6, 3), M("#e9eef2", "paint", var=0.02), bevel=0, name="wall_kantor_side")
box((2.4, 0.06, 1.2), P(KT, -2.4, 6.5, 1.2), M("#ffffff", "paint"), bevel=0.02, name="whiteboard")
for (x, y) in ((-1.6, 3.6), (1.6, 3.6)):
    box((1.8, 0.9, 0.05), P(KT, x, y, 0.74), M("#e8e4dc", "paint"), bevel=0.01, name="kdesk")
    for sx in (-1, 1):
        box((0.05, 0.8, 0.74), P(KT, x + sx * 0.85, y), M("#6b6f78", "metal"), bevel=0, name="kdesk_leg")
    box((0.6, 0.05, 0.38), P(KT, x, y + 0.25, 0.86), M("#1f2430", "paint"), bevel=0.01, name="monitor")
    box((0.54, 0.04, 0.32), P(KT, x, y + 0.22, 0.89), M("#9cc8f0", "glow", emit=1.2), bevel=0, name="monitor_screen")
light("AREA", P(DR, 0, 2.0, 3.6), energy=220, color=(1.0, 0.86, 0.66), radius=3.0, reach=10, name="dining_fill")
light("AREA", P(BR, 0, 1.6, 3.2), energy=260, color=(1.0, 0.98, 0.94), radius=2.0, reach=8, name="bath_fill")
light("AREA", P(KP, 0, 2.0, 4.0), energy=0, color=(1.0, 0.9, 0.8), radius=4.0, reach=10, name="kampung_fill")
light("AREA", P(KT, 0, 3, 3.3), energy=380, color=(1.0, 0.98, 0.95), radius=4.0, reach=10)

# ================================================================= VOID STAGE (VD)
box((40, 30, 0.1), P(VD, 0, 10, -0.1), M("#14161e", "paint"), bevel=0, name="void_floor")
box((40, 0.2, 12), P(VD, 0, 9.0, -0.1), M("#1a1d28", "paint"), bevel=0, name="void_back")
cyl(2.2, 0.02, P(VD, 0, 3.4, 0.0), M("#2a2f40", "paint"), seg=64, name="void_disc")
light("SPOT", P(VD, 0, 1.4, 5.2), energy=900, color=(1.0, 0.95, 0.88), radius=0.3, reach=12, rot=(25, 0, 0))

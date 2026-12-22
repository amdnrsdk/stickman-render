# "Tikus Tanpa Ekor": timed props. exec'd by scene.py after the sets; every time comes from plan.json (EV).
RAT_C, RAT_D, PINK = "#8a8f9c", "#5f6370", "#e69aa6"


def rat3d(at, s=0.28, ang=0.0, tail=True, name="rat3d", seed=1):
    """a small 3D rat for crowds (cards are used for the close-ups): body, head, ears, eyes, tail. at = ground point,
    ang = heading in degrees (0 = nose to +x)."""
    a = math.radians(ang); fx, fy = math.cos(a), math.sin(a)
    f = lambda d, z: V(at) + V(fx * d * s, fy * d * s, z * s)
    p = [ball(0.5 * s, f(0, 0.42), M(RAT_C, "paint"), squash=(1.0, 0.62, 0.55), name=name + "_body"),
         ball(0.27 * s, f(0.52, 0.5), M(RAT_C, "paint"), squash=(1.25, 0.9, 0.9), name=name + "_head"),
         ball(0.06 * s, f(0.84, 0.48), M(PINK, "paint"), name=name + "_nose")]
    for sd in (-1, 1):
        p.append(ball(0.12 * s, f(0.42, 0.78) + V(-fy * sd * 0.14 * s, fx * sd * 0.14 * s, 0), M(PINK, "paint"), squash=(0.5, 1, 1), name=name + "_ear"))
        p.append(ball(0.045 * s, f(0.68, 0.6) + V(-fy * sd * 0.12 * s, fx * sd * 0.12 * s, 0), M(INK, "paint"), name=name + "_eye"))
    if tail:
        p.append(tube([f(-0.48, 0.35), f(-0.9, 0.12), f(-1.3, 0.1), f(-1.55, 0.25)], 0.03 * s, PINK, name=name + "_tail"))
    else:
        p.append(ball(0.08 * s, f(-0.5, 0.38), M("#f1dcc0", "paint"), name=name + "_bandage"))
    for k in range(4):
        d_ = (-0.25, -0.2, 0.25, 0.3)[k]; sd = (-1, 1)[k % 2]
        p.append(ball(0.07 * s, f(d_, 0.06) + V(-fy * sd * 0.2 * s, fx * sd * 0.2 * s, 0), M(PINK, "paint"), squash=(1.4, 1, 0.5), name=name + "_foot"))
    return group(p, name, at=V(at))


def scurry(ob, t0, t1, a, b, hops=6):
    """move a rat from a to b between t0 and t1 with small hops"""
    ob.location = V(a); ob.keyframe_insert("location", frame=fr(t0))
    n = max(2, int((t1 - t0) * hops))
    for k in range(1, n + 1):
        u = k / n; p = V(a).lerp(V(b), u) + V(0, 0, 0.03 if k % 2 else 0)
        ob.location = p; ob.keyframe_insert("location", frame=fr(t0 + (t1 - t0) * u))


def wiggle(ob, t0, t1, deg=8, period=0.5):
    """small side to side turns while a rat sits still"""
    r0 = ob.rotation_euler.z; n = int((t1 - t0) / (period / 2))
    for k in range(n + 1):
        ob.rotation_euler.z = r0 + math.radians(deg) * (1 if k % 2 else -1)
        ob.keyframe_insert("rotation_euler", frame=fr(t0 + k * period / 2))


def coins_stack(at, n, t_on, col="#e0b23a", name="coins"):
    objs = []
    for k in range(n):
        c = cyl(0.09, 0.03, V(at) + V(0.01 * ((k * 7) % 3 - 1), 0, k * 0.032), M(col, "metal"), seg=24, name=name)
        pop_in(c, t_on + k * 0.06, dur=0.15); objs.append(c)
    return objs


def E(k, d=None):
    return EV.get(k, d)


# ---------------------------------------------------------------- ALLEY: the bounty notice on the wall
NB = P(AL, -1.99, 7.6, 0.95)
box((0.05, 1.0, 1.2), NB, M("#efe2bf", "paint"), bevel=0.01, name="notice")
text3d("HADIAH", NB + V(0.04, 0, 0.92), size=0.17, mat=M("#8a1f1f", "paint"), depth=0.01, rot=(90, 0, 90))
text3d("1 SEN", NB + V(0.04, 0, 0.58), size=0.24, mat=M(INK, "paint"), depth=0.01, rot=(90, 0, 90))
text3d("PER TIKUS", NB + V(0.04, 0, 0.28), size=0.12, mat=M(INK, "paint"), depth=0.01, rot=(90, 0, 90))

# ---------------------------------------------------------------- BATHROOM: rats come up out of the toilet
HOLE = TOI + V(0, 0, 0.36)      # the rats themselves are rat cards, placed by the plan

# ---------------------------------------------------------------- KAMPUNG: the children's two empty bowls, only in their two shots
BW = P(KP, 2.2, 5.2)
bw = [box((0.8, 0.45, 0.05), BW + V(0, 0, 0.36), M("#7a5232", "wood"), bevel=0.01, name="bowl_table")]
bw += [box((0.05, 0.4, 0.36), BW + V(sx * 0.34, 0, 0), M("#6a4428", "wood"), bevel=0, name="bowl_table_leg") for sx in (-1, 1)]
for sx in (-1, 1):
    bw += [cyl(0.075, 0.1, BW + V(sx * 0.18, 0, 0.41), M("#f2ede0", "paint"), r2=0.13, seg=32, name="kid_bowl"),
           cyl(0.115, 0.004, BW + V(sx * 0.18, 0, 0.508), M("#4a3a30", "paint"), seg=32, name="kid_bowl_in")]
for o in bw: vis(o, E("bowls", []))

# ---------------------------------------------------------------- SEWER: rats on the walkways, more come
for k in range(9):
    rr = rnd(300 + k); sx = -1 if k % 2 else 1
    y0 = rr.uniform(2.0, 18.0)
    r = rat3d(P(SW, sx * 1.25, y0, 0.0), s=0.3, ang=rr.choice((90, -90)), name=f"sewer_rat{k}")
    t_on = E("sewer_rats", 0) if k < 4 else E("sewer_more", 0) + 0.25 * (k - 4)
    scurry(r, max(0, t_on), E("sewer_end", 373.0), P(SW, sx * 1.25, y0, 0), P(SW, sx * 1.2, y0 + rr.uniform(-6, 6), 0), hops=2)
    pop_in(r, t_on, dur=0.25); show_at(r, t_on, None)
for k in range(6):          # the ones in the water: little heads swimming
    rr = rnd(330 + k)
    h = ball(0.08, P(SW, rr.uniform(-0.6, 0.6), rr.uniform(3, 14), 0.02), M(RAT_C, "paint"), squash=(1.3, 1, 0.7), name="swim_rat")
    key_move(h, 0.0, 373.0, to=h.location + V(0, rr.uniform(-3, 3), 0), kind="linear"); show_at(h, E("sewer_rats", 0), None)

# ---------------------------------------------------------------- OFFICE: the tail pile, the chart, the price board, coins
PILE = DK + V(0.55, -0.05, 0.82)
def tail_pile(at):
    """a heap of thin, curly, tapered rat tails (three curve objects, one per pink) over a dark core that fills the gaps"""
    import bpy
    rr = rnd(77); obs = []
    core = ball(0.27, at + V(0, 0, 0.0), M("#a85a68", "paint"), squash=(1.0, 0.8, 0.42), name="tail_core"); obs.append(core)
    for ci, col in enumerate(("#f2a9b4", "#e08c9a", "#f7c3c4")):
        cu = bpy.data.curves.new(f"tails{ci}", "CURVE"); cu.dimensions = "3D"; cu.bevel_depth = 0.0078; cu.bevel_resolution = 2; cu.use_fill_caps = True
        for k in range(90):
            r0 = 0.33 * math.sqrt(rr.random()); a0 = rr.uniform(0, 6.283); cx, cy = r0 * math.cos(a0), 0.82 * r0 * math.sin(a0)
            d = rr.uniform(0, 6.283); bend = rr.choice((-1, 1)) * rr.uniform(3.0, 9.0); L = rr.uniform(0.26, 0.4); lift = rr.uniform(0.004, 0.022)
            n = 14; x, y = cx - 0.5 * L * math.cos(d), cy - 0.5 * L * math.sin(d); h = d - 0.5 * bend * L * 0.6
            sp = cu.splines.new("POLY"); sp.points.add(n - 1)
            for j, q in enumerate(sp.points):
                e_ = min(1.0, (x / 0.29) ** 2 + (y / 0.235) ** 2)
                q.co = (x, y, 0.118 * math.sqrt(1 - e_) + lift, 1); q.radius = 1.0 - 0.85 * j / (n - 1)
                x += L / n * math.cos(h); y += L / n * math.sin(h); h += bend * L / n * (1.0 + j / n)
        ob = bpy.data.objects.new(f"tails{ci}", cu); bpy.context.scene.collection.objects.link(ob); ob.location = at
        cu.materials.append(M(col, "paint")); obs.append(ob)
    return obs
pl = light("POINT", PILE + V(-0.15, -0.75, 0.75), energy=9, color=(1.0, 0.86, 0.78), radius=0.25, reach=1.5, name="pile_light")      # the pile must read as pink tails
for o in tail_pile(PILE):
    o.rotation_euler.z = 0.3
    o.scale = (0.05, 0.05, 0.05); o.keyframe_insert("scale", frame=1)
    for (key, sc) in (("pile0", 0.05), ("pile1", 0.55), ("pile2", 1.0), ("pile3", 1.7)):
        t_ = E(key)
        if t_ is None: continue
        o.scale = (sc, sc, sc * (1.0 if sc < 1.2 else 1.5)); o.keyframe_insert("scale", frame=fr(t_))
# the chart: a line that climbs in steps (6 segments)
pts = [(-0.62, -0.42), (-0.38, -0.36), (-0.14, -0.25), (0.1, -0.05), (0.34, 0.12), (0.56, 0.38)]
c0, c1 = E("chart0", 0.0), E("chart1", 1.0)
for k in range(len(pts) - 1):
    (x0, z0), (x1, z1) = pts[k], pts[k + 1]
    seg = box((math.hypot(x1 - x0, z1 - z0), 0.02, 0.035), CH + V((x0 + x1) / 2, -0.035, (z0 + z1) / 2), M("#2f9a5a", "glow", emit=1.2), bevel=0,
              rot=(0, -math.degrees(math.atan2(z1 - z0, x1 - x0)), 0), name="chart_line")
    pop_in(seg, c0 + (c1 - c0) * k / 5, dur=0.25)
arr = prism([(0, 0.07), (0.12, 0), (0, -0.07)], 0.02, CH + V(0.6, -0.045, 0.42), M("#2f9a5a", "glow", emit=1.2), name="chart_arrow")
arr.rotation_euler = (0, math.radians(-50), 0); pop_in(arr, c1, dur=0.25)
# the price board on the left wall area (1 -> 2 -> 4 sen) is done with plates; coin stacks on the desk grow with the price
for k, (key, n) in enumerate((("sen1", 2), ("sen2", 4), ("sen4", 8))):
    t_ = E(key)
    if t_ is not None: coins_stack(DK + V(-0.9 + k * 0.25, -0.25, 0.82), n, t_, name=f"coins_{key}")
# the praise letter with a red wax seal
t_ = E("letter")
if t_ is not None:
    lt = box((0.42, 0.3, 0.01), DK + V(-0.2, -0.3, 1.6), M("#fbf6e6", "paint"), bevel=0.0, name="letter")
    seal = cyl(0.05, 0.012, DK + V(-0.2, -0.3, 1.61), M("#a8222a", "paint"), seg=20, name="letter_seal")
    g = group([lt, seal], "letter_grp")
    g.keyframe_insert("location", frame=1); g.keyframe_insert("location", frame=fr(t_))
    key_move(g, t_, t_ + 0.7, to=g.location + V(0, 0, -0.77), kind="out"); show_at(g, t_, None)
# the stop: a big red X over the price board
t_ = E("stop")
if t_ is not None:
    for sgn in (-1, 1):
        x = box((1.5, 0.05, 0.16), P(OF, -1.3, 5.95, 2.35), M("#e0322f", "glow", emit=1.5), bevel=0.02, rot=(0, sgn * 40, 0), name="stop_x")
        pop_in(x, t_, dur=0.25); show_at(x, t_, None)

# ---------------------------------------------------------------- FARM: rats in the cages, more cages appear
for i, c in enumerate(CAGES):
    for k in range(2):
        rr = rnd(500 + i * 3 + k)
        r = rat3d(c + V(-0.25 + k * 0.45, rr.uniform(-0.15, 0.1), 0.06), s=0.24, ang=rr.uniform(-140, -40), tail=bool(rr.random() < 0.5), name="farm_rat")
        wiggle(r, E("farm0", 0.0), E("farm1", 2.0), deg=12, period=0.4 + 0.1 * k)
t_ = E("farm_more")
if t_ is not None:
    for k in range(8):
        c = P(FM, -6.5 + (k % 4) * 1.25 + (0 if k < 4 else 9.0), 7.2 + (k // 4) * 0.0, 0)
        g = group([box((1.1, 0.8, 0.06), c, M("#a8864f", "wood"), bevel=0.01, name="cage_floor"),
                   box((1.1, 0.8, 0.05), c + V(0, 0, 0.66), M("#a8864f", "wood"), bevel=0.01, name="cage_roof"),
                   box((1.1, 0.04, 0.66), c + V(0, 0.38, 0), M("#8a6a3a", "wood"), bevel=0.0, name="cage_back"),
                   rat3d(c + V(0, 0, 0.06), s=0.24, ang=-90, name="farm_rat")], "cage_more", at=c)
        pop_in(g, t_ + 0.12 * k, dur=0.3); show_at(g, t_ + 0.12 * k, None)

# ---------------------------------------------------------------- VOID: fleas, breeding, coins, cobra, subscribe button
VF = P(VD, -3.0, 3.4)          # flea diagram rat (a card) stands here; the fleas hop over it
t_ = E("flea")
if t_ is not None:
    for k in range(7):
        rr = rnd(600 + k)
        fl = ball(0.035, VF + V(rr.uniform(-0.3, 0.3), -0.25, rr.uniform(0.25, 0.5)), M("#3a2418", "paint"), name="flea")
        show_at(fl, t_ + 0.1 * k, E("flea_off"))
        z0 = fl.location.z
        for j in range(int((E("flea_off", t_ + 4) - t_) / 0.3)):
            fl.location.z = z0 + (0.12 if j % 2 else 0.0); fl.keyframe_insert("location", frame=fr(t_ + 0.1 * k + j * 0.3))
# babies: 8 in a fan, then dozens in a grid
VB = P(VD, 3.0, 3.4)
BW_ = E("babies_w")
if BW_:
    for k in range(8):
        a = math.radians(-160 + k * 20)
        r = rat3d(VB + V(1.0 * math.cos(a) * 1.4, -0.4 + 0.6 * math.sin(a) * 0.5, 0), s=0.2, ang=-90 + k * 7, name="baby")
        for (a_, b_) in BW_: pop_in(r, a_ + 0.09 * k, dur=0.22)
        vis(r, [(a_ + 0.09 * k, b_) for (a_, b_) in BW_])
DW_ = E("dozens_w")
if DW_:
    for k in range(40):
        i, j = k % 10, k // 10
        r = rat3d(P(VD, -2.7 + i * 0.6, 2.2 + j * 0.55, 0), s=0.22, ang=-90 + (k * 37) % 40 - 20, tail=(k % 3 != 0), name="dozen")
        for (a_, b_) in DW_: pop_in(r, a_ + 0.035 * k, dur=0.2)
        vis(r, [(a_ + 0.035 * k, b_) for (a_, b_) in DW_])
t_ = E("tailsrain")
if t_ is not None:          # the dozens' tails turn into coins: coins fall in front
    coin_rain(P(VD, 0, 2.0, 0.05), t_, E("tailsrain_off", t_ + 2), n=22, w=2.6)
# the cobra: a coiled green snake that rises
t_ = E("cobra")
if t_ is not None:
    CB = P(VD, 0, 3.2)
    pts_ = [CB + V(0.55 * math.cos(u * 0.5), 0.35 * math.sin(u * 0.5), 0.12 + 0.07 * u / 6.28) for u in [k * 0.4 for k in range(40)]]
    pts_ += [CB + V(0.1, 0.0, 0.5), CB + V(0.05, -0.05, 1.1), CB + V(0.0, -0.12, 1.45)]
    body_ = tube(pts_, 0.11, "#4f8a3a", name="cobra_body")
    hood = ball(0.3, CB + V(0, -0.12, 1.55), M("#4f8a3a", "paint"), squash=(1.0, 0.25, 1.1), name="cobra_hood")
    head_ = ball(0.15, CB + V(0, -0.22, 1.62), M("#5f9e48", "paint"), squash=(1.0, 1.2, 0.8), name="cobra_head")
    eyes_ = [ball(0.03, CB + V(sd * 0.07, -0.34, 1.68), M("#f2d23a", "glow", emit=1.5), name="cobra_eye") for sd in (-1, 1)]
    g = group([body_, hood, head_] + eyes_, "cobra", at=CB)
    pop_in(g, t_, dur=0.4); show_at(g, t_, E("cobra_off"))
# subscribe: a big red button that gets pressed
t_ = E("sub")
if t_ is not None:
    SB = P(VD, 0, 3.0, 0.0)
    base_ = box((2.6, 0.5, 0.75), SB + V(0, 0, 0.6), M("#e01b20", "glow", emit=0.75), bevel=0.18, name="sub_button")
    txt_ = text3d("SUBSCRIBE", SB + V(0, -0.27, 1.0), size=0.32, mat=M("#ffffff", "glow", emit=2.0), depth=0.03)
    txt_.visible_shadow = False
    g = group([base_, txt_], "sub_grp", at=SB)
    pop_in(g, t_, dur=0.35); show_at(g, t_, E("sub_off"))
    tp_ = E("sub_press")
    if tp_ is not None:
        g.keyframe_insert("scale", frame=fr(tp_))
        g.scale = (1.0, 1.0, 0.82); g.keyframe_insert("scale", frame=fr(tp_ + 0.1))
        g.scale = (1.0, 1.0, 1.0); g.keyframe_insert("scale", frame=fr(tp_ + 0.3))
        sparkle(SB + V(0, -0.3, 1.4), tp_, n=10, col="#ffffff", seed=4, r=0.4)

# ---------------------------------------------------------------- MODERN OFFICE: one big report becomes ten small ones; a crowd of X marks
t_ = E("split")
if t_ is not None:
    D2 = P(KT, -1.6, 3.5, 0.79)
    big = box((0.42, 0.3, 0.16), D2 + V(0.2, -0.1, 0), M("#3a6fc0", "paint"), bevel=0.02, name="big_report")
    show_at(big, None, t_)
    for k in range(10):
        sm_ = box((0.2, 0.15, 0.03), D2 + V(-0.6 + (k % 5) * 0.26, -0.28 + (k // 5) * 0.2, 0.0), M("#5a8fd8" if k % 2 else "#e8e4dc", "paint"), bevel=0.01, name="small_report")
        pop_in(sm_, t_ + 0.06 * k, dur=0.2); show_at(sm_, t_ + 0.06 * k, None)
t_ = E("bengkel")
if t_ is not None:
    CR = P(VD, 6.0, 3.4); blue = M("#4a90d9", "paint"); dark = M("#23252b", "paint"); glass_ = M("#cfeaf5", "glow", emit=0.45)
    parts = [box((2.2, 0.95, 0.42), CR + V(0, 0, 0.3), blue, bevel=0.12, name="car_body"), box((1.2, 0.85, 0.44), CR + V(-0.1, 0, 0.7), blue, bevel=0.14, name="car_cabin"),
             box((0.46, 0.04, 0.24), CR + V(-0.38, -0.43, 0.8), glass_, bevel=0.015, name="car_win1"), box((0.46, 0.04, 0.24), CR + V(0.16, -0.43, 0.8), glass_, bevel=0.015, name="car_win2"),
             box((0.02, 0.03, 0.36), CR + V(-0.11, -0.485, 0.33), dark, bevel=0, name="car_door"), box((0.12, 0.04, 0.03), CR + V(-0.3, -0.49, 0.6), dark, bevel=0.01, name="car_handle"),
             ball(0.075, CR + V(1.08, -0.3, 0.56), M("#fff0b8", "glow", emit=1.6), name="car_lamp"), box((0.05, 0.12, 0.09), CR + V(-1.09, -0.36, 0.5), M("#e0393a", "glow", emit=0.8), bevel=0.01, name="car_tail_lamp"),
             box((2.3, 0.98, 0.07), CR + V(0, 0, 0.27), dark, bevel=0.03, name="car_bumper")]
    for x in (-0.68, 0.68):
        for y in (-0.52, 0.34):
            parts += [cyl(0.25, 0.18, CR + V(x, y, 0.25), M("#3a3d45", "paint"), axis="Y", bevel=0.03, name="car_wheel")]
        parts += [cyl(0.12, 0.03, CR + V(x, -0.545, 0.25), M("#d8dce2", "paint"), axis="Y", name="car_hub")]
    cg = group(parts, "old_car", at=CR); show_at(cg, t_ - 2.6, E("bengkel_off"))      # not in the earlier dark-stage shots
    cl = light("POINT", P(VD, 6.4, 0.9, 2.6), energy=0, color=(1.0, 0.95, 0.88), radius=0.6, reach=9, name="car_light")
    cl.data.keyframe_insert("energy", frame=1)
    for f_, en in ((fr(t_ - 2.6) - 1, 0), (fr(t_ - 2.6), 260), (fr(E("bengkel_off")) - 1, 260), (fr(E("bengkel_off")), 0)):
        cl.data.energy = en; cl.data.keyframe_insert("energy", frame=f_)
    for k, (x, z) in enumerate(((0.45, 0.55), (-0.75, 0.6), (0.16, 0.95), (0.9, 0.42), (-0.4, 0.45), (-0.45, 0.98), (0.68, 0.24), (-0.95, 0.42), (-0.1, 1.15))):      # "new faults", all on the car
        red_x(CR + V(x, -0.6, z), t_ + 0.12 * k, E("bengkel_off"), size=0.22)


# ---------------------------------------------------------------- red light on the dark stage (plague) and in the bathroom (death)
redv = light("POINT", P(VD, 0, 2.2, 2.6), energy=0, color=(1.0, 0.15, 0.12), radius=1.0, reach=14, name="red_void")
redv.data.keyframe_insert("energy", frame=1)
for (a_, b_) in E("red_void", []):
    for t_, en in ((a_ - 0.01, 0), (a_, 700), (b_ - 0.01, 700), (b_, 0)):
        redv.data.energy = en; redv.data.keyframe_insert("energy", frame=max(1, fr(t_)))
t_ = E("red_bath")
if t_ is not None:
    rb = light("POINT", TOI + V(0, -0.6, 1.4), energy=0, color=(1.0, 0.12, 0.1), radius=0.4, reach=6, name="red_bath")
    rb.data.keyframe_insert("energy", frame=1)
    for f_, en in ((fr(t_) - 1, 0), (fr(t_), 110), (fr(t_ + 4.0), 110), (fr(t_ + 4.3), 0)):
        rb.data.energy = en; rb.data.keyframe_insert("energy", frame=f_)
# stink puffs (green) by the sewer catcher and the officer
for key, at_ in (("stink", P(SW, 0.25, 8.3, 1.2)), ("stink2", P(OF, 1.6, 2.8, 1.0))):
    w_ = E(key)
    if w_: puffs(at_, w_[0], w_[1], n=8, r=0.25, col="#9ad06a", seed=11, rise=0.5, size=0.06, alpha=0.55, emit=0.3)
# food scraps floating in the sewer channel
t_ = E("scraps")
if t_ is not None:
    for k in range(5):
        rr = rnd(900 + k)
        sc_ = box((0.14, 0.09, 0.05), P(SW, rr.uniform(-0.5, 0.5), 6.0 + k * 0.8, 0.02), M(("#d8b878", "#c7743a", "#e8e0c8")[k % 3], "paint"), bevel=0.02, name="scrap")
        key_move(sc_, t_, t_ + 2.6, to=sc_.location + V(0, -2.0, 0), kind="linear"); show_at(sc_, t_ - 0.3, t_ + 2.8)
    for k in range(3):
        r = rat3d(P(SW, -1.15 + k * 0.05, 5.2 + k * 0.6, 0.0), s=0.28, ang=-60 + k * 20, name="scrap_rat")
        show_at(r, t_, t_ + 2.8)
# sacks of dead rats in the office (counted, never shown)
for key, xs in (("sacks1", (-3.6, -3.1)), ("sacks2", (-4.1, -2.6, -3.35, -2.2))):
    t_ = E(key)
    if t_ is None: continue
    for k, x in enumerate(xs):
        y = 4.6 + 0.5 * (k % 2)
        sk = ball(0.32, P(OF, x, y, 0.3), M("#b89a6a", "fabric"), squash=(1.0, 0.9, 1.15), name="sack")
        tie = cyl(0.07, 0.12, P(OF, x, y, 0.62), M("#7a5a34", "fabric"), seg=10, name="sack_tie")
        g = group([sk, tie], "sack_grp", at=P(OF, x, y, 0)); pop_in(g, t_ + 0.12 * k, dur=0.25); show_at(g, t_ + 0.12 * k, E("sacks_off", 373.0))
# sparkles on the toilet, the idea, the savings
for key, at_, col in (("sparkle_toilet", TOI + V(0, -0.3, 0.9), "#fff2b0"), ("idea_spark", P(OF, -0.1, 4.1, 2.05), "#fff2b0"),
                      ("savings_coins", P(AL, 0.0, 4.8, 0.45), "#ffd24a")):
    t_ = E(key)
    if t_ is not None: sparkle(at_, t_, n=9, col=col, seed=8, r=0.25)
t_ = E("savings_coins")
if t_ is not None: coin_rain(P(AL, -0.05, 4.75, 0.02), t_, t_ + 1.6, n=12, w=0.9)
# the bounty board in the kampung, put up by the officer
SGN = P(KP, -1.4, 5.5, 0.0)
cyl(0.05, 2.0, SGN + V(-0.55, 0.05, 0), M("#6b4423", "wood"), seg=10, name="sign_post")
cyl(0.05, 2.0, SGN + V(0.55, 0.05, 0), M("#6b4423", "wood"), seg=10, name="sign_post")
bd = box((1.5, 0.06, 0.95), SGN + V(0, 0, 0.95), M("#efe2bf", "paint"), bevel=0.02, name="sign_board")
t1_ = text3d("HADIAH", SGN + V(0, -0.05, 1.62), size=0.2, mat=M("#8a1f1f", "paint"), depth=0.01)
t2_ = text3d("1 SEN", SGN + V(0, -0.05, 1.3), size=0.24, mat=M(INK, "paint"), depth=0.01)
t3_ = text3d("PER TIKUS", SGN + V(0, -0.05, 1.05), size=0.13, mat=M(INK, "paint"), depth=0.01)
gs = group([bd, t1_, t2_, t3_], "sign_grp", at=SGN)
t_ = E("sign_up")
if t_ is not None: pop_in(gs, t_, dur=0.35); show_at(gs, t_, None)
# "no need to bring the rat": a red X on a rat on the desk
t_ = E("nope_x")
if t_ is not None:
    r = rat3d(DK + V(-0.5, -0.2, 0.82), s=0.3, ang=180, name="desk_rat"); show_at(r, t_ - 0.6, t_ + 1.6)
    red_x(DK + V(-0.5, -0.35, 1.0), t_, t_ + 1.6, size=0.3)
# snip: a small flash where the tail is cut (off screen, not graphic)
t_ = E("snip")
if t_ is not None: sparkle(P(KP, 1.0, 5.4, 0.9), t_, n=6, col="#ffffff", seed=5, r=0.15)

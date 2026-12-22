# "Tikus Tanpa Ekor" (endL, long video 16:9, about 6 min): Hanoi 1902, the rat-tail bounty and the cobra effect. Blender version.
# No voice and no script here: sound and captions are added on the laptop. Sets are in sets.py, the cast timeline in plan.json
# (made on the laptop by work/gen_plan.py), shots at the bottom.
from studio import *
from mathutils import Matrix
from studio import _attr_mat, _cutout, _blob, _constant, _link, _try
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
bpy.context.scene.render.resolution_x, bpy.context.scene.render.resolution_y = 1920, 1080      # long video: landscape

LOOKS["night"] = dict(LOOKS["story_night"], world=0.42, char=(0.95, 0.95, 1.05))
LOOKS["street"] = dict(LOOKS["story_day"])
LOOKS["room"] = dict(LOOKS["story_room"])
LOOKS["gold"] = dict(LOOKS["story_gold"])
LOOKS["sewer"] = dict(LOOKS["story_night"], world=0.3, zen=(0.3, 0.36, 0.3), hor=(0.34, 0.4, 0.32), char=(1.0, 1.02, 0.95))
LOOKS["void"] = dict(LOOKS["story_night"], world=0.28, char=(1.0, 1.0, 1.0))
LOOKS["kantor"] = dict(LOOKS["story_room"], world=0.66)
LOOKS["bath"] = dict(LOOKS["story_room"], world=0.62, char=(1.0, 0.98, 0.95))

END = bpy.context.scene.frame_end
INK = "#1b1f2a"
T = lambda f: (f - 1) / FPS


def plate_text(txt, at, size, col, t_on, t_off, pop=None, back="#0c0e14"):
    t = text3d(txt, at, size=size, mat=M(col, "glow", emit=2.6), depth=size * 0.08)
    w = size * 0.72 * len(txt) + size * 0.8
    b = box((w, 0.05, size * 1.5), at + V(0, 0.06, -size * 0.75), M(back, "paint"), bevel=min(0.06, size * 0.2), name="plate")
    t.visible_shadow = False       # no second, shifted copy of the words on the plate
    g = group([t, b], "plate_grp", at=at)
    if pop is not None: pop_in(g, pop, dur=0.3)
    show_at(g, t_on, t_off)
    return g


def wall_text(txt, at, size, col, t_on=None, t_off=None, pop=None, emit=0.0, rot=(90, 0, 0)):
    t = text3d(txt, at, size=size, mat=M(col, "glow", emit=emit) if emit else M(col, "paint"), depth=0.006, rot=rot)
    if pop is not None: pop_in(t, pop, dur=0.25)
    if t_on is not None or t_off is not None: show_at(t, t_on, t_off)
    return t


def vis(ob, windows):
    """hard on/off in several windows [(t_on, t_off), ...]"""
    for o in [ob] + list(ob.children_recursive):
        o.hide_render = True; o.keyframe_insert("hide_render", frame=1)
        for a, b in windows:
            o.hide_render = False; o.keyframe_insert("hide_render", frame=fr(a))
            if b is not None:
                o.hide_render = True; o.keyframe_insert("hide_render", frame=fr(b))
        _constant(o)


def sparkle(at, t, n=5, r=0.12, col="#bfe8ff", seed=1, life=1.4):
    rr = rnd(seed)
    for k in range(n):
        p = at + V(rr.uniform(-r, r), rr.uniform(-0.05, 0.05), rr.uniform(-r, r))
        s = ball(0.018 + rr.uniform(0, 0.014), p, M(col, "glow", emit=3.0), name="spark")
        pop_in(s, t + k * 0.05, dur=0.25); show_at(s, t, t + life + k * 0.05)


def puffs(at, t_on, t_off, n=7, r=0.2, col="#ffffff", seed=3, rise=0.5, size=0.07, alpha=0.6, emit=0.4):
    rr = rnd(seed)
    for k in range(n):
        p = at + V(rr.uniform(-r, r), rr.uniform(-0.05, 0.05), rr.uniform(-r, r) * 0.6)
        b = ball(size + rr.uniform(0, size * 0.6), p, M(col, "glow", emit=emit, alpha=alpha), name="smoke_puff")
        pop_in(b, t_on + k * 0.07, dur=0.3)
        key_move(b, t_on + 0.3 + k * 0.07, t_off, to=p + V(rr.uniform(-0.1, 0.1), 0, rise + rr.uniform(0, rise * 0.5)))
        show_at(b, t_on, t_off)


def bubbles(base, windows, n=6, seed=2, height=3.0, period=1.8, r=0.05, spread=0.15):
    """little bubbles rising from base again and again inside the given windows"""
    rr = rnd(seed)
    mat = M("#cfefff", "glow", emit=0.9, alpha=0.65)
    for k in range(n):
        p0 = base + V(rr.uniform(-spread, spread), rr.uniform(-0.05, 0.05), 0)
        b = ball(r * rr.uniform(0.6, 1.3), p0, mat, name="bubble")
        for (a, z) in windows:
            t = a + k * period / n
            while t < z:
                t1 = min(z, t + period)
                b.location = p0; b.keyframe_insert("location", frame=fr(t))
                b.location = p0 + V(rr.uniform(-0.2, 0.2), 0, height * (t1 - t) / period); b.keyframe_insert("location", frame=max(fr(t) + 1, fr(t1) - 1))
                t = t1
        vis(b, windows)


def arrow(at, ang, length, col, name="arrow"):
    """a 3D arrow in the x-z plane at `at`, pointing along angle ang (degrees, 0 = +x, 90 = up)"""
    a = math.radians(ang); d = V(math.cos(a), 0, math.sin(a))
    beta = math.degrees(math.atan2(d.x, d.z))
    m = M(col, "glow", emit=1.6)
    sh = cyl(0.045, length * 0.62, at, m, rot=(0, beta, 0), name=name + "_shaft")
    hd = cyl(0.12, length * 0.38, at + d * (length * 0.62), m, r2=0.0, rot=(0, beta, 0), name=name + "_head")
    return group([sh, hd], name, at=at)


def coin_rain(c, t0, t1, seed=9, n=16, w=0.9):
    rr = rnd(seed)
    for k in range(n):
        x0, y0 = rr.uniform(-w, w), rr.uniform(-0.3, 0.3)
        cn = cyl(0.06, 0.016, c + V(x0, y0, 2.6 + rr.uniform(0, 0.6)), M("#f5c331", "metal"), axis="Y", name="coin")
        t_ = t0 + k * 0.07
        key_move(cn, t_, t_ + 0.8, to=c + V(x0, y0, 0.03), rot=(0, rr.uniform(200, 500), 0), kind="in")
        show_at(cn, t0 - 0.05, t1)

def red_x(at, t_on, t_off, size=0.55, name="red_x"):
    m = M("#e0393a", "glow", emit=2.0)
    a = box((size, 0.06, size * 0.16), at, m, bevel=0.02, origin="center", rot=(0, 45, 0), name=name + "_a")
    b = box((size, 0.06, size * 0.16), at, m, bevel=0.02, origin="center", rot=(0, -45, 0), name=name + "_b")
    g = group([a, b], name, at=at); pop_in(g, t_on, dur=0.25); show_at(g, t_on, t_off)
    return g


def check(at, t_on, t_off, size=0.5):
    m = M("#3fbf6a", "glow", emit=2.0)
    a = box((size * 0.45, 0.06, size * 0.16), at + V(-size * 0.18, 0, -size * 0.08), m, bevel=0.02, origin="center", rot=(0, -45, 0), name="check_a")
    b = box((size, 0.06, size * 0.16), at + V(size * 0.17, 0, size * 0.1), m, bevel=0.02, origin="center", rot=(0, 55, 0), name="check_b")
    g = group([a, b], "check", at=at); pop_in(g, t_on, dur=0.25); show_at(g, t_on, t_off)


def spoon3d(at, mat, s=1.0, name="spoon"):
    """an upright spoon standing on its handle end at `at`"""
    h = box((0.035 * s, 0.02 * s, 0.34 * s), at, mat, bevel=0.008 * s, name=name + "_handle")
    b = ball(0.07 * s, at + V(0, 0, 0.42 * s), mat, squash=(0.75, 0.3, 1.0), name=name + "_bowl")
    return group([h, b], name, at=at)


def pedestal(at, h=0.9, r=0.26, name="pedestal"):
    cyl(r, h, at, M("#2a2f3c", "metal"), seg=32, name=name)
    cyl(r + 0.03, 0.04, at + V(0, 0, h), M("#c9a23a", "metal"), seg=32, name=name + "_rim")
    return at + V(0, 0, h + 0.04)


exec(open(os.path.join(STORY, "sets.py"), encoding="utf-8").read())
# @@TIMED@@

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
        k_ = PLAN.get("scales", {}).get(name.rstrip("0123456789"), PLAN.get("scales", {}).get(name, 1.0)); self.root.scale = (k_, k_, k_)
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
                on = (p is not None) and (k == cid or (k == "__blob" and -0.01 <= p.z < 0.12))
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
# ================================================================= shots, plates and timed props (all numbers from plan.json)
EV = PLAN.get("ev", {})
PLATE_D = 0.3     # plates ride on the camera, this far in front of it: fixed place and size on screen, never hidden by the set
for pl in PLAN.get("plates", []):
    if "scr" not in pl:
        plate_text(pl["txt"], V(pl["at"]), pl["size"], pl.get("col", "#ffffff"), pl["t0"], pl.get("t1"), pop=pl["t0"], back=pl.get("back", "#0c0e14")); continue
    fx_, fy_, k_ = pl["scr"]; h_ = SENSOR_MM / pl.get("lens", 32) * PLATE_D; w_ = h_ * 16 / 9
    g = plate_text(pl["txt"], V((0, 0, 0)), 1.0, pl.get("col", "#ffffff"), pl["t0"], pl.get("t1"), back=pl.get("back", "#0c0e14"))
    g.parent = bpy.context.scene.camera; g.matrix_parent_inverse = Matrix()
    g.location = (fx_ * w_, fy_ * h_, -PLATE_D); g.rotation_euler = (-math.pi / 2, 0, 0)
    for ax_, base_, prop_ in ((0, fx_ * w_, "shift_x"), (1, fy_ * h_, "shift_y")):   # the camera tilts by lens shift: follow it
        dr_ = g.driver_add("location", ax_).driver; dr_.type = "SCRIPTED"
        v_ = dr_.variables.new(); v_.name = "s"; v_.type = "SINGLE_PROP"
        v_.targets[0].id_type = "CAMERA"; v_.targets[0].id = bpy.context.scene.camera.data; v_.targets[0].data_path = prop_
        dr_.expression = f"{base_:.5f} + s * {h_:.5f}"
    sz_ = k_ * 1.333 * h_; g.scale = (sz_, sz_, sz_); pop_in(g, pl["t0"], dur=0.3)
for rg in PLAN.get("rings", []):
    c0 = V(rg["at"]); pts = [c0 + V(rg["r"] * math.cos(k / 24 * 6.2832), -0.03, rg["r"] * math.sin(k / 24 * 6.2832)) for k in range(25)]
    ob = tube(pts, rg["r"] * 0.09, "#e0322f", name="ring")
    ob.data.materials.clear(); ob.data.materials.append(M("#ff3a30", "glow", emit=2.0))
    g = group([ob], "ring_grp", at=c0); pop_in(g, rg["t0"], dur=0.25); show_at(g, rg["t0"], rg["t1"])
exec(open(os.path.join(STORY, "props.py"), encoding="utf-8").read())
for sh in PLAN["shots"]:
    c = Cam(sh["t0"], sh["t1"], tuple(sh["at"]), yaw=sh.get("yaw", 0), dist=sh["dist"], pitch=sh.get("pitch", 4), lens=sh.get("lens", 30),
            look=sh.get("look", "room"), into=sh.get("into", "cut"), creep=sh.get("creep", "auto"), name=sh.get("name"))
    for mv in sh.get("moves", []):
        kind, amt = mv[0], mv[1]; kw = mv[2] if len(mv) > 2 else {}
        getattr(c, kind)(amt, **kw)

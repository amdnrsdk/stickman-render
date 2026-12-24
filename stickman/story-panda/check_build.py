# local check (Blender 5.3 here can build but not render): build the scene like render.py, then for each shot report
# where each visible card's feet and head land in frame (x from left, y from top; inside = 0..1) at 3 moments.
import bpy, sys, os, time, traceback, faulthandler
faulthandler.dump_traceback_later(100, repeat=True)  # shows where a slow build is
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
argv = sys.argv[sys.argv.index("--") + 1:]
STORY = os.path.abspath(argv[0]); KIT = os.path.abspath(argv[1])
os.environ["STUDIO_STORY"] = STORY; os.environ["STUDIO_V3B"] = "1"
sys.path.insert(0, KIT)
import studio
t0 = time.time()
try:
    studio.setup()
    exec(compile(open(os.path.join(STORY, "scene.py"), encoding="utf-8").read(), "scene.py", "exec"), {"__name__": "__scene__", "__file__": os.path.join(STORY, "scene.py")})
    studio.finalize()
except Exception:
    traceback.print_exc(); print("SCENE FAILED"); sys.stdout.flush(); os._exit(2)
sc = bpy.context.scene; cam = sc.camera
print(f"BUILT in {time.time()-t0:.0f}s: {len(bpy.data.objects)} objects, frames {sc.frame_start}-{sc.frame_end}")
roots = [o for o in bpy.data.objects if o.name.startswith("card_") and o.type == "EMPTY"]
for s in studio._SHOTS:
    name = getattr(s, "name", None) or "?"
    out = []
    for q in (0.1, 0.5, 0.9):
        f = int(round(s.t0 * 30 + q * (s.t1 - s.t0) * 30)) + 1
        sc.frame_set(f); bpy.context.view_layer.update()
        row = []
        for r in roots:
            vis = [c for c in r.children if c.type == "MESH" and not c.hide_render and "contact" not in c.name]
            if not vis: continue
            p = r.matrix_world.translation
            a = world_to_camera_view(sc, cam, p); b = world_to_camera_view(sc, cam, p + Vector((0, 0, 1.45)))
            row.append(f"{r.name[5:]}: feet({a.x:.2f},{1-a.y:.2f}) head({b.x:.2f},{1-b.y:.2f}) d{a.z:.1f}")
        out.append(f"  f{f}: " + ("; ".join(row) if row else "-"))
    bad = []
    for q in (0.0, 0.5, 0.99):
        sc.frame_set(int(round(s.t0 * 30 + q * (s.t1 - s.t0) * 30)) + 1); bpy.context.view_layer.update(); cp = cam.matrix_world.translation
        for o in bpy.data.objects:
            if o.type != "MESH" or o.hide_render or max(o.dimensions) < 0.3 or o.name.startswith(("dot", "glass", "chiller_glass", "door_", "deep_blue", "surface", "lagoon", "shallows", "water", "sea_floor", "hall_floor", "wall_", "news_")): continue
            ws = [o.matrix_world @ Vector(c) for c in o.bound_box]
            lo = Vector((min(v.x for v in ws), min(v.y for v in ws), min(v.z for v in ws))); hi = Vector((max(v.x for v in ws), max(v.y for v in ws), max(v.z for v in ws)))
            if all(lo[i] - 0.05 <= cp[i] <= hi[i] + 0.05 for i in range(3)) and o.name not in ("store_floor", "office_floor", "alley", "road", "goods", "milk", "tiles"): bad.append(f"{q}:{o.name}")
    if bad: print("  !! camera inside:", sorted(set(bad))[:6])
    print(f"{name:12s} {s.t0:5.2f}-{s.t1:5.2f} cam{tuple(round(v,1) for v in cam.location)}\n" + "\n".join(out))
sys.stdout.flush(); os._exit(0)

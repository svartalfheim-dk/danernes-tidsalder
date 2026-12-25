"""Kameratur langs den uændrede GLB fra SolidCraft. Kør i Blender med --background."""
import os
from pathlib import Path
from mathutils import Vector

rod = Path(__file__).resolve().parents[2]
lys = rod / 'grafik/proever/bro/lys.py'
# Genbrug opsætning af materialer og lys fra grafikprøven uden dens billedserie.
exec(compile(lys.read_text().split('for width in [')[0], str(lys), 'exec'),
     globals() | {'__file__': str(lys)})
import bpy

scene = bpy.context.scene
kamera = scene.camera
kamera.data.type = 'PERSP'
kamera.data.lens = 24
scene.cycles.samples = 64
scene.cycles.max_bounces = 1
scene.cycles.use_denoising = False
scene.render.resolution_x = 960
scene.render.resolution_y = 540
scene.render.use_border = True
scene.render.use_crop_to_border = True
scene.render.border_max_y = 0.60
scene.view_settings.exposure = -1.65
sol = bpy.data.objects['Sol']
sol.location = (3.3, 3.9, 2.4)
sol.rotation_euler = (Vector((0,0,0.8))-sol.location).to_track_quat('-Z','Y').to_euler()
sol.data.color = (1, .52, .16)
sol.data.energy = 1350
out = Path(os.environ["UD"])
out.mkdir(parents=True,exist_ok=True)
for i in range(81):
    if os.getenv("PROEVE") and i not in (0, 40, 70):
        continue
    t = i/80
    kamera.location = (.27 + t*.64, -2.35 + t*1.72, 1.35 + .07*t + t**4*.66)
    kamera.rotation_euler = Vector((.12+t*.16, 1, .037+.02*t)).to_track_quat('-Z','Y').to_euler()
    scene.render.filepath = str(out / f'bro{i:02}.png')
    bpy.ops.render.render(write_still=True)

import bpy
import sys
from mathutils import Vector
from pathlib import Path
import math
if not bpy.app.background:
    raise RuntimeError("Kør scriptet i en separat Blender-proces med --background.")
base_dir = Path(__file__).resolve().parent
result_dir = base_dir / "ny-rendering"
result_dir.mkdir(exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
# Load SolidCraft's exported GLB as-is. The script only sets the render, lighting and surface shading.
if bpy.ops.import_scene.gltf(filepath=str(base_dir / "Anloebsbro.glb")) != {'FINISHED'}:
    raise RuntimeError("Blender kunne ikke læse SolidCrafts GLB-fil.")
sc.render.engine="CYCLES"
sc.cycles.samples=112
sc.cycles.use_denoising=False
sc.cycles.max_bounces=3
sc.cycles.diffuse_bounces=2
sc.cycles.use_adaptive_sampling=False
sc.render.film_transparent=True
sc.render.image_settings.file_format='PNG'
sc.render.image_settings.color_mode='RGBA'
sc.render.resolution_percentage=100
sc.view_settings.view_transform="Standard"
sc.view_settings.exposure=-.55
world=bpy.data.worlds.new("Himmel")
world.use_nodes=True
world.node_tree.nodes.get('Background').inputs[0].default_value=(.53,.71,.99,1)
world.node_tree.nodes.get('Background').inputs[1].default_value=1.0
sc.world=world
focus=Vector((0,0,.64))
def source(data,loc):
    ob=bpy.data.objects.new(data.name,data)
    sc.collection.objects.link(ob)
    ob.location=Vector(loc)
    ob.rotation_euler=(focus-ob.location).to_track_quat('-Z','Y').to_euler()
    return ob
c=bpy.data.cameras.new("Kamera")
c.type='ORTHO'
c.ortho_scale=4.34
sc.camera=source(c,(6,-6,.64+math.sqrt(24)))
for name,place,color,size,power in [
    ('Sol',(-4.2,-4.5,7.8),(1,.83,.62),3,1080),
    ('Hav',(3,-2,3),(.52,.72,.95),4,170),
    ('Dis',(1,5,4),(1,.85,.58),3,520)]:
    lt=bpy.data.lights.new(name,'AREA')
    lt.energy=power
    lt.size=size
    lt.color=color
    source(lt,place)
# Render-only variation for timber and rope. No mesh changes.
for m in bpy.data.materials:
    if not m.use_nodes:continue
    nodes=m.node_tree.nodes
    link=m.node_tree.links.new
    shader=next((n for n in nodes if n.type=='BSDF_PRINCIPLED'),None)
    if not shader:continue
    base=tuple(shader.inputs['Base Color'].default_value)
    is_pile=base[0]<.28
    is_rope=base[1]>.33
    tc=nodes.new("ShaderNodeTexCoord")
    scale=nodes.new("ShaderNodeVectorMath")
    scale.operation="MULTIPLY"
    scale.inputs[1].default_value=(31,31,9) if is_rope else ((15,15,1.6) if is_pile else (2,18,4))
    link(tc.outputs["Generated"],scale.inputs[0])
    noise=nodes.new("ShaderNodeTexNoise")
    noise.inputs['Scale'].default_value=1.35
    noise.inputs['Distortion'].default_value=.40 if not is_rope else 2
    noise.inputs['Detail'].default_value=2.3
    link(scale.outputs[0],noise.inputs[0])
    wood=nodes.new('ShaderNodeValToRGB')
    ramp=wood.color_ramp
    ramp.elements[0].position=.25
    ramp.elements[1].position=.76
    def shade(r,g,b):
        return (min(1.0,base[0]*r),min(1.0,base[1]*g),min(1.0,base[2]*b),1)
    ramp.elements[0].color=shade(.44,.30,.23)
    ramp.elements[1].color=shade(1.22,1.14,1.01)
    ramp.elements.new(.38).color=shade(.69,.58,.47)
    ramp.elements.new(.44).color=shade(.97,.90,.78)
    ramp.elements.new(.57).color=shade(1.03,.96,.91)
    link(noise.outputs['Fac'],wood.inputs[0])
    mix=nodes.new('ShaderNodeMixRGB')
    mix.blend_type='MULTIPLY'
    mix.inputs[0].default_value=.54
    ao=nodes.new('ShaderNodeAmbientOcclusion')
    ao.samples=4
    ao.inputs['Distance'].default_value=.3
    link(wood.outputs[0],mix.inputs[1])
    link(ao.outputs[0],mix.inputs[2])
    if is_pile:
        damp=nodes.new('ShaderNodeMixRGB')
        damp.blend_type='MULTIPLY'
        split=nodes.new('ShaderNodeSeparateXYZ')
        link(nodes.new('ShaderNodeNewGeometry').outputs['Position'],split.inputs[0])
        wet=nodes.new('ShaderNodeMapRange')
        wet.inputs['From Min'].default_value=.21
        wet.inputs['From Max'].default_value=.36
        wet.inputs['To Min'].default_value=1.0
        wet.inputs['To Max'].default_value=0.
        link(split.outputs['Z'],wet.inputs[0])
        link(wet.outputs[0],damp.inputs[0])
        link(mix.outputs[0],damp.inputs[1])
        damp.inputs[2].default_value=(.24,.46,.54,1)
        mix=damp
    link(mix.outputs[0],shader.inputs['Base Color'])
for width in [128,256,512]:
    sc.render.resolution_x=width
    sc.render.resolution_y=width*3//4
    sc.render.filepath=str(result_dir / f'Bro-{width}.png')
    bpy.ops.render.render(write_still=True)

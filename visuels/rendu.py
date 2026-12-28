"""Rendus 3D Aurouge (Blender/Cycles). Usage : python rendu.py <dossier_sortie> <scene|toutes> [echantillons]"""
import bpy, sys, math, random
from mathutils import Vector
OUT, QUOI = sys.argv[1], sys.argv[2]
ECH = int(sys.argv[3]) if len(sys.argv) > 3 else 96
random.seed(7)

def mat(nom, col, rough=.5, metal=0, emit=None, force=0, bump=0, echelle=20):
    m = bpy.data.materials.new(nom); m.use_nodes = True
    n = m.node_tree.nodes; b = n['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    if emit:
        b.inputs['Emission Color'].default_value = (*emit, 1); b.inputs['Emission Strength'].default_value = force
    if bump:
        t = n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = echelle; t.inputs['Detail'].default_value = 8
        k = n.new('ShaderNodeBump'); k.inputs['Strength'].default_value = bump; k.inputs['Distance'].default_value = .02
        m.node_tree.links.new(t.outputs['Fac'], k.inputs['Height']); m.node_tree.links.new(k.outputs['Normal'], b.inputs['Normal'])
    return m

def bois(nom, a, c):
    m = mat(nom, a, .42); nt = m.node_tree; b = nt.nodes['Principled BSDF']
    co = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (14, 1.2, 14)
    t = nt.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = 2.2; t.inputs['Detail'].default_value = 9
    r = nt.nodes.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position = .35; r.color_ramp.elements[1].position = .68
    r.color_ramp.elements[0].color = (*a, 1); r.color_ramp.elements[1].color = (*c, 1)
    L = nt.links.new
    L(co.outputs['Object'], mp.inputs[0]); L(mp.outputs[0], t.inputs['Vector']); L(t.outputs['Fac'], r.inputs[0]); L(r.outputs[0], b.inputs['Base Color'])
    return m

def boite(nom, loc, dim, m, bev=.0, seg=4):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc); o = bpy.context.object; o.name = nom
    o.scale = dim; bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if bev:
        d = o.modifiers.new('b', 'BEVEL'); d.width = bev; d.segments = seg
        for p in o.data.polygons: p.use_smooth = True
        o.modifiers.new('n', 'WEIGHTED_NORMAL')
    o.data.materials.append(m); return o

def reset(monde, force):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.samples = ECH; s.cycles.use_denoising = True
    s.cycles.sample_clamp_indirect = 6; s.view_settings.view_transform = 'Standard'
    w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True
    w.node_tree.nodes['Background'].inputs[0].default_value = (*monde, 1); w.node_tree.nodes['Background'].inputs[1].default_value = force

def camera(loc, vise, mm, res, ouv=None):
    c = bpy.data.cameras.new('c'); o = bpy.data.objects.new('c', c); bpy.context.collection.objects.link(o)
    o.location = loc; o.rotation_euler = (Vector(vise) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); c.lens = mm
    if ouv: c.dof.use_dof = True; c.dof.aperture_fstop = ouv; c.dof.focus_distance = (Vector(vise) - Vector(loc)).length
    s = bpy.context.scene; s.camera = o; s.render.resolution_x, s.render.resolution_y = res

def aire(loc, vise, taille, puis, col):
    l = bpy.data.lights.new('l', 'AREA'); l.size = taille; l.energy = puis; l.color = col
    o = bpy.data.objects.new('l', l); bpy.context.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(vise) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return o

def panneau(h, l, col, rangs, pos=(0, 0, 0), rotz=0, pied=True, lueur=1.0, incl=0, flux=0):
    """h,l en m ; face lumineuse vers -Y"""
    e = .062
    parent = bpy.data.objects.new('p', None); bpy.context.collection.objects.link(parent)
    coque = mat('coque', (.80, .77, .77), .38); face = mat('face', (.012, .008, .010), .28)
    rouge = mat('r', (.5, 0, .01), .2, emit=(1, .008, .016), force=1.5 * lueur)
    ir = mat('ir', (.10, .005, .01), .15, emit=(1, .01, .03), force=.10 * lueur)
    lent = mat('collerette', (.03, .02, .022), .25)
    obs = [boite('coque', (0, 0, h / 2), (l, e, h), coque, .014, 6)]
    obs.append(boite('face', (0, -e / 2 - .0005, h / 2), (l - .022, .004, h - .022), face, .0015, 2))
    mx, mz = .030, .034
    px = (l - 2 * mx) / (col - 1); pz = (h - 2 * mz) / (rangs - 1); r = min(px, pz) * .36
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, segments=20, ring_count=10); base = bpy.context.object
    base.scale = (1, .45, 1); bpy.ops.object.transform_apply(scale=True); bpy.ops.object.shade_smooth()
    bpy.ops.mesh.primitive_torus_add(major_radius=r * 1.13, minor_radius=r * .15, major_segments=24, minor_segments=8, rotation=(math.pi / 2, 0, 0)); tore = bpy.context.object
    bpy.ops.object.transform_apply(rotation=True); bpy.ops.object.shade_smooth(); tore.data.materials.append(lent)
    b2 = base.copy(); b2.data = base.data.copy(); bpy.context.collection.objects.link(b2)
    base.data.materials.append(rouge); b2.data.materials.append(ir)
    for i in range(col):
        for j in range(rangs):
            p = (-l / 2 + mx + i * px, -e / 2 - .003, mz + j * pz)
            for src in ((base if (i + j) % 2 == 0 else b2), tore):
                o = bpy.data.objects.new('led', src.data); bpy.context.collection.objects.link(o); o.location = p; obs.append(o)
    for o in (base, b2, tore): bpy.data.objects.remove(o)
    if pied:
        ac = mat('acier', (.55, .52, .53), .3, 1)
        for s in (-1, 1): obs.append(boite('pied', (s * (l / 2 - .05), 0, -.012), (.035, max(.16, min(.46, h * .3)), .018), ac, .006))
    if flux:
        a = bpy.data.lights.new('flux', 'AREA'); a.shape = 'RECTANGLE'; a.size = l * .9; a.size_y = h * .95; a.energy = flux; a.color = (1, .008, .022); a.spread = math.radians(120)
        o = bpy.data.objects.new('flux', a); bpy.context.collection.objects.link(o); o.location = (0, -e / 2 - .03, h / 2); o.rotation_euler = (math.pi / 2, 0, 0); o.visible_camera = False; obs.append(o)
    for o in obs: o.parent = parent
    parent.location = pos; parent.rotation_euler = (incl, 0, rotz)
    return parent

def duo(pos, rotz, lueur=1.0, flux=0):
    h, l, c, r = F['91']
    panneau(h, l, c, r, pos=pos, rotz=rotz, lueur=lueur, flux=flux)
    panneau(h, l, c, r, pos=(pos[0], pos[1], pos[2] + h + .006), rotz=rotz, pied=False, lueur=lueur, flux=flux)
    ac = mat('poteau', (.55, .52, .53), .3, 1)
    for s in (-1, 1):
        dx, dy = s * .09, .045
        boite('poteau', (pos[0] + dx * math.cos(rotz) - dy * math.sin(rotz), pos[1] + dx * math.sin(rotz) + dy * math.cos(rotz), pos[2] + .85), (.022, .022, 1.7), ac, .004).rotation_euler[2] = rotz

def rendre(nom):
    s = bpy.context.scene; s.render.image_settings.file_format = 'PNG'; s.render.filepath = f'{OUT}/{nom}.png'
    bpy.ops.render.render(write_still=True); print('OK', nom, flush=True)

# hauteur, largeur (m), colonnes, rangs : formats usine 150 et 300 LED
F = {'47': (.473, .30, 10, 15), '91': (.91, .30, 10, 30)}

def piece():
    boite('sol', (0, 0, -.05), (9, 9, .05), bois('parquet', (.10, .052, .032), (.24, .135, .085)))
    for i in range(-22, 23): boite('joint', (i * .2, 0, -.0247), (.003, 9, .001), mat('j', (.02, .01, .01), .9))
    boite('mur', (0, 1.6, 1.7), (9, .1, 3.5), mat('enduit', (.60, .52, .53), .92, bump=.5, echelle=9))
    boite('plinthe', (0, 1.535, .05), (9, .03, .14), mat('pl', (.55, .48, .49), .6), .004)

def decor_hero():
    piece()
    lin = mat('lin', (.62, .55, .53), .95, bump=.6, echelle=240)
    b = bois('banc', (.20, .10, .055), (.36, .20, .12))
    boite('assise', (-.62, .72, .43), (1.15, .38, .05), b, .012)
    for x in (-1.10, -.14): boite('pb', (x, .72, .2), (.05, .34, .42), b, .008)
    for k in range(3): boite('serviette', (-.88, .72, .478 + k * .042), (.40 - k * .01, .29, .040), lin, .017, 6)
    v = mat('verre', (.20, .06, .07), .12)
    bpy.ops.mesh.primitive_cylinder_add(radius=.045, depth=.12, location=(-.36, .70, .515)); bpy.context.object.data.materials.append(v)
    boite('tapis', (.35, .1, -.017), (2.4, 1.5, .018), mat('tapis', (.42, .33, .34), 1, bump=1, echelle=160), .008)

def hero(nom, res, cam, vise, mm):
    reset((.32, .40, .75), .05); decor_hero()
    duo((.98, .80, .02), math.radians(-52), 1, 70)
    aire((-3.2, -1.2, 2.9), (0, 1, .8), 1.8, 34, (.52, .60, 1))
    camera(cam, vise, mm, res, 5.6); rendre(nom)

def fond(profondeur):
    m = mat('fond', (.72, .60, .65), .95)
    boite('s', (0, 0, -.06), (40, 40, .06), m); boite('f', (0, profondeur, 5), (40, .1, 14), m)

def studio(nom, qui, res=(1200, 1200)):
    reset((.86, .80, .83), .42); fond(6)
    h = 1.83 if qui == 'duo' else F[qui][0]; a = math.radians(-26)
    if qui == 'duo': duo((0, 0, .02), a, 1, 3)
    else: panneau(*F[qui], pos=(0, 0, .02), rotz=a, flux=1.6 * h)
    k = max(h, .5)
    aire((1.6 * k + .4, -2 * k, 2.4 * k), (0, 0, h / 2), 1.5 * k, 46 * k * k + 3, (1, .96, .95))
    aire((-2.4 * k, -.8 * k, 1.6 * k), (0, 0, h / 2), 1 * k, 14 * k * k + 1, (.86, .88, 1))
    camera((-.1 * k, -3.6 * k, h / 2 + .34 * k), (0, 0, h / 2), {'duo': 96, '91': 80}.get(qui, 84), res); rendre(nom)

def gamme():
    reset((.86, .80, .83), .42); fond(5); a = math.radians(-18)
    panneau(*F['47'], pos=(-.98, 0, .02), rotz=a, flux=.8); panneau(*F['91'], pos=(-.28, 0, .02), rotz=a, flux=1.5); duo((.52, 0, .02), a, 1, 1.5)
    aire((3, -3.5, 3.5), (-.2, 0, .8), 2.4, 190, (1, .96, .95)); aire((-3.4, -1, 2), (0, 0, .8), 1.4, 40, (.86, .88, 1))
    camera((-.2, -5.6, 1.25), (-.2, 0, .90), 66, (1600, 1200)); rendre('gamme')

def macro():
    reset((.4, .45, .7), .10); panneau(*F['91'], lueur=1.1, pied=False)
    aire((-.8, -.9, 1.1), (0, 0, .5), .5, 12, (.75, .82, 1))
    camera((-.20, -.30, .60), (.0, -.03, .49), 62, (1600, 1100), 2.8); rendre('macro')

def bureau():
    reset((.75, .78, .95), .22)
    boite('mur', (0, .55, 1), (6, .1, 4), mat('enduit', (.60, .50, .52), .92, bump=.4, echelle=9))
    boite('table', (0, 0, -.04), (3, 1, .04), bois('t', (.20, .10, .055), (.36, .20, .12)), .008)
    panneau(*F['47'], pos=(.24, .18, .022), rotz=math.radians(-34), flux=5)
    for i, (e, c) in enumerate(((.035, (.42, .08, .11)), (.028, (.72, .66, .66)), (.04, (.16, .07, .12)))):
        boite('livre', (-.36, .16, -.0 + sum((.035, .028, .04)[:i]) + e / 2 - .02), (.24, .17, e), mat('l%d' % i, c, .7), .003)
    bpy.ops.mesh.primitive_cylinder_add(radius=.04, depth=.09, location=(-.36, .15, .128)); bpy.context.object.data.materials.append(mat('tasse', (.80, .75, .74), .25))
    aire((-1.8, -1.4, 1.5), (0, 0, .1), 1, 26, (.72, .80, 1))
    camera((-.06, -1.9, .46), (-.02, .1, .22), 52, (1600, 1100), 4); rendre('situation-47')

def porte():
    reset((.6, .66, .95), .14); piece()
    boite('tapis', (-.1, .2, -.017), (1.8, 1.1, .018), mat('tapis', (.42, .33, .34), 1, bump=1, echelle=160), .008)
    b = bois('banc', (.20, .10, .055), (.36, .20, .12))
    boite('console', (.1, 1.28, .40), (1.5, .36, .04), b, .01)
    for x in (-.6, .8): boite('pb', (x, 1.28, .18), (.04, .32, .40), b, .006)
    panneau(*F['91'], pos=(.42, 1.28, .446), rotz=math.radians(-40), flux=26)
    lin = mat('lin', (.62, .55, .53), .95, bump=.6, echelle=240)
    for k in range(2): boite('serviette', (-.30, 1.26, .443 + k * .044), (.36, .27, .042), lin, .018, 6)
    aire((-2.8, -1.4, 2.6), (0, 1.2, .8), 1.5, 46, (.60, .70, 1))
    camera((-.35, -2.3, 1.18), (.08, 1.3, .86), 44, (1600, 1100), 5.6); rendre('situation-91')

S = {
 'hero': lambda: hero('hero', (2000, 1125), (-.45, -2.95, 1.08), (-.16, .9, .96), 35),
 'hero-m': lambda: hero('hero-m', (1000, 1250), (.05, -3.5, 1.15), (.42, .9, .70), 42),
 'p47': lambda: studio('aurouge-47', '47'), 'p91': lambda: studio('aurouge-91', '91'), 'duo': lambda: studio('aurouge-duo', 'duo'),
 'gamme': gamme, 'macro': macro, 'bureau': bureau, 'porte': porte}
for k in (S if QUOI == 'toutes' else QUOI.split(',')): S[k]()

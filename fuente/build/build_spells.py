import json, re, sys

src, names_path, out = sys.argv[1], sys.argv[2], sys.argv[3]
data = json.load(open(src))
names = dict(l.split('=', 1) for l in open(names_path, encoding='utf-8').read().strip().splitlines())
missing = [s['index'] for s in data if s['index'] not in names]
assert not missing, missing

SCH = {'abjuration': 'Abjuración', 'conjuration': 'Conjuración', 'divination': 'Adivinación', 'enchantment': 'Encantamiento',
       'evocation': 'Evocación', 'illusion': 'Ilusión', 'necromancy': 'Nigromancia', 'transmutation': 'Transmutación'}
CLS = {'bard': 'Bardo', 'cleric': 'Clérigo', 'druid': 'Druida', 'paladin': 'Paladín', 'ranger': 'Explorador',
       'sorcerer': 'Hechicero', 'warlock': 'Brujo', 'wizard': 'Mago'}
DMG = {'acid': 'ácido', 'bludgeoning': 'contundente', 'cold': 'frío', 'fire': 'fuego', 'force': 'fuerza', 'lightning': 'relámpago',
       'necrotic': 'necrótico', 'piercing': 'perforante', 'poison': 'veneno', 'psychic': 'psíquico', 'radiant': 'radiante',
       'slashing': 'cortante', 'thunder': 'trueno'}
AB = {'str': 'Fuerza', 'dex': 'Destreza', 'con': 'Constitución', 'int': 'Inteligencia', 'wis': 'Sabiduría', 'cha': 'Carisma'}
AOE = {'sphere': 'esfera', 'cone': 'cono', 'cube': 'cubo', 'line': 'línea', 'cylinder': 'cilindro'}
UNIT = {'minute': ('minuto', 'minutos'), 'hour': ('hora', 'horas'), 'day': ('día', 'días'), 'round': ('asalto', 'asaltos'),
        'foot': ('pie', 'pies'), 'feet': ('pie', 'pies'), 'mile': ('milla', 'millas')}


def qty(t):
    m = re.match(r'^(\d+) (minute|hour|day|round|feet|foot|mile)s?$', t)
    if not m:
        return None
    n = int(m.group(1))
    s, p = UNIT[m.group(2)]
    return f'{n} {s if n == 1 else p}'


def ct(t):
    return {'1 action': '1 acción', '1 bonus action': '1 acción adicional', '1 reaction': '1 reacción'}.get(t) or qty(t) or t


def dur(t):
    if t == 'Instantaneous': return 'Instantánea'
    if t == 'Until dispelled': return 'Hasta ser disipado'
    if t == 'Special': return 'Especial'
    if t.startswith('Up to '): return 'Hasta ' + (qty(t[6:]) or t[6:])
    return qty(t) or t


def rng(t):
    return {'Touch': 'Toque', 'Self': 'Personal', 'Sight': 'A la vista', 'Special': 'Especial', 'Unlimited': 'Ilimitado'}.get(t) or qty(t) or t


out_list = []
for s in data:
    r = rng(s['range'])
    a = s.get('area_of_effect')
    if a:
        r += f" ({AOE.get(a['type'], a['type'])} de {a['size']} pies)"
    o = {'i': s['index'], 'n': names[s['index']], 'e': s['name'], 'l': s['level'],
         'sc': SCH.get(s['school']['index'], s['school']['name']), 't': ct(s['casting_time']), 'r': r,
         'c': ' '.join(s['components']), 'd': dur(s['duration']),
         'cl': [CLS[c['index']] for c in s.get('classes', []) if c['index'] in CLS],
         'desc': s['desc'], 'hl': s.get('higher_level') or []}
    if s.get('concentration'): o['co'] = 1
    if s.get('ritual'): o['ri'] = 1
    if s.get('material'): o['m'] = s['material']
    if s.get('attack_type'): o['at'] = 'cuerpo a cuerpo' if s['attack_type'] == 'melee' else 'a distancia'
    if s.get('dc'):
        o['sv'] = AB[s['dc']['dc_type']['index']]
        o['ss'] = {'half': 'mitad de daño si la supera', 'none': 'sin efecto si la supera'}.get(s['dc']['dc_success'], 've la descripción')
    dm = s.get('damage')
    if dm:
        dm = dm[0] if isinstance(dm, list) else dm
        if dm.get('damage_type'): o['dt'] = DMG.get(dm['damage_type']['index'], dm['damage_type']['name'])
        if dm.get('damage_at_slot_level'): o['ds'] = dm['damage_at_slot_level']
        if dm.get('damage_at_character_level'): o['dc'] = dm['damage_at_character_level']
    if s.get('heal_at_slot_level'): o['hs'] = s['heal_at_slot_level']
    out_list.append(o)

out_list.sort(key=lambda x: (x['l'], x['n']))
json.dump(out_list, open(out, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(out_list), 'conjuros;', sum(1 for x in out_list if x['l'] == 0), 'trucos')

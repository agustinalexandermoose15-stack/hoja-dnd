import json, sys
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor, white, black
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph, Table, TableStyle, Spacer
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from pypdf import PdfReader, PdfWriter
from pypdf.generic import NameObject, DictionaryObject, TextStringObject, ArrayObject, NumberObject

SPELLS = json.load(open(sys.argv[1], encoding='utf-8'))
OUT = sys.argv[2]
FD = '/usr/share/fonts/truetype/dejavu/'
pdfmetrics.registerFont(TTFont('DV', FD + 'DejaVuSansCondensed.ttf'))
pdfmetrics.registerFont(TTFont('DVB', FD + 'DejaVuSansCondensed-Bold.ttf'))
ACC = HexColor('#8b4513'); LINE = HexColor('#cdb89a'); BG = HexColor('#f7f0e4'); MUT = HexColor('#6f604f'); FIELD = HexColor('#fffdf8')
W, H = A4
M = 28

CLASSES = {
 'Mecanista Rúnico': ['Boticario de Frascos', 'Piloto de Caparazón', 'Maestro de Torretas', 'Domador de Autómatas'],
 'Bárbaro': ['Senda del Berserker', 'Senda del Animal Guía', 'Senda del Linaje Vigilante', 'Senda del Clima Furioso', 'Senda del Devoto Ardiente', 'Senda de la Fiera Interior', 'Senda del Pulso Caótico', 'Senda de la Estirpe Colosal'],
 'Bardo': ['Colegio del Conocimiento', 'Colegio del Canto de Guerra', 'Colegio del Encanto Velado', 'Colegio del Filo Danzante', 'Colegio de la Voz Oculta', 'Colegio del Canto Primordial', 'Colegio de la Palabra Justa', 'Colegio de las Voces Ancestrales'],
 'Brujo': ['La Corte de la Bruma', 'El Infernal', 'El Durmiente entre Estrellas', 'La Estrella Custodia', 'El Arma Hambrienta', 'La Marea sin Fondo', 'El Prisionero del Cántaro', 'La Sombra Imperecedera'],
 'Clérigo': ['Dominio de la Biblioteca Eterna', 'Dominio de la Vida', 'Dominio del Alba Ardiente', 'Dominio de la Raíz Verde', 'Voz del Vendaval', 'Sonrisa de Máscaras', 'Estandarte Ardiente', 'Yunque Consagrado', 'Guardián del Umbral', 'Sello del Mandato', 'Lazo de Concordia', 'Farol de la Vigilia', 'Mano Marchita', 'Escriba de Runas Sagradas'],
 'Druida': ['Círculo de la Tierra', 'Garra Salvaje', 'Rocío de la Calma', 'Tótem del Rebaño', 'Podredumbre Viva', 'Cartógrafo del Firmamento', 'Brasa Renaciente'],
 'Explorador': ['Cazador', 'Hermandad Salvaje', 'Cazador sin Sombra', 'Viajero de Grietas', 'Cazador de Abominaciones', 'Caminante del Velo Verde', 'Custodio de la Colmena', 'Criador de Sierpes'],
 'Guerrero': ['Campeón', 'Estratega de Acero', 'Guardia de los Sellos', 'Saeta Hechizada', 'Centinela Ecuestre', 'Espada Serena', 'Voluntad Templada', 'Heredero de los Colosos', 'Doble del Instante'],
 'Hechicero': ['Linaje Dracónico', 'Chispa Desbocada', 'Gracia Celeste', 'Linaje del Crepúsculo', 'Sangre de Trueno', 'Susurro Insondable', 'Corazón de Engranaje', 'Sangre de Plenilunio'],
 'Mago': ['Orden del Muro Arcano', 'Tradición del Llamado', 'Lectores del Mañana', 'Tejedores de Voluntad', 'Escuela de Evocación', 'Artífices del Espejismo', 'Custodios del Último Aliento', 'Alquimistas del Cambio', 'Danzarines del Acero Arcano', 'Estrategas del Hechizo', 'Cofradía de Pluma Viva', 'Relojeros del Instante', 'Señores del Peso'],
 'Monje': ['Camino de la Mano Abierta', 'Senda del Velo Nocturno', 'Senda del Torbellino Primordial', 'Senda del Paso Tambaleante', 'Senda del Filo Sereno', 'Senda del Fuego Interior', 'Senda del Umbral Frío', 'Senda Piadosa', 'Senda del Doble Espiritual', 'Senda de la Sierpe'],
 'Paladín': ['Juramento de Devoción', 'Pacto del Bosque Eterno', 'Voto Implacable', 'Voto del Yugo', 'Voto del Perdón', 'Voto de la Hazaña', 'Voto de la Frontera', 'Caballero de Ceniza', 'Voto del Estandarte'],
 'Pícaro': ['Ladrón', 'Puñal de Contrato', 'Ladrón de Runas', 'Titiritero de Cortes', 'Bailarín de Acero', 'Batidor de Monte', 'Sabueso de Pistas', 'Acero de Ensueño', 'Ladrón de Ecos'],
}
RACES = ['Humano', 'Humano de Oficio', 'Elfo alto', 'Elfo de Ramaje', 'Elfo de Penumbra', 'Elfo de Marea', 'Elfo de Cuatro Ciclos', 'Elfo Ceniciento', 'Enano de las colinas', 'Enano Bastión', 'Enano de Hollín', 'Mediano piesligeros', 'Mediano de Raíz Dura', 'Gnomo de Musgo', 'Gnomo de las rocas', 'Gnomo Piedrasombra', 'Semielfo', 'Semiorco', 'Tiefling', 'Dracónido', 'Portador del Alba', 'Coloso Manso', 'Hijo de la Altura', 'Pico de Eco', 'Lagartoide', 'Zarpa Curiosa', 'Guardián de Arrecife', 'Gente de Caparazón', 'Zancudo Hirsuto', 'Rapaz Menudo', 'Soldado Ceniciento', 'Cavador Escamoso', 'Sangre de Colmillo', 'Sangre de Áspid', 'Soplo Errante', 'Corazón de Cantera', 'Brasa Viva', 'Hijo de la Marea', 'Errante del Vacío', 'Mente Quieta', 'Corredor de Estepa', 'Astado Bravo', 'Muchos Rostros', 'Doble Alma', 'Armazón Despierto', 'Garra Dormida', 'Pezuña Festiva', 'Ala de Rocío', 'Brincapastos', 'Vigías Emplumados', 'Rugientes del Llano', 'Gigantes Mansos', 'Pensadores Serenos', 'Hijos del Injerto', 'Limo Pensante', 'Mantis Errantes', 'Pequeños de Engranaje', 'Moles del Río', 'Planeadores de Copa']
BACKGROUNDS = ['Acólito', 'Artesano gremial', 'Artista', 'Charlatán', 'Criminal', 'Ermitaño', 'Sabio', 'Forastero', 'Héroe del pueblo', 'Huérfano', 'Marinero', 'Noble', 'Soldado', 'Agente de facción', 'Caballero', 'Cazarrecompensas urbano', 'Guardia de la ciudad', 'Heredero', 'Investigador', 'Mercenario veterano', 'Pirata', 'Viajero lejano']
ALIGN = ['Legal bueno', 'Neutral bueno', 'Caótico bueno', 'Legal neutral', 'Neutral', 'Caótico neutral', 'Legal malvado', 'Neutral malvado', 'Caótico malvado']
ATTRS = [('FUE', 'Fuerza'), ('DES', 'Destreza'), ('CON', 'Constitución'), ('INT', 'Inteligencia'), ('SAB', 'Sabiduría'), ('CAR', 'Carisma')]
SKILLS = [('Acrobacias', 'DES'), ('Arcano', 'INT'), ('Atletismo', 'FUE'), ('Engaño', 'CAR'), ('Historia', 'INT'), ('Interpretación', 'CAR'), ('Intimidación', 'CAR'), ('Investigación', 'INT'), ('Juego de Manos', 'DES'), ('Medicina', 'SAB'), ('Naturaleza', 'INT'), ('Percepción', 'SAB'), ('Perspicacia', 'SAB'), ('Persuasión', 'CAR'), ('Religión', 'INT'), ('Sigilo', 'DES'), ('Supervivencia', 'SAB'), ('Trato con Animales', 'SAB')]
SKID = lambda n: 'H_' + n.encode('ascii', 'ignore').decode().replace(' ', '')

CANTRIPS = [''] + [f"{s['n']} ({s['e']})" for s in SPELLS if s['l'] == 0]
LEVELED = [''] + [f"Nv {s['l']} · {s['n']} ({s['e']})" for s in SPELLS if s['l'] > 0]
SUBS = [''] + [f'{c}: {s}' for c, l in CLASSES.items() for s in l]

calc = {}   # field name -> JS calc script
acts = {}   # field name -> {'/V': js, '/Fo': js}
order = []  # calculation order

c = canvas.Canvas('/tmp/form.pdf', pagesize=A4)
c.setTitle('Hoja de Personaje D&D 5e'); c.setAuthor('')
F = c.acroForm


def label(x, y, t, size=7, font='DV', color=MUT):
    c.setFont(font, size); c.setFillColor(color); c.drawString(x, y, t)


def box(x, y, w, h, title=None):
    c.setStrokeColor(LINE); c.setFillColor(BG); c.setLineWidth(0.8); c.roundRect(x, y, w, h, 6, stroke=1, fill=1)
    if title:
        label(x + 7, y + h - 12, title.upper(), 7.5, 'DVB', ACC)


def tf(name, x, y, w, h, size=9, multiline=False, ro=False, align=0, value=''):
    flags = ('multiline ' if multiline else '') + ('readOnly' if ro else '')
    F.textfield(name=name, x=x, y=y, width=w, height=h, fontName='Helvetica', fontSize=size, borderWidth=0.6,
                borderColor=LINE, fillColor=FIELD if not ro else BG, textColor=black, fieldFlags=flags.strip(), value=value,
                maxlen=None if multiline else 400)
    if align:
        aligns[name] = align


def cb(name, x, y, s=9):
    F.checkbox(name=name, x=x, y=y, size=s, buttonStyle='check', borderColor=ACC, fillColor=FIELD, borderWidth=0.8, textColor=ACC)


def combo(name, opts, x, y, w, h, size=8):
    opts = [' ' if o == '' else o for o in opts]
    F.choice(name=name, options=opts, value=' ', x=x, y=y, width=w, height=h, fontName='Helvetica', fontSize=size,
             borderWidth=0.6, borderColor=LINE, fillColor=FIELD, textColor=black, fieldFlags='combo edit')


aligns = {}


def header(t, sub):
    c.setFillColor(ACC); c.roundRect(M, H - M - 30, W - 2 * M, 30, 6, stroke=0, fill=1)
    c.setFillColor(white); c.setFont('DVB', 14); c.drawString(M + 10, H - M - 20, t)
    c.setFont('DV', 8); c.drawRightString(W - M - 10, H - M - 19, sub)


# ---------------- PÁGINA 1 ----------------
header('HOJA DE PERSONAJE · D&D 5e', 'Completá los campos blancos · los grises se calculan solos')
y0 = H - M - 40
# identidad
rowh = 30
def idf(x, y, w, lab, kind, name, opts=None):
    label(x, y + 22, lab)
    if kind == 'tf': tf(name, x, y, w, 18, 10)
    else: combo(name, opts, x, y, w, 18, 8.5)

cw = W - 2 * M
idf(M, y0 - 30, cw * 0.46, 'Nombre del personaje', 'tf', 'Nombre')
idf(M + cw * 0.48, y0 - 30, cw * 0.26, 'Jugador', 'tf', 'Jugador')
idf(M + cw * 0.76, y0 - 30, cw * 0.1, 'Nivel', 'tf', 'Nivel')
idf(M + cw * 0.88, y0 - 30, cw * 0.12, 'Experiencia', 'tf', 'XP')
idf(M, y0 - 62, cw * 0.3, 'Raza', 'cb', 'Raza', [''] + RACES)
idf(M + cw * 0.32, y0 - 62, cw * 0.22, 'Clase', 'cb', 'Clase', [''] + list(CLASSES))
idf(M + cw * 0.56, y0 - 62, cw * 0.44, 'Subclase', 'cb', 'Subclase', SUBS)
idf(M, y0 - 94, cw * 0.3, 'Trasfondo', 'cb', 'Trasfondo', [''] + BACKGROUNDS)
idf(M + cw * 0.32, y0 - 94, cw * 0.22, 'Alineamiento', 'cb', 'Alineamiento', [''] + ALIGN)
label(M + cw * 0.56, y0 - 72, 'Datos de la clase (se completa al elegirla)')
tf('Info_clase', M + cw * 0.56, y0 - 94, cw * 0.44, 18, 8, ro=True)
acts['Clase']={'/V':'CLASE(this,event.value);'}
acts['Raza']={'/V':'RAZA(this,event.value);'}
acts['Subclase']={'/V':'SUBCL(this,event.value);'}

top = y0 - 104
# columna atributos
ax, aw = M, 92
box(ax, top - 520, aw, 512, 'Atributos')
for i, (k, n) in enumerate(ATTRS):
    by = top - 40 - i * 80
    c.setStrokeColor(LINE); c.setFillColor(white); c.roundRect(ax + 8, by - 56, aw - 16, 70, 6, stroke=1, fill=1)
    c.setFont('DVB', 8); c.setFillColor(ACC); c.drawCentredString(ax + aw / 2, by + 4, n.upper())
    tf(k, ax + 22, by - 26, aw - 44, 26, 16, align=1)
    tf(k + '_mod', ax + 28, by - 50, aw - 56, 18, 11, ro=True, align=1)
    calc[k + '_mod'] = f'event.value=FMT(MOD(this,"{k}"));'
    order.insert(0, k + '_mod')
# columna central
mx = ax + aw + 8; mw = 190
box(mx, top - 40, mw, 32)
label(mx + 8, top - 26, 'BONIFICADOR DE COMPETENCIA', 7, 'DVB', ACC)
tf('Competencia', mx + mw - 48, top - 34, 40, 18, 11, ro=True, align=1)
calc['Competencia'] = 'event.value="+"+PB(this);'; order.insert(0, 'Competencia')
box(mx, top - 80, mw, 34)
label(mx + 8, top - 62, 'INSPIRACIÓN', 7, 'DVB', ACC); cb('Inspiracion', mx + mw - 30, top - 70, 12)
# salvaciones
box(mx, top - 198, mw, 112, 'Tiradas de salvación')
for i, (k, n) in enumerate(ATTRS):
    yy = top - 122 - i * 14.5
    cb('SV_' + k + '_comp', mx + 8, yy, 9)
    tf('SV_' + k, mx + 22, yy - 1, 30, 11, 8, ro=True, align=1)
    label(mx + 58, yy + 1, n, 8, 'DV', black)
    calc['SV_' + k] = f'event.value=TOT(this,"{k}","SV_{k}_comp",null);'; order.append('SV_' + k)
# habilidades
box(mx, top - 520, mw, 316, 'Habilidades')
label(mx + 8, top - 228, 'C = competente   P = pericia', 6.5)
for i, (n, a) in enumerate(SKILLS):
    yy = top - 244 - i * 15.4
    sid = SKID(n)
    cb(sid + '_C', mx + 8, yy, 9); cb(sid + '_P', mx + 20, yy, 9)
    tf(sid, mx + 33, yy - 1, 28, 11, 8, ro=True, align=1)
    label(mx + 66, yy + 1, n, 8, 'DV', black); label(mx + mw - 26, yy + 1, a.title(), 7)
    calc[sid] = f'event.value=TOT(this,"{a}","{sid}_C","{sid}_P");'; order.append(sid)
# columna derecha
rx = mx + mw + 8; rw = W - M - rx
third = (rw - 16) / 3
for j, (nm, key, ro) in enumerate([('CA', 'CA', False), ('INICIATIVA', 'Iniciativa', True), ('VELOCIDAD', 'Velocidad', False)]):
    bx = rx + j * (third + 8)
    box(bx, top - 62, third, 54)
    c.setFont('DVB', 7); c.setFillColor(ACC); c.drawCentredString(bx + third / 2, top - 20, nm)
    tf(key, bx + 10, top - 54, third - 20, 26, 15, ro=ro, align=1)
calc['Iniciativa'] = 'event.value=FMT(MOD(this,"DES"));'; order.append('Iniciativa')
box(rx, top - 180, rw, 110, 'Puntos de vida')
label(rx + 8, top - 100, 'Máximos'); tf('PV_max', rx + 8, top - 122, 70, 18, 11, align=1)
label(rx + 86, top - 100, 'Actuales'); tf('PV_act', rx + 86, top - 128, rw - 94, 24, 14, align=1)
label(rx + 8, top - 140, 'Temporales'); tf('PV_temp', rx + 8, top - 170, 70, 24, 12, align=1)
label(rx + 86, top - 140, 'Dados de golpe (ej: 8d8)'); tf('Dados_golpe', rx + 86, top - 162, rw - 94, 18, 10)
box(rx, top - 236, rw, 50, 'Salvaciones contra muerte')
label(rx + 8, top - 214, 'Éxitos', 8, 'DV', black); label(rx + 8, top - 229, 'Fallos', 8, 'DV', black)
for j in range(3):
    cb(f'Muerte_exito{j+1}', rx + 50 + j * 16, top - 216, 10); cb(f'Muerte_fallo{j+1}', rx + 50 + j * 16, top - 231, 10)
box(rx, top - 278, rw, 36)
label(rx + 8, top - 258, 'PERCEPCIÓN PASIVA (SABIDURÍA)', 7, 'DVB', ACC)
tf('Percepcion_pasiva', rx + rw - 48, top - 270, 40, 18, 11, ro=True, align=1)
calc['Percepcion_pasiva'] = f'var t=TOT(this,"SAB","{SKID("Percepción")}_C","{SKID("Percepción")}_P");event.value=t===""?"":10+Number(t);'
order.append('Percepcion_pasiva')
box(rx, top - 520, rw, 236, 'Competencias e idiomas')
tf('Competencias', rx + 8, top - 512, rw - 16, 208, 8.5, multiline=True)
c.setFont('DV', 6.5); c.setFillColor(MUT)
c.drawString(M, M - 10, 'Los campos grises se calculan solos en Adobe Acrobat Reader. En otros lectores, completalos a mano.')
c.showPage()

# ---------------- PÁGINA 2: RASGOS ----------------
header('RASGOS DE RAZA Y SUBCLASE', 'Se completan al elegir raza y subclase (si están cargadas) · podés editarlos')
top = H - M - 40
box(M, top - 236, cw, 228, 'Rasgos de raza')
tf('Rasgos_raza', M + 8, top - 228, cw - 16, 200, 7.6, multiline=True)
box(M, top - 760, cw, 516, 'Rasgos de clase y subclase')
tf('Rasgos_subclase', M + 8, top - 752, cw - 16, 488, 7.6, multiline=True)
c.showPage()

# ---------------- PÁGINA 3 ----------------
header('ATAQUES, RECURSOS Y EQUIPO', 'Página 2')
top = H - M - 40
box(M, top - 196, cw, 188, 'Ataques y armas')
cols = [('Arma / ataque', 0.30), ('Bono ataque', 0.12), ('Daño y tipo', 0.24), ('Propiedades / notas', 0.34)]
xx = M + 8; ww = cw - 16
xs = []
acc = xx
for n, f in cols:
    label(acc, top - 30, n); xs.append((acc, ww * f - 6)); acc += ww * f
for i in range(8):
    yy = top - 52 - i * 18
    for j, (x0, wd) in enumerate(xs):
        tf(f'Ataque{i+1}_{j+1}', x0, yy, wd, 15, 8.5)
box(M, top - 336, cw, 132, 'Recursos de clase (ki, furia, dados psiónicos, canalizar divinidad...)')
label(M + 8, top - 232, 'Recurso'); label(M + cw * 0.5, top - 232, 'Máximo'); label(M + cw * 0.62, top - 232, 'Usados'); label(M + cw * 0.74, top - 232, 'Se recupera con')
for i in range(5):
    yy = top - 254 - i * 17
    tf(f'Recurso{i+1}', M + 8, yy, cw * 0.48 - 8, 14, 8.5)
    tf(f'Recurso{i+1}_max', M + cw * 0.5, yy, cw * 0.1, 14, 8.5, align=1)
    tf(f'Recurso{i+1}_usados', M + cw * 0.62, yy, cw * 0.1, 14, 8.5, align=1)
    combo(f'Recurso{i+1}_desc', ['', 'Descanso corto', 'Descanso largo', 'Otro'], M + cw * 0.74, yy, cw * 0.26 - 8, 14, 8)
half = (cw - 8) / 2
box(M, top - 600, half, 256, 'Dotes y otros rasgos')
tf('Rasgos', M + 8, top - 592, half - 16, 228, 8.5, multiline=True)
box(M + half + 8, top - 520, half, 176, 'Equipo')
tf('Equipo', M + half + 16, top - 512, half - 16, 148, 8.5, multiline=True)
box(M + half + 8, top - 600, half, 72, 'Monedas')
for j, mo in enumerate(['PC', 'PP', 'PE', 'PO', 'PPT']):
    bx = M + half + 16 + j * ((half - 16) / 5)
    label(bx, top - 562, mo, 8, 'DVB', ACC); tf('Moneda_' + mo, bx, top - 590, (half - 16) / 5 - 6, 22, 10, align=1)
box(M, top - 760, cw, 152, 'Otras notas')
tf('Notas_p2', M + 8, top - 752, cw - 16, 124, 8.5, multiline=True)
c.showPage()

# ---------------- PÁGINA 3: CONJUROS ----------------
header('CONJUROS Y TRUCOS', 'Elegí de las listas o escribí el nombre')
top = H - M - 40
box(M, top - 62, cw, 54)
label(M + 8, top - 22, 'Atributo de lanzamiento')
combo('Atrib_conj', ['', 'Inteligencia', 'Sabiduría', 'Carisma'], M + 8, top - 50, 130, 18, 9)
label(M + 160, top - 22, 'CD de salvación'); tf('CD_conj', M + 160, top - 50, 70, 20, 12, ro=True, align=1)
label(M + 250, top - 22, 'Bono de ataque de conjuro'); tf('Ataque_conj', M + 250, top - 50, 70, 20, 12, ro=True, align=1)
label(M + 350, top - 22, 'Clase lanzadora'); tf('Clase_conj', M + 350, top - 50, cw - 358, 18, 9)
calc['CD_conj'] = 'var a=CAST(this);var m=a?MOD(this,a):null;event.value=m===null?"":8+PB(this)+m;'
calc['Ataque_conj'] = 'var a=CAST(this);var m=a?MOD(this,a):null;event.value=m===null?"":FMT(PB(this)+m);'
order += ['CD_conj', 'Ataque_conj']
box(M, top - 132, cw, 64, 'Espacios de conjuro')
sw = (cw - 16) / 9
for L in range(1, 10):
    bx = M + 8 + (L - 1) * sw
    c.setFont('DVB', 8); c.setFillColor(ACC); c.drawCentredString(bx + sw / 2 - 3, top - 96, f'Nivel {L}')
    tf(f'Espacios{L}_total', bx, top - 116, sw / 2 - 5, 14, 9, align=1)
    tf(f'Espacios{L}_usados', bx + sw / 2 - 3, top - 116, sw / 2 - 5, 14, 9, align=1)
label(M + 8, top - 128, 'Total / gastados', 6.5)
box(M, top - 266, cw, 128, 'Trucos (nivel 0)')
for i in range(10):
    col, row = divmod(i, 5)
    combo(f'Truco{i+1}', CANTRIPS, M + 8 + col * (cw / 2), top - 172 - row * 18, cw / 2 - 16, 15, 8)
    acts[f'Truco{i+1}'] = {'/V': 'SHOW(this,event.value);', '/Fo': 'SHOW(this,event.target.value);'}
box(M, top - 538, cw, 266, 'Conjuros (marcá los preparados)')
label(M + 8, top - 290, 'Casilla = preparado', 6.5)
for i in range(24):
    col, row = divmod(i, 12)
    bx = M + 8 + col * (cw / 2); yy = top - 308 - row * 19.6
    cb(f'Conjuro{i+1}_prep', bx, yy + 2, 10)
    combo(f'Conjuro{i+1}', LEVELED, bx + 14, yy, cw / 2 - 30, 15, 7.5)
    acts[f'Conjuro{i+1}'] = {'/V': 'SHOW(this,event.value);', '/Fo': 'SHOW(this,event.target.value);'}
box(M, top - 760, cw, 214, 'Descripción del conjuro elegido (tocá un truco o conjuro para verla)')
tf('Desc_conj', M + 8, top - 752, cw - 16, 186, 7.2, multiline=True, ro=True)
c.showPage()

header('MÁS CONJUROS', 'Continuación de la página 3')
top = H - M - 40
box(M, top - 520, cw, 512, 'Conjuros (continuación)')
for i in range(24, 74):
    col, row = divmod(i - 24, 25)
    bx = M + 8 + col * (cw / 2); yy = top - 40 - row * 19.2
    cb(f'Conjuro{i+1}_prep', bx, yy + 2, 10)
    combo(f'Conjuro{i+1}', LEVELED, bx + 14, yy, cw / 2 - 30, 15, 7.5)
    acts[f'Conjuro{i+1}'] = {'/V': 'SHOW(this,event.value);', '/Fo': 'SHOW(this,event.target.value);'}
box(M, top - 760, cw, 232, 'Descripción del conjuro elegido')
tf('Desc_conj2', M + 8, top - 752, cw - 16, 204, 7.2, multiline=True, ro=True)
c.showPage()

# ---------------- PÁGINA 5: PERSONALIDAD ----------------
header('PERSONALIDAD E HISTORIA', 'Página 4')
top = H - M - 40
blocks = [('Rasgos de personalidad', 'Personalidad', 90), ('Ideales', 'Ideales', 70), ('Vínculos', 'Vinculos', 70), ('Defectos', 'Defectos', 70),
          ('Apariencia (edad, altura, peso, ojos, pelo, piel)', 'Apariencia', 70), ('Historia del personaje', 'Historia', 200), ('Aliados, organizaciones y contactos', 'Aliados', 120)]
yy = top
for t, n, h in blocks:
    box(M, yy - h - 8, cw, h + 2, t)
    tf(n, M + 8, yy - h, cw - 16, h - 22, 8.5, multiline=True)
    yy -= h + 14
c.showPage()
c.save()

# ---------------- REFERENCIA DE CONJUROS ----------------
ps = ParagraphStyle('c', fontName='DV', fontSize=6.6, leading=7.8)
pb_ = ParagraphStyle('b', fontName='DVB', fontSize=6.8, leading=8)
ph = ParagraphStyle('h', fontName='DVB', fontSize=11, leading=14, textColor=ACC, spaceBefore=6, spaceAfter=4)
pt = ParagraphStyle('t', fontName='DVB', fontSize=15, leading=18, textColor=ACC, spaceAfter=4)
pn = ParagraphStyle('n', fontName='DV', fontSize=7.5, leading=9.5, textColor=MUT, spaceAfter=6)


def eff(s):
    out = []
    if s.get('at'): out.append('Ataque ' + s['at'])
    if s.get('sv'): out.append(f"Salv. {s['sv']} ({s['ss'].replace(' si la supera', '')})")
    if s.get('dc'):
        ks = sorted(s['dc'], key=int); out.append(f"{s['dc'][ks[0]]} {s.get('dt', '')} (mejora a nv {', '.join(ks[1:])})")
    elif s.get('ds'):
        v = s['ds'].get(str(s['l'])) or list(s['ds'].values())[0]; out.append(f"{v} {s.get('dt', '')}")
    if s.get('hs'):
        v = s['hs'].get(str(s['l'])) or list(s['hs'].values())[0]; out.append('Cura ' + v.replace('MOD', 'mod'))
    return '; '.join(out)

story = [Paragraph('GUÍA DE CONJUROS · SRD 5.1', pt),
         Paragraph('Los 319 conjuros oficiales de uso libre (SRD 5.1), ordenados por nivel. C = concentración, R = ritual. '
                   'El daño indicado es al nivel base del conjuro. Los de otros libros (Xanathar, Tasha, etc.) se escriben a mano en la hoja. '
                   'Incluye material del System Reference Document 5.1 de Wizards of the Coast LLC, con licencia CC-BY-4.0.', pn)]
LV = ['Trucos'] + [f'Nivel {i}' for i in range(1, 10)]
cwid = [118, 62, 52, 70, 56, 108, 73]
for L in range(10):
    rows = [[Paragraph(h, pb_) for h in ['Conjuro', 'Escuela', 'Tiempo', 'Alcance', 'Duración', 'Efecto', 'Clases']]]
    for s in [x for x in SPELLS if x['l'] == L]:
        tags = (' C' if s.get('co') else '') + (' R' if s.get('ri') else '')
        rows.append([Paragraph(f"<b>{s['n']}</b>{tags}<br/><font color='#6f604f'>{s['e']}</font>", ps), Paragraph(s['sc'], ps), Paragraph(s['t'], ps),
                     Paragraph(s['r'], ps), Paragraph(s['d'], ps), Paragraph(eff(s), ps), Paragraph(', '.join(s['cl']), ps)])
    story.append(Paragraph(f'{LV[L]} ({len(rows) - 1})', ph))
    t = Table(rows, colWidths=cwid, repeatRows=1)
    t.setStyle(TableStyle([('BACKGROUND', (0, 0), (-1, 0), HexColor('#ead9c0')), ('VALIGN', (0, 0), (-1, -1), 'TOP'),
                           ('ROWBACKGROUNDS', (0, 1), (-1, -1), [white, HexColor('#faf5ec')]), ('LINEBELOW', (0, 0), (-1, -1), 0.3, LINE),
                           ('TOPPADDING', (0, 0), (-1, -1), 2), ('BOTTOMPADDING', (0, 0), (-1, -1), 2), ('LEFTPADDING', (0, 0), (-1, -1), 3), ('RIGHTPADDING', (0, 0), (-1, -1), 3)]))
    story.append(t)
SimpleDocTemplate('/tmp/ref.pdf', pagesize=A4, leftMargin=M, rightMargin=M, topMargin=M, bottomMargin=M, title='Guía de conjuros').build(story)

# ---------------- UNIR + JAVASCRIPT ----------------
DOCJS = r'''
function MOD(d,n){var f=d.getField(n);if(!f)return null;var v=String(f.value);if(v===""||isNaN(Number(v)))return null;return Math.floor((Number(v)-10)/2);}
function PB(d){var l=Number(d.getField("Nivel").value)||1;if(l<1)l=1;if(l>20)l=20;return 2+Math.floor((l-1)/4);}
function CHK(d,n){if(!n)return false;var f=d.getField(n);return f!=null&&f.value!=="Off"&&f.value!=="";}
function FMT(n){return n===null?"":(n>=0?"+":"")+n;}
function TOT(d,a,c,p){var m=MOD(d,a);if(m===null)return "";return FMT(m+(CHK(d,c)?PB(d):0)+(CHK(d,p)?PB(d):0));}
function CAST(d){var v=TR(d.getField("Atrib_conj").value);if(v.indexOf("Inteligencia")==0)return "INT";if(v.indexOf("Sabidur")==0)return "SAB";if(v.indexOf("Carisma")==0)return "CAR";return null;}
'''
w = PdfWriter(clone_from='/tmp/form.pdf')
for p in PdfReader('/tmp/ref.pdf').pages:
    w.add_page(p)

SCH_DATA = {}
for sp in SPELLS:
    key = f"{sp['n']} ({sp['e']})" if sp['l'] == 0 else f"Nv {sp['l']} · {sp['n']} ({sp['e']})"
    head = f"{sp['n'].upper()} ({sp['e']}) — {'Truco' if sp['l']==0 else 'Nivel '+str(sp['l'])} de {sp['sc'].lower()}{' (ritual)' if sp.get('ri') else ''}\n"
    head += f"Tiempo: {sp['t']} · Alcance: {sp['r']} · Componentes: {sp['c']} · Duración: {'Concentración, ' if sp.get('co') else ''}{sp['d']}\n"
    e = eff(sp)
    if e: head += 'Efecto: ' + e + '\n'
    head += 'Clases: ' + (', '.join(sp['cl']) or '—') + '\n\nDescripción (SRD, en inglés):\n'
    body = '\n'.join(x.replace('**', '') for x in sp['desc'])
    if sp['hl']: body += '\nA niveles superiores: ' + ' '.join(sp['hl'])
    if sp.get('m'): body += '\nMaterial: ' + sp['m']
    SCH_DATA[key] = head + body
CLS_DATA = {'Mecanista Rúnico':[8,['CON','INT'],'Inteligencia'],'Bárbaro':[12,['FUE','CON'],''],'Bardo':[8,['DES','CAR'],'Carisma'],'Brujo':[8,['SAB','CAR'],'Carisma'],
 'Clérigo':[8,['SAB','CAR'],'Sabiduría'],'Druida':[8,['INT','SAB'],'Sabiduría'],'Explorador':[10,['FUE','DES'],'Sabiduría'],'Guerrero':[10,['FUE','CON'],''],
 'Hechicero':[6,['CON','CAR'],'Carisma'],'Mago':[6,['INT','SAB'],'Inteligencia'],'Monje':[8,['FUE','DES'],''],'Paladín':[10,['SAB','CAR'],'Carisma'],'Pícaro':[8,['DES','INT'],'']}
RACE_SPD = {'Elfo de Ramaje':35,'Enano de las colinas':25,'Enano Bastión':25,'Enano de Hollín':25,'Mediano piesligeros':25,'Mediano de Raíz Dura':25,
 'Gnomo de Musgo':25,'Gnomo de las rocas':25,'Gnomo Piedrasombra':25,'Soplo Errante':35,'Corredor de Estepa':40,'Pezuña Festiva':35,'Rugientes del Llano':35}
DOCJS += 'var SP=' + json.dumps(SCH_DATA, ensure_ascii=True) + ';\n'
DOCJS += 'var CL=' + json.dumps(CLS_DATA, ensure_ascii=True) + ';\n'
TRA = json.load(open('traits.json', encoding='utf-8'))
DOCJS += 'var TXR=' + json.dumps(TRA['race'], ensure_ascii=True) + ';\nvar TXS=' + json.dumps(TRA['sub'], ensure_ascii=True) + ';\n'
DOCJS += 'var RS=' + json.dumps(RACE_SPD, ensure_ascii=True) + ';\n'
DOCJS += r'''
function TR(v){return String(v).replace(/^\s+|\s+$/g,"");}
function SHOW(d,v){v=TR(v);var t=SP[v];var s=v?(t?t:"(Conjuro escrito a mano: no hay descripcion guardada.)"):"";
 var f=d.getField("Desc_conj");if(f)f.value=s;var g=d.getField("Desc_conj2");if(g)g.value=s;}
function CLASE(d,v){var c=CL[TR(v)];var f=d.getField("Info_clase");if(!c){if(f)f.value="";return;}
 var A=["FUE","DES","CON","INT","SAB","CAR"];for(var i=0;i<A.length;i++){var b=d.getField("SV_"+A[i]+"_comp");if(b)b.checkThisBox(0,c[1].indexOf(A[i])>=0);}
 if(c[2])d.getField("Atrib_conj").value=c[2];
 var dg=d.getField("Dados_golpe");if(dg&&String(dg.value)===""){var l=Number(d.getField("Nivel").value)||1;dg.value=l+"d"+c[0];}
 if(f)f.value="Dado de golpe d"+c[0]+" · Salvaciones: "+c[1].join(" y ")+(c[2]?" · Conjuros con "+c[2]:"");}
function RAZA(d,v){v=TR(v);if(!v)return;var s=RS[v]||30;var f=d.getField("Velocidad");if(f)f.value=s;var t=TXR[v];var g=d.getField("Rasgos_raza");if(t&&g)g.value=t;}
function ROW(d,name){for(var i=1;i<=8;i++){var n=TR(d.getField("Ataque"+i+"_1").value);if(n===""||n===name)return i;}return 0;}
function PUT(d,i,a){if(!i)return;for(var j=0;j<4;j++)d.getField("Ataque"+i+"_"+(j+1)).value=a[j];}
function SUBCL(d,v){v=TR(v);var t=TXS[v];var f=d.getField("Rasgos_subclase");if(t&&f)f.value=t;
 if(v.indexOf("Acero de Ensueño")<0)return;
 var pb=PB(d),m=MOD(d,"DES"),lv=Number(d.getField("Nivel").value)||1;var die=lv>=17?"d12":lv>=11?"d10":lv>=5?"d8":"d6";
 var b=m===null?"Comp. + Des":FMT(pb+m),dm=m===null?" + Des":FMT(m);
 var n1="Cuchilla psíquica",n2="Cuchilla psíquica (acción adicional)";
 PUT(d,ROW(d,n1),[n1,b,"1d6"+dm+" psíquico","Sutil, arrojadiza 60 pies, desaparece al impactar"]);
 PUT(d,ROW(d,n2),[n2,b,"1d4"+dm+" psíquico","Después de atacar con la primera, mano libre"]);
 for(var i=1;i<=5;i++){var r=d.getField("Recurso"+i);var rv=TR(r.value);if(rv===""||rv.indexOf("psiónica")>=0){r.value="Dados de energía psiónica ("+die+")";d.getField("Recurso"+i+"_max").value=2*pb;d.getField("Recurso"+i+"_desc").value="Descanso largo";break;}}
}
'''
w.add_js(DOCJS)
byname = {}
for page in w.pages[:6]:
    for a in page.get('/Annots', []) or []:
        o = a.get_object()
        nm = o.get('/T')
        if nm is None: continue
        byname[str(nm)] = a
        if str(nm) in aligns: o[NameObject('/Q')] = NumberObject(aligns[str(nm)])
        if str(nm) in acts:
            d = o.get('/AA', DictionaryObject())
            for k, js in acts[str(nm)].items():
                d[NameObject(k)] = DictionaryObject({NameObject('/S'): NameObject('/JavaScript'), NameObject('/JS'): TextStringObject(js)})
            o[NameObject('/AA')] = d
        if str(nm) in calc:
            o[NameObject('/AA')] = DictionaryObject({NameObject('/C'): DictionaryObject({
                NameObject('/S'): NameObject('/JavaScript'), NameObject('/JS'): TextStringObject(calc[str(nm)])})})
af = w._root_object['/AcroForm']
af[NameObject('/NeedAppearances')] = __import__('pypdf').generic.BooleanObject(True)
af[NameObject('/CO')] = ArrayObject([byname[n].indirect_reference if hasattr(byname[n], 'indirect_reference') and byname[n].indirect_reference else byname[n] for n in order])
missing = [n for n in calc if n not in byname]
assert not missing, missing
w.add_metadata({'/Title': 'Hoja de Personaje D&D 5e'})
with open(OUT, 'wb') as f:
    w.write(f)
print('ok', len(w.pages), 'páginas;', len(byname), 'campos;', len(calc), 'calculados')

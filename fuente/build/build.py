import json,os,sys
# rutas: por defecto las de siempre; en el repositorio se usan MESA_WEB / MESA_OUT y ../fb
B=os.path.dirname(os.path.abspath(__file__));os.chdir(B)
F=os.environ.get('MESA_FB',os.path.normpath(os.path.join(B,'..','fb')))
WEB=os.environ.get('MESA_WEB','/home/claude/web')
OUT=os.environ.get('MESA_OUT','/home/claude/hoja-dnd/index.html')
s=open('template.html').read()
s=s.replace('/*__MK__*/',open('mk.js').read()+'\n'+open('mk2.js').read()).replace('/*__VIS__*/',open('vis.js').read()).replace('/*__SALA__*/',open('sala.js').read()).replace('/*__CMB__*/',open('combat.js').read()).replace('/*__XTR__*/',open('extra.js').read()).replace('/*__RX__*/',open('rules.js').read()+'\n'+open('rules_b.js').read()+'\n'+open('rules_c.js').read()+'\n'+open('rules_d.js').read()+'\n'+open('rules_e.js').read()+'\n'+open('rules_f.js').read()+'\n'+open('rules_g.js').read()+'\n'+open('rules_h.js').read()+'\n'+open('rules_i.js').read()+'\n'+open('rules_j.js').read()+'\n'+open('rules_k.js').read()+'\n'+open('rules_l.js').read()+'\n'+open('rules_m.js').read()+'\n'+open('rules_n.js').read()+'\n'+open('rules_o.js').read()+'\n'+open('rules_p.js').read()+'\n'+open('rules_q.js').read()+'\n'+open('rules_s.js').read()+'\n'+open('rules_r.js').read()+'\n'+open('rules_t.js').read()+'\n'+open('rules_u.js').read()+'\n'+open('rules_v.js').read()+'\n'+open('rules_w.js').read()+'\n'+open('rules_x.js').read()+'\n'+open('rules_y.js').read()+'\n'+open('rules_z.js').read()+'\n'+open('rules_z2.js').read()+'\n'+open('rules_z3.js').read()+'\n'+open('rules_z4.js').read()+'\n'+open('rules_z5.js').read()+'\n'+open('rules_z6.js').read()+'\n'+open('rules_z7.js').read()+'\n'+open('rules_z8.js').read()+'\n'+open('rules_z9.js').read()+'\n'+open('rules_z10.js').read()+'\n'+open('rules_z11.js').read()+'\n'+open('rules_z12.js').read()+'\n'+open('rules_z13.js').read()+'\n'+open('rules_z14.js').read()+'\n'+open('rules_z15.js').read()+'\n'+open('rules_z16.js').read()+'\n'+open('rules_z17.js').read()+'\n'+open('rules_z18.js').read()+'\n'+open('rules_z19.js').read()+'\n'+open('rules_z20.js').read()+'\n'+open('rules_z21.js').read()+'\n'+open('rules_z22.js').read()+'\n'+open('rules_z23.js').read()+'\n'+open('rules_z24.js').read()+'\n'+open('rules_z25.js').read()+'\n'+open('rules_z26.js').read()+'\n'+open('rules_z27.js').read()+'\n'+open('rules_z28.js').read()+'\n'+open('rules_z29.js').read()+'\n'+open('rules_z30.js').read()+'\n'+open('rules_z31.js').read()+'\n'+open('rules_z32.js').read()+'\n'+open('rules_z33.js').read()+'\n'+open('rules_z34.js').read()+'\n'+open('rules_z35.js').read()+'\n'+open('rules_z36.js').read()+'\n'+open('rules_z37.js').read()+'\n'+open('rules_z38.js').read())
for a,f in [('/*__SPELLS__*/[]','spells.json'),('/*__TRAITS__*/{race:{},sub:{}}','traits.json'),('/*__MONSTERS__*/[]','monsters.json')]:
    assert s.count(a)==1,a; s=s.replace(a,open(f).read())
open(OUT,'w').write(s); print(len(s))
# versión web (GitHub Pages + Firebase)
import hashlib
V=hashlib.md5(open(F+'/host.min.js','rb').read()+s.encode()+open('sw_tpl.js','rb').read()).hexdigest()[:8]
cfg='null'
if os.path.exists(F+'/config.json'): cfg=json.dumps(json.load(open(F+'/config.json')))
h=open('web_head.html').read().replace('/*__FBCFG__*/null',cfg).replace('__V__',V)
assert s.count('<head>')==1
w=s.replace('<head>','<head>\n'+h,1)
os.makedirs(WEB,exist_ok=True)
open(WEB+'/index.html','w').write(w)
import shutil; shutil.copy(F+'/host.min.js',WEB+'/host.min.js'); shutil.copy(F+'/login.min.js',WEB+'/login.min.js')
open(WEB+'/login.html','w').write(open(F+'/login_tpl.html').read().replace('/*__FBCFG__*/null',cfg).replace('__V__',V))
shutil.copy(F+'/firestore.rules',WEB+'/firestore.rules')
open(WEB+'/.nojekyll','w').write('')
open(WEB+'/sw.js','w').write(open('sw_tpl.js').read().replace('__V__',V))
print('web',len(w),'cfg' if cfg!='null' else 'SIN CONFIG')
shutil.copy(B+'/privacidad.html',WEB+'/privacidad.html')
shutil.copy(B+'/terminos.html',WEB+'/terminos.html')
shutil.copy(B+'/data/objmag.json',WEB+'/objmag.json')
shutil.copy(B+'/data/textos_es.json',WEB+'/textos_es.json')
shutil.copytree(B+'/data/libs',WEB+'/libs',dirs_exist_ok=True)

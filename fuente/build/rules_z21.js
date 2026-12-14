/* ===== Revisión de hechizos en el mapa (dic 2026): que cada conjuro tire lo que dice su descripción.
   - Columna flamígera: 4d6 fuego + 4d6 radiante, cilindro de 10 pies de radio (antes 40), y al subir de nivel ya no queda en 0.
   - Tormenta de hielo: 2d8 contundente + 4d6 frío. Lluvia de meteoritos: 20d6 fuego + 20d6 contundente.
   - Daño que faltaba al subir de nivel: Asesino fantasmal, Desintegrar, Muro de fuego, Esfera congelante.
   - Dormir: no hace daño. Marca el área y el botón 🎲 tira los PG que duerme (5d8, +2d8 por nivel extra).
   - Calentar metal: el daño es automático (la salvación solo decide si suelta el objeto).
   - Hoja de fuego: ataque de conjuro cuerpo a cuerpo, y en niveles impares (3, 5, 7, 9) ya no vuelve a 3d6. Hoja de fuego, Castigo marcador y Crear llama ya no piden un área alrededor tuyo (era la luz).
   - Rociada prismática: mitad de daño si supera la salvación.
   - Patrón hipnótico: se puede marcar su cubo de 30 pies en el mapa.
   - Daño de dos tipos: cada mitad se compara con la resistencia que le toca. */
const Z21_FIX={
  'flame-strike':{r:'60 pies (cilindro de 10 pies de radio y 40 de alto)',dt:'fuego y radiante',ds:{5:'4d6 + 4d6',6:'5d6 + 4d6',7:'6d6 + 4d6',8:'7d6 + 4d6',9:'8d6 + 4d6'}},
  'ice-storm':{dt:'contundente y frío',ds:{4:'2d8 + 4d6',5:'3d8 + 4d6',6:'4d8 + 4d6',7:'5d8 + 4d6',8:'6d8 + 4d6',9:'7d8 + 4d6'}},
  'meteor-swarm':{dt:'fuego y contundente',ds:{9:'20d6 + 20d6'}},
  'phantasmal-killer':{ds:{4:'4d10',5:'5d10',6:'6d10',7:'7d10',8:'8d10',9:'9d10'}},
  'disintegrate':{ds:{6:'10d6 + 40',7:'13d6 + 40',8:'16d6 + 40',9:'19d6 + 40'}},
  'wall-of-fire':{ds:{4:'5d8',5:'6d8',6:'7d8',7:'8d8',8:'9d8',9:'10d8'}},
  'freezing-sphere':{ds:{6:'10d6',7:'11d6',8:'12d6',9:'13d6'}},
  'sleep':{ds:null,dx:[['PG que hace dormir','5d8']]},
  'heat-metal':{sv:null,ss:null},
  'flame-blade':{at:'cuerpo a cuerpo',ds:{2:'3d6',3:'3d6',4:'4d6',5:'4d6',6:'5d6',7:'5d6',8:'6d6',9:'6d6'}},
  'prismatic-spray':{ss:'mitad de daño si la supera'},
  'hypnotic-pattern':{r:'120 pies (cubo de 30 pies)'}};
const Z21_NOAREA={'flame-blade':1,'branding-smite':1,'produce-flame':1};
try{Object.keys(Z21_FIX).forEach(i=>{const s=SPI[i];if(!s)return;const f=Z21_FIX[i];Object.keys(f).forEach(k=>{if(f[k]===null)delete s[k];else s[k]=f[k]})})}catch(e){console.warn(e)}
/* sin área alrededor tuyo para los que solo dan luz */
{const _za=zPkArea;zPkArea=function(ctx){try{const x=ctx&&ctx.x;if(x&&!x.custom&&Z21_NOAREA[x.i])return null}catch(e){}return _za.apply(this,arguments)}}
/* daño de dos tipos ("fuego y radiante"): mitad y mitad, cada parte con su resistencia */
{const _ra=rxAdj;rxAdj=function(v,dt,mg,def){const p=String(dt||'').split(/\s+y\s+/);if(p.length!==2||!(+v))return _ra.apply(this,arguments);
  const a=Math.ceil(+v/2),b=Math.floor(+v/2);const x=_ra(a,p[0],mg,def),y=_ra(b,p[1],mg,def);return{v:x.v+y.v,n:[x.n,y.n].filter(Boolean).join(', ')}}}
/* Dormir: el dado de PG sube 2d8 por cada nivel de espacio arriba del 1 */
document.addEventListener('click',e=>{try{const b=e.target.closest&&e.target.closest('[data-spdx]');if(!b||!S)return;const[i,k]=String(b.dataset.spdx).split(':').map(Number);const x=(S.spells||[])[i];
  if(!x||x.custom||x.i!=='sleep'||k!==0)return;e.preventDefault();e.stopImmediatePropagation();const L=Math.max(1,+slotLvlOf(i)||1);const o=rollFormula((5+2*(L-1))+'d8');
  show('Dormir'+(L>1?' nv'+L:'')+' · PG que hace dormir',o.t,o.txt)}catch(er){console.warn(er)}},true);

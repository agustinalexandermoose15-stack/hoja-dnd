/* rules_z15: ✨ objetos equipados que se ven en el mapa (piedras ioun girando, coronas, capas, botas, armas mágicas…), medio transparentes y sin tapar la cara */
const ZBF_DT={fuego:'#ff8a3d',fr:'#8fd8ff',hielo:'#8fd8ff',rel:'#b9b0ff',rayo:'#b9b0ff',elec:'#b9b0ff',acid:'#9cff5a',necr:'#9a6bff',radi:'#ffe27a',vene:'#7dff8a',psiq:'#ff7ad9',true:'#c6c6ff',fuer:'#d0a8ff'};
function zbfDtCol(s){s=norm(String(s||''));for(const k in ZBF_DT)if(s.includes(k))return ZBF_DT[k];return ''}
function zbfIounCol(n){n=norm(n);return /absor/.test(n)?'#d9c8ff':/agil|destreza/.test(n)?'#ff6b6b':/fuerza/.test(n)?'#7fb0ff':/intelig|intelecto/.test(n)?'#ff9de0':/sabid|perspic/.test(n)?'#66e0ff':/carism|lider/.test(n)?'#ffb36b':/proteccion|protec/.test(n)?'#ff8fa8':/regener/.test(n)?'#ffffff':/sustent|sustento/.test(n)?'#c9ffb0':/conciencia|alerta/.test(n)?'#7a5cff':/reserva/.test(n)?'#c08bff':'#b8d8ff'}
function zbfOff(){try{return localStorage.getItem('zbfOff')==='1'}catch(e){return false}}
function zbfList(c){const out=[];if(!c||!Array.isArray(c.inv)||zbfOff())return out;const has=k=>out.some(o=>o.k===k);
  c.inv.forEach(it=>{if(!it||!it.eq)return;let on=true;try{on=zeqOn(it)}catch(e){}if(!on)return;let h=null;try{h=zeqData(it)}catch(e){}
    const n=norm(String(it.name||'')+' '+((h&&h.name)||''));const ty=h&&h.ty||'';const mag=!!(h&&(h.magic||+h.mb>0||+h.ab>0||+h.acB>0||h.at||h.spl||(h.rar&&!/^com/.test(norm(h.rar)))));
    const dc=zbfDtCol((h&&h.dt)||'')||zbfDtCol(n);
    if(/ioun/.test(n)){out.push({k:'ioun',c:zbfIounCol(n)});return}
    if(/corona|diadema|tiara|aureola|crown|circlet/.test(n)){if(!has('crown'))out.push({k:'crown',c:dc||'#ffd86b'});return}
    if(/yelmo|casco|helm/.test(n)){if(!has('helm'))out.push({k:'helm',c:dc||'#dfe8ff'});return}
    if(/\bcapa\b|manto|cloak/.test(n)){if(!has('cloak'))out.push({k:'cloak',c:dc||'#8fb8ff'});return}
    if(/botas|zapat|sandalia|boots|slippers/.test(n)){if(!has('feet'))out.push({k:'feet',c:dc||'#9fffe0'});return}
    if(/guante|guantelete|brazal|gauntlet|bracer/.test(n)){if(!has('hands'))out.push({k:'hands',c:dc||'#ffe9a8'});return}
    if(ty==='anillo'||/anillo|\bring\b/.test(n)){if(!has('ring'))out.push({k:'ring',c:dc||'#ffe27a'});return}
    if(/amuleto|collar|medall|broche|talism|periapto|colgante|amulet|brooch|necklace|scarab|escarabajo/.test(n)){if(!has('amulet'))out.push({k:'amulet',c:dc||'#7affc8'});return}
    if(ty==='arma'&&(mag||dc)){if(!has('weapon'))out.push({k:'weapon',c:dc||'#ffd86b'});return}
    if(ty==='escudo'&&mag){if(!has('shield'))out.push({k:'shield',c:dc||'#a8d0ff'});return}
    if(/^(baston|vara|varita)$/.test(ty)&&mag){if(!has('staff'))out.push({k:'staff',c:dc||'#c9a6ff'});return}
    if((ty==='armadura'&&mag)||(ty==='maravilloso')||(mag&&!ty)){if(!has('aura'))out.push({k:'aura',c:dc||'#b8e0ff'})}});
  const io=out.filter(o=>o.k==='ioun');if(io.length>4)out.splice(out.indexOf(io[4]),io.length-4);return out}
function zbfHtml(L){const crown=`<svg viewBox="0 0 64 34"><path d="M4 30 L8 8 L20 20 L32 3 L44 20 L56 8 L60 30 Z" fill="currentColor" fill-opacity=".35" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><circle cx="32" cy="3.5" r="3" fill="currentColor"/><circle cx="8" cy="8" r="2.4" fill="currentColor"/><circle cx="56" cy="8" r="2.4" fill="currentColor"/></svg>`;
  const io=L.filter(o=>o.k==='ioun');let h='';
  if(io.length){const D=2.4;h+=`<span class="zbfIo">${io.map((o,i)=>{const dl=-(i*2*D/io.length);return`<span class="o" style="animation-delay:${dl}s"><i style="--c:${o.c};animation-delay:${dl-D/2}s"></i></span>`}).join('')}</span>`}
  L.forEach(o=>{const s=`style="--c:${o.c}"`;
    if(o.k==='crown')h+=`<span class="zbfCr" ${s}>${crown}</span>`;
    else if(o.k==='helm')h+=`<span class="zbfHm" ${s}></span>`;
    else if(o.k==='cloak')h+=`<span class="zbfCl" ${s}></span>`;
    else if(o.k==='feet')h+=`<span class="zbfFt" ${s}></span>`;
    else if(o.k==='hands')h+=`<span class="zbfHd" ${s}><b>✦</b><b>✦</b></span>`;
    else if(o.k==='ring')h+=`<span class="zbfRg" ${s}>✦</span>`;
    else if(o.k==='amulet')h+=`<span class="zbfAm" ${s}></span>`;
    else if(o.k==='weapon')h+=`<span class="zbfWp" ${s}></span>`;
    else if(o.k==='shield')h+=`<span class="zbfSh" ${s}></span>`;
    else if(o.k==='staff')h+=`<span class="zbfSt" ${s}></span>`;
    else if(o.k==='aura')h+=`<span class="zbfAu" ${s}></span>`});
  return h}
function zbfDraw(){document.querySelectorAll('#mapTokens .tok').forEach(el=>{const t=el._t;const c=t&&t.t==='c'?t.c:null;const L=c?zbfList(c):[];const sig=L.map(o=>o.k+o.c).join(',');
  let w=el.querySelector(':scope>.zbf');if(!sig){if(w)w.remove();return}if(w&&w.dataset.s===sig)return;
  if(!w){w=document.createElement('span');w.className='zbf';el.appendChild(w)}w.dataset.s=sig;w.innerHTML=zbfHtml(L)})}
{const _rt=renderTokens;renderTokens=function(){const r=_rt.apply(this,arguments);try{zbfDraw()}catch(e){}return r}}
(function(){const st=document.createElement('style');st.textContent=`
.tok>.zbf{position:absolute;left:0;top:0;width:100%;aspect-ratio:1/1;pointer-events:none;z-index:3}
.zbf>span{position:absolute;pointer-events:none;color:var(--c)}
.zbfIo{left:0;top:-12%;width:100%;height:0}
.tok.kfig .zbfIo{top:-40%}
.zbfIo>.o{position:absolute;left:0;top:0;width:100%;height:0;animation:zbfOx 2.4s ease-in-out infinite alternate}
.zbfIo>.o>i{position:absolute;left:50%;top:0;width:12%;aspect-ratio:1/1;margin:-6% 0 0 -6%;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff 0,var(--c) 45%,transparent 74%);box-shadow:0 0 8px var(--c);animation:zbfOy 2.4s ease-in-out infinite alternate}
@keyframes zbfOx{from{transform:translateX(-40%)}to{transform:translateX(40%)}}
@keyframes zbfOy{from{transform:translateY(-55%) scale(.78);opacity:.38}to{transform:translateY(55%) scale(1.08);opacity:.85}}
.zbfCr{left:50%;top:-30%;width:44%;transform:translateX(-50%);opacity:.6;filter:drop-shadow(0 0 4px var(--c));animation:zbfFloat 3s ease-in-out infinite}
.tok.kfig .zbfCr{top:-52%}
.zbfCr svg{display:block;width:100%;height:auto}
.zbfHm{left:50%;top:-10%;width:60%;height:16%;transform:translateX(-50%);border-radius:50%;border:2px solid var(--c);opacity:.5;box-shadow:0 0 8px var(--c);animation:zbfFloat 3.4s ease-in-out infinite}
.tok.kfig .zbfHm{top:-34%}
.zbfCl{inset:-9% -12%;border-radius:50%;opacity:.45;background:radial-gradient(ellipse at 50% 55%,transparent 58%,var(--c) 66%,transparent 76%);animation:zbfPulse 3.8s ease-in-out infinite;z-index:-1}
.zbfFt{left:14%;width:72%;top:94%;height:18%;border-radius:50%;background:radial-gradient(ellipse,var(--c) 0,transparent 68%);opacity:.5;animation:zbfPulse 2.6s ease-in-out infinite}
.tok.kfig .zbfFt{top:92%}
.zbfHd{inset:0}.zbfHd b{position:absolute;top:52%;font-size:.8em;text-shadow:0 0 6px var(--c);opacity:.7;animation:zbfTw 1.9s ease-in-out infinite}.zbfHd b:first-child{left:-16%}.zbfHd b:last-child{right:-16%;animation-delay:.9s}
.zbfRg{right:-12%;top:58%;font-size:.75em;text-shadow:0 0 6px var(--c);opacity:.75;animation:zbfTw 2.3s ease-in-out infinite}
.zbfAm{left:-8%;top:66%;width:13%;height:13%;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:radial-gradient(circle at 40% 40%,#fff 0,var(--c) 55%);opacity:.6;box-shadow:0 0 7px var(--c);animation:zbfTw 2.8s ease-in-out infinite}
.zbfWp{right:-15%;top:16%;width:14%;height:66%;border-radius:50%;background:radial-gradient(ellipse,var(--c) 0,transparent 70%);opacity:.55;animation:zbfFlick 1.3s ease-in-out infinite}
.zbfSh{left:-14%;top:14%;width:18%;height:72%;border-radius:50%;border-left:3px solid var(--c);opacity:.55;box-shadow:-4px 0 10px -4px var(--c);animation:zbfPulse 3s ease-in-out infinite}
.zbfSt{right:-10%;top:-6%;width:12%;height:12%;border-radius:50%;background:radial-gradient(circle,#fff 0,var(--c) 50%,transparent 75%);opacity:.65;animation:zbfTw 2s ease-in-out infinite}
.zbfAu{inset:-7%;border-radius:50%;border:2px dashed var(--c);opacity:.35;animation:zbfSpin2 14s linear infinite;z-index:-1}
@keyframes zbfSpin{to{transform:rotate(360deg)}}
@keyframes zbfSpin2{to{transform:rotate(360deg)}}
@keyframes zbfFloat{0%,100%{translate:0 0}50%{translate:0 -6%}}
@keyframes zbfPulse{0%,100%{opacity:.3}50%{opacity:.6}}
@keyframes zbfTw{0%,100%{opacity:.35;scale:.85}50%{opacity:.85;scale:1.1}}
@keyframes zbfFlick{0%,100%{opacity:.35}40%{opacity:.65}70%{opacity:.45}}
@media (prefers-reduced-motion:reduce){.zbf *{animation:none!important}}
#mapStage.night .zbf{filter:brightness(1.15)}`;document.head.appendChild(st)})();
/* 3D: piedras que giran, corona y un aura en el piso */
function zbfTop(o){const now=performance.now();if(o._bfT&&now-o._bfT<1200)return o._bfTop;o._bfT=now;let top=o.FH||1.5;
  try{const src=o.st||(o.mdl&&o.mdl.isObject3D?o.mdl:null);if(src&&THREE.Box3){const b=new THREE.Box3().setFromObject(src);if(isFinite(b.max.y)&&b.max.y>.2)top=b.max.y-(o.g.position.y||0)}}catch(e){}
  o._bfTop=Math.round(top*20)/20;return o._bfTop}
function zbf3(){if(!Z3.on||!Z3.T||!Z3.toks)return;const T=THREE;const now=performance.now()/1000;
  Object.values(Z3.toks).forEach(o=>{const t=o.t;const c=t&&t.t==='c'?t.c:null;const L=c?zbfList(c):[];const top=L.length?zbfTop(o):0;const sig=L.map(x=>x.k+x.c).join(',')+'|'+top+'|'+o.sz;
    if(o.bfS!==sig){if(o.bf){o.g.remove(o.bf);o.bf.traverse(m=>{try{m.geometry&&m.geometry.dispose();m.material&&m.material.dispose()}catch(e){}})}o.bf=null;o.bfS=sig;o.bfI=[];
      if(L.length){const g=new T.Group();const FH=top||o.FH||1.5,sz=o.sz||1;const io=L.filter(x=>x.k==='ioun');
        io.forEach((x,i)=>{const m=new T.Mesh(new T.SphereGeometry(Math.max(.045,sz*.055),12,10),new T.MeshBasicMaterial({color:x.c,transparent:true,opacity:.75,depthWrite:false}));m.userData.a=i/io.length*Math.PI*2;g.add(m);o.bfI.push(m)});
        const cr=L.find(x=>x.k==='crown'||x.k==='helm');if(cr){const r=new T.Mesh(new T.RingGeometry(sz*.13,sz*.17,28),new T.MeshBasicMaterial({color:cr.c,transparent:true,opacity:.55,side:T.DoubleSide,depthWrite:false}));r.rotation.x=-Math.PI/2;r.position.y=FH+.06;g.add(r);
          if(cr.k==='crown')for(let i=0;i<5;i++){const a=i/5*Math.PI*2;const p=new T.Mesh(new T.ConeGeometry(sz*.03,sz*.09,6),new T.MeshBasicMaterial({color:cr.c,transparent:true,opacity:.6,depthWrite:false}));p.position.set(Math.cos(a)*sz*.15,FH+.1,Math.sin(a)*sz*.15);g.add(p)}g.userData.cr=r}
        const rest=L.filter(x=>x.k!=='ioun'&&x.k!=='crown'&&x.k!=='helm');rest.slice(0,3).forEach((x,i)=>{const R=sz*(.47+i*.06);const m=new T.Mesh(new T.RingGeometry(R,R+sz*.035,40),new T.MeshBasicMaterial({color:x.c,transparent:true,opacity:.35,side:T.DoubleSide,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.04+i*.004;m.userData.p=i;g.add(m);(o.bfP=o.bfP||[]).push(m)});
        o.g.add(g);o.bf=g}}
    if(o.bf){const FH=o._bfTop||o.FH||1.5,sz=o.sz||1,R=Math.max(.32,sz*.32);(o.bfI||[]).forEach(m=>{const a=m.userData.a+now*1.15;m.position.set(Math.cos(a)*R,FH+.12+Math.sin(a*2)*.03,Math.sin(a)*R)});
      o.bf.children.forEach(m=>{if(m.userData.p!=null)m.material.opacity=.22+.16*Math.sin(now*2+m.userData.p)})}})}
{const _zl=z3Loop;z3Loop=function(){try{if(Z3.on&&Z3.T)zbf3()}catch(e){}return _zl.apply(this,arguments)}}

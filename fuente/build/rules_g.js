/* =================== rules_g: tema de la hoja a partir del personaje (su imagen y sus colores) =================== */
const RG={pal:{},key:'',busy:{}};
(function(){const css=`#rgBg{position:fixed;inset:-40px;z-index:0;pointer-events:none;background-size:cover;background-position:center 20%;filter:blur(26px) saturate(1.15);opacity:0;transition:opacity .8s}
#rgBg.on{opacity:.2}@media (prefers-color-scheme:light){#rgBg.on{opacity:.16}}
.rgSw{display:flex;gap:6px;flex-wrap:wrap;margin:4px 0 8px}.rgSw i{width:30px;height:30px;border-radius:8px;border:2px solid #0004;cursor:pointer}.rgSw input{width:44px;height:30px;padding:0;border:0;background:none}.rgSw i.on{outline:3px solid var(--acc);outline-offset:1px}
.rgRow{display:flex;gap:8px;align-items:center;margin:6px 0}.rgRow select,.rgRow input[type=color]{flex:1;min-height:34px}`;const s=document.createElement('style');s.textContent=css;document.head.appendChild(s)})();
function rgHex(c){return'#'+c.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('')}
function rgMix(c,t,k){return c.map((v,i)=>v+(t[i]-v)*k)}
/* colores principales de la imagen del personaje: los más vivos y repetidos */
function rgPalette(src){if(!okImg(src))return Promise.resolve(null);const k=src.length+':'+src.slice(-40);if(RG.pal[k])return Promise.resolve(RG.pal[k]);if(RG.busy[k])return RG.busy[k];
  RG.busy[k]=new Promise(res=>{const im=new Image();im.onload=()=>{try{const W=48,H=Math.max(1,Math.round(48*im.height/im.width));const cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');x.drawImage(im,0,0,W,H);
      const d=x.getImageData(0,0,W,H).data;const B={};for(let i=0;i<d.length;i+=4){const r=d[i],g=d[i+1],b=d[i+2];const mx=Math.max(r,g,b),mn=Math.min(r,g,b);const sat=mx?(mx-mn)/mx:0;const l=(mx+mn)/2;
        if(l<42||l>240)continue;let h=0;if(mx!==mn){if(mx===r)h=((g-b)/(mx-mn))%6;else if(mx===g)h=(b-r)/(mx-mn)+2;else h=(r-g)/(mx-mn)+4}h=Math.round(((h*60+360)%360)/24);
        const kk=sat<.18?'n':h;const o=B[kk]||(B[kk]={w:0,r:0,g:0,b:0});const w=sat<.18?.35:(.4+sat*1.6);o.w+=w;o.r+=r*w;o.g+=g*w;o.b+=b*w}
      const L=Object.entries(B).map(([kk,o])=>({n:kk==='n',w:o.w,c:[o.r/o.w,o.g/o.w,o.b/o.w]})).sort((a,b)=>b.w-a.w);const viv=L.filter(o=>!o.n);
      const pal=(viv.length?viv:L).slice(0,4).map(o=>o.c);RG.pal[k]=pal;res(pal)}catch(e){res(null)}};im.onerror=()=>res(null);im.src=src});return RG.busy[k]}
function rgOpts(c){const o=Object.assign({k:'',acc:'auto',bg:1,fx:'pal'},(c&&c.th)||{});return o}
/* el tema base: el que eligió el jugador, o el de su clase/subclase */
const _rgThemeFor=themeFor;themeFor=function(c){const r=_rgThemeFor(c);try{const o=rgOpts(c);if(o.k&&THEMES[o.k])return Object.assign({},r,{tk:o.k,th:THEMES[o.k]});if(o.k==='none')return Object.assign({},r,{tk:null,th:null})}catch(e){}return r};
const _rgApply=applyTheme;applyTheme=function(){const k0=curThemeKey;const r0=_rgApply.apply(this,arguments);if(curThemeKey!==k0)RG.key='';try{rgPersonal()}catch(e){}return r0};
async function rgPersonal(){if(!S)return;const c=S;const o=rgOpts(c);const {th,ra}=themeFor(c);const pal=o.acc==='auto'||o.fx==='pal'||o.bg?await rgPalette(c.portrait):null;if(S!==c)return;
  const key=JSON.stringify([o,(c.portrait||'').length,th&&th.name,ra&&ra.label,FX_ON,!!pal]);if(key===RG.key)return;RG.key=key;const root=document.documentElement.style;
  /* color principal: el elegido, o el más vivo de la imagen; ajustado para que se lea bien sobre el fondo del tema */
  let acc=null;if(o.acc&&o.acc!=='auto'&&/^#[0-9a-f]{6}$/i.test(o.acc))acc=[1,3,5].map(i=>parseInt(o.acc.slice(i,i+2),16));else if(pal&&pal[0])acc=pal[0];
  if(acc){const bg=th?th.p.bg:getComputedStyle(document.documentElement).getPropertyValue('--bg').trim()||'#17130f';const dark=(()=>{const m=bg.match(/^#([0-9a-f]{6})$/i);if(!m)return true;const v=[0,2,4].map(i=>parseInt(m[1].slice(i,i+2),16));return .299*v[0]+.587*v[1]+.114*v[2]<128})();
    const l=.299*acc[0]+.587*acc[1]+.114*acc[2];let a=acc;if(dark&&l<120)a=rgMix(acc,[255,255,255],Math.min(.6,(120-l)/180));if(!dark&&l>140)a=rgMix(acc,[0,0,0],Math.min(.55,(l-140)/200));
    root.setProperty('--acc',rgHex(a));root.setProperty('--acc2',rgHex(rgMix(a,dark?[255,255,255]:[0,0,0],.18)))}
  /* la imagen del personaje de fondo, muy difuminada */
  let bgEl=$('rgBg');if(!bgEl){bgEl=document.createElement('div');bgEl.id='rgBg';document.body.insertBefore(bgEl,document.body.firstChild)}
  const showBg=!!(o.bg&&okImg(c.portrait));bgEl.classList.toggle('on',showBg);bgEl.style.backgroundImage=showBg?'url("'+c.portrait+'")':'none';
  /* partículas: las del tema, con los colores del personaje, o ninguna */
  if(!FX_ON||o.fx==='none'){FX.start([]);return}let list=[...(th?th.fx:[]),...(ra?ra.fx:[])];
  if(o.fx==='pal'&&pal&&pal.length){const cols=pal.map(p=>rgHex(rgMix(p,[255,255,255],.25)));list=list.map(([k,n,cl])=>[k,n,cl&&cl.length?cols:cl]);if(!list.length)list=[['spark',12,cols]]}
  FX.start(list)}
/* botón 🎨 en la barra del tema */
const _rgApply2=applyTheme;applyTheme=function(){const r0=_rgApply2.apply(this,arguments);try{const bar=$('themeBar');if(bar&&!bar.querySelector('#rgBtn')&&!VIEW){const b=document.createElement('button');b.className='ghost';b.id='rgBtn';b.type='button';b.textContent='🎨 Mi estilo';b.onclick=rgEdit;bar.appendChild(b)}
    const o=rgOpts(S);const sp=bar&&bar.querySelector('span');if(sp&&(o.k||o.acc!=='auto')&&!sp.querySelector('.rgTag'))sp.insertAdjacentHTML('beforeend',' <span class="rgTag">· a tu gusto</span>')}catch(e){}return r0};
async function rgEdit(){if(VIEW||!S)return;const o=rgOpts(S);const pal=await rgPalette(S.portrait);const auto=_rgThemeFor(S);
  const sw=(pal||[]).map(p=>rgHex(p));const cur=o.acc&&o.acc!=='auto'?o.acc:'';
  const b=xModal('🎨 El estilo de '+esc(S.name||'tu personaje'),`
    <div class="rgRow"><label style="flex:1">Ambiente<select id="rgK"><option value="">Según tu clase${auto.th?' ('+esc(auto.th.name)+')':''}</option>${Object.entries(THEMES).map(([k,t])=>`<option value="${k}"${o.k===k?' selected':''}>${t.icon} ${esc(t.name)}</option>`).join('')}<option value="none"${o.k==='none'?' selected':''}>Sin ambiente (simple)</option></select></label></div>
    <p style="margin:8px 0 2px"><b>Color principal</b></p>
    <div class="rgSw"><i data-c="auto" class="${!cur?'on':''}" title="Automático" style="background:conic-gradient(${sw.length?sw.join(','):'#888,#bbb'})"></i>${sw.map(h=>`<i data-c="${h}" class="${cur===h?'on':''}" style="background:${h}"></i>`).join('')}<input type="color" id="rgC" value="${cur||sw[0]||'#d08a4f'}" title="Otro color"></div>
    ${okImg(S.portrait)?'':'<p class="muted" style="font-size:.85em">💡 Si le ponés una imagen a tu personaje (arriba, en “Imagen”), los colores y el fondo salen de ella.</p>'}
    <label class="rgRow"><input type="checkbox" id="rgBgC"${o.bg?' checked':''}> Usar la imagen de mi personaje de fondo (difuminada)</label>
    <div class="rgRow"><label style="flex:1">Partículas<select id="rgFx"><option value="pal"${o.fx==='pal'?' selected':''}>Las del ambiente, con mis colores</option><option value="theme"${o.fx==='theme'?' selected':''}>Las del ambiente, colores originales</option><option value="none"${o.fx==='none'?' selected':''}>Sin partículas</option></select></label></div>
    <div class="cab"><button type="button" data-v="reset">Volver a lo automático</button><button class="go" type="button" id="rgOk">Guardar</button></div>`,{});
  let acc=cur||'auto';const mark=()=>b.querySelectorAll('[data-c]').forEach(i=>i.classList.toggle('on',i.dataset.c===acc));
  const prev=()=>{S.th={k:$('rgK').value,acc,bg:$('rgBgC').checked?1:0,fx:$('rgFx').value};curThemeKey=null;RG.key='';applyTheme()};
  b.querySelectorAll('[data-c]').forEach(i=>i.onclick=()=>{acc=i.dataset.c;mark();prev()});$('rgC').oninput=e=>{acc=e.target.value;mark();prev()};
  ['rgK','rgBgC','rgFx'].forEach(id=>$(id).onchange=prev);
  b.querySelector('[data-v=reset]').onclick=()=>{delete S.th;curThemeKey=null;RG.key='';applyTheme();save();xClose();toast('🎨 Volvió al estilo automático')};
  $('rgOk').onclick=()=>{prev();save();xClose();toast('🎨 Estilo guardado para '+(S.name||'tu personaje'))}}

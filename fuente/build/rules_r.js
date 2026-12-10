/* ===== 💥 Efectos 2.0: sonidos, reacción de las fichas, áreas, humo, pilares, habilidades ===== */
const FX2={ls:[],cur:null,last:{}};
/* ---------- sonidos sintetizados (usan el volumen y el "Escuchar en este aparato" del sonido ambiente) ---------- */
function fx2Ctx(){try{if(!XS.snd.on)return null;const c=xCtx();if(c&&c.state==='suspended')c.resume();return c&&XS.snd.master?c:null}catch(e){return null}}
function fx2Env(c,g,t0,a,d,v){g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(Math.max(.0002,v),t0+a);g.gain.exponentialRampToValueAtTime(.0001,t0+a+d)}
function fx2Noise(c,dur){const n=Math.ceil(c.sampleRate*dur),b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;const s=c.createBufferSource();s.buffer=b;return s}
function fx2N(c,{dur=.2,type='bandpass',f0=800,f1=800,q=1,v=.3,a=.005,at=0}){const t0=c.currentTime+at;const s=fx2Noise(c,dur+.05),f=c.createBiquadFilter(),g=c.createGain();f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f0,t0);f.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t0+dur);
  fx2Env(c,g,t0,a,dur,v);s.connect(f);f.connect(g);g.connect(XS.snd.master);s.start(t0);s.stop(t0+dur+.05)}
function fx2T(c,{w='sine',f0=440,f1=440,dur=.2,v=.2,a=.005,at=0,vib=0}){const t0=c.currentTime+at;const o=c.createOscillator(),g=c.createGain();o.type=w;o.frequency.setValueAtTime(f0,t0);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t0+dur);
  if(vib){const l=c.createOscillator(),lg=c.createGain();l.frequency.value=vib;lg.gain.value=f0*.08;l.connect(lg);lg.connect(o.frequency);l.start(t0);l.stop(t0+dur+.05)}
  fx2Env(c,g,t0,a,dur,v);o.connect(g);g.connect(XS.snd.master);o.start(t0);o.stop(t0+dur+.05)}
function fx2Snd(k){const now=Date.now();if(FX2.last[k]&&now-FX2.last[k]<90)return;FX2.last[k]=now;const c=fx2Ctx();if(!c)return;try{({
  swoosh:()=>fx2N(c,{dur:.2,f0:500,f1:2600,q:2.5,v:.25}),
  slash:()=>{fx2N(c,{dur:.07,type:'highpass',f0:1800,f1:1200,v:.35});fx2T(c,{w:'triangle',f0:190,f1:80,dur:.12,v:.35})},
  stab:()=>{fx2N(c,{dur:.05,f0:2400,f1:1600,q:3,v:.3});fx2T(c,{f0:300,f1:120,dur:.09,v:.3})},
  blunt:()=>{fx2N(c,{dur:.16,type:'lowpass',f0:500,f1:120,v:.5});fx2T(c,{f0:130,f1:45,dur:.22,v:.6})},
  bow:()=>{fx2T(c,{w:'triangle',f0:240,f1:170,dur:.14,v:.25});fx2N(c,{dur:.06,f0:1500,f1:3000,q:2,v:.12})},
  thunk:()=>{fx2T(c,{f0:170,f1:60,dur:.11,v:.45});fx2N(c,{dur:.04,type:'lowpass',f0:900,f1:300,v:.3})},
  miss:()=>fx2N(c,{dur:.14,f0:1800,f1:500,q:4,v:.12}),
  crit:()=>{fx2T(c,{w:'square',f0:660,f1:660,dur:.09,v:.12});fx2T(c,{w:'square',f0:990,f1:990,dur:.16,v:.12,at:.08});fx2T(c,{f0:110,f1:40,dur:.3,v:.5})},
  fire:()=>{fx2N(c,{dur:.55,type:'lowpass',f0:250,f1:1600,v:.45,a:.04});fx2T(c,{f0:70,f1:35,dur:.6,v:.5})},
  cold:()=>{for(let i=0;i<6;i++)fx2T(c,{f0:2000+Math.random()*2500,f1:1800+Math.random()*2000,dur:.12,v:.08,at:i*.04});fx2N(c,{dur:.25,type:'highpass',f0:4000,f1:6000,v:.12})},
  light:()=>{fx2N(c,{dur:.35,type:'highpass',f0:2500,f1:1200,v:.4});fx2T(c,{w:'sawtooth',f0:120,f1:60,dur:.3,v:.15})},
  thunder:()=>{fx2N(c,{dur:1.1,type:'lowpass',f0:400,f1:60,v:.7,a:.02});fx2T(c,{f0:55,f1:30,dur:1,v:.5})},
  acid:()=>fx2N(c,{dur:.5,f0:3200,f1:2200,q:1.5,v:.18,a:.03}),poison:()=>fx2N(c,{dur:.5,f0:1200,f1:600,q:1,v:.18,a:.05}),
  necro:()=>{fx2T(c,{w:'sawtooth',f0:95,f1:48,dur:.8,v:.12,a:.08});fx2T(c,{f0:190,f1:90,dur:.7,v:.12,vib:6})},
  radiant:()=>[523,659,784,1047].forEach((f,i)=>fx2T(c,{f0:f,f1:f,dur:.7,v:.07,at:i*.05,a:.03})),
  psychic:()=>{fx2T(c,{f0:620,f1:380,dur:.55,v:.14,vib:9});fx2T(c,{f0:930,f1:520,dur:.5,v:.06,vib:13,at:.05})},
  force:()=>{fx2T(c,{f0:380,f1:1300,dur:.18,v:.14});fx2T(c,{f0:1300,f1:1300,dur:.22,v:.08,at:.15})},arcane:()=>{fx2T(c,{f0:380,f1:1300,dur:.18,v:.14});fx2T(c,{f0:1300,f1:1300,dur:.22,v:.08,at:.15})},
  heal:()=>[523,659,784,1047].forEach((f,i)=>fx2T(c,{w:'triangle',f0:f,f1:f,dur:.3,v:.1,at:i*.08})),
  roar:()=>{fx2T(c,{w:'sawtooth',f0:110,f1:70,dur:.6,v:.18,vib:18,a:.05});fx2N(c,{dur:.5,type:'lowpass',f0:600,f1:200,v:.25,a:.05})},
  notes:()=>[659,784,988].forEach((f,i)=>fx2T(c,{w:'triangle',f0:f,f1:f,dur:.22,v:.1,at:i*.12})),
  shadow:()=>{fx2N(c,{dur:.18,f0:400,f1:2000,q:3,v:.2});fx2T(c,{f0:160,f1:70,dur:.25,v:.3})}
 }[k]||(()=>0))()}catch(e){}}
/* ---------- reacción de la ficha que recibe ---------- */
function fx2TokEl(g){if(!g)return null;const want=g.t+':'+(g.key||'')+':'+g.id;return[...document.querySelectorAll('#mapTokens .tok')].find(e=>e._t&&tkey(e._t)===want)||null}
function fx2React(g,cls,ms){setTimeout(()=>{const el=fx2TokEl(g);if(!el)return;el.classList.remove('fxHurt','fxCritH','fxHealed','fxDodge');void el.offsetWidth;el.classList.add(cls);clearTimeout(el._fx2);el._fx2=setTimeout(()=>el.classList.remove(cls),900)},ms||0)}
/* ---------- dibujo extra ---------- */
function fx2Cell(){try{const st=$('mapStage');const g=cmbGrid();return st.clientWidth/Math.max(1,g.gw||20)}catch(e){return 40}}
function fx2AreaR(sp){const s=String((sp&&sp.r)||'');const m=s.match(/(esfera|radio|cilindro|cubo|cono|emanaci[oó]n|l[ií]nea)[^0-9]*(\d+)\s*(pies|m\b|metros)/i);if(!m)return 0;let ft=+m[2];if(/^m/.test(m[3]))ft=ft/0.3;
  if(/cono|l[ií]nea|cubo/i.test(m[1]))ft=ft/2;return Math.min(12,ft/5)*fx2Cell()}
function fx2Add(o){o.t=-(o.d||0);FX2.ls.push(o);wfxStart()}
function fx2Smoke(p,n,col){for(let i=0;i<n;i++)fx2Add({k:'smoke',x:p.x+sfxR(-p.r,p.r)*.6,y:p.y+sfxR(-p.r,p.r)*.4,vx:sfxR(-.3,.3),vy:-sfxR(.3,1),s:sfxR(p.r*.3,p.r*.7),life:sfxR(50,85),d:sfxR(0,12),c:col||'60,60,60'})}
function fx2Draw(cx){if(!FX2.ls.length)return;const{W,H}=(()=>{const st=$('mapStage');return{W:st.clientWidth,H:st.clientHeight}})();
  FX2.ls=FX2.ls.filter(o=>{o.t++;if(o.t<0)return true;const k=o.t/o.life;if(k>=1)return false;cx.save();
    if(o.k==='decal'){cx.globalCompositeOperation='source-over';cx.globalAlpha=(k<.1?k*10:1)*(1-k)*.55;const g=cx.createRadialGradient(o.x,o.y,0,o.x,o.y,o.r);g.addColorStop(0,o.c);g.addColorStop(.7,o.c);g.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=g;cx.beginPath();cx.arc(o.x,o.y,o.r,0,7);cx.fill()}
    else if(o.k==='area'){cx.globalCompositeOperation='lighter';const e=1-Math.pow(1-Math.min(1,k*3),3);const r=o.r*e;cx.globalAlpha=(1-k)*.5;const g=cx.createRadialGradient(o.x,o.y,r*.1,o.x,o.y,Math.max(1,r));g.addColorStop(0,o.c[2]);g.addColorStop(.6,o.c[1]);g.addColorStop(1,o.c[0]);cx.fillStyle=g;cx.beginPath();cx.arc(o.x,o.y,Math.max(1,r),0,7);cx.fill();
      cx.globalAlpha=(1-k)*.9;cx.strokeStyle=o.c[0];cx.lineWidth=3;cx.setLineDash([10,6]);cx.lineDashOffset=-o.t*1.5;cx.beginPath();cx.arc(o.x,o.y,Math.max(1,r),0,7);cx.stroke()}
    else if(o.k==='flash'){cx.globalCompositeOperation='lighter';cx.globalAlpha=(1-k)*o.a;cx.fillStyle=o.c;cx.fillRect(0,0,W,H)}
    else if(o.k==='smoke'){cx.globalCompositeOperation='source-over';o.x+=o.vx;o.y+=o.vy;o.vy*=.985;const s=o.s*(1+k*1.6);cx.globalAlpha=(k<.15?k/.15:1)*(1-k)*.45;const g=cx.createRadialGradient(o.x,o.y,0,o.x,o.y,s);g.addColorStop(0,`rgba(${o.c},.9)`);g.addColorStop(1,`rgba(${o.c},0)`);cx.fillStyle=g;cx.beginPath();cx.arc(o.x,o.y,s,0,7);cx.fill()}
    else if(o.k==='pillar'){cx.globalCompositeOperation='lighter';const w=o.w*(k<.2?k/.2:1)*(1-k*.5);cx.globalAlpha=(k<.15?k/.15:1)*(1-k);const g=cx.createLinearGradient(o.x-w,0,o.x+w,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,o.c);g.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=g;cx.fillRect(o.x-w,0,w*2,o.y+o.w*.3);
      cx.globalAlpha*=.8;const g2=cx.createRadialGradient(o.x,o.y,0,o.x,o.y,o.w*1.6);g2.addColorStop(0,'#fff');g2.addColorStop(.4,o.c);g2.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=g2;cx.beginPath();cx.arc(o.x,o.y,o.w*1.6,0,7);cx.fill()}
    else if(o.k==='tendril'){cx.globalCompositeOperation='source-over';cx.globalAlpha=(1-k)*.85;cx.strokeStyle=o.c;cx.lineWidth=o.w*(1-k*.6);cx.lineCap='round';cx.beginPath();const L=o.L*Math.min(1,k*2.2);for(let i=0;i<=14;i++){const q=i/14;const x=o.x+Math.sin(q*5+o.ph+o.t*.12)*o.amp*q+o.dx*q*L,y=o.y-q*L;i?cx.lineTo(x,y):cx.moveTo(x,y)}cx.stroke()}
    else if(o.k==='xslash'){cx.globalCompositeOperation=o.dark?'source-over':'lighter';const e=Math.min(1,k*3);cx.globalAlpha=(1-k);cx.lineCap='round';[[o.w+5,o.c2],[o.w,o.c]].forEach(([w,c])=>{cx.strokeStyle=c;cx.lineWidth=w;
      [[-1,-1,1,1],[1,-1,-1,1]].forEach(([a,b,cc,dd],j)=>{const ee=Math.max(0,Math.min(1,e*2-j*.6));if(!ee)return;cx.beginPath();cx.moveTo(o.x+a*o.r,o.y+b*o.r);cx.lineTo(o.x+a*o.r+(cc-a)*o.r*ee,o.y+b*o.r+(dd-b)*o.r*ee);cx.stroke()})})}
    else if(o.k==='glyph'){cx.globalCompositeOperation='source-over';o.y+=o.vy;o.x+=Math.sin(o.t*.15+o.ph)*.6;cx.globalAlpha=(1-k);cx.font=`700 ${o.s}px system-ui,serif`;cx.textAlign='center';cx.lineWidth=3;cx.strokeStyle='rgba(0,0,0,.5)';cx.strokeText(o.g,o.x,o.y);cx.fillStyle=o.c;cx.fillText(o.g,o.x,o.y)}
    else if(o.k==='aura'){cx.globalCompositeOperation='lighter';const pul=(Math.sin(o.t*.35)+1)/2;cx.globalAlpha=(1-k)*(.35+pul*.35);const r=o.r*(1.05+pul*.25);const g=cx.createRadialGradient(o.x,o.y,o.r*.5,o.x,o.y,r*1.5);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.6,o.c);g.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=g;cx.beginPath();cx.arc(o.x,o.y,r*1.5,0,7);cx.fill()}
    else if(o.k==='speed'){cx.globalCompositeOperation='lighter';cx.globalAlpha=(1-k)*.8;cx.strokeStyle=o.c;cx.lineWidth=2;for(let i=0;i<8;i++){const a=i/8*6.28+o.ph;const r0=o.r*(1.2+k*1.5),r1=r0+o.r*.6;cx.beginPath();cx.moveTo(o.x+Math.cos(a)*r0,o.y+Math.sin(a)*r0);cx.lineTo(o.x+Math.cos(a)*r1,o.y+Math.sin(a)*r1);cx.stroke()}}
    cx.restore();return true})}
{const _wd=wfxDraw;wfxDraw=function(cx){try{fx2Draw(cx)}catch(e){}return _wd.apply(this,arguments)};const _n=WFX.n.bind(WFX);WFX.n=()=>_n()+FX2.ls.length}
/* ---------- extras por tipo de hechizo al impactar ---------- */
const FX2_DEC={fire:'rgba(40,20,10,.9)',cold:'rgba(190,235,255,.8)',acid:'rgba(80,170,30,.8)',poison:'rgba(70,120,30,.8)',necro:'rgba(40,10,60,.9)',radiant:'rgba(255,230,140,.7)',light:'rgba(200,220,255,.6)',thunder:'rgba(180,190,220,.5)',psychic:'rgba(220,100,200,.5)'};
{const _sb=sfxBurst;sfxBurst=function(ty,p,big,delay){const r=_sb.apply(this,arguments);try{const C=SFX_C[ty]||SFX_C.arcane;const d=delay||0;const cur=FX2.cur&&Date.now()-FX2.cur.at<4000?FX2.cur:null;
  setTimeout(()=>fx2Snd(ty),d*16);
  const ar=big&&cur?fx2AreaR(cur.sp):0;if(ar>p.r*1.2)fx2Add({k:'area',x:p.x,y:p.y,r:ar,c:C,life:48,d});
  if(FX2_DEC[ty])fx2Add({k:'decal',x:p.x,y:p.y,r:Math.max(p.r*1.3,ar*.8||0),c:FX2_DEC[ty],life:big?260:170,d});
  if(big&&/fire|light|thunder|radiant/.test(ty))fx2Add({k:'flash',c:C[ty==='fire'?1:2],a:ty==='thunder'||ty==='light'?.35:.22,life:10,d});
  if(ty==='fire'){fx2Smoke(p,big?14:7);for(let i=0;i<(big?30:14);i++){const a=sfxR(0,6.28),v=sfxR(.5,2.5);SFX.ps.push({x:p.x,y:p.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1.2,g:.03,life:sfxR(40,80),t:-d,c:'#ffb347',s:sfxR(1,2.2),shape:'dot'})}}
  if(ty==='necro')for(let i=0;i<7;i++)fx2Add({k:'tendril',x:p.x+sfxR(-p.r,p.r)*.7,y:p.y+p.r*.4,L:p.r*sfxR(1.6,2.8),amp:p.r*.35,ph:sfxR(0,6),dx:sfxR(-.3,.3),w:sfxR(3,6),c:i%2?'#2a0d3d':'#6b2fa3',life:sfxR(45,65),d:d+i*2});
  if(ty==='radiant')fx2Add({k:'pillar',x:p.x,y:p.y,w:p.r*(big?1.4:.9),c:'rgba(255,236,160,.9)',life:46,d});
  if(ty==='heal'){fx2Add({k:'pillar',x:p.x,y:p.y,w:p.r*.7,c:'rgba(120,255,170,.7)',life:40,d});for(let i=0;i<4;i++)fx2Add({k:'glyph',g:'✚',x:p.x+sfxR(-p.r,p.r),y:p.y,vy:-sfxR(.6,1.2),s:14,c:'#7dffb0',ph:sfxR(0,6),life:55,d:d+i*5})}
  if(ty==='psychic')for(let i=0;i<3;i++)SFX.rings.push({x:p.x,y:p.y,r0:p.r*.3,r1:p.r*(2+i*.6),t:-(d+i*7),life:30,c:i%2?'#ff6bd5':'#c07bff',w:3});
  if(ty==='poison'||ty==='acid')fx2Smoke(p,big?12:6,ty==='acid'?'110,200,40':'90,150,50');
  if(ty==='cold')for(let i=0;i<10;i++){const a=i/10*6.28;SFX.ps.push({x:p.x,y:p.y,vx:Math.cos(a)*3,vy:Math.sin(a)*3,g:0,life:22,t:-d,c:'#e8f8ff',s:3,shape:'shard'})}
 }catch(e){}return r}}
/* ---------- habilidades (sin ser hechizos) ---------- */
const FX2_AB=[[/ataque furtivo/i,'sneak'],[/cuchilla[s]? ps[ií]quica|soulknife|filo ps[ií]quico/i,'psyblade'],[/golpe divino|castigo divino|smite/i,'smite'],[/\bfuria\b/i,'rage'],
 [/segundo aliento|imposici[oó]n de manos/i,'selfheal'],[/inspiraci[oó]n/i,'inspire'],[/acci[oó]n s[uú]bita|acci[oó]n astuta/i,'surge'],[/r[aá]faga de golpes|\bki\b/i,'ki'],[/forma salvaje/i,'wild'],[/canalizar divinidad/i,'channel']];
function fx2Ability(kind,ps,src){const all=ps.length?ps:(src?[src]:[]);if(!all.length)return;
  all.forEach((p,i)=>{const d=i*6;
    if(kind==='sneak'){fx2Add({k:'xslash',x:p.x,y:p.y,r:p.r*1.1,w:5,c:'#b48cff',c2:'rgba(20,0,40,.85)',dark:true,life:26,d});fx2Smoke(p,6,'30,10,50');fx2Snd('shadow')}
    else if(kind==='psyblade'){fx2Add({k:'xslash',x:p.x,y:p.y,r:p.r*1.1,w:5,c:'#ffd0f4',c2:'#ff6bd5',life:24,d});for(let j=0;j<2;j++)SFX.rings.push({x:p.x,y:p.y,r0:p.r*.3,r1:p.r*(1.8+j*.5),t:-(d+j*6),life:26,c:j?'#c07bff':'#ff6bd5',w:3});fx2Snd('psychic')}
    else if(kind==='smite'){fx2Add({k:'pillar',x:p.x,y:p.y,w:p.r*1.1,c:'rgba(255,236,160,.95)',life:44,d});fx2Add({k:'flash',c:'#fff3c0',a:.18,life:8,d});SFX.rings.push({x:p.x,y:p.y,r0:p.r*.3,r1:p.r*2.6,t:-d,life:28,c:'#ffe27a',w:5,rays:true});fx2Snd('radiant')}
    else if(kind==='rage'){fx2Add({k:'aura',x:p.x,y:p.y,r:p.r,c:'rgba(255,40,20,.8)',life:90,d});fx2Snd('roar')}
    else if(kind==='selfheal'){sfxBurst('heal',p,false,d)}
    else if(kind==='inspire'){for(let j=0;j<6;j++)fx2Add({k:'glyph',g:j%2?'♪':'♫',x:p.x+sfxR(-p.r,p.r),y:p.y,vy:-sfxR(.5,1.1),s:16,c:'#ffd54a',ph:sfxR(0,6),life:70,d:d+j*6});fx2Snd('notes')}
    else if(kind==='surge'){fx2Add({k:'speed',x:p.x,y:p.y,r:p.r,c:'#ffe9a0',ph:sfxR(0,1),life:22,d});fx2Snd('swoosh')}
    else if(kind==='ki'){for(let j=0;j<3;j++)SFX.rings.push({x:p.x+sfxR(-p.r,p.r)*.5,y:p.y+sfxR(-p.r,p.r)*.5,r0:2,r1:p.r*.9,t:-(d+j*5),life:14,c:'#8fd3ff',w:4});fx2Snd('blunt')}
    else if(kind==='wild'){for(let j=0;j<16;j++){const a=j/16*6.28;fx2Add({k:'glyph',g:'🍃',x:p.x+Math.cos(a)*p.r,y:p.y+Math.sin(a)*p.r,vy:-.4,s:13,c:'#7fd36a',ph:a,life:50,d:d+j})}fx2Snd('roar')}
    else if(kind==='channel'){SFX.rings.push({x:p.x,y:p.y,r0:p.r*.5,r1:p.r*5,t:-d,life:40,c:'#ffe27a',w:6,rays:true});fx2Add({k:'flash',c:'#fff6c8',a:.2,life:10,d});fx2Snd('radiant')}});
  wfxStart()}
/* ---------- engancharse a cada tirada ---------- */
{const _so=sfxOnRoll;sfxOnRoll=function(d){const r=_so.apply(this,arguments);try{if(!MESA.db)return r;if(!MAP.open){fx2Sheet(d);return r}const sp=sfxSpell(d);if(sp)FX2.cur={sp,at:Date.now()};
  if(!wfxSrc(d)&&!(Array.isArray(d.g)?d.g:[]).some(x=>wfxTok(x))){fx2Sheet(d);return r}
  const txt=String((d.l||'')+' '+(d.m||''));const g=Array.isArray(d.g)?d.g:[];const src=wfxSrc(d);
  /* proyectil mágico: tres dardos */
  if(sp&&/^proyectil m[aá]gico/i.test(sp.n)&&src){const tg=g.map(wfxTok).filter(Boolean);setTimeout(()=>{(tg.length?tg:[]).forEach((p,i)=>{for(let j=1;j<3;j++){const dist=Math.hypot(p.x-src.x,p.y-src.y);SFX.orbs.push({a:{x:src.x+sfxR(-8,8),y:src.y+sfxR(-8,8)},b:p,t:-(i*6+j*7),life:Math.max(12,Math.min(34,dist/14)),c:SFX_C.force,ty:'force',big:false,done:false})}});wfxStart()},900)}
  /* habilidades */
  if(!sp&&d.k!=='atk'){const ab=FX2_AB.find(([re])=>re.test(txt));if(ab){const tg=g.map(wfxTok).filter(Boolean);const self=/rage|selfheal|surge|wild|channel/.test(ab[1]);setTimeout(()=>fx2Ability(ab[1],self?[]:tg,src),d.k==='dmg'?380:120)}}
  /* reacción de las fichas */
  if(d.k==='atk'&&!sp){const kind=wfxKind(d.l);const ranged=/arrow|sling|throw/.test(kind);if(ranged)fx2Snd(kind==='arrow'?'bow':'swoosh');else fx2Snd('swoosh');
    g.forEach((x,i)=>{const h=Array.isArray(d.h)?d.h[i]:null;const res=h?h.r:'';const ms=(ranged?430:150)+i*130;
      setTimeout(()=>fx2Snd(res==='miss'?'miss':res==='crit'?'crit':ranged?'thunk':kind==='blunt'?'blunt':kind==='stab'?'stab':'slash'),ms);
      fx2React(x,res==='miss'?'fxDodge':res==='crit'?'fxCritH':'fxHurt',ms);
      if(/ps[ií]quic/i.test(d.l||'')&&res!=='miss'){const p=wfxTok(x);if(p)setTimeout(()=>fx2Ability('psyblade',[p],null),ms)}})}
  if(!sp&&!g.length&&(d.k==='atk'||d.k==='dmg')&&src){setTimeout(()=>{fx2Add({k:'xslash',x:src.x+src.r*1.2,y:src.y,r:src.r*.9,w:4,c:'#fff',c2:'#ff9a5a',life:20});fx2Snd(d.k==='atk'?'swoosh':'slash')},200)}
  if((d.k==='dmg'||d.k==='heal')&&+d.t>0){const ms=sp?1500:350;g.forEach((x,i)=>fx2React(x,d.k==='heal'?'fxHealed':d.cr?'fxCritH':'fxHurt',ms+i*80))}
 }catch(e){}return r}}
(function(){const st=document.createElement('style');st.textContent=`
#mapTokens .tok.fxHurt{animation:fx2Hurt .45s ease}#mapTokens .tok.fxCritH{animation:fx2Crit .6s ease}
#mapTokens .tok.fxHealed{animation:fx2Heal .9s ease}#mapTokens .tok.fxDodge{animation:fx2Dodge .45s ease}
@keyframes fx2Hurt{0%{filter:none}15%{filter:brightness(1.8) sepia(1) saturate(6) hue-rotate(-30deg);translate:-5px 0}35%{translate:5px 0}55%{translate:-3px 0;filter:brightness(1.3) sepia(1) saturate(4) hue-rotate(-30deg)}100%{filter:none;translate:0 0}}
@keyframes fx2Crit{0%{filter:none;scale:1}12%{filter:brightness(2.2) sepia(1) saturate(7) hue-rotate(-25deg);translate:-8px 2px;scale:1.12}30%{translate:8px -2px}48%{translate:-6px 1px;scale:1.05}66%{translate:4px 0}100%{filter:none;translate:0 0;scale:1}}
@keyframes fx2Heal{0%{filter:none}30%{filter:drop-shadow(0 0 10px #5fff9a) brightness(1.35)}100%{filter:none}}
@keyframes fx2Dodge{0%{translate:0 0}35%{translate:12px -4px;opacity:.75}100%{translate:0 0;opacity:1}}`;document.head.appendChild(st)})();

/* ---------- efectos en pantalla para quien NO está mirando el mapa (o no ve las fichas) ---------- */
const FX2_EM={fire:'🔥',cold:'❄️',light:'⚡',thunder:'💥',acid:'🧪',poison:'☠️',necro:'💀',radiant:'✨',psychic:'🌀',force:'🔮',arcane:'🔮',heal:'💚'};
const FX2_ABI={sneak:['🗡️','shadow',['#b48cff','#2a0d3d','#fff']],psyblade:['🌀','psychic',['#ff6bd5','#c07bff','#fff']],smite:['✨','radiant',['#ffe27a','#fff3b0','#fff']],rage:['🔥','roar',['#ff3b1f','#ff9a5a','#fff']],
 selfheal:['💚','heal',['#5fff9a','#c8ffe0','#fff']],inspire:['🎵','notes',['#ffd54a','#fff3b0','#fff']],surge:['💨','swoosh',['#ffe9a0','#fff','#ffd54a']],ki:['👊','blunt',['#8fd3ff','#dff3ff','#fff']],
 wild:['🍃','roar',['#7fd36a','#c9f2b5','#fff']],channel:['☀️','radiant',['#ffe27a','#fff6c8','#fff']]};
const FX2S={ps:[],raf:0,flash:null};
function fx2SheetCv(){let c=document.getElementById('fx2Ov');if(!c){c=document.createElement('canvas');c.id='fx2Ov';document.body.appendChild(c)}const W=innerWidth,H=innerHeight,dpr=Math.min(2,devicePixelRatio||1);
  if(c.width!==Math.round(W*dpr)||c.height!==Math.round(H*dpr)){c.width=Math.round(W*dpr);c.height=Math.round(H*dpr)}const cx=c.getContext('2d');cx.setTransform(dpr,0,0,dpr,0,0);return{c,cx,W,H}}
function fx2SheetLoop(){let o;try{o=fx2SheetCv()}catch(e){FX2S.raf=0;return}const{cx,W,H}=o;cx.clearRect(0,0,W,H);
  if(FX2S.flash){const f=FX2S.flash;f.t++;const k=f.t/f.life;if(k>=1)FX2S.flash=null;else{cx.save();const g=cx.createRadialGradient(W/2,H*.42,0,W/2,H*.42,Math.max(W,H)*.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.55,'rgba(0,0,0,0)');g.addColorStop(1,f.c);cx.globalAlpha=(k<.15?k/.15:1)*(1-k)*.55;cx.fillStyle=g;cx.fillRect(0,0,W,H);
    cx.globalCompositeOperation='lighter';cx.globalAlpha=(1-k)*.5;const g2=cx.createRadialGradient(W/2,H*.42,0,W/2,H*.42,Math.min(W,H)*.45*(.4+k));g2.addColorStop(0,f.c2);g2.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=g2;cx.fillRect(0,0,W,H);cx.restore()}}
  cx.save();cx.globalCompositeOperation='lighter';FX2S.ps=FX2S.ps.filter(p=>{p.t++;if(p.t<0)return true;const k=p.t/p.life;if(k>=1)return false;p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.vx*=.98;cx.globalAlpha=1-k;
    if(p.e){cx.globalCompositeOperation='source-over';cx.font=`${p.s}px system-ui`;cx.textAlign='center';cx.fillText(p.e,p.x,p.y);cx.globalCompositeOperation='lighter'}else{cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,p.s*(1-k*.5),0,7);cx.fill()}return true});cx.restore();
  if(FX2S.ps.length||FX2S.flash)FX2S.raf=requestAnimationFrame(fx2SheetLoop);else{FX2S.raf=0;cx.clearRect(0,0,W,H)}}
function fx2SheetPlay(C,em,n,cap,crit){const W=innerWidth,H=innerHeight,x=W/2,y=H*.42;FX2S.flash={t:0,life:crit?50:38,c:C[0],c2:C[1]};
  for(let i=0;i<n;i++){const a=Math.random()*6.28,v=sfxR(2,crit?11:7);FX2S.ps.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:.08,life:sfxR(30,60),t:-Math.floor(Math.random()*6),c:C[i%3],s:sfxR(2,5)})}
  for(let i=0;i<(crit?10:6);i++){const a=Math.random()*6.28,v=sfxR(1.5,5);FX2S.ps.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-2,g:.09,life:sfxR(45,70),t:-i*2,e:em,s:sfxR(22,38)})}
  let cp=document.getElementById('fx2Cap');if(!cp){cp=document.createElement('div');cp.id='fx2Cap';document.body.appendChild(cp)}cp.innerHTML=cap;cp.style.borderColor=C[0];cp.classList.remove('on');void cp.offsetWidth;cp.classList.add('on');clearTimeout(cp._t);cp._t=setTimeout(()=>cp.classList.remove('on'),2600);
  if(!FX2S.raf)FX2S.raf=requestAnimationFrame(fx2SheetLoop)}
function fx2Sheet(d){try{if(!d||document.hidden)return;const who=esc(d.c||d.p||'Alguien');const lbl=String(d.l||'').replace(/\s*\((ataque|daño|crítico)\)\s*$/i,'');const tn=esc((Array.isArray(d.g)?d.g:[]).map(x=>x.n).filter(Boolean).join(', '));
  const sp=sfxSpell(d);const txt=String((d.l||'')+' '+(d.m||''));
  if(sp){const ty=d.k==='heal'?'heal':sfxType(d,sp);const C=SFX_C[ty]||SFX_C.arcane;fx2Snd(ty);
    fx2SheetPlay(C,FX2_EM[ty]||'🔮',70,`<b>${who}</b> lanza ${FX2_EM[ty]||'🔮'} <b>${esc(sp.n)}</b>${tn?' → '+tn:''}${+d.t>0&&d.k!=='atk'?` <span class="n">${d.k==='heal'?'+':'−'}${+d.t}</span>`:''}`,false);return}
  const ab=FX2_AB.find(([re])=>re.test(txt));
  if(ab&&d.k!=='atk'){const[em,snd,C]=FX2_ABI[ab[1]];fx2Snd(snd);fx2SheetPlay(C,em,55,`<b>${who}</b> ${em} <b>${esc(lbl||ab[1])}</b>${tn?' → '+tn:''}${+d.t>0&&d.k!=='msg'?` <span class="n">${d.k==='heal'?'+':'−'}${+d.t}</span>`:''}`,false);return}
  if(d.k==='atk'){const hs=Array.isArray(d.h)?d.h:[];const crit=hs.some(h=>h.r==='crit'),miss=hs.length&&hs.every(h=>h.r==='miss');const kind=wfxKind(d.l);
    fx2Snd(crit?'crit':miss?'miss':/arrow/.test(kind)?'bow':kind==='blunt'?'blunt':'slash');
    const em=/arrow/.test(kind)?'🏹':kind==='blunt'?'🔨':/throw|sling/.test(kind)?'🎯':'⚔️';
    const res=hs.length?hs.map(h=>esc(h.n||'')+': '+(h.r==='crit'?'<span class="c">¡CRÍTICO!</span>':h.r==='hit'?'<span class="h">le pega</span>':h.r==='miss'?'<span class="m">falla</span>':'?')).join(' · '):(tn?'→ '+tn:'');
    fx2SheetPlay(crit?['#ffd54a','#fff3b0','#fff']:miss?['#9aa3ad','#d5dbe0','#fff']:['#ff4d3c','#ffb199','#fff'],em,crit?90:miss?20:45,`<b>${who}</b> ${em} ${esc(lbl)} <span class="t">${+d.t||''}</span><br>${res}`,crit);return}
  if((d.k==='dmg'||d.k==='heal')&&+d.t>0){const heal=d.k==='heal';fx2Snd(heal?'heal':d.cr?'crit':'blunt');
    fx2SheetPlay(heal?SFX_C.heal:d.cr?['#ffd54a','#fff3b0','#fff']:['#ff4d3c','#ffb199','#fff'],heal?'💚':'💥',heal?40:50,`<b>${who}</b> ${heal?'💚':'💥'} ${esc(lbl)}${tn?' → '+tn:''} <span class="n">${heal?'+':'−'}${+d.t}</span>`,!!d.cr)}
 }catch(e){}}
/* ---------- el celu no deja sonar nada hasta que tocás la pantalla: lo destrabamos al primer toque ---------- */
(function(){const un=()=>{try{if(XS.snd.on){const c=xCtx();if(c&&c.state==='suspended')c.resume()}}catch(e){}};['pointerdown','touchstart','keydown'].forEach(ev=>document.addEventListener(ev,un,{capture:true,passive:true}))})();
(function(){const st=document.createElement('style');st.textContent=`
#fx2Ov{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:9990}
#fx2Cap{position:fixed;left:50%;top:42%;transform:translate(-50%,-50%) scale(.6);opacity:0;pointer-events:none;z-index:9991;max-width:min(88vw,520px);text-align:center;
 background:rgba(20,14,10,.88);color:#fff;border:2px solid #ff4d3c;border-radius:16px;padding:12px 18px;font-size:1.05em;line-height:1.45;box-shadow:0 10px 40px rgba(0,0,0,.5);transition:opacity .25s,transform .35s cubic-bezier(.2,1.6,.4,1)}
#fx2Cap.on{opacity:1;transform:translate(-50%,-50%) scale(1)}
#fx2Cap .n{font-weight:800;font-size:1.25em;color:#ffcf6b}#fx2Cap .t{font-weight:800;color:#ffcf6b}#fx2Cap .c{color:#ffd54a;font-weight:800}#fx2Cap .h{color:#ff8a7a;font-weight:700}#fx2Cap .m{color:#b9c0c8}`;document.head.appendChild(st)})();

/* ---------- compañeros (creación de Chippy, etc.): piden objetivo y el efecto sale desde su ficha ---------- */
setTimeout(()=>{try{Object.assign(TGT_BTN,{cpak:'atk',cpdm:'dmg',cpcr:'dmg'})}catch(e){}},0);
{const _pr=postRoll;postRoll=function(o){try{if(o&&FX2.sf&&!o.sf)o.sf=FX2.sf}catch(e){}return _pr.apply(this,arguments)}}
{const _ws=wfxSrc;wfxSrc=function(d){if(d&&d.sf){const p=sfxTokXY(t=>t.t==='f'&&(t.f.name||'')===d.sf);if(p)return p}return _ws.apply(this,arguments)}}
/* "Creación de Chippy: Desgarro" no es el conjuro "Creación": lo que va antes de ": " es quién lo hace */
{const _ss=sfxSpell;sfxSpell=function(d){const l=String(d&&d.l||'');const i=l.indexOf(': ');if(i>0)return _ss(Object.assign({},d,{l:l.slice(i+2)}));return _ss.apply(this,arguments)}}
/* ---------- compañeros: la vida baja/sube aunque el master no la aplique, y se re-vinculan solos con su ficha ---------- */
function fx2CompLink(){try{if(!S||VIEW||!MAP.fichas||!MESA.uid||typeof cpL!=='function')return;let ch=false;
  const C=cpL();C.forEach(c=>{if(c.fid&&MAP.fichas[c.fid])return;const nm=kNorm(c.n||'');if(!nm)return;const free=([id,f])=>kNorm(f.name||'')===nm&&!C.some(o=>o!==c&&o.fid===id);
    const all=Object.entries(MAP.fichas).filter(free);const e=all.find(([id])=>String(id).startsWith('sm_'+MESA.uid+'_'))||(all.length===1?all[0]:null);
    if(e){c.fid=e[0];c.fhp=+e[1].hp;ch=true;if(!(+e[1].hpMax>0))cpSyncMap(c)}});if(ch){save();cpBuild()}}catch(e){}}
setInterval(fx2CompLink,4000);
{const _ap=applyRoll;applyRoll=function(id,d){const r=_ap.apply(this,arguments);try{if(!MESA.db||!MESA.uid||VIEW||!S||mapBoss()||typeof cpL!=='function')return r;
  if(!(d.k==='heal'||d.k==='dmg')||!(+d.t>0)||Date.now()-(+d.at||0)>3600e3)return r;
  const pre='sm_'+MESA.uid+'_';const comps=cpL();
  (d.g||[]).filter(t=>t.t==='f'&&String(t.id).startsWith(pre)&&!comps.some(c=>c.fid===t.id)).forEach(t=>setTimeout(()=>{try{const f=MAP.fichas[t.id];if(!f||!(+f.hpMax>0))return;const ap=Array.isArray(f.ap)?f.ap:[];if(ap.includes(id))return;
    const sgn=d.k==='heal'?1:-1,v=+d.t;const nh=Math.max(0,Math.min(+f.hpMax,(+f.hp||0)+sgn*v));setFicha(t.id,{hp:nh,ap:ap.concat(id).slice(-20)});
    toast(sgn<0?`💥 ${f.name||'Tu invocación'} recibió ${v} (${nh}/${+f.hpMax})`:`💚 ${f.name||'Tu invocación'} se curó ${v} (${nh}/${+f.hpMax})`)}catch(e){}},2500));
  comps.filter(c=>c.fid&&(d.g||[]).some(t=>t.t==='f'&&t.id===c.fid)).forEach(c=>setTimeout(()=>{try{const f=MAP.fichas[c.fid];if(!f)return;const ap=Array.isArray(f.ap)?f.ap:[];if(ap.includes(id))return;
    const sgn=d.k==='heal'?1:-1,v=+d.t;const mx=+c.hpMax||+f.hpMax||0;const base=isFinite(+f.hp)&&f.hp!==''&&f.hp!=null?+f.hp:(+c.hpCur||0);const nh=Math.max(0,Math.min(mx||9999,base+sgn*v));
    setFicha(c.fid,{hp:nh,hpMax:mx,ap:ap.concat(id).slice(-20)});c.hpCur=nh;c.fhp=nh;save();cpBuild();
    toast(sgn<0?`💥 ${c.n||'Tu compañero'} recibió ${v} (${nh}/${mx})`:`💚 ${c.n||'Tu compañero'} se curó ${v} (${nh}/${mx})`)}catch(e){}},2500))}catch(e){}return r}}
/* ---------- figuras de cuerpo entero: la flecha de "hacia dónde mira" va en la base (a los pies) y la figura no se inclina ---------- */
{const _rtk=renderTokens;renderTokens=function(){const r0=_rtk.apply(this,arguments);try{document.querySelectorAll('#mapTokens .tok.kfig').forEach(el=>{const t=el._t;if(!t)return;
  const im=el.querySelector('.tim');if(im&&/rotate/.test(im.style.transform||''))im.style.transform='';
  const d=el.querySelector(':scope>.kDir');if(d)d.style.transform=`scaleY(.38) rotate(${kRotOf(t)}deg)`})}catch(e){}return r0}}
(function(){const st=document.createElement('style');st.textContent=`.tok.kfig>.kDir{left:8%;width:84%;top:35%;z-index:2;transform-origin:50% 50%}
.tok.kfig>.kDir::before{top:-14px;border-left-width:10px;border-right-width:10px;border-bottom:16px solid #e7b53c}`;(document.body||document.head).appendChild(st)})();
/* ---------- la figura gira en 3D hacia donde mira: de frente, de costado (espejada) o de espaldas ---------- */
const KPOSE={};
function kPoseOf(rot){rot=((+rot||0)%360+360)%360;const back=rot>=315||rot<=45;const left=rot>180&&rot<360;return{back,left,rot}}
{const _rtp=renderTokens;renderTokens=function(){const r0=_rtp.apply(this,arguments);try{document.querySelectorAll('#mapTokens .tok.kfig').forEach(el=>{const t=el._t;if(!t)return;const im=el.querySelector('.tim');if(!im)return;
  const has=t.t==='f'?t.f&&t.f.rot!=null:t.p&&t.p.rot!=null;const k=tkey(t);
  if(!has){el.classList.remove('kBack');im.style.rotate='';delete KPOSE[k];return}
  const p=kPoseOf(kRotOf(t));const prev=KPOSE[k];
  let y=p.left?180:0;if(p.back&&p.rot===0&&prev)y=prev.y;/* mirando justo para atrás: se queda del lado que venía */
  const sig=y+'|'+p.back;
  if(im._kpY==null){const st=prev||{y,back:p.back};im.style.transition='none';im.style.rotate='y '+st.y+'deg';el.classList.toggle('kBack',st.back);void im.offsetWidth;im.style.transition=''}
  if(prev&&prev.sig!==sig&&prev.y===y){el.classList.remove('kTurn');void el.offsetWidth;el.classList.add('kTurn');clearTimeout(el._kT);el._kT=setTimeout(()=>el.classList.remove('kTurn'),500)}
  im.style.rotate='y '+y+'deg';im._kpY=y;el.classList.toggle('kBack',p.back);KPOSE[k]={y,back:p.back,sig}})}catch(e){}return r0}}
(function(){const st=document.createElement('style');st.textContent=`.tok.kfig{perspective:700px}
.tok.kfig .tim{transition:rotate .5s cubic-bezier(.4,.1,.3,1),filter .4s ease;backface-visibility:visible}
#mapStage .tok.kfig.kBack .tim{filter:brightness(.4) saturate(.5) contrast(1.15) drop-shadow(0 4px 3px rgba(0,0,0,.55)) drop-shadow(0 0 1px rgba(0,0,0,.7))}
.tok.kfig.kTurn .tim{animation:kSq .45s ease}@keyframes kSq{0%{scale:1 1}50%{scale:.45 1}100%{scale:1 1}}`;(document.body||document.head).appendChild(st)})();

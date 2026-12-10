/* ======= 🧍 Figura de cuerpo entero para los personajes (como los bichos) ======= */
const KFG={busy:false,fail:{}};
function kfgHash(s){s=String(s||'');let h=s.length;for(let i=0;i<s.length;i+=Math.max(1,Math.floor(s.length/400)))h=(h*31+s.charCodeAt(i))|0;return String(h)}
function kfgLoad(src){return new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=rej;im.src=src})}
async function kfgMake(src){const im=await kfgLoad(src);const M=300;const k=Math.min(1,M/Math.max(im.naturalWidth||im.width,im.naturalHeight||im.height));
  const W=Math.max(8,Math.round((im.naturalWidth||im.width)*k)),H=Math.max(8,Math.round((im.naturalHeight||im.height)*k));
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;const cx=cv.getContext('2d',{willReadFrequently:true});cx.drawImage(im,0,0,W,H);const D=cx.getImageData(0,0,W,H);const p=D.data;const N=W*H;
  const A=new Uint8Array(N);for(let i=0;i<N;i++)A[i]=p[i*4+3];
  /* borde: ¿ya viene transparente? */
  const bord=[];for(let x=0;x<W;x++){bord.push(x,(H-1)*W+x)}for(let y=1;y<H-1;y++){bord.push(y*W,y*W+W-1)}
  const trB=bord.filter(i=>A[i]<40).length/bord.length;let mask=new Uint8Array(N);/* 1 = fondo */
  if(trB>.3){for(let i=0;i<N;i++)mask[i]=A[i]<40?1:0}
  else{/* colores dominantes del borde */const bins={};bord.forEach(i=>{const q=(p[i*4]>>4)<<8|(p[i*4+1]>>4)<<4|(p[i*4+2]>>4);bins[q]=(bins[q]||0)+1});
    const top=Object.entries(bins).sort((a,b)=>b[1]-a[1]);let cov=0;const pal=[];for(const[q,n]of top){if(pal.length>=5||cov/bord.length>.9)break;const qq=+q;pal.push([((qq>>8)&15)*16+8,((qq>>4)&15)*16+8,(qq&15)*16+8]);cov+=n}
    if(cov/bord.length<.55)return kfgCard(im);
    const T=48*48;const near=i=>{const r=p[i*4],g=p[i*4+1],b=p[i*4+2];for(const c of pal){const d=(r-c[0])**2+(g-c[1])**2+(b-c[2])**2;if(d<T)return true}return false};
    const st=[];bord.forEach(i=>{if(!mask[i]&&near(i)){mask[i]=1;st.push(i)}});
    while(st.length){const i=st.pop();const x=i%W,y=(i/W)|0;const nb=[x>0?i-1:-1,x<W-1?i+1:-1,y>0?i-W:-1,y<H-1?i+W:-1];for(const j of nb){if(j<0||mask[j])continue;
      const d=(p[i*4]-p[j*4])**2+(p[i*4+1]-p[j*4+1])**2+(p[i*4+2]-p[j*4+2])**2;if(near(j)||d<18*18&&near(i)){mask[j]=1;st.push(j)}}}}
  let fg=0;for(let i=0;i<N;i++)if(!mask[i])fg++;const fr=fg/N;if(fr<.08||fr>.93)return kfgCard(im);
  /* sacar islas chicas de fondo que quedaron sueltas no hace falta; suavizar borde */
  let x0=W,y0=H,x1=0,y1=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(mask[i]){p[i*4+3]=0;continue}
    let e=0;if(x>0&&mask[i-1])e++;if(x<W-1&&mask[i+1])e++;if(y>0&&mask[i-W])e++;if(y<H-1&&mask[i+W])e++;if(e)p[i*4+3]=Math.min(p[i*4+3],e>=2?120:190);
    if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  cx.putImageData(D,0,0);const bw=x1-x0+1,bh=y1-y0+1;if(bw<6||bh<6)return kfgCard(im);
  const pad=6;const out=document.createElement('canvas');out.width=bw+pad*2;out.height=bh+pad*2;const o=out.getContext('2d');
  /* contorno: silueta blanca un poco más grande */
  const sil=document.createElement('canvas');sil.width=bw;sil.height=bh;const s=sil.getContext('2d');s.drawImage(cv,x0,y0,bw,bh,0,0,bw,bh);s.globalCompositeOperation='source-in';s.fillStyle='rgba(255,255,255,.92)';s.fillRect(0,0,bw,bh);
  for(let a=0;a<16;a++){const t=a/16*Math.PI*2;o.drawImage(sil,pad+Math.cos(t)*2.2,pad+Math.sin(t)*2.2)}
  try{o.filter='contrast(1.08) saturate(1.15)'}catch(e){}o.drawImage(cv,x0,y0,bw,bh,pad,pad,bw,bh);try{o.filter='none'}catch(e){}
  return{u:kfgUrl(out),m:'cut'}}
function kfgCard(im){/* fondo muy cargado: no se recorta, se muestra como carta de cuerpo entero */const M=280;const iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height;let sw=iw,sh=ih;if(sw/sh>.8)sw=Math.round(sh*.8);
  const k=Math.min(1,M/Math.max(sw,sh));const W=Math.round(sw*k),H=Math.round(sh*k);const cv=document.createElement('canvas');cv.width=W+8;cv.height=H+8;const c=cv.getContext('2d');
  const r=14;const rr=(x,y,w,h)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
  c.fillStyle='#e8d6a8';rr(0,0,W+8,H+8);c.fill();c.save();rr(4,4,W,H);c.clip();try{c.filter='contrast(1.06) saturate(1.12)'}catch(e){}c.drawImage(im,(iw-sw)/2,0,sw,sh,4,4,W,H);c.restore();
  return{u:kfgUrl(cv),m:'card'}}
function kfgUrl(cv){let u='';try{u=cv.toDataURL('image/webp',.86)}catch(e){}if(!u.startsWith('data:image/webp'))u=cv.toDataURL('image/png');return u}
async function kfgSync(){if(KFG.busy||VIEW||!DB||!Array.isArray(DB.chars))return;const c=DB.chars.find(c=>c&&okImg(c.portrait)&&c.figOf!==kfgHash(c.portrait)&&KFG.fail[c.id]!==kfgHash(c.portrait));if(!c)return;KFG.busy=true;const h=kfgHash(c.portrait);
  try{const r=await kfgMake(c.portrait);if(r&&r.u&&r.u.length<220000){c.fig=r.u;c.figM=r.m;c.figOf=h;if(S&&S.id===c.id)save();else xSave();try{renderTokens()}catch(e){}}else KFG.fail[c.id]=h}catch(e){KFG.fail[c.id]=h}KFG.busy=false}
setInterval(()=>{try{kfgSync()}catch(e){}},4000);setTimeout(()=>{try{kfgSync()}catch(e){}},1500);
function kfgOn(c){return!!(c&&c.fig&&okImg(c.fig)&&c.figOf===kfgHash(c.portrait)&&!c.tokR)}
{const _kfrt=renderTokens;renderTokens=function(){const r=_kfrt.apply(this,arguments);try{document.querySelectorAll('#mapTokens .tok').forEach(el=>{const t=el._t;if(!t||t.t!=='c')return;const on=kfgOn(t.c);el.classList.toggle('kfig',on);
    const tim=el.querySelector('.tim');if(!tim)return;if(on){if(tim.tagName!=='IMG'||tim.getAttribute('src')!==t.c.fig){const n=document.createElement('img');n.className='tim';n.alt='';n.draggable=false;n.src=t.c.fig;n.style.cssText=tim.style.cssText;tim.replaceWith(n)}
      el.classList.toggle('kcard',t.c.figM==='card');if(!el.querySelector(':scope>.kBase'))el.insertAdjacentHTML('afterbegin','<span class="kBase"></span>')}else{const b=el.querySelector(':scope>.kBase');if(b)b.remove();if(tim.tagName==='IMG'&&tim.getAttribute('src')===t.c.fig)el._sig=''}})}catch(e){}return r}}
/* botón para elegir redondo o figura en tu propia ficha */
{const _kfrs=renderSel;renderSel=function(){const r0=_kfrs.apply(this,arguments);try{const box=$('mapSel');const t=curSelTok();if(!box||box.hidden||!t||t.t!=='c'||!t.mine||box.querySelector('[data-kfg]'))return r0;const c=xMyChar(t.key,t.id)||t.c;if(!c||!okImg(c.portrait))return r0;
    const ready=c.fig&&c.figOf===kfgHash(c.portrait);const anchor=box.querySelector('[data-krot]')||box.querySelector('[data-a="big"]');const html=`<button type="button" data-kfg="1" title="Cómo se ve tu personaje en el mapa">${c.tokR||!ready?'🧍 Figura entera':'⚪ Redondo'}</button>`;
    if(anchor)anchor.insertAdjacentHTML('afterend',html);else box.insertAdjacentHTML('beforeend',html);
    box.querySelector('[data-kfg]').onclick=ev=>{ev.stopPropagation();const cc=xMyChar(t.key,t.id);if(!cc)return;if(!(cc.fig&&cc.figOf===kfgHash(cc.portrait))){toast('🧍 Armando la figura… en unos segundos aparece');cc.tokR=0;KFG.fail[cc.id]='';kfgSync();return}
      cc.tokR=cc.tokR?0:1;if(S&&S.id===cc.id)save();else xSave();try{renderTokens()}catch(e){}toast(cc.tokR?'⚪ Ficha redonda':'🧍 Figura de cuerpo entero')}}catch(e){}return r0}}
(function(){const st=document.createElement('style');st.textContent=`.tok.kfig .tim{border:0;border-radius:0;background:transparent;box-shadow:none;object-fit:contain;object-position:50% 100%;transform:scale(1.22) translateY(-9%);transform-origin:50% 100%;filter:drop-shadow(0 4px 3px rgba(0,0,0,.55)) drop-shadow(0 0 1px rgba(0,0,0,.7));position:relative;z-index:1}
.tok.kfig.kcard .tim{transform:scale(1.12) translateY(-6%)}#mapStage.night .tok.kfig .tim{filter:brightness(.78) saturate(.8) drop-shadow(0 4px 3px rgba(0,0,0,.55))}
.tok.kfig>.kBase{position:absolute;left:8%;right:8%;top:62%;height:30%;border-radius:50%;background:radial-gradient(ellipse at center,rgba(0,0,0,.45),rgba(0,0,0,.15) 60%,rgba(0,0,0,0) 72%);border:2px solid var(--acc,#c8902e);box-sizing:border-box;pointer-events:none;z-index:0}
.tok.kfig.mine>.kBase{border-color:#e7b53c}.tok.kfig.sel .tim{outline:0;filter:drop-shadow(0 0 3px #fff) drop-shadow(0 0 2px #fff) drop-shadow(0 4px 3px rgba(0,0,0,.55))}.tok.kfig .tn,.tok.kfig .hpb{position:relative;z-index:2}`;(document.body||document.head).appendChild(st)})();

import {initializeApp} from 'firebase/app';
import {getAuth,GoogleAuthProvider,signInWithPopup,signInWithRedirect,getRedirectResult} from 'firebase/auth';
const app=initializeApp(window.HOJA_FB);const auth=getAuth(app);
const $=id=>document.getElementById(id)||{set hidden(v){},set textContent(v){},onclick:null};
let tok='';
/* app vieja (Hoja DnD, sin tienda) o app de Play Store (Mesa 5e) */
const NEW=new URLSearchParams(location.search).get('s')==='mesa5e';
const SCH=NEW?'mesa5e':'hojadnd',PKG=NEW?'ar.mesa5e.app':'ar.dnd.hoja';
const ss={get:k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}},del:k=>{try{sessionStorage.removeItem(k)}catch(e){}}};
function back(){if(!tok)return;const q='auth?t='+encodeURIComponent(tok);
  location.href=/Android/i.test(navigator.userAgent)?'intent://'+q+'#Intent;scheme='+SCH+';package='+PKG+';end':SCH+'://'+q}
function done(r){const c=GoogleAuthProvider.credentialFromResult(r);tok=c&&c.idToken||'';if(!tok)throw new Error('Google no devolvió el permiso');
  ss.del('lgTry');
  $('msg').textContent='✅ Listo, '+(r.user.displayName||r.user.email)+'. Si no se abre la app sola, tocá “Volver a la app”.';
  $('go').hidden=true;$('alt').hidden=true;$('back').hidden=false;
  if(!/Android/i.test(navigator.userAgent)){/* programa de Windows */$('back').textContent='💻 Abrir Mesa 5e';$('copy').hidden=false;
    $('msg').textContent='✅ Listo, '+(r.user.displayName||r.user.email)+'. Tocá “Abrir Mesa 5e” y aceptá el aviso del navegador. Si el programa no se abre, tocá “Copiar código” y en el programa tocá 📋 Pegar código.'}
  try{back()}catch(e){}}
$('copy').onclick=async()=>{const c='MESA5E:'+tok;try{await navigator.clipboard.writeText(c);$('copy').textContent='✅ Código copiado: pegalo en el programa'}catch(e){const t=document.createElement('textarea');t.value=c;document.body.appendChild(t);t.select();try{document.execCommand('copy');$('copy').textContent='✅ Código copiado: pegalo en el programa'}catch(x){prompt('Copiá este código y pegalo en el programa:',c)}t.remove()}};
const p=()=>{const q=new GoogleAuthProvider();q.setCustomParameters({prompt:'select_account'});return q};
let hang=null;
$('go').onclick=async()=>{$('msg').textContent='Abriendo Google…';ss.set('lgTry','popup');clearTimeout(hang);
  hang=setTimeout(()=>{if(tok)return;$('msg').textContent='¿Se quedó trabado? Si la ventana de Google no aparece o no vuelve, tocá el botón de abajo (entra sin ventana emergente).';$('alt').hidden=false},12000);
  try{done(await signInWithPopup(auth,p()))}
  catch(e){clearTimeout(hang);const c=String(e.code||'');if(/popup-blocked|cancelled-popup|operation-not-supported/.test(c)){$('msg').textContent='El navegador bloqueó la ventana. Probá con el botón de abajo.';$('alt').hidden=false}
    else{$('msg').textContent='⚠️ No se pudo entrar ('+(c||e.message||e)+'). Probá con el botón de abajo, sin ventana emergente.';$('alt').hidden=false}}};
$('alt').onclick=async()=>{$('msg').textContent='Yendo a Google…';ss.set('lgTry','redirect');
  try{await signInWithRedirect(auth,p())}catch(e){$('msg').textContent='⚠️ No se pudo entrar: '+(e.code||e.message||e)}};
$('back').onclick=back;
/* al volver de Google: si la página se recargó (pasa mucho en el celu), se retoma acá */
(async()=>{const t=ss.get('lgTry');
  try{const r=await getRedirectResult(auth);if(r&&r.user){return done(r)}}catch(e){$('msg').textContent='⚠️ No se pudo entrar: '+(e.code||e.message||e);$('alt').hidden=false;return}
  if(t){$('alt').hidden=false;$('msg').textContent=t==='popup'?'Parece que la ventana de Google se cerró antes de terminar. Probá de nuevo con el botón de abajo (sin ventana emergente).':'No pudimos terminar el ingreso. Probá de nuevo o abrí esta página en Chrome.';ss.del('lgTry')}})();

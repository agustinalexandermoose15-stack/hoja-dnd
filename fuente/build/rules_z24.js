/* ================= 🎯 hechizos sin objetivo: no preguntan "¿sobre quién?" (2D y 3D, celu y compu) ================= */
/* Muros, áreas que duran, invocaciones y lo que se crea en un punto no apuntan a nadie:
   - si el hechizo deja un área en el mapa (Muro de piedra, Muro de fuerza, Niebla…), "✨ Lanzar" de la mini hoja gasta el espacio y te deja tocar dónde va, igual que "Gastar espacio" en la hoja;
   - si no tiene objetivo (Conjurar animales, Mano de mago, Luces danzantes…), se lanza sin preguntar.
   Los que sí apuntan a alguien (Curar heridas, Paralizar persona, Bendición…) siguen preguntando como siempre. Las reglas no cambian. */
const Z24={skip:0};
const Z24MK=/^(you create|you summon|you conjure|you bring forth|you make natural terrain|you sense|you manifest|you plant a message|you write on|you hide a chest|you inscribe|you convert|you beseech|you touch a point|you either create or destroy|this spell creates|objects come to life|whispering to the spirits|this spell is a minor magical trick|this spell channels vitality|you gain the service|up to ten berries|a spectral, floating hand|a passage appears|an? (invisible |nonmagical |shimmering |solid |large )?(wall|sphere|hand|passage|cloud|fog|disk|plane)\b|.{0,40}springs? into existence|.{0,60}appears? (at|in|on) (a point|an unoccupied)|.{0,40}\b(at|on) a point (you|of your) choo)/i;
const Z24WHO=/\b(creatures?|humanoids?|targets?|willing|ally|allies|foe|beasts?|corpse|dead|undead|person|celestial|fiend|elemental|you or|someone|another)\b/i;
const Z24SI=new Set(['phantom-steed','glyph-of-warding','hallow','create-undead','conjure-elemental','continual-flame','rope-trick']),Z24NO=new Set(['imprisonment']);
function z24NoTgt(s){try{if(!s||s.ds||s.dc)return false;if(Z24NO.has(s.i))return false;if(Z24SI.has(s.i))return true;if(/^\s*(personal|self)/i.test(String(s.r||'')))return false;const p=String((s.desc||[])[0]||'').trim();if(!p)return false;
  const f=p.split(/(?<=\.)\s/)[0];if(/\b(you|a creature) (touch|you can see)|a creature of your choice|creatures? of your choice|choose (one|a|up to|any)\b/i.test(f))return false;
  if(Z24MK.test(f))return !/(in the space of a creature|encloses a creature|surrounds a creature)/i.test(f);
  return !Z24WHO.test(p)}catch(e){return false}}
/* ✨ Lanzar (mini hoja) */
{const _c=zCastNoDice;zCastNoDice=async function(e,i){try{if(e&&zCtl(e)&&!VIEW&&MAP.open&&e.key===MESA.uid){const own=zSpOwn(e.char),x=(own.spells||[])[i],s=x&&spData(x);
      if(s&&zAreaCast(x)&&posOf(MESA.uid,own.id)){const L=await msPickLvl(e,i);if(L==null)return;if(L>0&&!spSpend(i,L,own))return;try{closeMini()}catch(er){}const tk0='c:'+MESA.uid+':'+own.id;const ex=auAll().find(q=>q.tk===tk0&&q.a.sp===x.i);zAreaPlace(own,i,L);if(ex&&!AU.plc)try{auMove(ex)}catch(er){}try{save()}catch(er){}return}
      if(s&&z24NoTgt(x.custom?s:(SPI[x.i]||s)))Z24.skip=1}}catch(er){}
  try{return await _c.apply(this,arguments)}finally{Z24.skip=0}}}
/* "¿Sobre quién?" para un hechizo sin objetivo: se lanza directo (también desde "Gastar espacio" en la hoja) */
{const _pt=pickTargets;pickTargets=function(kind,title){try{if(kind==='atk'){if(Z24.skip){Z24.skip=0;return Promise.resolve([])}
      const m=String(title||'').match(/^🎯 ¿Sobre quién lanzás (.+)\? \(sin elegir/);if(m){const s=Object.values(SPI).find(q=>q&&q.n===m[1]);if(s&&z24NoTgt(s))return Promise.resolve([])}}}catch(e){}
  return _pt.apply(this,arguments)}}

/* rules_t: nivel al lanzar + dados editables + gasto automático de espacios */
{const _tbs=buildSpells;buildSpells=function(){const r=_tbs.apply(this,arguments);try{document.querySelectorAll('[data-spfv]').forEach(el=>spFvUpd(+el.dataset.spfv))}catch(e){}return r}}
{const _tbsl=buildSlots;buildSlots=function(){const r=_tbsl.apply(this,arguments);try{spLvlRefresh()}catch(e){}return r}}
(function(){const st=document.createElement('style');st.textContent=`.spdice{align-items:center;margin-bottom:4px}.spdice b{min-width:5em;text-align:center}.msLv{display:flex;flex-wrap:wrap;gap:4px;align-items:center}.msLv button{padding:4px 8px}`;document.head.appendChild(st)})();

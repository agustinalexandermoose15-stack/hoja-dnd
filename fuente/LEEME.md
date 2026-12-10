# Mesa 5e — código fuente

La página publicada (index.html y demás archivos en la raíz del repositorio) se arma desde esta carpeta.

## Cómo está armado
- `build/template.html` + `build/*.js` → `build/build.py` los junta en un solo `index.html`.
  Los archivos `rules_*.js` se cargan en el orden que indica `build.py` (los últimos envuelven funciones de los anteriores con el patrón `{const _x=fn;fn=function(){...}}`).
- `fb/` → acceso a Firebase (`host.js`, `login.js`). Si se cambian, recompilar con
  `npx esbuild host.js --bundle --minify --format=iife --outfile=host.min.js` (lo mismo con `login.js`).
- `win/` → programa de Windows (Electron). Solo hace falta un instalador nuevo si cambia `main.js` o `preload.js`.
- `three/entry.js` → paquete de three.js (`three.min.js` en la raíz).

## Compilar
```
cd fuente/build
MESA_WEB=../.. MESA_OUT=/tmp/mesa.html python3 build.py
```
Eso escribe `index.html`, `sw.js`, `login.html`, etc. directamente en la raíz del repositorio.

## Pruebas rápidas (sin navegador)
```
cd /tmp && npm i jsdom
cd -  # volver
for t in t9b t11 t12b; do node fuente/build/$t.js /tmp/mesa.html | tail -1; done   # cada una debe terminar en: ERR []
```

## Reportes de errores
Los jugadores mandan reportes desde la app (☰ → 🐞 Reportar un error → 🐙). Llegan como *issues* con el título `[Reporte] …`.
Toda la interfaz está en español rioplatense (vos).

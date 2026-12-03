# ESTADO — Foody (v1)

## Qué funciona
- Escena 3D isométrica en Three.js `0.170.0` (import map CDN) con campo de fútbol, porterías sólidas, pelotas, entorno exterior y puerta de salida.
- Héroe articulado con movimiento en `WASD` / flechas, animación de brazos y piernas al caminar y barra de 100 puntos de vida.
- Recolección de 2 botellas de agua, 1 pollo, 1 refresco, 2 manas y 1 pan con contadores en el HUD.
- Curación única de +50 puntos de vida por el refresco cuando la salud es inferior a 30.
- Chocolates y yogures cayendo del cielo con aviso en el suelo y daño de -10 al tocar al jugador.
- Colisiones sólidas contra porterías, pelotas, alimentos y puerta cerrada.
- Condición de victoria (`¡Has superado el día del deporte!`) y derrota (`Has caído` con botón `Reintentar`).

## Decisiones tomadas
- Se eliminaron `js/enemigos.js` y la mecánica de ataque del jugador (`Espacio`, bastón y onda de ataque) a petición del usuario, dejando el foco en la exploración, esquiva de chocolates/yogures y recolección.
- Se empleó un archivo `vite.config.ts` mínimo en el entorno de vista previa para servir `index.html`, `css/`, `js/` y `assets/` de forma estática manteniendo compatibilidad total con GitHub Pages.
- Los iconos del HUD se almacenaron como SVG en `assets/` y los efectos de sonido se sintetizan en `js/audio.js` con Web Audio API.

## Errores conocidos
- Ninguno conocido tras la eliminación de esqueletos y mecánica de ataque.

## Siguiente paso
- Probar en la vista previa la recolección, el daño de chocolates/yogures, la curación del refresco por debajo de 30 de vida y la apertura de la puerta.

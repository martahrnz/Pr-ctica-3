# ESTADO — Foody (v1)

## Qué funciona
- Escena 3D isométrica en Three.js `0.170.0` (import map CDN) con campo de fútbol, porterías sólidas, pelotas, entorno exterior y puerta de salida.
- Héroe articulado con movimiento en `WASD` / flechas, animación de brazos y piernas al caminar y 50 puntos de salud inicial (sobre un máximo de 100) reflejados en la barra de vida.
- Recolección de alimentos pedidos en la barra (2 aguas, 1 pollo, 1 refresco, 1 pan) con ejemplares adicionales en el campo: +10 de salud por los requeridos si la vida no está completa y penalización progresiva (-10, -20, -30...) al recoger en exceso.
- 3 refrescos que caen en la sala de forma escalonada: +50 puntos de salud una única vez si se tiene menos de 30 de vida; si no, -30 puntos.
- Chocolates, yogures y 5 hamburguesas que caen del cielo restando 10 de vida al tocar al personaje, reflejado también en la barra inferior informativa (`Esquiva chocolate, yogur y hamburguesas (-10 vida)`).
- Colisiones sólidas contra porterías, pelotas, alimentos y puerta cerrada.
- Condición de victoria (`¡Has superado el día del deporte!`) y derrota (`Has caído` con botón `Reintentar`).

## Decisiones tomadas
- Se actualizó únicamente el texto de la barra inferior `.hud-controles` en `index.html` para incluir `hamburguesas`, manteniendo intactos controles, cámara, personaje, alimentos y puerta.

## Errores conocidos
- Ninguno conocido.

## Siguiente paso
- Comprobar en la vista previa que la barra inferior muestra `Esquiva chocolate, yogur y hamburguesas (-10 vida)` sin desbordar ni tapar el campo.

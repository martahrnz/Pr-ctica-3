# ESTADO — Foody (v1)

## Qué funciona
- Escena 3D isométrica en Three.js `0.170.0` (import map CDN) con campo de fútbol, porterías sólidas, pelotas, entorno exterior y puerta de salida.
- Héroe articulado con movimiento en `WASD` / flechas, animación de brazos y piernas al caminar y 50 puntos de salud inicial (sobre un máximo de 100) reflejados en la barra de vida.
- Recolección de alimentos pedidos en la barra (2 aguas, 1 pollo, 1 refresco, 1 pan) con ejemplares adicionales en el campo: +10 de salud por agua/pollo/pan requeridos si la vida no está completa y penalización progresiva (-10, -20, -30...) al recoger en exceso.
- **3 refrescos** que caen en la sala de forma escalonada con nueva puntuación:
  - Al tocar el primer refresco (necesario en la barra `0/1 -> 1/1`), suma **+10** puntos de salud (o **+50** si la vida está por debajo de 30, sin superar 100).
  - Si el personaje toca un segundo o tercer refresco, pierde **-10** la primera vez, **-20** la segunda vez y así sucesivamente.
- Chocolates, yogures y 5 hamburguesas que caen del cielo restando 10 de vida al tocar al personaje, reflejado también en la barra inferior informativa (`Esquiva chocolate, yogur y hamburguesas (-10 vida)`).
- Colisiones sólidas contra porterías, pelotas, alimentos y puerta cerrada.
- Condición de victoria (`¡Has superado el día del deporte!`) y derrota (`Has caído` con botón `Reintentar`).

## Decisiones tomadas
- Se actualizaron los parámetros de `CONFIG.REFRESCOS` (`CURA_NORMAL: 10`, `CURA_BAJA: 50`, `PENALIZACION_BASE_EXCESO: 10`) en `js/config.js` y la lógica de contacto con `excesosRefresco` en `js/objetos.js`, sin modificar controles, cámara, personaje, el resto de alimentos ni puerta.

## Errores conocidos
- Ninguno conocido tras cambiar la puntuación del refresco.

## Siguiente paso
- Comprobar en la vista previa que el primer refresco suma +10 (o +50 con menos de 30 de vida) y que el segundo y tercer refresco restan -10 y -20 respectivamente actualizando la barra de vida.

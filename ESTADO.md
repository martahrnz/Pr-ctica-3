# ESTADO — Foody (v1)

## Qué funciona
- Escena 3D isométrica en Three.js `0.170.0` (import map CDN) con campo de fútbol, porterías sólidas, pelotas, entorno exterior y puerta de salida.
- Héroe articulado con movimiento en `WASD` / flechas, animación de brazos y piernas al caminar y **50 puntos de salud inicial** (sobre un máximo de 100) reflejados en la barra de vida.
- Recolección de alimentos pedidos en la barra (**2 aguas, 1 pollo, 1 refresco, 1 pan**) con ejemplares adicionales en el campo (4 aguas, 3 pollos, 3 panes):
  - Al recoger agua (hasta 2), pollo (1) o pan (1), si la vida no está completa (< 100), recupera **+10 puntos de salud** (sin pasar del máximo); si la vida está completa (100), no cambia la salud.
  - Al tocar estos alimentos en mayor número del pedido (por ejemplo una 3.ª agua, 2.º pollo o 2.º pan), se aplica una penalización progresiva: **-10 la primera vez, -20 la segunda, -30 la tercera**, y así sucesivamente.
- 3 refrescos que caen en la sala de forma escalonada: solo suman +50 puntos de salud una única vez por partida cuando el personaje tiene menos de 30 de vida; si no se cumplen las normas, restan 30 puntos.
- Chocolates y yogures cayendo del cielo con aviso en el suelo y daño de -10 al tocar al jugador.
- 5 hamburguesas que caen de forma repartida en el tiempo (una cada 3,2 s tras un retardo inicial de 1,4 s); cada una resta 10 puntos de vida una sola vez.
- Colisiones sólidas contra porterías, pelotas, alimentos y puerta cerrada.
- Condición de victoria (`¡Has superado el día del deporte!`) y derrota (`Has caído` con botón `Reintentar`).

## Decisiones tomadas
- Se añadieron `CURA_ALIMENTO: 10`, `PENALIZACION_BASE_EXCESO: 10` y ejemplares extra de `agua`, `pollo` y `pan` en `CONFIG.RECOLECTABLES` (`js/config.js`) para que el jugador pueda tanto curarse con los requeridos como sufrir la penalización progresiva si recoge de más (`excesosAlimentos` en `js/objetos.js`), manteniendo intactos controles, cámara, personaje, pelotas y puerta.

## Errores conocidos
- Ninguno conocido tras añadir la curación y penalización progresiva por consumo de alimentos.

## Siguiente paso
- Probar en la vista previa la recuperación de +10 al recoger agua/pollo/pan por debajo de 100 de vida, comprobar que a 100 no cambia nada, y recoger alimentos adicionales para verificar las pérdidas progresivas de -10, -20, -30 en la barra de salud.

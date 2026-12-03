# PROYECTO — Foody (v1)

## Descripción y características
**Foody** es un videojuego 3D de acción con cámara isométrica para navegador ambientado en un campo de fútbol (una sola sala en la versión 1):
- **Escenario**: Campo de fútbol con césped procedural, líneas reglamentarias, dos porterías con red, pelotas en el terreno, entorno exterior arbolado y puerta de salida.
- **Personaje**: Héroe articulado con formas básicas que anima brazos y piernas al caminar. Se controla con `WASD` o flechas. Dispone de 100 puntos de vida con barra visible en la interfaz.
- **Objetivos y obstáculos**:
  - Recolectar **2 botellas de agua, 1 pollo, 1 refresco, 2 manas y 1 pan** y reflejarlo en la interfaz.
  - El refresco suma **+50 puntos de vida** una sola vez cuando la vida está por debajo de 30.
  - **Chocolates y yogures** caen del cielo; cada vez que tocan al personaje restan **10 de vida**.
  - El personaje no atraviesa porterías, pelotas, alimentos ni la puerta cerrada.
  - Al llegar a la puerta con todos los alimentos requeridos se muestra `¡Has superado el día del deporte!`. Si la vida llega a 0, se muestra `Has caído` con un botón para reintentar.

## Tecnologías
- HTML5, CSS3 y JavaScript con módulos ES (`type="module"`).
- **Three.js `0.170.0`** cargado desde CDN (`jsdelivr`) mediante `<script type="importmap">`.
- Web Audio API para efectos de sonido procedurales.
- Sitio web estático con rutas relativas, compatible con GitHub Pages.

## Estructura de archivos
- `index.html` — Página principal, import map de Three.js, HUD y pantallas de fin.
- `css/estilos.css` — Estilos del HUD, barra de salud, contadores y modales.
- `js/config.js` — Valores ajustables del juego (velocidades, vida, daño, distancias, cantidades).
- `js/escena.js` — Renderizador Three.js, cámara isométrica, iluminación, campo, porterías, pelotas y puerta.
- `js/jugador.js` — Modelo 3D del héroe, animaciones de caminata y colisiones.
- `js/objetos.js` — Recolectables, peligros que caen del cielo, colisiones y regla del refresco.
- `js/controles.js` — Lectura de teclado (`WASD` y flechas).
- `js/interfaz.js` — Actualización de barra de vida, contadores y mensajes de victoria/derrota.
- `js/audio.js` — Sonidos procedurales sin archivos externos.
- `js/main.js` — Bucle principal del juego y reinicio.
- `assets/` — Iconos SVG de agua, pollo, refresco, manas y pan.

## Reglas técnicas del proyecto
- HTML, CSS y JavaScript con módulos ES; Three.js desde CDN con import map y versión fija.
- Sitio web estático sin React, TypeScript, npm, servidor ni compilación en el código del juego.
- `index.html` en la raíz cargando `css/estilos.css` y `js/main.js` con rutas relativas.
- Código organizado por módulos en `js/` y recursos en `assets/`.
- Todos los valores ajustables en `js/config.js`.
- Mantener `PROYECTO.md` y `ESTADO.md`.
- Sin claves de API ni funciones de Gemini dentro del juego.

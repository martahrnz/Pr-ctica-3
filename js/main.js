import * as THREE from 'three';
import { CONFIG } from './config.js';
import { audio } from './audio.js';
import { crearEscena } from './escena.js';
import { crearJugador } from './jugador.js';
import { crearGestorObjetos } from './objetos.js';
import { crearControles } from './controles.js';
import { crearInterfaz } from './interfaz.js';

const contenedor = document.getElementById('lienzo-juego');
const escena = crearEscena(contenedor);
const jugador = crearJugador(escena.scene, escena.texSombra);

let estadoJuego = 'jugando'; // 'jugando' | 'victoria' | 'derrota'

const interfaz = crearInterfaz(reiniciarPartida);

const objetos = crearGestorObjetos(escena.scene, escena.texSombra, (evento, dato) => {
  if (evento === 'refresco_cura') {
    interfaz.mostrarAviso('+50 de salud por refresco');
  } else if (evento === 'refresco_penalizacion') {
    interfaz.mostrarAviso('-30 de salud (solo 1 refresco con menos de 30 de energía)');
  } else if (evento === 'alimento_cura') {
    interfaz.mostrarAviso('+10 de salud por alimento');
  } else if (evento === 'alimento_exceso') {
    interfaz.mostrarAviso(`-${dato} de salud (exceso de alimento pedido)`);
  } else if (evento === 'puerta_abierta') {
    interfaz.mostrarAviso('¡Puerta abierta! Dirígete a la salida.');
  }
});

const controles = crearControles();

function reiniciarPartida() {
  estadoJuego = 'jugando';
  jugador.reiniciar();
  objetos.reiniciar();
  escena.actualizarPuerta(false, 1);
  escena.actualizarCamara(jugador.pos, 0, true);
  interfaz.ocultarFin();
  interfaz.actualizar(0, jugador, objetos.estado);
}

escena.actualizarCamara(jugador.pos, 0, true);
interfaz.actualizar(0, jugador, objetos.estado);

window.addEventListener('resize', () => {
  escena.actualizarTamano();
});

escena.renderer.domElement.addEventListener('webglcontextlost', (e) => {
  e.preventDefault();
});

// Precompilar shaders en GPU reales
if (!escena.isSoftwareGl) {
  escena.renderer.compile(escena.scene, escena.camera);
}

const clock = new THREE.Clock();
let frameId = 0;

function afterDraw(cb) {
  const gl = escena.renderer.getContext();
  const sync = gl && gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
  if (!sync) {
    frameId = window.setTimeout(cb, 80);
    return;
  }
  gl.flush();
  const poll = () => {
    const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
    if (state === gl.UNSIGNALED) {
      frameId = window.setTimeout(poll, 5);
    } else {
      gl.deleteSync(sync);
      frameId = window.setTimeout(cb, 80);
    }
  };
  frameId = window.setTimeout(poll, 5);
}

function tick() {
  const dt = Math.min(clock.getDelta(), 0.05);
  const tiempoTotal = clock.elapsedTime;

  if (estadoJuego === 'jugando') {
    const direccion = controles.obtenerDireccion();
    jugador.actualizar(dt, direccion, escena, objetos);
    objetos.actualizar(dt, tiempoTotal, jugador);

    const puertaAbierta = objetos.tieneTodoElObjetivo();
    escena.actualizarPuerta(puertaAbierta, dt);
    escena.actualizarCamara(jugador.pos, dt, false);

    // Comprobar llegada a la puerta solo si tiene todos los objetos requeridos
    if (puertaAbierta) {
      const dxPuerta = jugador.pos.x - CONFIG.CAMPO.PUERTA_POS.x;
      const dzPuerta = jugador.pos.z - CONFIG.CAMPO.PUERTA_POS.z;
      if (Math.hypot(dxPuerta, dzPuerta) <= CONFIG.CAMPO.PUERTA_RADIO_DETECCION) {
        estadoJuego = 'victoria';
        audio.reproducirVictoria();
        interfaz.mostrarVictoria();
      }
    }

    // Comprobar derrota si la vida llega a 0
    if (jugador.vida <= 0) {
      estadoJuego = 'derrota';
      audio.reproducirDerrota();
      interfaz.mostrarDerrota();
    }
  } else {
    escena.actualizarPuerta(objetos.tieneTodoElObjetivo(), dt);
    escena.actualizarCamara(jugador.pos, dt, false);
  }

  interfaz.actualizar(dt, jugador, objetos.estado);
  escena.renderer.render(escena.scene, escena.camera);

  if (escena.isSoftwareGl) {
    afterDraw(tick);
  } else {
    frameId = requestAnimationFrame(tick);
  }
}

tick();

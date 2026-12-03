import * as THREE from 'three';

export function crearControles() {
  const teclas = new Set();
  const direccion = new THREE.Vector3();

  // Ejes alineados con la cámara isométrica (+X, +Y, +Z) mirando al origen
  const ejeArriba = new THREE.Vector3(-1, 0, -1).normalize();
  const ejeDerecha = new THREE.Vector3(1, 0, -1).normalize();

  function manejarKeyDown(e) {
    const code = e.code;
    if (
      code === 'ArrowUp' ||
      code === 'ArrowDown' ||
      code === 'ArrowLeft' ||
      code === 'ArrowRight'
    ) {
      e.preventDefault();
    }

    teclas.add(code);
  }

  function manejarKeyUp(e) {
    teclas.delete(e.code);
  }

  function limpiarTeclas() {
    teclas.clear();
  }

  window.addEventListener('keydown', manejarKeyDown);
  window.addEventListener('keyup', manejarKeyUp);
  window.addEventListener('blur', limpiarTeclas);

  function obtenerDireccion() {
    let adelante = 0;
    let derecha = 0;

    if (teclas.has('KeyW') || teclas.has('ArrowUp')) adelante += 1;
    if (teclas.has('KeyS') || teclas.has('ArrowDown')) adelante -= 1;
    if (teclas.has('KeyD') || teclas.has('ArrowRight')) derecha += 1;
    if (teclas.has('KeyA') || teclas.has('ArrowLeft')) derecha -= 1;

    direccion.set(0, 0, 0);
    if (adelante !== 0) direccion.addScaledVector(ejeArriba, adelante);
    if (derecha !== 0) direccion.addScaledVector(ejeDerecha, derecha);

    if (direccion.lengthSq() > 0) {
      direccion.normalize();
    }
    return direccion;
  }

  function destruir() {
    window.removeEventListener('keydown', manejarKeyDown);
    window.removeEventListener('keyup', manejarKeyUp);
    window.removeEventListener('blur', limpiarTeclas);
  }

  return {
    obtenerDireccion,
    destruir,
  };
}

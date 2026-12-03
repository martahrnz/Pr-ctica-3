import * as THREE from 'three';
import { CONFIG } from './config.js';
import { audio } from './audio.js';

export function resolverColisionCaja(pos, radio, caja) {
  const closestX = Math.max(caja.minX, Math.min(pos.x, caja.maxX));
  const closestZ = Math.max(caja.minZ, Math.min(pos.z, caja.maxZ));
  const dx = pos.x - closestX;
  const dz = pos.z - closestZ;
  const distSq = dx * dx + dz * dz;

  if (distSq < radio * radio) {
    const dist = Math.sqrt(distSq);
    if (dist > 0.0001) {
      const push = radio - dist;
      pos.x += (dx / dist) * push;
      pos.z += (dz / dist) * push;
    } else {
      const leftPen = Math.abs(pos.x - caja.minX);
      const rightPen = Math.abs(caja.maxX - pos.x);
      const topPen = Math.abs(pos.z - caja.minZ);
      const bottomPen = Math.abs(caja.maxZ - pos.z);
      const minPen = Math.min(leftPen, rightPen, topPen, bottomPen);
      if (minPen === leftPen) pos.x = caja.minX - radio;
      else if (minPen === rightPen) pos.x = caja.maxX + radio;
      else if (minPen === topPen) pos.z = caja.minZ - radio;
      else pos.z = caja.maxZ + radio;
    }
  }
}

export function resolverColisionCirculo(pos, radio, objX, objZ, objRadio) {
  const dx = pos.x - objX;
  const dz = pos.z - objZ;
  const minDist = radio + objRadio;
  const distSq = dx * dx + dz * dz;

  if (distSq < minDist * minDist) {
    const dist = Math.sqrt(distSq);
    if (dist > 0.0001) {
      const push = minDist - dist;
      pos.x += (dx / dist) * push;
      pos.z += (dz / dist) * push;
      return true;
    }
    pos.z += minDist;
    return true;
  }
  return false;
}

export function crearJugador(scene, texSombra) {
  const grupo = new THREE.Group();
  const cuerpo = new THREE.Group();
  grupo.add(cuerpo);

  // Sombra de contacto
  const sombra = new THREE.Mesh(
    new THREE.PlaneGeometry(1.35, 1.35),
    new THREE.MeshBasicMaterial({ map: texSombra, transparent: true, depthWrite: false, opacity: 0.5 }),
  );
  sombra.rotation.x = -Math.PI / 2;
  sombra.position.y = 0.02;
  grupo.add(sombra);

  const matPiel = new THREE.MeshStandardMaterial({ color: 0xfcd5b5, roughness: 0.72 });
  const matCamiseta = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.6 });
  const matFranja = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.55 });
  const matPantalon = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.78 });
  const matZapato = new THREE.MeshStandardMaterial({ color: 0xfef2f2, roughness: 0.45 });
  const matCinta = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.5 });
  const matOjo = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3 });

  // Torso y detalle de camiseta
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.78, 0.42), matCamiseta);
  torso.position.y = 1.05;
  torso.castShadow = true;

  const franja = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.16, 0.44), matFranja);
  franja.position.y = 1.12;

  const cadera = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.24, 0.4), matPantalon);
  cadera.position.y = 0.62;
  cadera.castShadow = true;

  // Cabeza + cinta deportiva + ojos para orientar dirección
  const cabeza = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.5, 0.5), matPiel);
  cabeza.position.y = 1.72;
  cabeza.castShadow = true;

  const cinta = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.12, 0.53), matCinta);
  cinta.position.y = 1.86;

  const ojoIzq = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.06), matOjo);
  ojoIzq.position.set(-0.12, 1.73, 0.24);
  const ojoDer = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.06), matOjo);
  ojoDer.position.set(0.12, 1.73, 0.24);

  // Brazos articulados
  const pivoteBrazoIzq = new THREE.Group();
  pivoteBrazoIzq.position.set(-0.46, 1.36, 0);
  const brazoIzq = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.62, 0.22), matCamiseta);
  brazoIzq.position.y = -0.26;
  brazoIzq.castShadow = true;
  const manoIzq = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.18), matPiel);
  manoIzq.position.y = -0.58;
  pivoteBrazoIzq.add(brazoIzq, manoIzq);

  const pivoteBrazoDer = new THREE.Group();
  pivoteBrazoDer.position.set(0.46, 1.36, 0);
  const brazoDer = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.62, 0.22), matCamiseta);
  brazoDer.position.y = -0.26;
  brazoDer.castShadow = true;
  const manoDer = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.18), matPiel);
  manoDer.position.y = -0.58;
  pivoteBrazoDer.add(brazoDer, manoDer);

  // Piernas articuladas
  const pivotePiernaIzq = new THREE.Group();
  pivotePiernaIzq.position.set(-0.18, 0.56, 0);
  const piernaIzq = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.46, 0.24), matPiel);
  piernaIzq.position.y = -0.24;
  piernaIzq.castShadow = true;
  const zapatoIzq = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.34), matZapato);
  zapatoIzq.position.set(0, -0.49, 0.04);
  pivotePiernaIzq.add(piernaIzq, zapatoIzq);

  const pivotePiernaDer = new THREE.Group();
  pivotePiernaDer.position.set(0.18, 0.56, 0);
  const piernaDer = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.46, 0.24), matPiel);
  piernaDer.position.y = -0.24;
  piernaDer.castShadow = true;
  const zapatoDer = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.34), matZapato);
  zapatoDer.position.set(0, -0.49, 0.04);
  pivotePiernaDer.add(piernaDer, zapatoDer);

  cuerpo.add(
    torso,
    franja,
    cadera,
    cabeza,
    cinta,
    ojoIzq,
    ojoDer,
    pivoteBrazoIzq,
    pivoteBrazoDer,
    pivotePiernaIzq,
    pivotePiernaDer,
  );

  scene.add(grupo);

  const jugador = {
    grupo,
    cuerpo,
    vida: CONFIG.JUGADOR.VIDA_INICIAL,
    vidaMax: CONFIG.JUGADOR.VIDA_MAX,
    radio: CONFIG.JUGADOR.RADIO,
    pos: new THREE.Vector3(CONFIG.JUGADOR.POS_INICIAL.x, 0, CONFIG.JUGADOR.POS_INICIAL.z),
    tiempoCaminata: 0,
    flashDano: 0,

    reiniciar() {
      this.vida = CONFIG.JUGADOR.VIDA_INICIAL;
      this.pos.set(CONFIG.JUGADOR.POS_INICIAL.x, 0, CONFIG.JUGADOR.POS_INICIAL.z);
      this.grupo.position.copy(this.pos);
      this.cuerpo.rotation.y = Math.PI;
      this.cuerpo.position.y = 0;
      this.tiempoCaminata = 0;
      this.flashDano = 0;
      pivoteBrazoIzq.rotation.set(0, 0, 0);
      pivoteBrazoDer.rotation.set(0, 0, 0);
      pivotePiernaIzq.rotation.set(0, 0, 0);
      pivotePiernaDer.rotation.set(0, 0, 0);
    },

    recibirDano(cantidad) {
      if (this.vida <= 0) return false;
      this.vida = Math.max(0, this.vida - cantidad);
      this.flashDano = 0.18;
      audio.reproducirDano();
      return true;
    },

    curar(cantidad) {
      if (this.vida <= 0) return;
      this.vida = Math.min(this.vidaMax, this.vida + cantidad);
      audio.reproducirCuracion();
    },

    actualizar(dt, direccionMovimiento, escena, objetosJuego) {
      if (this.flashDano > 0) this.flashDano = Math.max(0, this.flashDano - dt);

      const moviendose = direccionMovimiento.lengthSq() > 0.001;
      if (moviendose) {
        this.pos.x += direccionMovimiento.x * CONFIG.JUGADOR.VELOCIDAD * dt;
        this.pos.z += direccionMovimiento.z * CONFIG.JUGADOR.VELOCIDAD * dt;

        const anguloDestino = Math.atan2(direccionMovimiento.x, direccionMovimiento.z);
        let diff = anguloDestino - this.cuerpo.rotation.y;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        this.cuerpo.rotation.y += diff * Math.min(1, 14 * dt);

        this.tiempoCaminata += dt * 13;
        const balanceo = Math.sin(this.tiempoCaminata) * 0.78;
        pivotePiernaIzq.rotation.x = balanceo;
        pivotePiernaDer.rotation.x = -balanceo;
        pivoteBrazoIzq.rotation.x = -balanceo * 0.9;
        pivoteBrazoDer.rotation.x = balanceo * 0.9;
        this.cuerpo.position.y = Math.abs(Math.cos(this.tiempoCaminata)) * 0.06;
      } else {
        pivotePiernaIzq.rotation.x = THREE.MathUtils.damp(pivotePiernaIzq.rotation.x, 0, 12, dt);
        pivotePiernaDer.rotation.x = THREE.MathUtils.damp(pivotePiernaDer.rotation.x, 0, 12, dt);
        pivoteBrazoIzq.rotation.x = THREE.MathUtils.damp(pivoteBrazoIzq.rotation.x, 0, 12, dt);
        pivoteBrazoDer.rotation.x = THREE.MathUtils.damp(pivoteBrazoDer.rotation.x, 0, 12, dt);
        this.cuerpo.position.y = THREE.MathUtils.damp(this.cuerpo.position.y, 0, 12, dt);
      }

      // Flash rojo al recibir daño
      matCamiseta.emissive.setHex(this.flashDano > 0 ? 0xef4444 : 0x000000);
      matCamiseta.emissiveIntensity = this.flashDano > 0 ? 0.8 : 0;

      // Límites del campo
      const minX = -CONFIG.CAMPO.ANCHO / 2 + this.radio;
      const maxX = CONFIG.CAMPO.ANCHO / 2 - this.radio;
      const minZ = -CONFIG.CAMPO.LARGO / 2 + this.radio;
      const maxZ = CONFIG.CAMPO.LARGO / 2 - this.radio;

      this.pos.x = Math.max(minX, Math.min(maxX, this.pos.x));
      this.pos.z = Math.max(minZ, Math.min(maxZ, this.pos.z));

      // Colisiones sólidas con porterías
      for (const caja of escena.colisionadoresEstaticos) {
        resolverColisionCaja(this.pos, this.radio, caja);
      }

      // Colisión sólida con la puerta cuando está cerrada
      if (!escena.puerta.abierta) {
        resolverColisionCaja(this.pos, this.radio, escena.puerta.colisionador);
      }

      // Colisiones sólidas con pelotas
      for (const pelota of escena.pelotas) {
        resolverColisionCirculo(this.pos, this.radio, pelota.x, pelota.z, pelota.radio);
      }

      // Colisiones sólidas con alimentos/objetos para no atravesarlos
      objetosJuego.resolverColisionesSolidarias(this.pos, this.radio);

      this.grupo.position.copy(this.pos);
    },
  };

  jugador.reiniciar();
  return jugador;
}

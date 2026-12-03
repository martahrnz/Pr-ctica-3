import * as THREE from 'three';
import { CONFIG } from './config.js';
import { audio } from './audio.js';
import { resolverColisionCirculo } from './jugador.js';

function crearModeloAgua() {
  const grupo = new THREE.Group();
  const matBotella = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    roughness: 0.18,
    metalness: 0.1,
    transparent: true,
    opacity: 0.88,
  });
  const matEtiqueta = new THREE.MeshStandardMaterial({ color: 0xe0f2fe, roughness: 0.45 });
  const matTapon = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.4 });

  const cuerpo = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.62, 14), matBotella);
  cuerpo.position.y = 0.34;
  cuerpo.castShadow = true;

  const etiqueta = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.24, 14), matEtiqueta);
  etiqueta.position.y = 0.36;

  const cuello = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.2, 0.16, 12), matBotella);
  cuello.position.y = 0.72;

  const tapon = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.1, 12), matTapon);
  tapon.position.y = 0.84;

  grupo.add(cuerpo, etiqueta, cuello, tapon);
  return grupo;
}

function crearModeloPollo() {
  const grupo = new THREE.Group();
  const matCarne = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.55 });
  const matDorado = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.5 });
  const matHueso = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.4 });

  const muslo = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 12), matCarne);
  muslo.scale.set(1.25, 0.88, 0.95);
  muslo.position.set(-0.08, 0.32, 0);
  muslo.castShadow = true;

  const glaseado = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), matDorado);
  glaseado.position.set(-0.14, 0.42, 0.06);

  const hueso = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.36, 10), matHueso);
  hueso.rotation.z = Math.PI / 2.3;
  hueso.position.set(0.26, 0.24, 0);

  const nudillo1 = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), matHueso);
  nudillo1.position.set(0.42, 0.23, 0.05);
  const nudillo2 = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), matHueso);
  nudillo2.position.set(0.42, 0.23, -0.05);

  grupo.add(muslo, glaseado, hueso, nudillo1, nudillo2);
  return grupo;
}

function crearModeloRefresco() {
  const grupo = new THREE.Group();
  const matLata = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.28, metalness: 0.55 });
  const matAluminio = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.2, metalness: 0.85 });
  const matBanda = new THREE.MeshStandardMaterial({ color: 0xfef2f2, roughness: 0.4 });

  const cuerpo = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.62, 16), matLata);
  cuerpo.position.y = 0.35;
  cuerpo.castShadow = true;

  const banda = new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.225, 0.18, 16), matBanda);
  banda.position.y = 0.37;

  const tapaSup = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.22, 0.06, 16), matAluminio);
  tapaSup.position.y = 0.68;

  const baseInf = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.19, 0.05, 16), matAluminio);
  baseInf.position.y = 0.04;

  grupo.add(cuerpo, banda, tapaSup, baseInf);
  return grupo;
}

function crearModeloMana() {
  const grupo = new THREE.Group();
  const matCristal = new THREE.MeshStandardMaterial({
    color: 0x818cf8,
    roughness: 0.15,
    metalness: 0.15,
    transparent: true,
    opacity: 0.85,
  });
  const matLiquido = new THREE.MeshStandardMaterial({
    color: 0x22d3ee,
    emissive: 0x06b6d4,
    emissiveIntensity: 0.65,
    roughness: 0.25,
  });
  const matCorcho = new THREE.MeshStandardMaterial({ color: 0xa16207, roughness: 0.85 });

  const base = new THREE.Mesh(new THREE.SphereGeometry(0.27, 14, 12), matCristal);
  base.position.y = 0.28;
  base.castShadow = true;

  const nucleo = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), matLiquido);
  nucleo.position.y = 0.25;

  const cuello = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 0.22, 10), matCristal);
  cuello.position.y = 0.58;

  const corcho = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.08, 0.12, 10), matCorcho);
  corcho.position.y = 0.72;

  grupo.add(base, nucleo, cuello, corcho);
  return grupo;
}

function crearModeloPan() {
  const grupo = new THREE.Group();
  const matCorteza = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.78 });
  const matMiga = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.85 });

  const hogaza = new THREE.Mesh(new THREE.SphereGeometry(0.32, 14, 12), matCorteza);
  hogaza.scale.set(1.3, 0.68, 0.88);
  hogaza.position.y = 0.22;
  hogaza.castShadow = true;

  for (let i = -1; i <= 1; i++) {
    const corte = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.05, 0.34), matMiga);
    corte.position.set(i * 0.16, 0.42, 0);
    corte.rotation.y = 0.25;
    grupo.add(corte);
  }

  grupo.add(hogaza);
  return grupo;
}

function crearModeloChocolate() {
  const grupo = new THREE.Group();
  const matChoco = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.48 });
  const matEnvase = new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.4, metalness: 0.2 });
  const matDorado = new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.3, metalness: 0.7 });

  const tableta = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.16, 0.38), matChoco);
  tableta.position.y = 0.22;
  tableta.castShadow = true;

  const envoltorio = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.18, 0.4), matEnvase);
  envoltorio.position.set(0.12, 0.22, 0);

  const cinta = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.19, 0.41), matDorado);
  cinta.position.set(-0.02, 0.22, 0);

  for (let i = 0; i < 2; i++) {
    const onza = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.05, 0.13), matChoco);
    onza.position.set(-0.16, 0.31, (i === 0 ? -0.09 : 0.09));
    grupo.add(onza);
  }

  grupo.add(tableta, envoltorio, cinta);
  return grupo;
}

function crearModeloYogur() {
  const grupo = new THREE.Group();
  const matVaso = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 });
  const matTapa = new THREE.MeshStandardMaterial({ color: 0xdb2777, roughness: 0.3, metalness: 0.35 });
  const matFranja = new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.45 });

  const vaso = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.19, 0.48, 14), matVaso);
  vaso.position.y = 0.26;
  vaso.castShadow = true;

  const franja = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.22, 0.18, 14), matFranja);
  franja.position.y = 0.28;

  const tapa = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.29, 0.05, 14), matTapa);
  tapa.position.y = 0.51;

  grupo.add(vaso, franja, tapa);
  return grupo;
}

function crearMallaPorTipo(tipo) {
  switch (tipo) {
    case 'agua':
      return crearModeloAgua();
    case 'pollo':
      return crearModeloPollo();
    case 'refresco':
      return crearModeloRefresco();
    case 'mana':
      return crearModeloMana();
    case 'pan':
      return crearModeloPan();
    case 'chocolate':
      return crearModeloChocolate();
    case 'yogur':
      return crearModeloYogur();
    default:
      return crearModeloPan();
  }
}

export function crearGestorObjetos(scene, texSombra, onEvento) {
  const recolectables = [];
  const peligros = [];

  const estado = {
    recolectados: {
      agua: 0,
      pollo: 0,
      refresco: 0,
      mana: 0,
      pan: 0,
    },
    refrescoCurado: false,
    puertaDesbloqueada: false,
    temporizadorCaida: 0.9,
  };

  function crearRecolectables() {
    for (const item of recolectables) {
      scene.remove(item.grupo);
    }
    recolectables.length = 0;

    CONFIG.RECOLECTABLES.POSICIONES.forEach((def, idx) => {
      const grupo = new THREE.Group();
      grupo.position.set(def.x, 0, def.z);

      const sombra = new THREE.Mesh(
        new THREE.PlaneGeometry(1.1, 1.1),
        new THREE.MeshBasicMaterial({ map: texSombra, transparent: true, depthWrite: false, opacity: 0.45 }),
      );
      sombra.rotation.x = -Math.PI / 2;
      sombra.position.y = 0.02;

      const modelo = crearMallaPorTipo(def.tipo);
      grupo.add(sombra, modelo);
      scene.add(grupo);

      recolectables.push({
        tipo: def.tipo,
        x: def.x,
        z: def.z,
        radio: CONFIG.RECOLECTABLES.RADIO_COLISION,
        recogido: false,
        fase: idx * 1.1,
        grupo,
        modelo,
      });
    });
  }

  function limpiarPeligros() {
    for (const p of peligros) {
      scene.remove(p.grupo);
    }
    peligros.length = 0;
  }

  function generarPeligro(jugadorPos) {
    if (peligros.length >= CONFIG.PELIGROS.MAX_ACTIVOS) return;

    const tipos = CONFIG.PELIGROS.TIPOS;
    const tipo = tipos[Math.floor(Math.random() * tipos.length)];

    // Caer en una zona cercana o aleatoria dentro del campo para que el jugador tenga que esquivar
    const cercaJugador = Math.random() < 0.65;
    let px;
    let pz;
    if (cercaJugador) {
      const ang = Math.random() * Math.PI * 2;
      const dist = 1.6 + Math.random() * 6.5;
      px = jugadorPos.x + Math.cos(ang) * dist;
      pz = jugadorPos.z + Math.sin(ang) * dist;
    } else {
      px = (Math.random() - 0.5) * (CONFIG.CAMPO.ANCHO - 4);
      pz = (Math.random() - 0.5) * (CONFIG.CAMPO.LARGO - 6);
    }

    const limX = CONFIG.CAMPO.ANCHO / 2 - 1.5;
    const limZ = CONFIG.CAMPO.LARGO / 2 - 2.6;
    px = Math.max(-limX, Math.min(limX, px));
    pz = Math.max(-limZ, Math.min(limZ, pz));

    const grupo = new THREE.Group();
    grupo.position.set(px, 0, pz);

    const anilloAviso = new THREE.Mesh(
      new THREE.RingGeometry(0.32, 0.56, 20),
      new THREE.MeshBasicMaterial({
        color: 0xdc2626,
        transparent: true,
        opacity: 0.45,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );
    anilloAviso.rotation.x = -Math.PI / 2;
    anilloAviso.position.y = 0.03;

    const sombra = new THREE.Mesh(
      new THREE.PlaneGeometry(1.1, 1.1),
      new THREE.MeshBasicMaterial({ map: texSombra, transparent: true, depthWrite: false, opacity: 0.3 }),
    );
    sombra.rotation.x = -Math.PI / 2;
    sombra.position.y = 0.025;

    const modelo = crearMallaPorTipo(tipo);
    modelo.position.y = CONFIG.PELIGROS.ALTURA_INICIAL;

    grupo.add(anilloAviso, sombra, modelo);
    scene.add(grupo);

    peligros.push({
      tipo,
      x: px,
      z: pz,
      y: CONFIG.PELIGROS.ALTURA_INICIAL,
      radio: CONFIG.PELIGROS.RADIO,
      vidaEnSuelo: CONFIG.PELIGROS.VIDA_EN_SUELO,
      cooldownToque: 0,
      grupo,
      modelo,
      anilloAviso,
      sombra,
    });
  }

  function tieneTodoElObjetivo() {
    for (const [clave, cantidadRequerida] of Object.entries(CONFIG.OBJETIVO)) {
      if (estado.recolectados[clave] < cantidadRequerida) {
        return false;
      }
    }
    return true;
  }

  function verificarCuracionRefresco(jugador) {
    if (
      estado.recolectados.refresco >= 1 &&
      !estado.refrescoCurado &&
      jugador.vida > 0 &&
      jugador.vida < CONFIG.RECOLECTABLES.REFRESCO_UMBRAL_VIDA
    ) {
      estado.refrescoCurado = true;
      jugador.curar(CONFIG.RECOLECTABLES.REFRESCO_CURA);
      if (onEvento) {
        onEvento('refresco_cura');
      }
    }
  }

  function resolverColisionesSolidarias(pos, radioJugador) {
    for (const item of recolectables) {
      if (item.recogido) continue;
      resolverColisionCirculo(pos, radioJugador, item.x, item.z, item.radio);
    }

    for (const peligro of peligros) {
      if (peligro.y <= 1.65) {
        resolverColisionCirculo(pos, radioJugador, peligro.x, peligro.z, peligro.radio);
      }
    }
  }

  function actualizar(dt, tiempoTotal, jugador) {
    // Animación y recogida al tocar recolectables
    for (const item of recolectables) {
      if (item.recogido) continue;

      item.modelo.rotation.y = tiempoTotal * 1.6 + item.fase;
      item.modelo.position.y = 0.06 + Math.sin(tiempoTotal * 3 + item.fase) * 0.07;

      const dist = Math.hypot(jugador.pos.x - item.x, jugador.pos.z - item.z);
      const umbralContacto = jugador.radio + item.radio + CONFIG.RECOLECTABLES.MARGEN_CONTACTO;

      if (dist <= umbralContacto) {
        item.recogido = true;
        item.grupo.visible = false;
        estado.recolectados[item.tipo] += 1;
        audio.reproducirRecoger();

        if (item.tipo === 'refresco') {
          verificarCuracionRefresco(jugador);
        }

        if (!estado.puertaDesbloqueada && tieneTodoElObjetivo()) {
          estado.puertaDesbloqueada = true;
          audio.reproducirPuertaAbierta();
          if (onEvento) onEvento('puerta_abierta');
        }
      }
    }

    // Verificar curación de refresco si ya se recogió y la vida bajó de 30
    verificarCuracionRefresco(jugador);

    // Generar chocolates y yogures cayendo del cielo
    estado.temporizadorCaida -= dt;
    if (estado.temporizadorCaida <= 0) {
      estado.temporizadorCaida = CONFIG.PELIGROS.INTERVALO_CAIDA;
      generarPeligro(jugador.pos);
    }

    // Actualizar caída, colisión y daño de chocolates y yogures
    for (let i = peligros.length - 1; i >= 0; i--) {
      const p = peligros[i];
      if (p.cooldownToque > 0) {
        p.cooldownToque = Math.max(0, p.cooldownToque - dt);
      }

      if (p.y > 0) {
        p.y = Math.max(0, p.y - CONFIG.PELIGROS.VELOCIDAD_CAIDA * dt);
        p.modelo.position.y = p.y;
        p.modelo.rotation.y += dt * 3.2;

        const progreso = 1 - p.y / CONFIG.PELIGROS.ALTURA_INICIAL;
        p.sombra.material.opacity = 0.15 + progreso * 0.4;
        p.anilloAviso.scale.setScalar(0.65 + progreso * 0.45);
      } else {
        p.vidaEnSuelo -= dt;
        p.anilloAviso.visible = false;
        if (p.vidaEnSuelo <= 0) {
          scene.remove(p.grupo);
          peligros.splice(i, 1);
          continue;
        }
      }

      // Daño (-10) cada vez que un chocolate o yogur toca al personaje
      if (p.y <= 1.85 && p.cooldownToque <= 0) {
        const dist = Math.hypot(jugador.pos.x - p.x, jugador.pos.z - p.z);
        if (dist <= jugador.radio + p.radio + 0.16) {
          p.cooldownToque = CONFIG.PELIGROS.COOLDOWN_TOQUE;
          jugador.recibirDano(CONFIG.PELIGROS.DANO);
          if (onEvento) onEvento('peligro_golpe', p.tipo);
        }
      }
    }
  }

  function reiniciar() {
    estado.recolectados.agua = 0;
    estado.recolectados.pollo = 0;
    estado.recolectados.refresco = 0;
    estado.recolectados.mana = 0;
    estado.recolectados.pan = 0;
    estado.refrescoCurado = false;
    estado.puertaDesbloqueada = false;
    estado.temporizadorCaida = 0.9;
    limpiarPeligros();
    crearRecolectables();
  }

  reiniciar();

  return {
    estado,
    tieneTodoElObjetivo,
    resolverColisionesSolidarias,
    actualizar,
    reiniciar,
  };
}

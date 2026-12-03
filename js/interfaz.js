import { CONFIG } from './config.js';
import { audio } from './audio.js';

export function crearInterfaz(onReintentar) {
  const vidaTexto = document.getElementById('hud-vida-texto');
  const vidaBarra = document.getElementById('hud-vida-barra');
  const vidaBarraWrap = document.getElementById('hud-vida-barra-wrap');
  const estadoPuerta = document.getElementById('hud-puerta');
  const avisoEvento = document.getElementById('aviso-evento');
  const pantallaFin = document.getElementById('pantalla-fin');
  const finTitulo = document.getElementById('fin-titulo');
  const finSubtitulo = document.getElementById('fin-subtitulo');
  const btnReintentar = document.getElementById('btn-reintentar');
  const btnSonido = document.getElementById('btn-sonido');

  const contadores = {
    agua: {
      texto: document.getElementById('cnt-agua'),
      caja: document.getElementById('rec-agua'),
    },
    pollo: {
      texto: document.getElementById('cnt-pollo'),
      caja: document.getElementById('rec-pollo'),
    },
    refresco: {
      texto: document.getElementById('cnt-refresco'),
      caja: document.getElementById('rec-refresco'),
    },
    mana: {
      texto: document.getElementById('cnt-mana'),
      caja: document.getElementById('rec-mana'),
    },
    pan: {
      texto: document.getElementById('cnt-pan'),
      caja: document.getElementById('rec-pan'),
    },
  };

  let temporizadorAviso = 0;

  btnReintentar.textContent = CONFIG.TEXTOS.REINTENTAR;
  btnReintentar.addEventListener('click', () => {
    ocultarFin();
    if (onReintentar) onReintentar();
  });

  btnSonido.addEventListener('click', () => {
    const silenciado = audio.alternarSilencio();
    btnSonido.textContent = silenciado ? 'Sin sonido' : 'Sonido';
  });

  function mostrarAviso(mensaje, duracion = 2.4) {
    avisoEvento.textContent = mensaje;
    avisoEvento.classList.remove('oculto');
    temporizadorAviso = duracion;
  }

  function actualizar(dt, jugador, estadoObjetos) {
    if (temporizadorAviso > 0) {
      temporizadorAviso -= dt;
      if (temporizadorAviso <= 0) {
        avisoEvento.classList.add('oculto');
      }
    }

    // Salud
    const vidaActual = Math.max(0, Math.round(jugador.vida));
    const pct = Math.max(0, Math.min(100, (vidaActual / jugador.vidaMax) * 100));
    vidaTexto.textContent = `${vidaActual} / ${jugador.vidaMax}`;
    vidaBarra.style.width = `${pct}%`;
    vidaBarraWrap.setAttribute('aria-valuenow', String(vidaActual));

    if (vidaActual < CONFIG.RECOLECTABLES.REFRESCO_UMBRAL_VIDA) {
      vidaBarra.style.backgroundColor = '#ef4444';
    } else if (vidaActual < 60) {
      vidaBarra.style.backgroundColor = '#f59e0b';
    } else {
      vidaBarra.style.backgroundColor = '#22c55e';
    }

    // Recolectables
    for (const [clave, requerido] of Object.entries(CONFIG.OBJETIVO)) {
      const actual = estadoObjetos.recolectados[clave];
      const ref = contadores[clave];
      if (!ref) continue;
      ref.texto.textContent = `${actual}/${requerido}`;
      if (actual >= requerido) {
        ref.caja.classList.add('completo');
      } else {
        ref.caja.classList.remove('completo');
      }
    }

    // Puerta
    if (estadoObjetos.puertaDesbloqueada) {
      estadoPuerta.textContent = CONFIG.TEXTOS.PUERTA_ABIERTA;
      estadoPuerta.classList.add('abierta');
    } else {
      estadoPuerta.textContent = CONFIG.TEXTOS.PUERTA_CERRADA;
      estadoPuerta.classList.remove('abierta');
    }
  }

  function mostrarVictoria() {
    finTitulo.textContent = CONFIG.TEXTOS.VICTORIA;
    finSubtitulo.textContent = 'Has reunido todos los alimentos y cruzado la puerta del campo.';
    pantallaFin.classList.remove('oculto');
  }

  function mostrarDerrota() {
    finTitulo.textContent = CONFIG.TEXTOS.DERROTA;
    finSubtitulo.textContent = 'Tu salud llegó a 0. Pulsa el botón para volver a intentarlo.';
    pantallaFin.classList.remove('oculto');
  }

  function ocultarFin() {
    pantallaFin.classList.add('oculto');
  }

  return {
    actualizar,
    mostrarAviso,
    mostrarVictoria,
    mostrarDerrota,
    ocultarFin,
  };
}

// Efectos de sonido procedurales con Web Audio API (sin archivos externos)

class GestorAudio {
  constructor() {
    this.ctx = null;
    this.silenciado = false;
  }

  _asegurarContexto() {
    if (this.silenciado) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  alternarSilencio() {
    this.silenciado = !this.silenciado;
    return this.silenciado;
  }

  _tono(freqInicio, freqFin, duracion, tipo = 'sine', volumen = 0.14, retardo = 0) {
    const ctx = this._asegurarContexto();
    if (!ctx) return;

    const ahora = ctx.currentTime + retardo;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = tipo;
    osc.frequency.setValueAtTime(freqInicio, ahora);
    if (freqFin !== freqInicio) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqFin), ahora + duracion);
    }

    gain.gain.setValueAtTime(0.0001, ahora);
    gain.gain.linearRampToValueAtTime(volumen, ahora + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, ahora + duracion);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ahora);
    osc.stop(ahora + duracion + 0.02);
  }

  reproducirRecoger() {
    this._tono(523.25, 659.25, 0.1, 'sine', 0.12);
    this._tono(659.25, 880, 0.15, 'sine', 0.12, 0.08);
  }

  reproducirCuracion() {
    this._tono(440, 554.37, 0.12, 'sine', 0.14);
    this._tono(554.37, 659.25, 0.12, 'sine', 0.14, 0.09);
    this._tono(659.25, 880, 0.22, 'sine', 0.15, 0.18);
  }

  reproducirDano() {
    this._tono(165, 65, 0.18, 'sawtooth', 0.14);
  }

  reproducirPuertaAbierta() {
    this._tono(392, 523.25, 0.16, 'triangle', 0.14);
    this._tono(523.25, 783.99, 0.25, 'triangle', 0.15, 0.12);
  }

  reproducirVictoria() {
    const notas = [523.25, 659.25, 783.99, 1046.5];
    notas.forEach((n, idx) => {
      this._tono(n, n, 0.22, 'triangle', 0.14, idx * 0.1);
    });
  }

  reproducirDerrota() {
    const notas = [330, 277.18, 220, 146.83];
    notas.forEach((n, idx) => {
      this._tono(n, n * 0.92, 0.24, 'sawtooth', 0.11, idx * 0.12);
    });
  }
}

export const audio = new GestorAudio();

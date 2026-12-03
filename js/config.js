// Todos los valores ajustables del juego «Foody»

export const CONFIG = {
  TITULO: 'Foody',

  CAMPO: {
    ANCHO: 28,
    LARGO: 40,
    FRANJAS: 10,
    MARGEN_EXTERIOR: 3.2,
    PORTERIA_ANCHO: 6.4,
    PORTERIA_ALTO: 2.6,
    PORTERIA_PROFUNDIDAD: 2.0,
    GROSOR_POSTE: 0.16,
    PUERTA_POS: { x: 13.8, z: 0 },
    PUERTA_ANCHO: 0.9,
    PUERTA_LARGO: 3.4,
    PUERTA_ALTO: 3.2,
    PUERTA_RADIO_DETECCION: 2.2,
  },

  CAMARA: {
    FRUSTUM: 17.5,
    OFFSET: { x: 18, y: 22, z: 18 },
    SUAVIZADO: 7.5,
  },

  JUGADOR: {
    VIDA_MAX: 100,
    VELOCIDAD: 8.2,
    RADIO: 0.58,
    POS_INICIAL: { x: 0, z: 12 },
  },

  OBJETIVO: {
    agua: 2,
    pollo: 1,
    refresco: 1,
    mana: 2,
    pan: 1,
  },

  RECOLECTABLES: {
    RADIO_COLISION: 0.52,
    MARGEN_CONTACTO: 0.28,
    REFRESCO_CURA: 50,
    REFRESCO_UMBRAL_VIDA: 30,
    POSICIONES: [
      { tipo: 'agua', x: -9.5, z: 9.5 },
      { tipo: 'agua', x: 8.5, z: -12.5 },
      { tipo: 'pollo', x: -8.5, z: -9.5 },
      { tipo: 'refresco', x: 0, z: 0 },
      { tipo: 'mana', x: -4.5, z: -1.5 },
      { tipo: 'mana', x: 9.5, z: 8.5 },
      { tipo: 'pan', x: 5.5, z: -7.5 },
    ],
  },

  PELIGROS: {
    TIPOS: ['chocolate', 'yogur'],
    DANO: 10, // Cada chocolate o yogur resta 10 puntos de vida
    INTERVALO_CAIDA: 1.75,
    MAX_ACTIVOS: 7,
    ALTURA_INICIAL: 13.5,
    VELOCIDAD_CAIDA: 9.0,
    VIDA_EN_SUELO: 3.2,
    RADIO: 0.56,
    COOLDOWN_TOQUE: 0.75,
  },

  PELOTAS: {
    RADIO: 0.48,
    POSICIONES: [
      { x: -11.2, z: -15.5 },
      { x: 10.6, z: 14.5 },
      { x: -4.0, z: 14.8 },
      { x: 5.8, z: -15.2 },
    ],
  },

  TEXTOS: {
    VICTORIA: '¡Has superado el día del deporte!',
    DERROTA: 'Has caído',
    REINTENTAR: 'Reintentar',
    PUERTA_CERRADA: 'Puerta cerrada',
    PUERTA_ABIERTA: 'Puerta abierta',
  },
};

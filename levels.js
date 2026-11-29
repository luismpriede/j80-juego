/*
 * Regata del Viento — 45 niveles.
 * Generado por tools/generate-levels.mjs. No editar a mano.
 */
(function (root) {
  const LEVELS = [
  {
    "id": 1,
    "name": "Primera singladura",
    "tier": "principiante",
    "islands": [],
    "swimmer": null,
    "windShifts": [],
    "recipe": [
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      }
    ],
    "board": {
      "w": 6,
      "h": 5
    },
    "windFrom": 0,
    "windSpeed": 10,
    "start": {
      "x": 0,
      "y": 0,
      "heading": 4,
      "trim": "cazada"
    },
    "briefing": "El viento real viene del norte a 10 kn. La boya está al este: navega a través con la mayor y el foque largados.",
    "tip": "Través = 90° del viento real. La mayor va larga y el foque, largado.",
    "par": 4,
    "maxTurns": 9,
    "target": {
      "x": 4,
      "y": 0
    }
  },
  {
    "id": 2,
    "name": "La vela mayor",
    "tier": "principiante",
    "islands": [],
    "swimmer": null,
    "windShifts": [],
    "recipe": [
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      }
    ],
    "board": {
      "w": 7,
      "h": 6
    },
    "windFrom": 0,
    "windSpeed": 13,
    "start": {
      "x": 1,
      "y": 4,
      "heading": 6,
      "trim": "larga"
    },
    "briefing": "La boya queda al sudeste. Llevas rumbo largo: abre la mayor y el foque y corre con el viento a favor.",
    "tip": "Largo = 135° del viento real. Ambas velas van largadas.",
    "par": 4,
    "maxTurns": 9,
    "target": {
      "x": 4,
      "y": 1
    }
  },
  {
    "id": 3,
    "name": "Ceñida al norte",
    "tier": "principiante",
    "islands": [],
    "swimmer": null,
    "windShifts": [],
    "recipe": [
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      }
    ],
    "board": {
      "w": 6,
      "h": 6
    },
    "windFrom": 0,
    "windSpeed": 11,
    "start": {
      "x": 0,
      "y": 0,
      "heading": 2,
      "trim": "cazada"
    },
    "briefing": "La boya está al nordeste, en la zona donde el barco puede ceñir. Avanza en diagonal con mayor y foque cazados.",
    "tip": "Ceñida = 45° del viento real. Es el rumbo más cerrado posible.",
    "par": 4,
    "maxTurns": 9,
    "target": {
      "x": 3,
      "y": 3
    }
  },
  {
    "id": 4,
    "name": "Cambio de banda",
    "tier": "principiante",
    "islands": [],
    "swimmer": null,
    "windShifts": [],
    "recipe": [
      {
        "maniobra": "virar",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      }
    ],
    "board": {
      "w": 7,
      "h": 6
    },
    "windFrom": 0,
    "windSpeed": 12,
    "start": {
      "x": 5,
      "y": 0,
      "heading": 2,
      "trim": "cazada"
    },
    "briefing": "Estás en la banda equivocada: la boya queda al noroeste. Vira para cruzar la proa por el viento y cambia de banda.",
    "tip": "Se vira desde ceñida o descuartelar. La virada cambia la banda sin perder el ángulo.",
    "par": 5,
    "maxTurns": 10,
    "target": {
      "x": 1,
      "y": 4
    }
  },
  {
    "id": 5,
    "name": "Trasluchada",
    "tier": "principiante",
    "islands": [],
    "swimmer": null,
    "windShifts": [],
    "recipe": [
      {
        "maniobra": "trasluchar",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      }
    ],
    "board": {
      "w": 6,
      "h": 6
    },
    "windFrom": 0,
    "windSpeed": 14,
    "start": {
      "x": 4,
      "y": 4,
      "heading": 6,
      "trim": "larga"
    },
    "briefing": "La boya está al sudoeste y el viento real sopla de popa. Traslucha para cambiar de banda y sigue en largo.",
    "tip": "Se traslucha desde largo o aleta. La trasluchada cruza la popa por el viento.",
    "par": 4,
    "maxTurns": 9,
    "target": {
      "x": 1,
      "y": 1
    }
  },
  {
    "id": 6,
    "name": "Ajuste fino",
    "tier": "principiante",
    "islands": [],
    "swimmer": null,
    "windShifts": [],
    "recipe": [
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "arribar",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      }
    ],
    "board": {
      "w": 6,
      "h": 6
    },
    "windFrom": 0,
    "windSpeed": 12,
    "start": {
      "x": 0,
      "y": 5,
      "heading": 4,
      "trim": "cazada"
    },
    "briefing": "La boya no está exactamente en un rumbo de la carta. Arriba para abrir el ángulo y larga la mayor y el foque.",
    "tip": "Arribar separa la proa del viento; orzar la acerca. El ajuste fino cambia 22,5°.",
    "par": 5,
    "maxTurns": 10,
    "target": {
      "x": 5,
      "y": 3
    }
  },
  {
    "id": 7,
    "name": "La isla del faro",
    "tier": "principiante",
    "islands": [
      {
        "x": 1,
        "y": 0
      },
      {
        "x": 2,
        "y": 0
      },
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 4,
        "y": 2
      }
    ],
    "swimmer": null,
    "windShifts": [],
    "recipe": [
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      }
    ],
    "board": {
      "w": 6,
      "h": 5
    },
    "windFrom": 0,
    "windSpeed": 10,
    "start": {
      "x": 0,
      "y": 1,
      "heading": 4,
      "trim": "cazada"
    },
    "briefing": "La boya está al este, en la fila 2. Hay un arrecife en la fila 1: mantén el través con las velas largadas y pasa por encima.",
    "tip": "Las islas ocupan una casilla. Si tu orden termina en una de ellas, el barco se detiene.",
    "par": 4,
    "maxTurns": 9,
    "target": {
      "x": 4,
      "y": 1
    }
  },
  {
    "id": 8,
    "name": "Aguas someras",
    "tier": "principiante",
    "islands": [
      {
        "x": 1,
        "y": 3
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 5,
        "y": 4
      }
    ],
    "swimmer": null,
    "windShifts": [],
    "recipe": [
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      }
    ],
    "board": {
      "w": 7,
      "h": 6
    },
    "windFrom": 0,
    "windSpeed": 13,
    "start": {
      "x": 1,
      "y": 5,
      "heading": 6,
      "trim": "larga"
    },
    "briefing": "La boya queda al sudeste, entre dos islas. Corre en largo con mayor y foque largados y rodea el banco de arena.",
    "tip": "El largo es un rumbo abierto: 135° respecto al viento real. Ambas velas van largadas.",
    "par": 4,
    "maxTurns": 9,
    "target": {
      "x": 4,
      "y": 2
    }
  },
  {
    "id": 9,
    "name": "El paso estrecho",
    "tier": "principiante",
    "islands": [
      {
        "x": 1,
        "y": 3
      },
      {
        "x": 2,
        "y": 4
      },
      {
        "x": 3,
        "y": 1
      }
    ],
    "swimmer": null,
    "windShifts": [],
    "recipe": [
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      }
    ],
    "board": {
      "w": 6,
      "h": 6
    },
    "windFrom": 0,
    "windSpeed": 11,
    "start": {
      "x": 0,
      "y": 0,
      "heading": 2,
      "trim": "cazada"
    },
    "briefing": "La boya está al nordeste, ceñida entre las islas. Avanza en diagonal con mayor y foque cazados.",
    "tip": "La ceñida es el rumbo más cerrado: 45° del viento. No puedes orzar más sin quedarte en facha.",
    "par": 4,
    "maxTurns": 9,
    "target": {
      "x": 3,
      "y": 3
    }
  },
  {
    "id": 10,
    "name": "Rumbo a puerto",
    "tier": "principiante",
    "islands": [
      {
        "x": 1,
        "y": 0
      },
      {
        "x": 2,
        "y": 0
      },
      {
        "x": 3,
        "y": 0
      }
    ],
    "swimmer": null,
    "windShifts": [],
    "recipe": [
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      }
    ],
    "board": {
      "w": 7,
      "h": 6
    },
    "windFrom": 0,
    "windSpeed": 12,
    "start": {
      "x": 0,
      "y": 0,
      "heading": 4,
      "trim": "cazada"
    },
    "briefing": "La boya está al este, pero la fila 1 está sembrada de islas. Orza con las velas cazadas para pasar por arriba y luego vuelve al través largando ambas.",
    "tip": "Combina rumbos: ceñida para subir y través para correr en paralelo a la costa.",
    "par": 5,
    "maxTurns": 10,
    "target": {
      "x": 4,
      "y": 1
    }
  },
  {
    "id": 11,
    "name": "El archipiélago",
    "tier": "intermedio",
    "board": {
      "w": 8,
      "h": 7
    },
    "windFrom": 12,
    "windSpeed": 11,
    "start": {
      "x": 5,
      "y": 3,
      "heading": 15,
      "tack": 1,
      "trim": "cazada",
      "jib": "cazado",
      "spi": false
    },
    "target": {
      "x": 1,
      "y": 4
    },
    "islands": [
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 6,
        "y": 5
      },
      {
        "x": 1,
        "y": 0
      },
      {
        "x": 5,
        "y": 1
      }
    ],
    "swimmer": null,
    "windShifts": [],
    "par": 7,
    "maxTurns": 13,
    "recipe": [
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "virar",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "virar",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "arribar",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      }
    ],
    "briefing": "Viento real del O a 11 kn. Hay islas en el tablero: no termines tu orden sobre ellas. Tendrás que cambiar de banda para progresar.",
    "tip": "Si el viento viene de proa, avanza en bordos. La veleta marca el aparente, no el viento real."
  },
  {
    "id": 12,
    "name": "Viento fresco",
    "tier": "intermedio",
    "board": {
      "w": 8,
      "h": 7
    },
    "windFrom": 10,
    "windSpeed": 14,
    "start": {
      "x": 5,
      "y": 2,
      "heading": 15,
      "tack": 1,
      "trim": "larga",
      "jib": "largado",
      "spi": false
    },
    "target": {
      "x": 1,
      "y": 5
    },
    "islands": [
      {
        "x": 5,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 1,
        "y": 3
      },
      {
        "x": 7,
        "y": 0
      }
    ],
    "swimmer": null,
    "windShifts": [],
    "par": 7,
    "maxTurns": 13,
    "recipe": [
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "arribar",
        "vela": "cazar",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      }
    ],
    "briefing": "Viento real del SO a 14 kn. Hay islas en el tablero: no termines tu orden sobre ellas.",
    "tip": "Si el viento viene de proa, avanza en bordos. La veleta marca el aparente, no el viento real."
  },
  {
    "id": 13,
    "name": "La punta del diablo",
    "tier": "intermedio",
    "board": {
      "w": 7,
      "h": 6
    },
    "windFrom": 8,
    "windSpeed": 10,
    "start": {
      "x": 1,
      "y": 3,
      "heading": 3,
      "tack": -1,
      "trim": "larga",
      "jib": "largado",
      "spi": false
    },
    "target": {
      "x": 5,
      "y": 4
    },
    "islands": [
      {
        "x": 1,
        "y": 5
      },
      {
        "x": 3,
        "y": 5
      },
      {
        "x": 2,
        "y": 0
      },
      {
        "x": 4,
        "y": 1
      }
    ],
    "swimmer": null,
    "windShifts": [],
    "par": 6,
    "maxTurns": 12,
    "recipe": [
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "arribar",
        "vela": "cazar",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "trasluchar",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "cazar",
        "spi": false
      }
    ],
    "briefing": "Viento real del S a 10 kn. Hay islas en el tablero: no termines tu orden sobre ellas. Tendrás que cambiar de banda para progresar.",
    "tip": "Si el viento viene de proa, avanza en bordos. La veleta marca el aparente, no el viento real."
  },
  {
    "id": 14,
    "name": "Entre dos islas",
    "tier": "intermedio",
    "board": {
      "w": 8,
      "h": 7
    },
    "windFrom": 14,
    "windSpeed": 14,
    "start": {
      "x": 1,
      "y": 1,
      "heading": 2,
      "tack": 1,
      "trim": "larga",
      "jib": "largado",
      "spi": false
    },
    "target": {
      "x": 6,
      "y": 5
    },
    "islands": [
      {
        "x": 4,
        "y": 2
      },
      {
        "x": 6,
        "y": 3
      },
      {
        "x": 1,
        "y": 6
      }
    ],
    "swimmer": null,
    "windShifts": [],
    "par": 7,
    "maxTurns": 13,
    "recipe": [
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "orzar",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "aleta",
        "ajuste": "orzar",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "aleta",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "aleta",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      }
    ],
    "briefing": "Viento real del NO a 14 kn. Hay islas en el tablero: no termines tu orden sobre ellas.",
    "tip": "Si el viento viene de proa, avanza en bordos. La veleta marca el aparente, no el viento real."
  },
  {
    "id": 15,
    "name": "La regata del alba",
    "tier": "intermedio",
    "board": {
      "w": 8,
      "h": 7
    },
    "windFrom": 12,
    "windSpeed": 10,
    "start": {
      "x": 6,
      "y": 3,
      "heading": 14,
      "tack": 1,
      "trim": "cazada",
      "jib": "cazado",
      "spi": false
    },
    "target": {
      "x": 1,
      "y": 4
    },
    "islands": [
      {
        "x": 1,
        "y": 0
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 4,
        "y": 0
      },
      {
        "x": 6,
        "y": 6
      }
    ],
    "swimmer": null,
    "windShifts": [],
    "par": 7,
    "maxTurns": 13,
    "recipe": [
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "virar",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "virar",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      }
    ],
    "briefing": "Viento real del O a 10 kn. Hay islas en el tablero: no termines tu orden sobre ellas. Tendrás que cambiar de banda para progresar.",
    "tip": "Si el viento viene de proa, avanza en bordos. La veleta marca el aparente, no el viento real."
  },
  {
    "id": 16,
    "name": "El paso del norte",
    "tier": "intermedio",
    "board": {
      "w": 9,
      "h": 7
    },
    "windFrom": 6,
    "windSpeed": 14,
    "start": {
      "x": 2,
      "y": 5,
      "heading": 10,
      "tack": 1,
      "trim": "larga",
      "jib": "largado",
      "spi": false
    },
    "target": {
      "x": 2,
      "y": 1
    },
    "islands": [
      {
        "x": 4,
        "y": 2
      },
      {
        "x": 0,
        "y": 4
      },
      {
        "x": 4,
        "y": 5
      },
      {
        "x": 0,
        "y": 6
      }
    ],
    "swimmer": null,
    "windShifts": [],
    "par": 5,
    "maxTurns": 11,
    "recipe": [
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "orzar",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "virar",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      }
    ],
    "briefing": "Viento real del SE a 14 kn. Hay islas en el tablero: no termines tu orden sobre ellas. Tendrás que cambiar de banda para progresar.",
    "tip": "Si el viento viene de proa, avanza en bordos. La veleta marca el aparente, no el viento real."
  },
  {
    "id": 17,
    "name": "La ensenada",
    "tier": "intermedio",
    "board": {
      "w": 9,
      "h": 7
    },
    "windFrom": 6,
    "windSpeed": 10,
    "start": {
      "x": 4,
      "y": 2,
      "heading": 11,
      "tack": 1,
      "trim": "larga",
      "jib": "largado",
      "spi": false
    },
    "target": {
      "x": 0,
      "y": 1
    },
    "islands": [
      {
        "x": 5,
        "y": 5
      },
      {
        "x": 3,
        "y": 5
      },
      {
        "x": 6,
        "y": 0
      }
    ],
    "swimmer": null,
    "windShifts": [],
    "par": 6,
    "maxTurns": 12,
    "recipe": [
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "arribar",
        "vela": "cazar",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "virar",
        "rumbo": "largo",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "trasluchar",
        "rumbo": "cenida",
        "ajuste": "arribar",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      }
    ],
    "briefing": "Viento real del SE a 10 kn. Hay islas en el tablero: no termines tu orden sobre ellas. Tendrás que cambiar de banda para progresar.",
    "tip": "Si el viento viene de proa, avanza en bordos. La veleta marca el aparente, no el viento real."
  },
  {
    "id": 18,
    "name": "Bordos largos",
    "tier": "intermedio",
    "board": {
      "w": 9,
      "h": 7
    },
    "windFrom": 4,
    "windSpeed": 11,
    "start": {
      "x": 7,
      "y": 4,
      "heading": 9,
      "tack": 1,
      "trim": "larga",
      "jib": "largado",
      "spi": false
    },
    "target": {
      "x": 3,
      "y": 1
    },
    "islands": [
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 1,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 1,
        "y": 1
      },
      {
        "x": 8,
        "y": 6
      }
    ],
    "swimmer": null,
    "windShifts": [],
    "par": 7,
    "maxTurns": 13,
    "recipe": [
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "trasluchar",
        "rumbo": "largo",
        "ajuste": "arribar",
        "vela": "cazar",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "virar",
        "rumbo": "largo",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "largar",
        "spi": true
      }
    ],
    "briefing": "Viento real del E a 11 kn. Hay islas en el tablero: no termines tu orden sobre ellas. Tendrás que cambiar de banda para progresar.",
    "tip": "Si el viento viene de proa, avanza en bordos. La veleta marca el aparente, no el viento real."
  },
  {
    "id": 19,
    "name": "La isla tortuga",
    "tier": "intermedio",
    "board": {
      "w": 9,
      "h": 7
    },
    "windFrom": 6,
    "windSpeed": 14,
    "start": {
      "x": 6,
      "y": 3,
      "heading": 15,
      "tack": -1,
      "trim": "larga",
      "jib": "largado",
      "spi": false
    },
    "target": {
      "x": 1,
      "y": 4
    },
    "islands": [
      {
        "x": 6,
        "y": 1
      },
      {
        "x": 4,
        "y": 2
      },
      {
        "x": 8,
        "y": 2
      },
      {
        "x": 0,
        "y": 2
      }
    ],
    "swimmer": null,
    "windShifts": [],
    "par": 5,
    "maxTurns": 11,
    "recipe": [
      {
        "maniobra": "trasluchar",
        "rumbo": "largo",
        "ajuste": "arribar",
        "vela": "cazar",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "aleta",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      }
    ],
    "briefing": "Viento real del SE a 14 kn. Hay islas en el tablero: no termines tu orden sobre ellas. Tendrás que cambiar de banda para progresar.",
    "tip": "Si el viento viene de proa, avanza en bordos. La veleta marca el aparente, no el viento real."
  },
  {
    "id": 20,
    "name": "El faro solitario",
    "tier": "intermedio",
    "board": {
      "w": 9,
      "h": 7
    },
    "windFrom": 10,
    "windSpeed": 10,
    "start": {
      "x": 4,
      "y": 5,
      "heading": 13,
      "tack": 1,
      "trim": "cazada",
      "jib": "cazado",
      "spi": false
    },
    "target": {
      "x": 3,
      "y": 1
    },
    "islands": [
      {
        "x": 1,
        "y": 2
      },
      {
        "x": 6,
        "y": 5
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 0,
        "y": 4
      },
      {
        "x": 2,
        "y": 4
      }
    ],
    "swimmer": null,
    "windShifts": [],
    "par": 5,
    "maxTurns": 11,
    "recipe": [
      {
        "maniobra": "virar",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "virar",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      }
    ],
    "briefing": "Viento real del SO a 10 kn. Hay islas en el tablero: no termines tu orden sobre ellas. Tendrás que cambiar de banda para progresar.",
    "tip": "Si el viento viene de proa, avanza en bordos. La veleta marca el aparente, no el viento real."
  },
  {
    "id": 21,
    "name": "Mar de fondo",
    "tier": "intermedio",
    "board": {
      "w": 8,
      "h": 8
    },
    "windFrom": 8,
    "windSpeed": 10,
    "start": {
      "x": 5,
      "y": 1,
      "heading": 0,
      "tack": 1,
      "trim": "larga",
      "jib": "largado",
      "spi": false
    },
    "target": {
      "x": 6,
      "y": 6
    },
    "islands": [
      {
        "x": 3,
        "y": 7
      },
      {
        "x": 7,
        "y": 2
      },
      {
        "x": 2,
        "y": 1
      }
    ],
    "swimmer": null,
    "windShifts": [],
    "par": 5,
    "maxTurns": 11,
    "recipe": [
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "orzar",
        "vela": "cazar",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "trasluchar",
        "rumbo": "largo",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "orzar",
        "vela": "largar",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      }
    ],
    "briefing": "Viento real del S a 10 kn. Hay islas en el tablero: no termines tu orden sobre ellas. Tendrás que cambiar de banda para progresar.",
    "tip": "Si el viento viene de proa, avanza en bordos. La veleta marca el aparente, no el viento real."
  },
  {
    "id": 22,
    "name": "La costa quebrada",
    "tier": "intermedio",
    "board": {
      "w": 7,
      "h": 6
    },
    "windFrom": 0,
    "windSpeed": 10,
    "start": {
      "x": 1,
      "y": 1,
      "heading": 3,
      "tack": 1,
      "trim": "cazada",
      "jib": "cazado",
      "spi": false
    },
    "target": {
      "x": 5,
      "y": 4
    },
    "islands": [
      {
        "x": 6,
        "y": 2
      },
      {
        "x": 2,
        "y": 5
      },
      {
        "x": 0,
        "y": 4
      },
      {
        "x": 5,
        "y": 0
      },
      {
        "x": 3,
        "y": 0
      }
    ],
    "swimmer": null,
    "windShifts": [],
    "par": 5,
    "maxTurns": 11,
    "recipe": [
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      }
    ],
    "briefing": "Viento real del N a 10 kn. Hay islas en el tablero: no termines tu orden sobre ellas.",
    "tip": "Si el viento viene de proa, avanza en bordos. La veleta marca el aparente, no el viento real."
  },
  {
    "id": 23,
    "name": "El nadador",
    "tier": "avanzado",
    "board": {
      "w": 10,
      "h": 8
    },
    "windFrom": 2,
    "windSpeed": 13,
    "start": {
      "x": 8,
      "y": 2,
      "heading": 8,
      "tack": 1,
      "trim": "larga",
      "jib": "largado",
      "spi": false
    },
    "target": {
      "x": 2,
      "y": 2
    },
    "islands": [
      {
        "x": 7,
        "y": 4
      },
      {
        "x": 5,
        "y": 3
      },
      {
        "x": 9,
        "y": 4
      },
      {
        "x": 0,
        "y": 4
      }
    ],
    "swimmer": {
      "path": [
        {
          "x": 3,
          "y": 2
        },
        {
          "x": 4,
          "y": 2
        },
        {
          "x": 5,
          "y": 2
        },
        {
          "x": 6,
          "y": 2
        }
      ],
      "phase": 0
    },
    "windShifts": [],
    "par": 8,
    "maxTurns": 14,
    "recipe": [
      {
        "maniobra": "trasluchar",
        "rumbo": "mantener",
        "ajuste": "arribar",
        "vela": "cazar",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "orzar",
        "vela": "largar",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "aleta",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "aleta",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "arribar",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "virar",
        "rumbo": "mantener",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      }
    ],
    "briefing": "Viento real del NE a 13 kn. Un nadador patrulla las aguas y se mueve al final de cada orden. Hay islas en el tablero: no termines tu orden sobre ellas. Tendrás que cambiar de banda para progresar.",
    "tip": "El nadador se mueve después de tu orden. Recuerda: el spi solo se lleva en aleta.",
    "swimmers": [
      {
        "path": [
          {
            "x": 3,
            "y": 2
          },
          {
            "x": 4,
            "y": 2
          },
          {
            "x": 5,
            "y": 2
          },
          {
            "x": 6,
            "y": 2
          }
        ],
        "phase": 0
      }
    ]
  },
  {
    "id": 24,
    "name": "La boya esquiva",
    "tier": "avanzado",
    "board": {
      "w": 9,
      "h": 8
    },
    "windFrom": 10,
    "windSpeed": 13,
    "start": {
      "x": 5,
      "y": 1,
      "heading": 15,
      "tack": 1,
      "trim": "larga",
      "jib": "largado",
      "spi": false
    },
    "target": {
      "x": 4,
      "y": 6
    },
    "islands": [
      {
        "x": 8,
        "y": 2
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 8,
        "y": 7
      },
      {
        "x": 2,
        "y": 4
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 7,
        "y": 0
      }
    ],
    "swimmer": {
      "path": [
        {
          "x": 7,
          "y": 3
        },
        {
          "x": 7,
          "y": 4
        },
        {
          "x": 7,
          "y": 5
        },
        {
          "x": 7,
          "y": 6
        },
        {
          "x": 7,
          "y": 7
        }
      ],
      "phase": 0
    },
    "windShifts": [],
    "par": 6,
    "maxTurns": 12,
    "recipe": [
      {
        "maniobra": "ninguna",
        "rumbo": "aleta",
        "ajuste": "mantener",
        "vela": "cazar",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "arribar",
        "vela": "largar",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      }
    ],
    "briefing": "Viento real del SO a 13 kn. Un nadador patrulla las aguas y se mueve al final de cada orden. Hay islas en el tablero: no termines tu orden sobre ellas.",
    "tip": "El nadador se mueve después de tu orden. Recuerda: el spi solo se lleva en aleta.",
    "swimmers": [
      {
        "path": [
          {
            "x": 7,
            "y": 3
          },
          {
            "x": 7,
            "y": 4
          },
          {
            "x": 7,
            "y": 5
          },
          {
            "x": 7,
            "y": 6
          },
          {
            "x": 7,
            "y": 7
          }
        ],
        "phase": 0
      }
    ]
  },
  {
    "id": 25,
    "name": "Aguas revueltas",
    "tier": "avanzado",
    "board": {
      "w": 8,
      "h": 7
    },
    "windFrom": 14,
    "windSpeed": 16,
    "start": {
      "x": 2,
      "y": 3,
      "heading": 3,
      "tack": 1,
      "trim": "larga",
      "jib": "largado",
      "spi": false
    },
    "target": {
      "x": 7,
      "y": 5
    },
    "islands": [
      {
        "x": 2,
        "y": 5
      },
      {
        "x": 1,
        "y": 1
      },
      {
        "x": 0,
        "y": 5
      },
      {
        "x": 5,
        "y": 1
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 0,
        "y": 3
      },
      {
        "x": 7,
        "y": 1
      }
    ],
    "swimmer": {
      "path": [
        {
          "x": 6,
          "y": 4
        },
        {
          "x": 6,
          "y": 5
        },
        {
          "x": 6,
          "y": 6
        },
        {
          "x": 6,
          "y": 6
        }
      ],
      "phase": 3
    },
    "windShifts": [],
    "par": 9,
    "maxTurns": 15,
    "recipe": [
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "virar",
        "rumbo": "largo",
        "ajuste": "orzar",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "arribar",
        "vela": "cazar",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "trasluchar",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      }
    ],
    "briefing": "Viento real del NO a 16 kn. Un nadador patrulla las aguas y se mueve al final de cada orden. Hay islas en el tablero: no termines tu orden sobre ellas. Tendrás que cambiar de banda para progresar.",
    "tip": "El nadador se mueve después de tu orden. Recuerda: el spi solo se lleva en aleta.",
    "swimmers": [
      {
        "path": [
          {
            "x": 6,
            "y": 4
          },
          {
            "x": 6,
            "y": 5
          },
          {
            "x": 6,
            "y": 6
          },
          {
            "x": 6,
            "y": 6
          }
        ],
        "phase": 3
      }
    ]
  },
  {
    "id": 26,
    "name": "La sirena",
    "tier": "avanzado",
    "board": {
      "w": 8,
      "h": 7
    },
    "windFrom": 6,
    "windSpeed": 12,
    "start": {
      "x": 3,
      "y": 1,
      "heading": 14,
      "tack": 1,
      "trim": "larga",
      "jib": "largado",
      "spi": false
    },
    "target": {
      "x": 1,
      "y": 4
    },
    "islands": [
      {
        "x": 4,
        "y": 3
      },
      {
        "x": 0,
        "y": 0
      },
      {
        "x": 4,
        "y": 5
      },
      {
        "x": 6,
        "y": 0
      },
      {
        "x": 0,
        "y": 2
      },
      {
        "x": 6,
        "y": 2
      }
    ],
    "swimmer": {
      "path": [
        {
          "x": 0,
          "y": 5
        },
        {
          "x": 1,
          "y": 5
        },
        {
          "x": 2,
          "y": 5
        },
        {
          "x": 3,
          "y": 5
        }
      ],
      "phase": 1
    },
    "windShifts": [],
    "par": 6,
    "maxTurns": 12,
    "recipe": [
      {
        "maniobra": "trasluchar",
        "rumbo": "mantener",
        "ajuste": "orzar",
        "vela": "cazar",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "aleta",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "virar",
        "rumbo": "largo",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "orzar",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      }
    ],
    "briefing": "Viento real del SE a 12 kn. Un nadador patrulla las aguas y se mueve al final de cada orden. Hay islas en el tablero: no termines tu orden sobre ellas. Tendrás que cambiar de banda para progresar.",
    "tip": "El nadador se mueve después de tu orden. Recuerda: el spi solo se lleva en aleta.",
    "swimmers": [
      {
        "path": [
          {
            "x": 0,
            "y": 5
          },
          {
            "x": 1,
            "y": 5
          },
          {
            "x": 2,
            "y": 5
          },
          {
            "x": 3,
            "y": 5
          }
        ],
        "phase": 1
      }
    ]
  },
  {
    "id": 27,
    "name": "El banco de arena",
    "tier": "avanzado",
    "board": {
      "w": 9,
      "h": 8
    },
    "windFrom": 10,
    "windSpeed": 14,
    "start": {
      "x": 1,
      "y": 3,
      "heading": 2,
      "tack": -1,
      "trim": "larga",
      "jib": "largado",
      "spi": false
    },
    "target": {
      "x": 7,
      "y": 6
    },
    "islands": [
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 1,
        "y": 1
      },
      {
        "x": 7,
        "y": 4
      },
      {
        "x": 3,
        "y": 2
      }
    ],
    "swimmer": {
      "path": [
        {
          "x": 5,
          "y": 7
        },
        {
          "x": 6,
          "y": 7
        },
        {
          "x": 7,
          "y": 7
        },
        {
          "x": 8,
          "y": 7
        }
      ],
      "phase": 3
    },
    "windShifts": [],
    "par": 7,
    "maxTurns": 13,
    "recipe": [
      {
        "maniobra": "trasluchar",
        "rumbo": "mantener",
        "ajuste": "orzar",
        "vela": "cazar",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "aleta",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "trasluchar",
        "rumbo": "mantener",
        "ajuste": "orzar",
        "vela": "largar",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "aleta",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "aleta",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      }
    ],
    "briefing": "Viento real del SO a 14 kn. Un nadador patrulla las aguas y se mueve al final de cada orden. Hay islas en el tablero: no termines tu orden sobre ellas. Tendrás que cambiar de banda para progresar.",
    "tip": "El nadador se mueve después de tu orden. Recuerda: el spi solo se lleva en aleta.",
    "swimmers": [
      {
        "path": [
          {
            "x": 5,
            "y": 7
          },
          {
            "x": 6,
            "y": 7
          },
          {
            "x": 7,
            "y": 7
          },
          {
            "x": 8,
            "y": 7
          }
        ],
        "phase": 3
      }
    ]
  },
  {
    "id": 28,
    "name": "La ruta del coral",
    "tier": "avanzado",
    "board": {
      "w": 8,
      "h": 7
    },
    "windFrom": 0,
    "windSpeed": 12,
    "start": {
      "x": 4,
      "y": 1,
      "heading": 12,
      "tack": -1,
      "trim": "larga",
      "jib": "largado",
      "spi": false
    },
    "target": {
      "x": 1,
      "y": 3
    },
    "islands": [
      {
        "x": 6,
        "y": 3
      },
      {
        "x": 2,
        "y": 5
      },
      {
        "x": 6,
        "y": 0
      },
      {
        "x": 4,
        "y": 5
      },
      {
        "x": 4,
        "y": 3
      },
      {
        "x": 6,
        "y": 6
      }
    ],
    "swimmer": {
      "path": [
        {
          "x": 0,
          "y": 0
        },
        {
          "x": 0,
          "y": 1
        },
        {
          "x": 0,
          "y": 2
        },
        {
          "x": 0,
          "y": 3
        },
        {
          "x": 0,
          "y": 4
        }
      ],
      "phase": 1
    },
    "windShifts": [],
    "par": 7,
    "maxTurns": 13,
    "recipe": [
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "orzar",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "virar",
        "rumbo": "descuartelar",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "virar",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      }
    ],
    "briefing": "Viento real del N a 12 kn. Un nadador patrulla las aguas y se mueve al final de cada orden. Hay islas en el tablero: no termines tu orden sobre ellas. Tendrás que cambiar de banda para progresar.",
    "tip": "El nadador se mueve después de tu orden. Recuerda: el spi solo se lleva en aleta.",
    "swimmers": [
      {
        "path": [
          {
            "x": 0,
            "y": 0
          },
          {
            "x": 0,
            "y": 1
          },
          {
            "x": 0,
            "y": 2
          },
          {
            "x": 0,
            "y": 3
          },
          {
            "x": 0,
            "y": 4
          }
        ],
        "phase": 1
      }
    ]
  },
  {
    "id": 29,
    "name": "Role de brisa",
    "tier": "avanzado",
    "board": {
      "w": 10,
      "h": 8
    },
    "windFrom": 8,
    "windSpeed": 11,
    "start": {
      "x": 8,
      "y": 5,
      "heading": 12,
      "tack": 1,
      "trim": "larga",
      "jib": "largado",
      "spi": false
    },
    "target": {
      "x": 1,
      "y": 6
    },
    "islands": [
      {
        "x": 7,
        "y": 3
      },
      {
        "x": 3,
        "y": 7
      },
      {
        "x": 9,
        "y": 7
      },
      {
        "x": 6,
        "y": 7
      }
    ],
    "swimmer": {
      "path": [
        {
          "x": 2,
          "y": 3
        },
        {
          "x": 2,
          "y": 4
        },
        {
          "x": 2,
          "y": 5
        },
        {
          "x": 2,
          "y": 6
        }
      ],
      "phase": 1
    },
    "windShifts": [
      {
        "turn": 3,
        "to": 14
      }
    ],
    "par": 8,
    "maxTurns": 14,
    "recipe": [
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "virar",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      }
    ],
    "briefing": "Viento real del S a 11 kn. El viento rolará durante la travesía: mira el parte meteorológico. Un nadador patrulla las aguas y se mueve al final de cada orden. Hay islas en el tablero: no termines tu orden sobre ellas. Tendrás que cambiar de banda para progresar.",
    "tip": "El nadador se mueve después de tu orden. Recuerda: el spi solo se lleva en aleta.",
    "swimmers": [
      {
        "path": [
          {
            "x": 2,
            "y": 3
          },
          {
            "x": 2,
            "y": 4
          },
          {
            "x": 2,
            "y": 5
          },
          {
            "x": 2,
            "y": 6
          }
        ],
        "phase": 1
      }
    ]
  },
  {
    "id": 30,
    "name": "El laberinto",
    "tier": "avanzado",
    "board": {
      "w": 10,
      "h": 8
    },
    "windFrom": 0,
    "windSpeed": 16,
    "start": {
      "x": 8,
      "y": 3,
      "heading": 12,
      "tack": -1,
      "trim": "larga",
      "jib": "largado",
      "spi": false
    },
    "target": {
      "x": 3,
      "y": 1
    },
    "islands": [
      {
        "x": 8,
        "y": 5
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 1,
        "y": 0
      },
      {
        "x": 9,
        "y": 0
      },
      {
        "x": 2,
        "y": 4
      }
    ],
    "swimmer": {
      "path": [
        {
          "x": 6,
          "y": 0
        },
        {
          "x": 6,
          "y": 1
        },
        {
          "x": 6,
          "y": 2
        },
        {
          "x": 6,
          "y": 3
        },
        {
          "x": 6,
          "y": 4
        }
      ],
      "phase": 1
    },
    "windShifts": [
      {
        "turn": 4,
        "to": 12
      }
    ],
    "par": 7,
    "maxTurns": 13,
    "recipe": [
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "arribar",
        "vela": "cazar",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "orzar",
        "vela": "largar",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "arribar",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "virar",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "virar",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      }
    ],
    "briefing": "Viento real del N a 16 kn. El viento rolará durante la travesía: mira el parte meteorológico. Un nadador patrulla las aguas y se mueve al final de cada orden. Hay islas en el tablero: no termines tu orden sobre ellas. Tendrás que cambiar de banda para progresar.",
    "tip": "El nadador se mueve después de tu orden. Recuerda: el spi solo se lleva en aleta.",
    "swimmers": [
      {
        "path": [
          {
            "x": 6,
            "y": 0
          },
          {
            "x": 6,
            "y": 1
          },
          {
            "x": 6,
            "y": 2
          },
          {
            "x": 6,
            "y": 3
          },
          {
            "x": 6,
            "y": 4
          }
        ],
        "phase": 1
      }
    ]
  },
  {
    "id": 31,
    "name": "Viento racheado",
    "tier": "avanzado",
    "board": {
      "w": 8,
      "h": 7
    },
    "windFrom": 12,
    "windSpeed": 16,
    "start": {
      "x": 6,
      "y": 3,
      "heading": 15,
      "tack": 1,
      "trim": "cazada",
      "jib": "cazado",
      "spi": false
    },
    "target": {
      "x": 1,
      "y": 2
    },
    "islands": [
      {
        "x": 7,
        "y": 6
      },
      {
        "x": 2,
        "y": 5
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 0,
        "y": 4
      }
    ],
    "swimmer": {
      "path": [
        {
          "x": 4,
          "y": 2
        },
        {
          "x": 5,
          "y": 2
        },
        {
          "x": 6,
          "y": 2
        },
        {
          "x": 7,
          "y": 2
        },
        {
          "x": 7,
          "y": 2
        }
      ],
      "phase": 2
    },
    "windShifts": [
      {
        "turn": 3,
        "to": 8
      }
    ],
    "par": 6,
    "maxTurns": 12,
    "recipe": [
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "virar",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      }
    ],
    "briefing": "Viento real del O a 16 kn. El viento rolará durante la travesía: mira el parte meteorológico. Un nadador patrulla las aguas y se mueve al final de cada orden. Hay islas en el tablero: no termines tu orden sobre ellas. Tendrás que cambiar de banda para progresar.",
    "tip": "El nadador se mueve después de tu orden. Recuerda: el spi solo se lleva en aleta.",
    "swimmers": [
      {
        "path": [
          {
            "x": 4,
            "y": 2
          },
          {
            "x": 5,
            "y": 2
          },
          {
            "x": 6,
            "y": 2
          },
          {
            "x": 7,
            "y": 2
          },
          {
            "x": 7,
            "y": 2
          }
        ],
        "phase": 2
      }
    ]
  },
  {
    "id": 32,
    "name": "La isla doble",
    "tier": "avanzado",
    "board": {
      "w": 10,
      "h": 8
    },
    "windFrom": 10,
    "windSpeed": 14,
    "start": {
      "x": 4,
      "y": 6,
      "heading": 8,
      "tack": -1,
      "trim": "cazada",
      "jib": "cazado",
      "spi": false
    },
    "target": {
      "x": 0,
      "y": 0
    },
    "islands": [
      {
        "x": 2,
        "y": 3
      },
      {
        "x": 6,
        "y": 2
      },
      {
        "x": 6,
        "y": 5
      },
      {
        "x": 2,
        "y": 5
      }
    ],
    "swimmer": {
      "path": [
        {
          "x": 5,
          "y": 3
        },
        {
          "x": 6,
          "y": 3
        },
        {
          "x": 7,
          "y": 3
        },
        {
          "x": 8,
          "y": 3
        }
      ],
      "phase": 1
    },
    "windShifts": [
      {
        "turn": 7,
        "to": 8
      }
    ],
    "par": 9,
    "maxTurns": 15,
    "recipe": [
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "virar",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "arribar",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      }
    ],
    "briefing": "Viento real del SO a 14 kn. El viento rolará durante la travesía: mira el parte meteorológico. Un nadador patrulla las aguas y se mueve al final de cada orden. Hay islas en el tablero: no termines tu orden sobre ellas. Tendrás que cambiar de banda para progresar.",
    "tip": "El nadador se mueve después de tu orden. Recuerda: el spi solo se lleva en aleta.",
    "swimmers": [
      {
        "path": [
          {
            "x": 5,
            "y": 3
          },
          {
            "x": 6,
            "y": 3
          },
          {
            "x": 7,
            "y": 3
          },
          {
            "x": 8,
            "y": 3
          }
        ],
        "phase": 1
      }
    ]
  },
  {
    "id": 33,
    "name": "Corriente cruzada",
    "tier": "avanzado",
    "board": {
      "w": 9,
      "h": 8
    },
    "windFrom": 6,
    "windSpeed": 13,
    "start": {
      "x": 7,
      "y": 3,
      "heading": 13,
      "tack": 1,
      "trim": "larga",
      "jib": "largado",
      "spi": false
    },
    "target": {
      "x": 1,
      "y": 4
    },
    "islands": [
      {
        "x": 1,
        "y": 2
      },
      {
        "x": 7,
        "y": 1
      },
      {
        "x": 3,
        "y": 7
      },
      {
        "x": 5,
        "y": 1
      },
      {
        "x": 8,
        "y": 5
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 3,
        "y": 2
      }
    ],
    "swimmer": {
      "path": [
        {
          "x": 5,
          "y": 4
        },
        {
          "x": 6,
          "y": 4
        },
        {
          "x": 7,
          "y": 4
        },
        {
          "x": 8,
          "y": 4
        },
        {
          "x": 8,
          "y": 4
        }
      ],
      "phase": 1
    },
    "windShifts": [
      {
        "turn": 4,
        "to": 4
      }
    ],
    "par": 7,
    "maxTurns": 13,
    "recipe": [
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "cazar",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "aleta",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "aleta",
        "ajuste": "orzar",
        "vela": "largar",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "trasluchar",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "arribar",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      }
    ],
    "briefing": "Viento real del SE a 13 kn. El viento rolará durante la travesía: mira el parte meteorológico. Un nadador patrulla las aguas y se mueve al final de cada orden. Hay islas en el tablero: no termines tu orden sobre ellas. Tendrás que cambiar de banda para progresar.",
    "tip": "El nadador se mueve después de tu orden. Recuerda: el spi solo se lleva en aleta.",
    "swimmers": [
      {
        "path": [
          {
            "x": 5,
            "y": 4
          },
          {
            "x": 6,
            "y": 4
          },
          {
            "x": 7,
            "y": 4
          },
          {
            "x": 8,
            "y": 4
          },
          {
            "x": 8,
            "y": 4
          }
        ],
        "phase": 1
      }
    ]
  },
  {
    "id": 34,
    "name": "El paso imposible",
    "tier": "avanzado",
    "board": {
      "w": 9,
      "h": 8
    },
    "windFrom": 14,
    "windSpeed": 12,
    "start": {
      "x": 2,
      "y": 5,
      "heading": 4,
      "tack": 1,
      "trim": "larga",
      "jib": "largado",
      "spi": false
    },
    "target": {
      "x": 7,
      "y": 0
    },
    "islands": [
      {
        "x": 7,
        "y": 3
      },
      {
        "x": 2,
        "y": 7
      },
      {
        "x": 0,
        "y": 5
      },
      {
        "x": 4,
        "y": 7
      }
    ],
    "swimmer": {
      "path": [
        {
          "x": 4,
          "y": 6
        },
        {
          "x": 5,
          "y": 6
        },
        {
          "x": 6,
          "y": 6
        },
        {
          "x": 7,
          "y": 6
        }
      ],
      "phase": 3
    },
    "windShifts": [
      {
        "turn": 5,
        "to": 12
      }
    ],
    "par": 7,
    "maxTurns": 13,
    "recipe": [
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "arribar",
        "vela": "cazar",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "aleta",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "trasluchar",
        "rumbo": "largo",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "aleta",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "trasluchar",
        "rumbo": "traves",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "virar",
        "rumbo": "mantener",
        "ajuste": "arribar",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      }
    ],
    "briefing": "Viento real del NO a 12 kn. El viento rolará durante la travesía: mira el parte meteorológico. Un nadador patrulla las aguas y se mueve al final de cada orden. Hay islas en el tablero: no termines tu orden sobre ellas. Tendrás que cambiar de banda para progresar.",
    "tip": "El nadador se mueve después de tu orden. Recuerda: el spi solo se lleva en aleta.",
    "swimmers": [
      {
        "path": [
          {
            "x": 4,
            "y": 6
          },
          {
            "x": 5,
            "y": 6
          },
          {
            "x": 6,
            "y": 6
          },
          {
            "x": 7,
            "y": 6
          }
        ],
        "phase": 3
      }
    ]
  },
  {
    "id": 35,
    "name": "El ojo del huracán",
    "tier": "experto",
    "board": {
      "w": 12,
      "h": 9
    },
    "windFrom": 12,
    "windSpeed": 16,
    "start": {
      "x": 9,
      "y": 4,
      "heading": 15,
      "tack": 1,
      "trim": "cazada",
      "jib": "cazado",
      "spi": false
    },
    "target": {
      "x": 2,
      "y": 5
    },
    "islands": [
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 9,
        "y": 6
      },
      {
        "x": 6,
        "y": 3
      },
      {
        "x": 11,
        "y": 6
      },
      {
        "x": 0,
        "y": 4
      },
      {
        "x": 10,
        "y": 4
      },
      {
        "x": 6,
        "y": 6
      }
    ],
    "swimmer": {
      "path": [
        {
          "x": 5,
          "y": 3
        },
        {
          "x": 5,
          "y": 4
        },
        {
          "x": 5,
          "y": 5
        },
        {
          "x": 5,
          "y": 6
        },
        {
          "x": 5,
          "y": 7
        }
      ],
      "phase": 0
    },
    "windShifts": [
      {
        "turn": 3,
        "to": 14
      },
      {
        "turn": 6,
        "to": 12
      }
    ],
    "par": 8,
    "maxTurns": 14,
    "recipe": [
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "virar",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "virar",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      }
    ],
    "briefing": "Viento real del O a 16 kn. El viento rolará durante la travesía: mira el parte meteorológico. Varios nadadores patrullan las aguas y se mueven al final de cada orden. Hay islas en el tablero: no termines tu orden sobre ellas. Tendrás que cambiar de banda para progresar.",
    "tip": "Los roles cambian el ángulo del viento. Reacciona con orzar o arribar y revisa el aparente.",
    "swimmers": [
      {
        "path": [
          {
            "x": 5,
            "y": 3
          },
          {
            "x": 5,
            "y": 4
          },
          {
            "x": 5,
            "y": 5
          },
          {
            "x": 5,
            "y": 6
          },
          {
            "x": 5,
            "y": 7
          }
        ],
        "phase": 0
      },
      {
        "path": [
          {
            "x": 8,
            "y": 5
          },
          {
            "x": 8,
            "y": 6
          },
          {
            "x": 8,
            "y": 7
          },
          {
            "x": 8,
            "y": 8
          },
          {
            "x": 8,
            "y": 8
          }
        ],
        "phase": 0
      },
      {
        "path": [
          {
            "x": 7,
            "y": 4
          },
          {
            "x": 7,
            "y": 5
          },
          {
            "x": 7,
            "y": 6
          },
          {
            "x": 7,
            "y": 7
          }
        ],
        "phase": 0
      }
    ]
  },
  {
    "id": 36,
    "name": "Tres islas",
    "tier": "experto",
    "board": {
      "w": 11,
      "h": 9
    },
    "windFrom": 14,
    "windSpeed": 18,
    "start": {
      "x": 8,
      "y": 1,
      "heading": 0,
      "tack": 1,
      "trim": "cazada",
      "jib": "cazado",
      "spi": false
    },
    "target": {
      "x": 2,
      "y": 4
    },
    "islands": [
      {
        "x": 7,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 7,
        "y": 2
      },
      {
        "x": 9,
        "y": 1
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 5,
        "y": 4
      },
      {
        "x": 0,
        "y": 4
      },
      {
        "x": 10,
        "y": 3
      }
    ],
    "swimmer": {
      "path": [
        {
          "x": 4,
          "y": 3
        },
        {
          "x": 5,
          "y": 3
        },
        {
          "x": 6,
          "y": 3
        }
      ],
      "phase": 1
    },
    "windShifts": [
      {
        "turn": 3,
        "to": 12
      },
      {
        "turn": 6,
        "to": 10
      }
    ],
    "par": 8,
    "maxTurns": 14,
    "recipe": [
      {
        "maniobra": "virar",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "virar",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "orzar",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      }
    ],
    "briefing": "Viento real del NO a 18 kn. El viento rolará durante la travesía: mira el parte meteorológico. Varios nadadores patrullan las aguas y se mueven al final de cada orden. Hay islas en el tablero: no termines tu orden sobre ellas. Tendrás que cambiar de banda para progresar.",
    "tip": "Los roles cambian el ángulo del viento. Reacciona con orzar o arribar y revisa el aparente.",
    "swimmers": [
      {
        "path": [
          {
            "x": 4,
            "y": 3
          },
          {
            "x": 5,
            "y": 3
          },
          {
            "x": 6,
            "y": 3
          }
        ],
        "phase": 1
      },
      {
        "path": [
          {
            "x": 3,
            "y": 0
          },
          {
            "x": 4,
            "y": 0
          },
          {
            "x": 5,
            "y": 0
          },
          {
            "x": 6,
            "y": 0
          }
        ],
        "phase": 0
      },
      {
        "path": [
          {
            "x": 2,
            "y": 2
          },
          {
            "x": 3,
            "y": 2
          },
          {
            "x": 4,
            "y": 2
          },
          {
            "x": 5,
            "y": 2
          }
        ],
        "phase": 0
      }
    ]
  },
  {
    "id": 37,
    "name": "El nadador veloz",
    "tier": "experto",
    "board": {
      "w": 11,
      "h": 9
    },
    "windFrom": 8,
    "windSpeed": 18,
    "start": {
      "x": 3,
      "y": 3,
      "heading": 2,
      "tack": -1,
      "trim": "larga",
      "jib": "largado",
      "spi": false
    },
    "target": {
      "x": 5,
      "y": 8
    },
    "islands": [
      {
        "x": 9,
        "y": 6
      },
      {
        "x": 7,
        "y": 6
      },
      {
        "x": 5,
        "y": 4
      },
      {
        "x": 10,
        "y": 8
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 1,
        "y": 5
      },
      {
        "x": 5,
        "y": 1
      },
      {
        "x": 3,
        "y": 7
      }
    ],
    "swimmer": {
      "path": [
        {
          "x": 8,
          "y": 6
        },
        {
          "x": 8,
          "y": 7
        },
        {
          "x": 8,
          "y": 8
        },
        {
          "x": 8,
          "y": 8
        },
        {
          "x": 8,
          "y": 8
        }
      ],
      "phase": 2
    },
    "windShifts": [
      {
        "turn": 3,
        "to": 10
      }
    ],
    "par": 11,
    "maxTurns": 17,
    "recipe": [
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "arribar",
        "vela": "cazar",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "trasluchar",
        "rumbo": "aleta",
        "ajuste": "orzar",
        "vela": "largar",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "aleta",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "aleta",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "trasluchar",
        "rumbo": "traves",
        "ajuste": "orzar",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      }
    ],
    "briefing": "Viento real del S a 18 kn. El viento rolará durante la travesía: mira el parte meteorológico. Varios nadadores patrullan las aguas y se mueven al final de cada orden. Hay islas en el tablero: no termines tu orden sobre ellas. Tendrás que cambiar de banda para progresar.",
    "tip": "Los roles cambian el ángulo del viento. Reacciona con orzar o arribar y revisa el aparente.",
    "swimmers": [
      {
        "path": [
          {
            "x": 8,
            "y": 6
          },
          {
            "x": 8,
            "y": 7
          },
          {
            "x": 8,
            "y": 8
          },
          {
            "x": 8,
            "y": 8
          },
          {
            "x": 8,
            "y": 8
          }
        ],
        "phase": 2
      },
      {
        "path": [
          {
            "x": 7,
            "y": 5
          },
          {
            "x": 8,
            "y": 5
          },
          {
            "x": 9,
            "y": 5
          },
          {
            "x": 10,
            "y": 5
          },
          {
            "x": 10,
            "y": 5
          }
        ],
        "phase": 0
      },
      {
        "path": [
          {
            "x": 6,
            "y": 6
          },
          {
            "x": 6,
            "y": 7
          },
          {
            "x": 6,
            "y": 8
          },
          {
            "x": 6,
            "y": 8
          },
          {
            "x": 6,
            "y": 8
          }
        ],
        "phase": 0
      }
    ]
  },
  {
    "id": 38,
    "name": "Viento en contra",
    "tier": "experto",
    "board": {
      "w": 12,
      "h": 9
    },
    "windFrom": 2,
    "windSpeed": 17,
    "start": {
      "x": 10,
      "y": 7,
      "heading": 8,
      "tack": 1,
      "trim": "larga",
      "jib": "largado",
      "spi": false
    },
    "target": {
      "x": 1,
      "y": 5
    },
    "islands": [
      {
        "x": 11,
        "y": 8
      },
      {
        "x": 10,
        "y": 5
      },
      {
        "x": 8,
        "y": 6
      },
      {
        "x": 1,
        "y": 1
      },
      {
        "x": 6,
        "y": 7
      },
      {
        "x": 7,
        "y": 4
      },
      {
        "x": 4,
        "y": 3
      },
      {
        "x": 8,
        "y": 8
      },
      {
        "x": 3,
        "y": 5
      }
    ],
    "swimmer": {
      "path": [
        {
          "x": 5,
          "y": 2
        },
        {
          "x": 5,
          "y": 3
        },
        {
          "x": 5,
          "y": 4
        },
        {
          "x": 5,
          "y": 5
        }
      ],
      "phase": 0
    },
    "windShifts": [
      {
        "turn": 5,
        "to": 12
      },
      {
        "turn": 9,
        "to": 2
      }
    ],
    "par": 11,
    "maxTurns": 17,
    "recipe": [
      {
        "maniobra": "trasluchar",
        "rumbo": "aleta",
        "ajuste": "mantener",
        "vela": "cazar",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      }
    ],
    "briefing": "Viento real del NE a 17 kn. El viento rolará durante la travesía: mira el parte meteorológico. Varios nadadores patrullan las aguas y se mueven al final de cada orden. Hay islas en el tablero: no termines tu orden sobre ellas. Tendrás que cambiar de banda para progresar.",
    "tip": "Los roles cambian el ángulo del viento. Reacciona con orzar o arribar y revisa el aparente.",
    "swimmers": [
      {
        "path": [
          {
            "x": 5,
            "y": 2
          },
          {
            "x": 5,
            "y": 3
          },
          {
            "x": 5,
            "y": 4
          },
          {
            "x": 5,
            "y": 5
          }
        ],
        "phase": 0
      },
      {
        "path": [
          {
            "x": 2,
            "y": 7
          },
          {
            "x": 3,
            "y": 7
          },
          {
            "x": 4,
            "y": 7
          },
          {
            "x": 5,
            "y": 7
          }
        ],
        "phase": 2
      },
      {
        "path": [
          {
            "x": 2,
            "y": 3
          },
          {
            "x": 2,
            "y": 4
          },
          {
            "x": 2,
            "y": 5
          },
          {
            "x": 2,
            "y": 6
          }
        ],
        "phase": 0
      }
    ]
  },
  {
    "id": 39,
    "name": "La regata final",
    "tier": "experto",
    "board": {
      "w": 12,
      "h": 9
    },
    "windFrom": 2,
    "windSpeed": 12,
    "start": {
      "x": 9,
      "y": 1,
      "heading": 13,
      "tack": -1,
      "trim": "larga",
      "jib": "largado",
      "spi": false
    },
    "target": {
      "x": 1,
      "y": 6
    },
    "islands": [
      {
        "x": 9,
        "y": 0
      },
      {
        "x": 5,
        "y": 3
      },
      {
        "x": 3,
        "y": 5
      },
      {
        "x": 8,
        "y": 4
      },
      {
        "x": 3,
        "y": 7
      },
      {
        "x": 6,
        "y": 5
      },
      {
        "x": 10,
        "y": 5
      },
      {
        "x": 7,
        "y": 1
      },
      {
        "x": 10,
        "y": 3
      },
      {
        "x": 1,
        "y": 8
      }
    ],
    "swimmer": {
      "path": [
        {
          "x": 3,
          "y": 2
        },
        {
          "x": 4,
          "y": 2
        },
        {
          "x": 5,
          "y": 2
        }
      ],
      "phase": 0
    },
    "windShifts": [
      {
        "turn": 8,
        "to": 6
      }
    ],
    "par": 10,
    "maxTurns": 16,
    "recipe": [
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "arribar",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "arribar",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "orzar",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "arribar",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "aleta",
        "ajuste": "mantener",
        "vela": "cazar",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "cazar",
        "spi": false
      }
    ],
    "briefing": "Viento real del NE a 12 kn. El viento rolará durante la travesía: mira el parte meteorológico. Varios nadadores patrullan las aguas y se mueven al final de cada orden. Hay islas en el tablero: no termines tu orden sobre ellas.",
    "tip": "Los roles cambian el ángulo del viento. Reacciona con orzar o arribar y revisa el aparente.",
    "swimmers": [
      {
        "path": [
          {
            "x": 3,
            "y": 2
          },
          {
            "x": 4,
            "y": 2
          },
          {
            "x": 5,
            "y": 2
          }
        ],
        "phase": 0
      },
      {
        "path": [
          {
            "x": 5,
            "y": 4
          },
          {
            "x": 5,
            "y": 5
          },
          {
            "x": 5,
            "y": 6
          },
          {
            "x": 5,
            "y": 7
          },
          {
            "x": 5,
            "y": 8
          }
        ],
        "phase": 1
      },
      {
        "path": [
          {
            "x": 6,
            "y": 3
          },
          {
            "x": 7,
            "y": 3
          },
          {
            "x": 8,
            "y": 3
          },
          {
            "x": 9,
            "y": 3
          }
        ],
        "phase": 1
      }
    ]
  },
  {
    "id": 40,
    "name": "Aguas profundas",
    "tier": "experto",
    "board": {
      "w": 10,
      "h": 9
    },
    "windFrom": 12,
    "windSpeed": 12,
    "start": {
      "x": 4,
      "y": 5,
      "heading": 7,
      "tack": -1,
      "trim": "larga",
      "jib": "largado",
      "spi": false
    },
    "target": {
      "x": 7,
      "y": 1
    },
    "islands": [
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 3
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 9,
        "y": 3
      },
      {
        "x": 2,
        "y": 1
      },
      {
        "x": 9,
        "y": 1
      },
      {
        "x": 3,
        "y": 8
      },
      {
        "x": 7,
        "y": 8
      },
      {
        "x": 1,
        "y": 7
      }
    ],
    "swimmer": {
      "path": [
        {
          "x": 5,
          "y": 0
        },
        {
          "x": 6,
          "y": 0
        },
        {
          "x": 7,
          "y": 0
        }
      ],
      "phase": 0
    },
    "windShifts": [
      {
        "turn": 5,
        "to": 8
      }
    ],
    "par": 8,
    "maxTurns": 14,
    "recipe": [
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "orzar",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "arribar",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "arribar",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      }
    ],
    "briefing": "Viento real del O a 12 kn. El viento rolará durante la travesía: mira el parte meteorológico. Varios nadadores patrullan las aguas y se mueven al final de cada orden. Hay islas en el tablero: no termines tu orden sobre ellas.",
    "tip": "Los roles cambian el ángulo del viento. Reacciona con orzar o arribar y revisa el aparente.",
    "swimmers": [
      {
        "path": [
          {
            "x": 5,
            "y": 0
          },
          {
            "x": 6,
            "y": 0
          },
          {
            "x": 7,
            "y": 0
          }
        ],
        "phase": 0
      },
      {
        "path": [
          {
            "x": 2,
            "y": 2
          },
          {
            "x": 2,
            "y": 3
          },
          {
            "x": 2,
            "y": 4
          },
          {
            "x": 2,
            "y": 5
          },
          {
            "x": 2,
            "y": 6
          }
        ],
        "phase": 1
      },
      {
        "path": [
          {
            "x": 5,
            "y": 2
          },
          {
            "x": 6,
            "y": 2
          },
          {
            "x": 7,
            "y": 2
          },
          {
            "x": 8,
            "y": 2
          },
          {
            "x": 9,
            "y": 2
          }
        ],
        "phase": 2
      }
    ]
  },
  {
    "id": 41,
    "name": "La costa brava",
    "tier": "experto",
    "board": {
      "w": 10,
      "h": 9
    },
    "windFrom": 8,
    "windSpeed": 18,
    "start": {
      "x": 4,
      "y": 2,
      "heading": 13,
      "tack": 1,
      "trim": "larga",
      "jib": "largado",
      "spi": false
    },
    "target": {
      "x": 2,
      "y": 6
    },
    "islands": [
      {
        "x": 5,
        "y": 2
      },
      {
        "x": 0,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 2,
        "y": 2
      },
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 0
      },
      {
        "x": 4,
        "y": 6
      }
    ],
    "swimmer": {
      "path": [
        {
          "x": 2,
          "y": 5
        },
        {
          "x": 3,
          "y": 5
        },
        {
          "x": 4,
          "y": 5
        }
      ],
      "phase": 0
    },
    "windShifts": [
      {
        "turn": 7,
        "to": 2
      }
    ],
    "par": 9,
    "maxTurns": 15,
    "recipe": [
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "aleta",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "trasluchar",
        "rumbo": "mantener",
        "ajuste": "arribar",
        "vela": "cazar",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "virar",
        "rumbo": "largo",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "largar",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "arribar",
        "vela": "largar",
        "foque": "mantener",
        "spi": false
      }
    ],
    "briefing": "Viento real del S a 18 kn. El viento rolará durante la travesía: mira el parte meteorológico. Varios nadadores patrullan las aguas y se mueven al final de cada orden. Hay islas en el tablero: no termines tu orden sobre ellas. Tendrás que cambiar de banda para progresar.",
    "tip": "Los roles cambian el ángulo del viento. Reacciona con orzar o arribar y revisa el aparente.",
    "swimmers": [
      {
        "path": [
          {
            "x": 2,
            "y": 5
          },
          {
            "x": 3,
            "y": 5
          },
          {
            "x": 4,
            "y": 5
          }
        ],
        "phase": 0
      },
      {
        "path": [
          {
            "x": 3,
            "y": 3
          },
          {
            "x": 4,
            "y": 3
          },
          {
            "x": 5,
            "y": 3
          }
        ],
        "phase": 1
      },
      {
        "path": [
          {
            "x": 3,
            "y": 6
          },
          {
            "x": 3,
            "y": 7
          },
          {
            "x": 3,
            "y": 8
          },
          {
            "x": 3,
            "y": 8
          }
        ],
        "phase": 0
      }
    ]
  },
  {
    "id": 42,
    "name": "El último bordo",
    "tier": "experto",
    "board": {
      "w": 9,
      "h": 8
    },
    "windFrom": 14,
    "windSpeed": 17,
    "start": {
      "x": 6,
      "y": 5,
      "heading": 7,
      "tack": -1,
      "trim": "larga",
      "jib": "largado",
      "spi": false
    },
    "target": {
      "x": 2,
      "y": 1
    },
    "islands": [
      {
        "x": 8,
        "y": 3
      },
      {
        "x": 5,
        "y": 0
      },
      {
        "x": 5,
        "y": 4
      },
      {
        "x": 8,
        "y": 1
      },
      {
        "x": 6,
        "y": 2
      },
      {
        "x": 4,
        "y": 2
      },
      {
        "x": 7,
        "y": 5
      },
      {
        "x": 0,
        "y": 2
      },
      {
        "x": 5,
        "y": 6
      }
    ],
    "swimmer": {
      "path": [
        {
          "x": 6,
          "y": 0
        },
        {
          "x": 7,
          "y": 0
        },
        {
          "x": 8,
          "y": 0
        },
        {
          "x": 8,
          "y": 0
        },
        {
          "x": 8,
          "y": 0
        }
      ],
      "phase": 1
    },
    "windShifts": [
      {
        "turn": 8,
        "to": 8
      }
    ],
    "par": 10,
    "maxTurns": 16,
    "recipe": [
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "arribar",
        "vela": "cazar",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "aleta",
        "ajuste": "orzar",
        "vela": "largar",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "mantener",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "virar",
        "rumbo": "traves",
        "ajuste": "arribar",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "trasluchar",
        "rumbo": "cenida",
        "ajuste": "arribar",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      }
    ],
    "briefing": "Viento real del NO a 17 kn. El viento rolará durante la travesía: mira el parte meteorológico. Varios nadadores patrullan las aguas y se mueven al final de cada orden. Hay islas en el tablero: no termines tu orden sobre ellas. Tendrás que cambiar de banda para progresar.",
    "tip": "Los roles cambian el ángulo del viento. Reacciona con orzar o arribar y revisa el aparente.",
    "swimmers": [
      {
        "path": [
          {
            "x": 6,
            "y": 0
          },
          {
            "x": 7,
            "y": 0
          },
          {
            "x": 8,
            "y": 0
          },
          {
            "x": 8,
            "y": 0
          },
          {
            "x": 8,
            "y": 0
          }
        ],
        "phase": 1
      },
      {
        "path": [
          {
            "x": 4,
            "y": 3
          },
          {
            "x": 4,
            "y": 4
          },
          {
            "x": 4,
            "y": 5
          }
        ],
        "phase": 1
      },
      {
        "path": [
          {
            "x": 7,
            "y": 1
          },
          {
            "x": 7,
            "y": 2
          },
          {
            "x": 7,
            "y": 3
          },
          {
            "x": 7,
            "y": 4
          }
        ],
        "phase": 0
      }
    ]
  },
  {
    "id": 43,
    "name": "Tempestad",
    "tier": "experto",
    "board": {
      "w": 10,
      "h": 9
    },
    "windFrom": 6,
    "windSpeed": 18,
    "start": {
      "x": 4,
      "y": 4,
      "heading": 2,
      "tack": -1,
      "trim": "larga",
      "jib": "largado",
      "spi": false
    },
    "target": {
      "x": 6,
      "y": 8
    },
    "islands": [
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 8,
        "y": 8
      },
      {
        "x": 4,
        "y": 7
      },
      {
        "x": 5,
        "y": 4
      },
      {
        "x": 3,
        "y": 5
      },
      {
        "x": 5,
        "y": 2
      },
      {
        "x": 7,
        "y": 4
      },
      {
        "x": 9,
        "y": 6
      }
    ],
    "swimmer": {
      "path": [
        {
          "x": 6,
          "y": 5
        },
        {
          "x": 7,
          "y": 5
        },
        {
          "x": 8,
          "y": 5
        },
        {
          "x": 9,
          "y": 5
        },
        {
          "x": 9,
          "y": 5
        }
      ],
      "phase": 3
    },
    "windShifts": [
      {
        "turn": 5,
        "to": 2
      }
    ],
    "par": 8,
    "maxTurns": 14,
    "recipe": [
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "arribar",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "virar",
        "rumbo": "traves",
        "ajuste": "arribar",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      }
    ],
    "briefing": "Viento real del SE a 18 kn. El viento rolará durante la travesía: mira el parte meteorológico. Varios nadadores patrullan las aguas y se mueven al final de cada orden. Hay islas en el tablero: no termines tu orden sobre ellas. Tendrás que cambiar de banda para progresar.",
    "tip": "Los roles cambian el ángulo del viento. Reacciona con orzar o arribar y revisa el aparente.",
    "swimmers": [
      {
        "path": [
          {
            "x": 6,
            "y": 5
          },
          {
            "x": 7,
            "y": 5
          },
          {
            "x": 8,
            "y": 5
          },
          {
            "x": 9,
            "y": 5
          },
          {
            "x": 9,
            "y": 5
          }
        ],
        "phase": 3
      },
      {
        "path": [
          {
            "x": 5,
            "y": 6
          },
          {
            "x": 6,
            "y": 6
          },
          {
            "x": 7,
            "y": 6
          },
          {
            "x": 8,
            "y": 6
          }
        ],
        "phase": 1
      },
      {
        "path": [
          {
            "x": 3,
            "y": 8
          },
          {
            "x": 4,
            "y": 8
          },
          {
            "x": 5,
            "y": 8
          }
        ],
        "phase": 0
      }
    ]
  },
  {
    "id": 44,
    "name": "La gran regata",
    "tier": "experto",
    "board": {
      "w": 12,
      "h": 9
    },
    "windFrom": 12,
    "windSpeed": 12,
    "start": {
      "x": 4,
      "y": 7,
      "heading": 2,
      "tack": 1,
      "trim": "larga",
      "jib": "largado",
      "spi": false
    },
    "target": {
      "x": 9,
      "y": 7
    },
    "islands": [
      {
        "x": 6,
        "y": 5
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 8
      },
      {
        "x": 8,
        "y": 5
      },
      {
        "x": 7,
        "y": 7
      },
      {
        "x": 10,
        "y": 4
      },
      {
        "x": 11,
        "y": 8
      }
    ],
    "swimmer": {
      "path": [
        {
          "x": 11,
          "y": 4
        },
        {
          "x": 11,
          "y": 5
        },
        {
          "x": 11,
          "y": 6
        }
      ],
      "phase": 0
    },
    "windShifts": [
      {
        "turn": 5,
        "to": 10
      }
    ],
    "par": 8,
    "maxTurns": 14,
    "recipe": [
      {
        "maniobra": "trasluchar",
        "rumbo": "mantener",
        "ajuste": "arribar",
        "vela": "cazar",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "aleta",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "trasluchar",
        "rumbo": "largo",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "mantener",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "cenida",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "virar",
        "rumbo": "traves",
        "ajuste": "mantener",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      }
    ],
    "briefing": "Viento real del O a 12 kn. El viento rolará durante la travesía: mira el parte meteorológico. Varios nadadores patrullan las aguas y se mueven al final de cada orden. Hay islas en el tablero: no termines tu orden sobre ellas. Tendrás que cambiar de banda para progresar.",
    "tip": "Los roles cambian el ángulo del viento. Reacciona con orzar o arribar y revisa el aparente.",
    "swimmers": [
      {
        "path": [
          {
            "x": 11,
            "y": 4
          },
          {
            "x": 11,
            "y": 5
          },
          {
            "x": 11,
            "y": 6
          }
        ],
        "phase": 0
      },
      {
        "path": [
          {
            "x": 8,
            "y": 6
          },
          {
            "x": 8,
            "y": 7
          },
          {
            "x": 8,
            "y": 8
          },
          {
            "x": 8,
            "y": 8
          }
        ],
        "phase": 2
      },
      {
        "path": [
          {
            "x": 10,
            "y": 6
          },
          {
            "x": 10,
            "y": 7
          },
          {
            "x": 10,
            "y": 8
          },
          {
            "x": 10,
            "y": 8
          },
          {
            "x": 10,
            "y": 8
          }
        ],
        "phase": 1
      }
    ]
  },
  {
    "id": 45,
    "name": "Maestría",
    "tier": "experto",
    "board": {
      "w": 9,
      "h": 8
    },
    "windFrom": 0,
    "windSpeed": 18,
    "start": {
      "x": 1,
      "y": 3,
      "heading": 4,
      "tack": 1,
      "trim": "larga",
      "jib": "largado",
      "spi": false
    },
    "target": {
      "x": 6,
      "y": 2
    },
    "islands": [
      {
        "x": 0,
        "y": 3
      },
      {
        "x": 7,
        "y": 0
      },
      {
        "x": 2,
        "y": 0
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 7,
        "y": 4
      },
      {
        "x": 2,
        "y": 5
      },
      {
        "x": 8,
        "y": 2
      },
      {
        "x": 5,
        "y": 0
      }
    ],
    "swimmer": {
      "path": [
        {
          "x": 4,
          "y": 3
        },
        {
          "x": 5,
          "y": 3
        },
        {
          "x": 6,
          "y": 3
        },
        {
          "x": 7,
          "y": 3
        },
        {
          "x": 8,
          "y": 3
        }
      ],
      "phase": 1
    },
    "windShifts": [
      {
        "turn": 5,
        "to": 14
      }
    ],
    "par": 9,
    "maxTurns": 15,
    "recipe": [
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "arribar",
        "vela": "cazar",
        "foque": "mantener",
        "spi": true
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "arribar",
        "vela": "largar",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "traves",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "aleta",
        "ajuste": "orzar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "largo",
        "ajuste": "mantener",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "arribar",
        "vela": "mantener",
        "foque": "mantener",
        "spi": false
      },
      {
        "maniobra": "ninguna",
        "rumbo": "descuartelar",
        "ajuste": "orzar",
        "vela": "cazar",
        "foque": "cazar",
        "spi": false
      },
      {
        "maniobra": "virar",
        "rumbo": "descuartelar",
        "ajuste": "arribar",
        "vela": "largar",
        "foque": "largar",
        "spi": false
      }
    ],
    "briefing": "Viento real del N a 18 kn. El viento rolará durante la travesía: mira el parte meteorológico. Varios nadadores patrullan las aguas y se mueven al final de cada orden. Hay islas en el tablero: no termines tu orden sobre ellas. Tendrás que cambiar de banda para progresar.",
    "tip": "Los roles cambian el ángulo del viento. Reacciona con orzar o arribar y revisa el aparente.",
    "swimmers": [
      {
        "path": [
          {
            "x": 4,
            "y": 3
          },
          {
            "x": 5,
            "y": 3
          },
          {
            "x": 6,
            "y": 3
          },
          {
            "x": 7,
            "y": 3
          },
          {
            "x": 8,
            "y": 3
          }
        ],
        "phase": 1
      },
      {
        "path": [
          {
            "x": 4,
            "y": 1
          },
          {
            "x": 5,
            "y": 1
          },
          {
            "x": 6,
            "y": 1
          },
          {
            "x": 7,
            "y": 1
          }
        ],
        "phase": 1
      },
      {
        "path": [
          {
            "x": 3,
            "y": 3
          },
          {
            "x": 3,
            "y": 4
          },
          {
            "x": 3,
            "y": 5
          }
        ],
        "phase": 2
      }
    ]
  }
];
  if (typeof module === "object" && module.exports) module.exports = LEVELS;
  root.REGATA_LEVELS = LEVELS;
})(typeof globalThis !== "undefined" ? globalThis : this);

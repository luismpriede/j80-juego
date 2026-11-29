/*
 * Regata del Viento — motor de reglas.
 *
 * Se puede usar desde el navegador (window.RegataEngine) y desde Node
 * (module.exports). No depende del DOM.
 *
 * El tablero es una cuadrícula de casillas; cada casilla se identifica con
 * una letra de columna y un número de fila (y = 0 es la fila 1, abajo).
 * El barco se mueve por el plano continuo para poder navegar a 22,5°.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.RegataEngine = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const COMPASS = [
    'N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE',
    'S', 'SSO', 'SO', 'OSO', 'O', 'ONO', 'NO', 'NNO'
  ];
  const ANGLE = 22.5;
  const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  /* Datos de clase J/80 (aproximados, para la ficha didáctica). */
  const J80 = {
    clase: 'J/80',
    eslora: 8.00,
    esloraFlotacion: 7.50,
    manga: 2.51,
    calado: 1.50,
    desplazamiento: 1450,
    mayor: 21,
    foque: 14,
    spi: 65,
    tripulacion: '3–4'
  };

  const COURSES = {
    cenida: { key: 'cenida', label: 'Ceñida', angle: 45, points: 2, trim: 'cazada', jib: 'cazado', spi: false },
    descuartelar: { key: 'descuartelar', label: 'Descuartelar', angle: 67.5, points: 3, trim: 'cazada', jib: 'cazado', spi: false },
    traves: { key: 'traves', label: 'Través', angle: 90, points: 4, trim: 'larga', jib: 'largado', spi: false },
    largo: { key: 'largo', label: 'Largo', angle: 135, points: 6, trim: 'larga', jib: 'largado', spi: false },
    aleta: { key: 'aleta', label: 'Aleta', angle: 157.5, points: 7, trim: 'larga', jib: 'largado', spi: true }
  };
  const COURSE_KEYS = ['cenida', 'descuartelar', 'traves', 'largo', 'aleta'];

  const MANIOBRAS = {
    ninguna: 'Ninguna',
    virar: 'Virar',
    trasluchar: 'Trasluchar'
  };
  const AJUSTES = {
    mantener: 'Mantener',
    orzar: 'Orzar',
    arribar: 'Arribar'
  };
  const VELAS = {
    mantener: 'Mantener',
    cazar: 'Cazar',
    largar: 'Largar'
  };
  const FOQUES = {
    mantener: 'Mantener',
    cazar: 'Cazar',
    largar: 'Largar'
  };
  const RUMBOS = {
    mantener: 'Mantener',
    cenida: 'Ceñida',
    descuartelar: 'Descuartelar',
    traves: 'Través',
    largo: 'Largo',
    aleta: 'Aleta'
  };

  const POINTS = {
    proa: { key: 'proa', label: 'Proa al viento', trim: null, jib: null, spi: false },
    cenida: { key: 'cenida', label: 'Ceñida', trim: 'cazada', jib: 'cazado', spi: false },
    descuartelar: { key: 'descuartelar', label: 'Descuartelar', trim: 'cazada', jib: 'cazado', spi: false },
    traves: { key: 'traves', label: 'Través', trim: 'larga', jib: 'largado', spi: false },
    largo: { key: 'largo', label: 'Largo', trim: 'larga', jib: 'largado', spi: false },
    aleta: { key: 'aleta', label: 'Aleta', trim: 'larga', jib: 'largado', spi: true },
    popa: { key: 'popa', label: 'Popa cerrada', trim: 'larga', jib: 'largado', spi: false }
  };

  /* Velocidad estimada del J/80 como fracción del viento real.
     Es una polar simplificada para calcular el viento aparente y la veleta. */
  const BSP_FRACTION = {
    proa: 0,
    cenida: 0.46,
    descuartelar: 0.54,
    traves: 0.64,
    largo: 0.70,
    aleta: 0.58
  };

  function normIdx(i) {
    return ((Math.round(i) % 16) + 16) % 16;
  }

  function angleOf(idx) {
    return normIdx(idx) * ANGLE;
  }

  function norm360(deg) {
    let d = deg % 360;
    if (d < 0) d += 360;
    if (d >= 360) d -= 360;
    return d;
  }

  /** Diferencia en puntos de compás, en (-8, 8]. Positivo = horario. */
  function deltaPoints(fromIdx, toIdx) {
    let d = (normIdx(toIdx) - normIdx(fromIdx) + 16) % 16;
    if (d > 8) d -= 16;
    return d;
  }

  function deltaDegrees(fromIdx, toIdx) {
    return deltaPoints(fromIdx, toIdx) * ANGLE;
  }

  /** Diferencia angular en grados, en (-180, 180]. */
  function angleDelta(fromDeg, toDeg) {
    let d = (toDeg - fromDeg) % 360;
    if (d > 180) d -= 360;
    if (d <= -180) d += 360;
    return d;
  }

  function round1(n) {
    return Math.round(n * 10) / 10;
  }

  function windSpeedOf(level, boat) {
    if (boat && boat.windSpeed != null) return boat.windSpeed;
    return level.windSpeed != null ? level.windSpeed : 12;
  }

  /** Velocidad estimada del barco (nudos) según rumbo, viento y velas.
      No se usa para mover casillas: sirve para calcular la veleta aparente.
      Con spi el J/80 puede planear y la veleta se adelanta mucho. */
  function boatSpeed(level, boat, pos) {
    if (boat.mainUp === false) return 0;
    if (boat.jibUp === false && !boat.spi) return 0;
    const tws = windSpeedOf(level, boat);
    if (!pos || pos.key === 'proa' || pos.key === 'popa') return 0;
    let bsp = tws * (BSP_FRACTION[pos.key] || 0);
    if (pos.key === 'aleta' && boat.spi) bsp *= 1.5;
    bsp = Math.min(bsp, 11.0);
    if (boat.trim !== pos.trim) bsp *= 0.82;
    if (boat.jib !== pos.jib) bsp *= 0.9;
    return round1(bsp);
  }

  /**
   * Viento aparente: suma vectorial del viento real y la velocidad del barco.
   * La veleta marca la dirección DESDE la que llega el aparente, no el real.
   */
  function apparentWind(level, boat, pos, bsp) {
    const wind = boat.wind == null ? level.windFrom : normIdx(boat.wind);
    const heading = normIdx(boat.heading);
    const tws = windSpeedOf(level, boat);
    const windAngle = angleOf(wind);
    const headingAngle = angleOf(heading);
    const toRad = Math.PI / 180;

    // vector del viento real: apunta hacia donde sopla
    const wTo = (windAngle + 180) * toRad;
    const wx = Math.sin(wTo) * tws;
    const wy = Math.cos(wTo) * tws;
    // vector del barco
    const bx = Math.sin(headingAngle * toRad) * bsp;
    const by = Math.cos(headingAngle * toRad) * bsp;
    // vector relativo del aire (desde la fuente aparente hacia el barco)
    const fx = bx - wx;
    const fy = by - wy;
    const appSpeed = Math.hypot(fx, fy);
    const fromDeg = appSpeed < 1e-9
      ? windAngle
      : norm360(Math.atan2(fx, fy) * 180 / Math.PI);
    const appAwa = angleDelta(fromDeg, headingAngle);
    const appPos = pointOfSail(appAwa);
    const idx = normIdx(Math.round(fromDeg / ANGLE));
    const rel = angleDelta(headingAngle, fromDeg);

    return {
      speed: round1(appSpeed),
      fromAngle: round1(fromDeg),
      fromIdx: idx,
      fromName: COMPASS[idx],
      awa: appAwa,
      awaAbs: Math.abs(appAwa),
      pos: appPos,
      bsp: bsp,
      tws: tws,
      deltaAngle: round1(Math.abs(angleDelta(windAngle, fromDeg))),
      deltaSpeed: round1(appSpeed - tws),
      relAngle: rel
    };
  }

  function pointOfSail(awaDeg) {
    const a = Math.abs(awaDeg);
    if (a < 45) return POINTS.proa;
    if (a < 56.25) return POINTS.cenida;
    if (a < 78.75) return POINTS.descuartelar;
    if (a < 101.25) return POINTS.traves;
    if (a < 146.25) return POINTS.largo;
    if (a < 168.75) return POINTS.aleta;
    return POINTS.popa;
  }

  function trimLabel(trim) {
    return trim === 'larga' ? 'larga' : 'cazada';
  }

  function colLetter(x) {
    const i = Math.round(x);
    return LETTERS[i] || '?';
  }

  function coordLabel(x, y) {
    return colLetter(x) + (Math.round(y) + 1);
  }

  function cellOf(x, y) {
    return { x: Math.round(x), y: Math.round(y) };
  }

  function sameCell(a, b) {
    if (!a || !b) return false;
    return Math.round(a.x) === Math.round(b.x) && Math.round(a.y) === Math.round(b.y);
  }

  function islandAt(level, x, y) {
    if (!level.islands) return false;
    const cx = Math.round(x);
    const cy = Math.round(y);
    return level.islands.some(function (i) { return i.x === cx && i.y === cy; });
  }

  function swimmersOf(level) {
    if (!level) return [];
    if (Array.isArray(level.swimmers) && level.swimmers.length) {
      return level.swimmers.filter(function (s) { return s && s.path && s.path.length; });
    }
    return level.swimmer ? [level.swimmer] : [];
  }

  function swimmerPosition(swimmer, turns) {
    if (!swimmer || !swimmer.path || !swimmer.path.length) return null;
    const path = swimmer.path;
    const phase = swimmer.phase || 0;
    const idx = ((turns + phase) % path.length + path.length) % path.length;
    return path[idx];
  }

  function swimmerAt(level, turns, index) {
    const list = swimmersOf(level);
    return swimmerPosition(list[index || 0], turns);
  }

  function swimmersAt(level, turns) {
    return swimmersOf(level).map(function (swimmer, index) {
      const from = swimmerPosition(swimmer, turns - 1);
      const to = swimmerPosition(swimmer, turns);
      return { from: from, to: to, cell: to, index: index };
    });
  }

  function windShiftsAt(level, turn) {
    if (!level.windShifts) return [];
    return level.windShifts.filter(function (s) { return s.turn === turn; });
  }

  function createBoat(level) {
    const heading = normIdx(level.start.heading);
    const wind = normIdx(level.windFrom);
    const tack = level.start.tack || (deltaPoints(wind, heading) > 0 ? 1 : -1);
    const pos = pointOfSail(deltaDegrees(wind, heading));
    const startJib = level.start.jib === 'cazado' || level.start.jib === 'largado'
      ? level.start.jib
      : (pos.jib || 'cazado');
    return {
      x: level.start.x,
      y: level.start.y,
      heading: heading,
      tack: tack,
      trim: level.start.trim === 'larga' || level.start.trim === 'cazada'
        ? level.start.trim
        : (pos.trim || 'cazada'),
      jib: startJib,
      spi: !!level.start.spi,
      mainUp: true,
      jibUp: true,
      wind: wind,
      windSpeed: windSpeedOf(level),
      turn: 0
    };
  }

  function boatInfo(level, boat) {
    const wind = boat.wind == null ? level.windFrom : normIdx(boat.wind);
    const heading = normIdx(boat.heading);
    const awa = deltaDegrees(wind, heading);
    const pos = pointOfSail(awa);
    const tack = (Math.abs(awa) > 0 && Math.abs(awa) < 180)
      ? (awa > 0 ? 1 : -1)
      : (boat.tack > 0 ? 1 : -1);
    const bsp = boatSpeed(level, boat, pos);
    const apparent = apparentWind(level, Object.assign({}, boat, {
      wind: wind, heading: heading,
      trim: boat.trim, jib: boat.jib, spi: boat.spi
    }), pos, bsp);
    const spiAleta = pos.key === 'aleta' && !!boat.spi;
    const trimRequired = spiAleta ? 'cazada' : pos.trim;
    const jibRequired = spiAleta ? null : pos.jib;
    const spiRequired = !!pos.spi;

    return {
      wind: wind,
      windName: COMPASS[wind],
      windAngle: angleOf(wind),
      windSpeed: windSpeedOf(level, boat),
      heading: heading,
      headingName: COMPASS[heading],
      headingAngle: angleOf(heading),
      awa: awa,
      awaAbs: Math.abs(awa),
      pos: pos,
      tack: tack,
      tackLabel: tack > 0 ? 'babor' : 'estribor',
      trim: boat.trim,
      trimLabel: trimLabel(boat.trim),
      jib: boat.jib,
      jibLabel: boat.jib === 'largado' ? 'largado' : 'cazado',
      mainUp: boat.mainUp !== false,
      jibUp: boat.jibUp !== false,
      spi: !!boat.spi,
      spiLabel: boat.spi ? 'izado' : 'arriado',
      trimRequired: trimRequired,
      jibRequired: jibRequired,
      spiRequired: spiRequired,
      mainOk: !trimRequired || boat.trim === trimRequired,
      jibOk: !jibRequired || boat.jib === jibRequired,
      spiOk: !spiRequired || !!boat.spi,
      bsp: bsp,
      apparent: apparent,
      vaneRel: apparent.relAngle,
      coord: coordLabel(boat.x, boat.y)
    };
  }

  function orderLabel(order) {
    const bits = [];
    if (order.maniobra && order.maniobra !== 'ninguna') bits.push(MANIOBRAS[order.maniobra]);
    if (order.rumbo && order.rumbo !== 'mantener') bits.push(RUMBOS[order.rumbo]);
    if (order.ajuste && order.ajuste !== 'mantener') bits.push(AJUSTES[order.ajuste]);
    if (order.vela && order.vela !== 'mantener') bits.push('Mayor: ' + VELAS[order.vela]);
    if (order.foque && order.foque !== 'mantener') bits.push('Foque: ' + FOQUES[order.foque]);
    if (order.spi) bits.push('Spi izado');
    return bits.length ? bits.join(' · ') : 'Mantener rumbo y velas';
  }

  function normalizeOrder(order) {
    return {
      maniobra: MANIOBRAS[order && order.maniobra] ? order.maniobra : 'ninguna',
      rumbo: RUMBOS[order && order.rumbo] ? order.rumbo : 'mantener',
      ajuste: AJUSTES[order && order.ajuste] ? order.ajuste : 'mantener',
      vela: VELAS[order && order.vela] ? order.vela : 'mantener',
      foque: FOQUES[order && order.foque] ? order.foque : 'mantener',
      spi: !!(order && order.spi)
    };
  }

  function msg(type, text) {
    return { type: type, text: text };
  }

  /**
   * Resuelve una orden sin mover al nadador ni comprobar la meta.
   * Devuelve el estado resultante y los mensajes para el diario de a bordo.
   */
  function resolveOrder(level, boat, rawOrder) {
    const order = normalizeOrder(rawOrder);
    const wind = boat.wind == null ? level.windFrom : normIdx(boat.wind);
    const windSpeed = windSpeedOf(level, boat);
    const before = boatInfo(level, Object.assign({}, boat, { wind: wind, windSpeed: windSpeed }));
    const messages = [];

    let heading = normIdx(boat.heading);
    let tack = boat.tack > 0 ? 1 : -1;
    const initialAwa = deltaDegrees(wind, heading);
    if (Math.abs(initialAwa) > 0 && Math.abs(initialAwa) < 180) {
      tack = initialAwa > 0 ? 1 : -1;
    }
    let trim = boat.trim === 'larga' ? 'larga' : 'cazada';
    let jib = boat.jib === 'largado' ? 'largado' : 'cazado';
    let spi = !!boat.spi;
    const mainUp = boat.mainUp !== false;
    const jibUp = boat.jibUp !== false;
    let ok = true;
    let stalled = false;
    let moved = 0;
    let speed = 0;
    let blocked = null;
    let reason = null;

    const stateNow = function () {
      return {
        x: boat.x, y: boat.y, heading: heading, tack: tack,
        trim: trim, jib: jib, spi: spi, mainUp: mainUp, jibUp: jibUp,
        wind: wind, windSpeed: windSpeed
      };
    };

    const fail = function (kind, text) {
      const original = {
        x: boat.x, y: boat.y, heading: normIdx(boat.heading), tack: boat.tack,
        trim: boat.trim, jib: boat.jib, spi: !!boat.spi,
        mainUp: mainUp, jibUp: jibUp,
        wind: wind, windSpeed: windSpeed
      };
      return {
        ok: false,
        stalled: kind === 'irons',
        moved: 0,
        speed: 0,
        blocked: null,
        reason: kind,
        before: before,
        after: boatInfo(level, original),
        state: original,
        order: order,
        messages: [msg('bad', text)]
      };
    };

    if (!mainUp) {
      return fail('sails', 'La vela mayor está arriada: ízala antes de navegar.');
    }

    // Las velas se ajustan antes de comprobar el rumbo; el spi se iza o arria
    // como estado deseado y solo es válido en aleta.
    if (order.vela === 'cazar') trim = 'cazada';
    if (order.vela === 'largar') trim = 'larga';
    if (order.foque === 'cazar') jib = 'cazado';
    if (order.foque === 'largar') jib = 'largado';
    if (order.spi) spi = true;
    else spi = false;

    if (!jibUp && !spi) {
      return fail('sails', 'El foque está arriado y no hay spi: iza el foque o el spi para avanzar.');
    }

    const awa0 = deltaDegrees(wind, heading);
    const abs0 = Math.abs(awa0);

    /* --- 1. Proa al viento: solo se sale arribando ---------------------- */
    if (abs0 < 45) {
      if (order.ajuste !== 'arribar') {
        return fail('irons',
          'Estás proa al viento (en facha): el barco no avanza. Ordena ARRIBAR para coger rumbo.');
      }
      heading = normIdx(wind + tack * 2);
      messages.push(msg('good', 'El barco cae y vuelve a coger rumbo a 45° del viento.'));
    } else {
      /* --- 2. Maniobra -------------------------------------------------- */
      if (order.maniobra === 'virar') {
        if (abs0 < 45 || abs0 > 67.5) {
          return fail('maniobra',
            'No puedes virar desde ' + pointOfSail(awa0).label.toLowerCase() +
            ': se vira con el viento de proa (ceñida o descuartelar).');
        }
        heading = normIdx(2 * wind - heading);
        tack = -tack;
        messages.push(msg('good', 'Virada completada: ahora navegas por la banda de ' + (tack > 0 ? 'babor' : 'estribor') + '.'));
      } else if (order.maniobra === 'trasluchar') {
        if (abs0 < 112.5) {
          return fail('maniobra',
            'No puedes trasluchar desde ' + pointOfSail(awa0).label.toLowerCase() +
            ': se traslucha con el viento de popa (largo o aleta).');
        }
        heading = normIdx(2 * wind + 16 - heading);
        tack = -tack;
        messages.push(msg('good', 'Trasluchada completada: ahora navegas por la banda de ' + (tack > 0 ? 'babor' : 'estribor') + '.'));
      }

      /* --- 3. Rumbo ----------------------------------------------------- */
      if (order.rumbo !== 'mantener') {
        const course = COURSES[order.rumbo];
        const desired = normIdx(wind + tack * course.points);
        const delta = deltaPoints(heading, desired);
        if (Math.abs(delta) > 4) {
          return fail('giro',
            'Giro de ' + Math.abs(delta * ANGLE) + '°: demasiado para un solo turno (máximo 90°). ' +
            'Orza o arriba primero, o cambia de banda.');
        }
        heading = desired;
        messages.push(msg('info', 'Rumbo puesto a ' + course.label.toLowerCase() + '.'));
      }

      /* --- 4. Ajuste fino ---------------------------------------------- */
      if (order.ajuste === 'orzar' || order.ajuste === 'arribar') {
        const absPts = Math.abs(deltaPoints(wind, heading));
        const newPts = Math.max(0, Math.min(8, absPts + (order.ajuste === 'orzar' ? -1 : 1)));
        heading = normIdx(wind + tack * newPts);
        messages.push(msg('info', order.ajuste === 'orzar'
          ? 'Orzas hacia el viento.'
          : 'Arribas alejándote del viento.'));
      }
    }

    const awa = deltaDegrees(wind, heading);
    const pos = pointOfSail(awa);

    /* --- 5. Spi: solo tiene sentido en aleta ---------------------------- */
    if (spi && pos.key === 'popa') {
      spi = false;
      messages.push(msg('warn',
        'En popa cerrada el spi no sirve: se arria. Alarga mayor y foque y orza hacia la aleta para salir.'));
    } else if (spi && pos.key !== 'aleta') {
      spi = false;
      messages.push(msg('warn', 'El spi solo se lleva en aleta: se arria.'));
    } else if (spi && !boat.spi) {
      messages.push(msg('info', 'Spi izado: el gennaker tira en aleta.'));
    } else if (!spi && boat.spi) {
      messages.push(msg('info', 'Spi arriado.'));
    }

    /* --- 6. Popa cerrada: no se navega con las velas encontradas -------- */
    if (pos.key === 'popa') {
      stalled = true;
      messages.push(msg('warn',
        'Popa cerrada: el barco no avanza. Alarga mayor y foque (sin spi) y usa el timón para orzar hacia la aleta.'));
      return {
        ok: true,
        stalled: true,
        moved: 0,
        speed: 0,
        blocked: null,
        reason: 'popa',
        before: before,
        after: boatInfo(level, stateNow()),
        state: stateNow(),
        order: order,
        messages: messages
      };
    }

    /* --- 7. Zona muerta ------------------------------------------------- */
    if (pos.key === 'proa') {
      stalled = true;
      messages.push(msg('bad',
        '¡Proa al viento! El barco se queda en facha y no avanza. Ordena ARRIBAR para salir.'));
      return {
        ok: true,
        stalled: true,
        moved: 0,
        speed: 0,
        blocked: null,
        reason: 'irons',
        before: before,
        after: boatInfo(level, stateNow()),
        state: stateNow(),
        order: order,
        messages: messages
      };
    }

    /* --- 8. Velocidad y trimado: mayor y foque son distintos ------------ */
    speed = 1;
    const spiAleta = pos.key === 'aleta' && spi;
    const mainNeed = spiAleta ? 'cazada' : pos.trim;
    const jibNeed = spiAleta ? null : pos.jib;
    if (mainNeed && trim !== mainNeed) {
      speed = 0.5;
      messages.push(msg('warn',
        (spiAleta ? 'Con spi la mayor va cazada' : pos.label + ' pide la mayor ' + trimLabel(mainNeed)) +
        ' y llevas ' + trimLabel(trim) + '. Avanzas a media velocidad.'));
    }
    if (jibNeed && jib !== jibNeed) {
      speed = 0.5;
      messages.push(msg('warn',
        pos.label + ' pide el foque ' + (jibNeed === 'largado' ? 'largado' : 'cazado') +
        ' y lo llevas ' + (jib === 'largado' ? 'largado' : 'cazado') +
        '. Avanzas a media velocidad.'));
    }
    if (pos.key === 'aleta' && !spi) {
      speed = 0.5;
      messages.push(msg('warn',
        'En aleta el spi es la vela que da el empuje extra. Sin spi avanzas a media velocidad.'));
    }
    if (spiAleta && trim === 'cazada') {
      speed = 1.5;
      messages.push(msg('good',
        'El spi, con 65 m² y la mayor cazada, empuja de lleno en aleta: avanzas 1,5 casillas.'));
    }

    /* --- 9. Movimiento -------------------------------------------------- */
    const rad = angleOf(heading) * Math.PI / 180;
    const nx = boat.x + Math.sin(rad) * speed;
    const ny = boat.y + Math.cos(rad) * speed;

    if (nx < -1e-9 || ny < -1e-9 || nx > level.board.w - 1 + 1e-9 || ny > level.board.h - 1 + 1e-9) {
      blocked = 'borde';
      messages.push(msg('bad', 'Borde del tablero: el barco se detiene. Cambia de rumbo.'));
    } else if (islandAt(level, nx, ny)) {
      blocked = 'isla';
      messages.push(msg('bad', '¡Isla en el rumbo! El barco encalla.'));
    }

    if (!blocked) {
      moved = speed;
      const moveText = speed === 1.5 ? '1,5 casillas' : (speed === 1 ? '1 casilla' : 'media casilla');
      messages.push(msg('move',
        'Avanzas ' + moveText + ' al ' + COMPASS[heading] + ' (' + coordLabel(nx, ny) + ').'));
      boat = Object.assign({}, boat, { x: nx, y: ny });
    }

    const state = {
      x: boat.x, y: boat.y, heading: heading, tack: tack,
      trim: trim, jib: jib, spi: spi, mainUp: mainUp, jibUp: jibUp,
      wind: wind, windSpeed: windSpeed
    };
    const after = boatInfo(level, state);

    return {
      ok: ok,
      stalled: stalled,
      moved: moved,
      speed: speed,
      blocked: blocked,
      reason: reason,
      before: before,
      after: after,
      state: state,
      order: order,
      messages: messages
    };
  }

  /**
   * Ejecuta un turno completo: role de viento, orden, nadador y meta.
   */
  function applyTurn(level, boat, rawOrder) {
    const turn = (boat.turn || 0) + 1;
    let wind = boat.wind == null ? level.windFrom : normIdx(boat.wind);
    let windSpeed = windSpeedOf(level, boat);
    const messages = [];
    let windShift = null;

    windShiftsAt(level, turn).forEach(function (shift) {
      const nextSpeed = shift.speed == null ? windSpeed : shift.speed;
      if (shift.to !== wind || nextSpeed !== windSpeed) {
        wind = normIdx(shift.to);
        windSpeed = nextSpeed;
        windShift = shift;
        messages.push(msg('wind',
          '¡Role de viento! Ahora sopla del ' + COMPASS[wind] + ', ' + windSpeed + ' kn.'));
      }
    });

    const res = resolveOrder(level,
      Object.assign({}, boat, { wind: wind, windSpeed: windSpeed }), rawOrder);
    messages.push.apply(messages, res.messages);

    let next = Object.assign({}, res.state, { turn: turn, wind: wind, windSpeed: windSpeed });
    let outcome = 'playing';
    let swimmer = null;
    const swimmerStates = swimmersAt(level, turn);

    if (res.blocked === 'isla') {
      outcome = 'isla';
      messages.push(msg('lose', '¡Has encallado en una isla! La singladura se cancela.'));
    } else if (swimmerStates.length) {
      const hit = swimmerStates.find(function (s) {
        return s.to && sameCell(next, s.to);
      });
      if (hit) {
        outcome = 'nadador';
        swimmer = hit;
        messages.push(msg('lose', '¡Has tocado a un nadador! La policía te persigue.'));
      }
    }

    if (outcome === 'playing' && sameCell(next, level.target)) {
      outcome = 'win';
      messages.push(msg('win', '¡Boya alcanzada! Singladura completada en ' + turn + ' órdenes.'));
    }

    return {
      boat: next,
      resolved: res,
      messages: messages,
      outcome: outcome,
      turn: turn,
      wind: wind,
      windSpeed: windSpeed,
      windShift: windShift,
      swimmer: swimmer,
      swimmers: swimmerStates
    };
  }

  /** Valida que la receta del nivel llega a la meta sin incidentes. */
  function validateLevel(level) {
    const issues = [];
    if (!level || !level.recipe || !level.recipe.length) {
      return { ok: false, issues: ['Nivel sin receta'], turns: 0 };
    }
    let boat = createBoat(level);
    const path = [{ x: boat.x, y: boat.y }];

    if (islandAt(level, boat.x, boat.y)) issues.push('La salida está sobre una isla');
    if (sameCell(boat, level.target)) issues.push('La salida coincide con la meta');

    level.recipe.forEach(function (order, i) {
      const out = applyTurn(level, boat, order);
      boat = out.boat;
      path.push({ x: boat.x, y: boat.y });
      if (out.outcome === 'nadador') issues.push('La receta choca con el nadador en el turno ' + (i + 1));
      if (out.outcome === 'isla') {
        issues.push('La receta encalla en una isla en el turno ' + (i + 1));
      } else if (out.resolved.blocked) {
        issues.push('La receta choca con el ' + out.resolved.blocked + ' en el turno ' + (i + 1));
      }
      if (out.resolved.stalled) issues.push('La receta se queda en facha en el turno ' + (i + 1));
      if (!out.resolved.blocked && !out.resolved.stalled && out.resolved.moved < 1) {
        issues.push('La receta navega con velas mal trimadas en el turno ' + (i + 1));
      }
      if (!out.resolved.ok && out.resolved.reason !== 'irons') {
        issues.push('Orden inválida en el turno ' + (i + 1) + ': ' + out.resolved.reason);
      }
      if (out.outcome === 'win' && i !== level.recipe.length - 1) {
        issues.push('La receta alcanza la meta antes del último turno');
      }
    });

    if (!sameCell(boat, level.target)) {
      issues.push('La receta termina en ' + coordLabel(boat.x, boat.y) +
        ' y la meta está en ' + coordLabel(level.target.x, level.target.y));
    }
    if (boat.turn > level.maxTurns) issues.push('La receta supera el máximo de órdenes');
    if (level.par !== level.recipe.length) issues.push('par no coincide con la receta');

    return {
      ok: issues.length === 0,
      issues: issues,
      turns: boat.turn,
      final: { x: boat.x, y: boat.y },
      coord: coordLabel(boat.x, boat.y),
      path: path
    };
  }

  /** Órdenes completas (para pruebas y utilidades). */
  function allOrders() {
    const list = [];
    ['ninguna', 'virar', 'trasluchar'].forEach(function (m) {
      ['mantener'].concat(COURSE_KEYS).forEach(function (r) {
        ['mantener', 'orzar', 'arribar'].forEach(function (a) {
          ['mantener', 'cazar', 'largar'].forEach(function (v) {
            ['mantener', 'cazar', 'largar'].forEach(function (f) {
              [false, true].forEach(function (s) {
                list.push({ maniobra: m, rumbo: r, ajuste: a, vela: v, foque: f, spi: s });
              });
            });
          });
        });
      });
    });
    return list;
  }

  /** Órdenes de maniobra/rumbo/ajuste; las velas se calculan aparte. */
  function baseOrders() {
    const list = [];
    ['ninguna', 'virar', 'trasluchar'].forEach(function (m) {
      ['mantener'].concat(COURSE_KEYS).forEach(function (r) {
        ['mantener', 'orzar', 'arribar'].forEach(function (a) {
          list.push({ maniobra: m, rumbo: r, ajuste: a, vela: 'mantener', foque: 'mantener', spi: false });
        });
      });
    });
    return list;
  }

  const BASE_ORDERS = baseOrders();

  /**
   * Ajusta mayor, foque y spi a lo que pide el rumbo resultante.
   * Se usa para las pistas y para generar recetas limpias.
   */
  function autoTrimOrder(level, boat, base) {
    const probe = resolveOrder(level, boat, Object.assign({}, base, {
      vela: 'mantener', foque: 'mantener', spi: !!boat.spi
    }));
    if (!probe.ok) return null;
    const pos = probe.after.pos;
    if (pos.key === 'proa') {
      return Object.assign({}, base, { vela: 'mantener', foque: 'mantener', spi: false });
    }
    const vela = pos.key === 'aleta'
      ? (boat.trim === 'cazada' ? 'mantener' : 'cazar')
      : (pos.trim === boat.trim
        ? 'mantener'
        : (pos.trim === 'larga' ? 'largar' : 'cazar'));
    const foque = pos.jib === boat.jib
      ? 'mantener'
      : (pos.jib === 'largado' ? 'largar' : 'cazar');
    return Object.assign({}, base, {
      vela: vela,
      foque: foque,
      spi: pos.key === 'aleta'
    });
  }

  /** Aplica el role de viento que tocará en el próximo turno (para pistas). */
  function boatForUpcomingTurn(level, boat) {
    if (!level.windShifts) return boat;
    let wind = boat.wind;
    let windSpeed = windSpeedOf(level, boat);
    for (const shift of level.windShifts) {
      if (shift.turn === boat.turn + 1) {
        wind = normIdx(shift.to);
        windSpeed = shift.speed == null ? windSpeed : shift.speed;
      }
    }
    return Object.assign({}, boat, { wind: wind, windSpeed: windSpeed });
  }

  /**
   * Pista: busca la mejor primera orden con una búsqueda de dos turnos.
   * Las velas se ajustan automáticamente para no perder tiempo probando
   * combinaciones absurdas.
   */
  function suggestOrder(level, boat) {
    let best = null;

    function distToTarget(b) {
      return Math.hypot(level.target.x - b.x, level.target.y - b.y);
    }

    const shifted = boatForUpcomingTurn(level, boat);

    for (let i = 0; i < BASE_ORDERS.length; i++) {
      const base = BASE_ORDERS[i];
      const first = autoTrimOrder(level, shifted, base);
      if (!first) continue;
      const one = applyTurn(level, boat, first);
      if (!one.resolved.ok && !one.resolved.stalled) continue;
      if (one.resolved.blocked) continue;
      if (one.outcome === 'nadador') continue;
      if (one.resolved.stalled && one.resolved.reason === 'irons') continue;

      let bestSecond = null;
      if (one.outcome === 'playing') {
        const shifted2 = boatForUpcomingTurn(level, one.boat);
        for (let j = 0; j < BASE_ORDERS.length; j++) {
          const second = autoTrimOrder(level, shifted2, BASE_ORDERS[j]);
          if (!second) continue;
          const two = applyTurn(level, one.boat, second);
          if (two.outcome === 'nadador') continue;
          if (!two.resolved.ok && !two.resolved.stalled) continue;
          if (two.resolved.blocked) continue;
          if (two.resolved.stalled && two.resolved.reason === 'irons') continue;
          const score = (two.outcome === 'win' ? 1000 : 0) + 10 / (0.35 + distToTarget(two.boat));
          if (!bestSecond || score > bestSecond.score) {
            bestSecond = { order: second, score: score, boat: two.boat, outcome: two.outcome };
          }
        }
      }

      let score;
      if (one.outcome === 'win') score = 2000;
      else score = 10 / (0.35 + distToTarget(one.boat)) + (bestSecond ? bestSecond.score * 0.35 : 0);
      if (one.swimmers && one.swimmers.length) {
        for (const swimmer of one.swimmers) {
          if (!swimmer.cell) continue;
          const sd = Math.hypot(swimmer.cell.x - one.boat.x, swimmer.cell.y - one.boat.y);
          if (sd < 1.5) score -= 2;
        }
      } else if (one.swimmer && one.swimmer.cell) {
        const sd = Math.hypot(one.swimmer.cell.x - one.boat.x, one.swimmer.cell.y - one.boat.y);
        if (sd < 1.5) score -= 2;
      }

      if (!best || score > best.score) {
        best = {
          order: first,
          score: score,
          win: one.outcome === 'win',
          plan: bestSecond ? [first, bestSecond.order] : [first],
          firstResult: one
        };
      }
    }
    return best;
  }

  function levelStars(turns, par, maxTurns) {
    if (turns <= par) return 3;
    if (turns <= par + 3) return 2;
    if (turns <= maxTurns) return 1;
    return 0;
  }

  return {
    COMPASS: COMPASS,
    ANGLE: ANGLE,
    J80: J80,
    COURSES: COURSES,
    COURSE_KEYS: COURSE_KEYS,
    MANIOBRAS: MANIOBRAS,
    AJUSTES: AJUSTES,
    VELAS: VELAS,
    FOQUES: FOQUES,
    RUMBOS: RUMBOS,
    POINTS: POINTS,
    normIdx: normIdx,
    angleOf: angleOf,
    deltaPoints: deltaPoints,
    deltaDegrees: deltaDegrees,
    angleDelta: angleDelta,
    pointOfSail: pointOfSail,
    windSpeedOf: windSpeedOf,
    boatSpeed: boatSpeed,
    apparentWind: apparentWind,
    coordLabel: coordLabel,
    colLetter: colLetter,
    cellOf: cellOf,
    sameCell: sameCell,
    islandAt: islandAt,
    swimmerAt: swimmerAt,
    swimmersOf: swimmersOf,
    swimmersAt: swimmersAt,
    createBoat: createBoat,
    boatInfo: boatInfo,
    orderLabel: orderLabel,
    normalizeOrder: normalizeOrder,
    resolveOrder: resolveOrder,
    applyTurn: applyTurn,
    validateLevel: validateLevel,
    allOrders: allOrders,
    baseOrders: baseOrders,
    autoTrimOrder: autoTrimOrder,
    suggestOrder: suggestOrder,
    levelStars: levelStars
  };
});

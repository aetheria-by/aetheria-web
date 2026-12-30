/* Aetheria web — cálculos astronômicos locais (sem rede).
   Sol e Lua: algoritmos de baixa precisão de Meeus (Astronomical
   Algorithms, capítulos 25 e 47 simplificados), bons a poucos
   minutos de arco. Planetas: elementos keplerianos aproximados
   do JPL (validade 1800–2050), posição geocêntrica. */
(function () {
  "use strict";
  var D = Math.PI / 180;
  function norm360(x) { x %= 360; return x < 0 ? x + 360 : x; }
  function jd(date) { return date.getTime() / 86400000 + 2440587.5; }
  function gmst(date) {
    var j = jd(date), T = (j - 2451545.0) / 36525;
    return norm360(280.46061837 + 360.98564736629 * (j - 2451545) +
      0.000387933 * T * T - T * T * T / 38710000);
  }
  function lst(date, lon) { return norm360(gmst(date) + lon); }
  function eclToEq(lon, lat, date) {
    var T = (jd(date) - 2451545) / 36525;
    var eps = (23.4392911 - 0.0130042 * T) * D;
    var l = lon * D, b = lat * D;
    var ra = Math.atan2(Math.sin(l) * Math.cos(eps) - Math.tan(b) * Math.sin(eps), Math.cos(l));
    var dec = Math.asin(Math.sin(b) * Math.cos(eps) + Math.cos(b) * Math.sin(eps) * Math.sin(l));
    return { ra: norm360(ra / D), dec: dec / D };
  }
  function sun(date) {
    var n = jd(date) - 2451545.0;
    var L = norm360(280.460 + 0.9856474 * n);
    var g = norm360(357.528 + 0.9856003 * n) * D;
    var lon = norm360(L + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g));
    var eq = eclToEq(lon, 0, date);
    var dist = 1.00014 - 0.01671 * Math.cos(g) - 0.00014 * Math.cos(2 * g);
    return { ra: eq.ra, dec: eq.dec, lon: lon, distAu: dist };
  }
  function moon(date) {
    var T = (jd(date) - 2451545.0) / 36525;
    var Lp = norm360(218.3164477 + 481267.88123421 * T);
    var Dm = norm360(297.8501921 + 445267.1114034 * T) * D;
    var M = norm360(357.5291092 + 35900.0502909 * T) * D;
    var Mp = norm360(134.9633964 + 477198.8675055 * T) * D;
    var F = norm360(93.2720950 + 483202.0175233 * T) * D;
    var lon = Lp + 6.289 * Math.sin(Mp) + 1.274 * Math.sin(2 * Dm - Mp) +
      0.658 * Math.sin(2 * Dm) + 0.214 * Math.sin(2 * Mp) -
      0.186 * Math.sin(M) - 0.114 * Math.sin(2 * F);
    var lat = 5.128 * Math.sin(F) + 0.281 * Math.sin(Mp + F) +
      0.278 * Math.sin(Mp - F) + 0.173 * Math.sin(2 * Dm - F);
    var dist = 385001 - 20905 * Math.cos(Mp) - 3699 * Math.cos(2 * Dm - Mp) -
      2956 * Math.cos(2 * Dm);
    var eq = eclToEq(norm360(lon), lat, date);
    var s = sun(date);
    var elong = Math.acos(Math.max(-1, Math.min(1,
      Math.sin(s.dec * D) * Math.sin(eq.dec * D) +
      Math.cos(s.dec * D) * Math.cos(eq.dec * D) * Math.cos((s.ra - eq.ra) * D)))) / D;
    var illum = (1 - Math.cos(elong * D)) / 2;
    var phaseAngle = norm360(lon - s.lon); // 0 nova, 90 quarto crescente, 180 cheia
    return { ra: eq.ra, dec: eq.dec, lon: norm360(lon), lat: lat, distKm: dist,
      illum: illum, phaseAngle: phaseAngle, ageDays: phaseAngle / 360 * 29.530588853 };
  }
  /* Elementos keplerianos JPL (a, e, I, L, ϖ, Ω) + taxas por século. */
  var PLANETS = {
    mercury: { a: 0.38709927, e: 0.20563593, I: 7.00497902, L: 252.25032350, w: 77.45779628, O: 48.33076593,
      da: 0.00000037, de: 0.00001906, dI: -0.00594749, dL: 149472.67411175, dw: 0.16047689, dO: -0.12534081 },
    venus: { a: 0.72333566, e: 0.00677672, I: 3.39467605, L: 181.97909950, w: 131.60246718, O: 76.67984255,
      da: 0.00000390, de: -0.00004107, dI: -0.00078890, dL: 58517.81538729, dw: 0.00268329, dO: -0.27769418 },
    earth: { a: 1.00000261, e: 0.01671123, I: -0.00001531, L: 100.46457166, w: 102.93768193, O: 0,
      da: 0.00000562, de: -0.00004392, dI: -0.01294668, dL: 35999.37244981, dw: 0.32327364, dO: 0 },
    mars: { a: 1.52371034, e: 0.09339410, I: 1.84969142, L: -4.55343205, w: -23.94362959, O: 49.55953891,
      da: 0.00001847, de: 0.00007882, dI: -0.00813131, dL: 19140.30268499, dw: 0.44441088, dO: -0.29257343 },
    jupiter: { a: 5.20288700, e: 0.04838624, I: 1.30439695, L: 34.39644051, w: 14.72847983, O: 100.47390909,
      da: -0.00011607, de: -0.00013253, dI: -0.00183714, dL: 3034.74612775, dw: 0.21252668, dO: 0.20469106 },
    saturn: { a: 9.53667594, e: 0.05386179, I: 2.48599187, L: 49.95424423, w: 92.59887831, O: 113.66242448,
      da: -0.00125060, de: -0.00050991, dI: 0.00193609, dL: 1222.49362201, dw: -0.41897216, dO: -0.28867794 },
    uranus: { a: 19.18916464, e: 0.04725744, I: 0.77263783, L: 313.23810451, w: 170.95427630, O: 74.01692503,
      da: -0.00196176, de: -0.00004397, dI: -0.00242939, dL: 428.48202785, dw: 0.40805281, dO: 0.04240589 },
    neptune: { a: 30.06992276, e: 0.00859048, I: 1.77004347, L: -55.12002969, w: 44.96476227, O: 131.78422574,
      da: 0.00026291, de: 0.00005105, dI: 0.00035372, dL: 218.45945325, dw: -0.32241464, dO: -0.00508664 }
  };
  function helio(p, date) {
    var T = (jd(date) - 2451545.0) / 36525;
    var a = p.a + p.da * T, e = p.e + p.de * T, I = (p.I + p.dI * T) * D;
    var L = norm360(p.L + p.dL * T), w = p.w + p.dw * T, O = (p.O + p.dO * T) * D;
    var argPeri = (w - p.O - p.dO * T) * D;
    var M = norm360(L - w) * D;
    var E = M + e * Math.sin(M);
    for (var i = 0; i < 8; i++) E = E - (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
    var xp = a * (Math.cos(E) - e), yp = a * Math.sqrt(1 - e * e) * Math.sin(E);
    var cw = Math.cos(argPeri), sw = Math.sin(argPeri);
    var cO = Math.cos(O), sO = Math.sin(O), cI = Math.cos(I), sI = Math.sin(I);
    return {
      x: (cw * cO - sw * sO * cI) * xp + (-sw * cO - cw * sO * cI) * yp,
      y: (cw * sO + sw * cO * cI) * xp + (-sw * sO + cw * cO * cI) * yp,
      z: (sw * sI) * xp + (cw * sI) * yp, r: Math.sqrt(xp * xp + yp * yp)
    };
  }
  function planet(key, date) {
    var p = helio(PLANETS[key], date), e = helio(PLANETS.earth, date);
    var x = p.x - e.x, y = p.y - e.y, z = p.z - e.z;
    var lon = norm360(Math.atan2(y, x) / D);
    var lat = Math.atan2(z, Math.sqrt(x * x + y * y)) / D;
    var eq = eclToEq(lon, lat, date);
    var dist = Math.sqrt(x * x + y * y + z * z);
    var s = sun(date);
    var elong = Math.acos(Math.max(-1, Math.min(1,
      Math.sin(s.dec * D) * Math.sin(eq.dec * D) +
      Math.cos(s.dec * D) * Math.cos(eq.dec * D) * Math.cos((s.ra - eq.ra) * D)))) / D;
    return { ra: eq.ra, dec: eq.dec, lon: lon, lat: lat, distAu: dist, helioAu: p.r, elong: elong };
  }
  function altAz(ra, dec, date, lat, lon) {
    var H = (lst(date, lon) - ra) * D, d = dec * D, phi = lat * D;
    var alt = Math.asin(Math.sin(d) * Math.sin(phi) + Math.cos(d) * Math.cos(phi) * Math.cos(H));
    var az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(phi) - Math.tan(d) * Math.cos(phi));
    return { alt: alt / D, az: norm360(az / D + 180) };
  }
  /* Nascer/pôr por varredura de 5 min no dia local + bisseção. */
  function riseSet(posFn, dayStart, lat, lon, horizonAlt) {
    var h = horizonAlt == null ? -0.583 : horizonAlt;
    function altAt(t) { var p = posFn(new Date(t)); return altAz(p.ra, p.dec, new Date(t), lat, lon).alt - h; }
    var rise = null, set = null, transit = null, maxAlt = -91;
    var t0 = dayStart.getTime(), step = 5 * 60000, prevT = t0, prevA = altAt(t0);
    for (var t = t0 + step; t <= t0 + 86400000; t += step) {
      var a = altAt(t);
      if (a + h > maxAlt) { maxAlt = a + h; transit = t; }
      if (prevA < 0 && a >= 0 && !rise) rise = bisect(prevT, t);
      if (prevA >= 0 && a < 0 && !set) set = bisect(prevT, t);
      prevT = t; prevA = a;
    }
    function bisect(lo, hi) {
      var flo = altAt(lo);
      for (var i = 0; i < 24; i++) {
        var mid = (lo + hi) / 2, fm = altAt(mid);
        if ((flo < 0) === (fm < 0)) { lo = mid; flo = fm; } else hi = mid;
      }
      return new Date((lo + hi) / 2);
    }
    if (transit) { // refina a culminação além da grade de 5 min
      var lo = transit - step, hi = transit + step;
      for (var k = 0; k < 40; k++) {
        var m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3;
        if (altAt(m1) < altAt(m2)) lo = m1; else hi = m2;
      }
      transit = (lo + hi) / 2; maxAlt = altAt(transit) + h;
    }
    return { rise: rise, set: set, transit: transit ? new Date(transit) : null, maxAlt: maxAlt };
  }
  /* Próxima fase da Lua (ângulo alvo 0/90/180/270) após a data. */
  function nextMoonPhase(date, target) {
    function diff(t) {
      var d = norm360(moon(new Date(t)).phaseAngle - target);
      return d > 180 ? d - 360 : d;
    }
    var t = date.getTime(), step = 6 * 3600000, prev = diff(t);
    for (var i = 0; i < 240; i++) {
      var nt = t + step, nd = diff(nt);
      if (prev < 0 && nd >= 0) {
        var lo = t, hi = nt;
        for (var j = 0; j < 30; j++) {
          var mid = (lo + hi) / 2;
          if (diff(mid) < 0) lo = mid; else hi = mid;
        }
        return new Date((lo + hi) / 2);
      }
      t = nt; prev = nd;
    }
    return null;
  }
  function nextSeason(date, targetLon) {
    function diff(t) {
      var d = norm360(sun(new Date(t)).lon - targetLon);
      return d > 180 ? d - 360 : d;
    }
    var t = date.getTime(), step = 86400000, prev = diff(t);
    for (var i = 0; i < 400; i++) {
      var nt = t + step, nd = diff(nt);
      if (prev < 0 && nd >= 0) {
        var lo = t, hi = nt;
        for (var j = 0; j < 30; j++) {
          var mid = (lo + hi) / 2;
          if (diff(mid) < 0) lo = mid; else hi = mid;
        }
        return new Date((lo + hi) / 2);
      }
      t = nt; prev = nd;
    }
    return null;
  }

  /* Separação angular entre dois pontos (graus). */
  function separation(ra1, dec1, ra2, dec2) {
    var c = Math.sin(dec1 * D) * Math.sin(dec2 * D) +
      Math.cos(dec1 * D) * Math.cos(dec2 * D) * Math.cos((ra1 - ra2) * D);
    return Math.acos(Math.max(-1, Math.min(1, c))) / D;
  }
  /* Equatorial -> eclíptica (longitude/latitude, graus). */
  function eqToEcl(ra, dec, date) {
    var T = (jd(date) - 2451545) / 36525;
    var eps = (23.4392911 - 0.0130042 * T) * D;
    var a = ra * D, d = dec * D;
    var lon = Math.atan2(Math.sin(a) * Math.cos(eps) + Math.tan(d) * Math.sin(eps), Math.cos(a));
    var lat = Math.asin(Math.sin(d) * Math.cos(eps) - Math.cos(d) * Math.sin(eps) * Math.sin(a));
    return { lon: norm360(lon / D), lat: lat / D };
  }
  /* Banda da Via Láctea: pontos do equador galáctico (l de 0 a 360,
     b=0) convertidos para equatorial J2000. Matriz de rotação
     galáctica padrão (polo norte galáctico RA 192,8595 Dec 27,1284,
     l do polo celeste 122,9320). */
  function galacticBand() {
    function vec(ra, dec) {
      return [Math.cos(dec * D) * Math.cos(ra * D),
              Math.cos(dec * D) * Math.sin(ra * D), Math.sin(dec * D)];
    }
    var center = vec(266.405, -28.936);   // centro galáctico (l=0, b=0)
    var pole = vec(192.859508, 27.128336); // polo norte galáctico
    // y = pole x center (direção l=90, b=0)
    var y = [pole[1] * center[2] - pole[2] * center[1],
             pole[2] * center[0] - pole[0] * center[2],
             pole[0] * center[1] - pole[1] * center[0]];
    var pts = [];
    for (var l = 0; l <= 360; l += 4) {
      var c = Math.cos(l * D), sn = Math.sin(l * D);
      var v = [c * center[0] + sn * y[0], c * center[1] + sn * y[1],
               c * center[2] + sn * y[2]];
      pts.push({ ra: norm360(Math.atan2(v[1], v[0]) / D),
                 dec: Math.asin(v[2]) / D, l: l });
    }
    return pts;
  }
  /* Magnitude visual aproximada dos planetas (fórmulas clássicas
     de Mallama/Hilton simplificadas; erro típico de poucos décimos). */
  function planetMagnitude(key, date) {
    var p = planet(key, date), s = sun(date);
    var phase = separation(p.ra, p.dec, s.ra, s.dec); // elongação
    var r = p.helioAu, d = p.distAu;
    var i = Math.acos(Math.max(-1, Math.min(1,
      (r * r + d * d - s.distAu * s.distAu) / (2 * r * d)))) / D; // ângulo de fase
    var base = { mercury: -0.60, venus: -4.47, mars: -1.52, jupiter: -9.40,
      saturn: -8.88, uranus: -7.19, neptune: -6.87 }[key];
    if (base == null) return null;
    var m = base + 5 * Math.log10(r * d);
    if (key === "mercury") m += 0.038 * i - 0.000273 * i * i + 0.000002 * i * i * i;
    else if (key === "venus") m += 0.0009 * i + 0.000239 * i * i - 0.00000065 * i * i * i;
    else if (key === "mars") m += 0.016 * i;
    else if (key === "jupiter") m += 0.005 * i;
    else if (key === "saturn") {
      /* Termo dos anéis (Mallama & Hilton): B é a latitude
         planetocêntrica da Terra, abertura dos anéis vista daqui.
         Polo norte de Saturno (J2000): RA 40,589°, Dec +83,537°. */
      var pra = 40.589 * D, pdec = 83.537 * D;
      var sinB = Math.sin(pdec) * Math.sin(p.dec * D) +
        Math.cos(pdec) * Math.cos(p.dec * D) * Math.cos((pra / D - p.ra) * D);
      var absSinB = Math.min(1, Math.abs(sinB));
      m += 0.044 * i - 2.60 * absSinB + 1.25 * absSinB * absSinB;
    }
    return m;
  }
  /* Crepúsculos do dia: instantes em que o Sol cruza -6/-12/-18. */
  function twilights(dayStartDate, lat, lon) {
    function altAt(t) { var s = sun(new Date(t)); return altAz(s.ra, s.dec, new Date(t), lat, lon).alt; }
    function cross(target, from, to, falling) {
      var step = 10 * 60000, prevT = from, prev = altAt(from) - target;
      for (var t = from + step; t <= to; t += step) {
        var v = altAt(t) - target;
        if (falling ? (prev > 0 && v <= 0) : (prev < 0 && v >= 0)) {
          var lo = prevT, hi = t;
          for (var i = 0; i < 24; i++) {
            var mid = (lo + hi) / 2, mv = altAt(mid) - target;
            if (falling ? mv > 0 : mv < 0) lo = mid; else hi = mid;
          }
          return new Date((lo + hi) / 2);
        }
        prevT = t; prev = v;
      }
      return null;
    }
    var noon = dayStartDate.getTime() + 12 * 3600000;
    var out = {};
    [-6, -12, -18].forEach(function (target) {
      var name = target === -6 ? "civil" : target === -12 ? "nautical" : "astronomical";
      var dusk = cross(target, noon, noon + 16 * 3600000, true);
      var dawn = dusk ? cross(target, dusk.getTime(), dusk.getTime() + 16 * 3600000, false) : null;
      out[name] = { dusk: dusk, dawn: dawn };
    });
    return out;
  }
  window.Astro = { jd: jd, gmst: gmst, lst: lst, sun: sun, moon: moon, planet: planet,
    altAz: altAz, riseSet: riseSet, nextMoonPhase: nextMoonPhase, nextSeason: nextSeason, norm360: norm360,
    separation: separation, eqToEcl: eqToEcl, galacticBand: galacticBand,
    planetMagnitude: planetMagnitude, twilights: twilights, eclToEq: eclToEq };
})();

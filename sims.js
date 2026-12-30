/* Representações animadas de Estudos (canvas 2D, sem rede).
   Cada cena recebe (ctx, largura, altura, tempoSegundos, rótulos) e
   mostra a geometria em movimento: órbitas, fases, sombras, escalas.
   Honesto: é desenho da ideia, não foto. Pausável por app.js e
   parado quando o sistema pede menos movimento. */
(function () {
  "use strict";
  var TAU = Math.PI * 2;
  function base(c, W, H) {
    var g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#000000"); g.addColorStop(1, "#05060d");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    var seed = 41;
    c.fillStyle = "rgba(220,228,255,.5)";
    for (var i = 0; i < 70; i++) {
      seed = (seed * 16807) % 2147483647;
      var x = seed / 2147483647 * W;
      seed = (seed * 16807) % 2147483647;
      var y = seed / 2147483647 * H;
      c.beginPath(); c.arc(x, y, (i % 3) * 0.5 + 0.6, 0, 7); c.fill();
    }
  }
  function label(c, text, x, y, align, color) {
    c.fillStyle = color || "rgba(244,241,234,.82)";
    c.font = Math.round(14 * (c.__labelScale || 1)) + "px system-ui";
    c.textAlign = align || "center"; c.fillText(text, x, y);
  }
  function glow(c, x, y, r, color) {
    c.fillStyle = color; c.shadowColor = color; c.shadowBlur = 22;
    c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.shadowBlur = 0;
  }
  function disc(c, x, y, r, color) {
    c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
  }
  function ring(c, x, y, rx, ry, style, width) {
    c.strokeStyle = style; c.lineWidth = width || 1.4;
    c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.stroke();
  }
  function line(c, x0, y0, x1, y1, style, width, dash) {
    c.strokeStyle = style; c.lineWidth = width || 1.6;
    c.setLineDash(dash || []);
    c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
    c.setLineDash([]);
  }
  function moonGlyph(c, x, y, r, phase) { // phase 0..1 (0 nova, .5 cheia)
    c.save();
    c.beginPath(); c.arc(x, y, r, 0, 7); c.clip();
    c.fillStyle = "#333947"; c.fillRect(x - r, y - r, 2 * r, 2 * r);
    var k = Math.cos(phase * TAU);
    c.fillStyle = "#e8e4da"; c.beginPath();
    if (phase <= 0.5) {
      c.arc(x, y, r, -Math.PI / 2, Math.PI / 2, false);
      c.ellipse(x, y, Math.abs(k) * r, r, 0, Math.PI / 2, -Math.PI / 2, k > 0);
    } else {
      c.arc(x, y, r, Math.PI / 2, Math.PI * 1.5, false);
      c.ellipse(x, y, Math.abs(k) * r, r, 0, -Math.PI / 2, Math.PI / 2, k > 0);
    }
    c.fill(); c.restore();
    c.strokeStyle = "rgba(232,228,218,.35)"; c.lineWidth = 1;
    c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke();
  }
  function earth(c, x, y, r, tilt) {
    glow(c, x, y, r, "#5f9fd8");
    c.save();
    c.beginPath(); c.arc(x, y, r, 0, 7); c.clip();
    c.fillStyle = "rgba(90,180,120,.75)";
    c.beginPath(); c.ellipse(x - r * 0.35, y - r * 0.2, r * 0.5, r * 0.34, 0.5, 0, 7); c.fill();
    c.beginPath(); c.ellipse(x + r * 0.45, y + r * 0.4, r * 0.42, r * 0.3, -0.4, 0, 7); c.fill();
    c.fillStyle = "rgba(0,0,10,.42)";
    c.fillRect(x, y - r, r, 2 * r);
    c.restore();
    if (tilt != null) line(c, x - Math.sin(tilt) * r * 1.7, y + Math.cos(tilt) * r * 1.7,
      x + Math.sin(tilt) * r * 1.7, y - Math.cos(tilt) * r * 1.7,
      "rgba(244,241,234,.85)", 2);
  }

  var SIMS = {
    sim_gw: function (c, W, H, t, L) {
      base(c, W, H);
      var cycle = (t % 8) / 8; // 0..1 até à fusão
      var cx = W * 0.30, cy = H / 2;
      var sep = 120 * (1 - cycle) + 16, ang = t * (1.2 + cycle * 7);
      for (var i = 1; i <= 4; i++)
        ring(c, cx, cy, 30 + ((t * 46 + i * 42) % 168), (30 + ((t * 46 + i * 42) % 168)) * 0.42,
          "rgba(140,190,255," + (0.34 - i * 0.06) + ")", 2);
      [0, Math.PI].forEach(function (off) {
        var x = cx + Math.cos(ang + off) * sep, y = cy + Math.sin(ang + off) * sep * 0.42;
        glow(c, x, y, 15, "#ffb060"); disc(c, x, y, 10, "#000");
      });
      // Chirp: amplitude e frequência crescem; marcador varre.
      var x0 = W * 0.56, x1 = W - 36;
      c.strokeStyle = "rgba(170,210,255,.9)"; c.lineWidth = 2.4; c.beginPath();
      for (var x = x0; x <= x1; x += 2) {
        var f = (x - x0) / (x1 - x0);
        var y = cy + Math.sin(f * f * 150) * (6 + f * f * 92);
        if (x === x0) c.moveTo(x, y); else c.lineTo(x, y);
      }
      c.stroke();
      var mx = x0 + cycle * (x1 - x0);
      line(c, mx, 34, mx, H - 34, "rgba(232,201,138,.75)", 2);
      label(c, "chirp", (x0 + x1) / 2, 40);
    },
    sim_curvature: function (c, W, H, t) {
      base(c, W, H);
      var cx = W / 2, cy = H / 2 - 16;
      c.strokeStyle = "rgba(150,175,255,.42)"; c.lineWidth = 1.2;
      for (var i = -6; i <= 6; i++) {
        c.beginPath();
        for (var x = 26; x <= W - 26; x += 8) {
          var dx = (x - cx) / 170, dy = i * 30;
          var dip = 88 * Math.exp(-(dx * dx + Math.pow(dy / 150, 2)));
          var y = cy + dy + dip;
          if (x === 26) c.moveTo(x, y); else c.lineTo(x, y);
        }
        c.stroke();
      }
      for (var j = -10; j <= 10; j++) {
        c.beginPath();
        for (var yy = 18; yy <= H - 18; yy += 8) {
          var ddx = j * 40, ddy = yy - cy;
          var pull = 60 * Math.exp(-(Math.pow(ddx / 190, 2) + Math.pow(ddy / 150, 2)));
          var xx = cx + ddx - Math.sign(ddx) * pull * Math.abs(ddx) / 220;
          if (yy === 18) c.moveTo(xx, yy); else c.lineTo(xx, yy);
        }
        c.stroke();
      }
      glow(c, cx, cy + 56, 25, "#ffd97a");
      var a = t * 0.9;
      var ox = cx + Math.cos(a) * 265, oy = cy + 56 + Math.sin(a) * 74;
      ring(c, cx, cy + 56, 265, 74, "rgba(244,241,234,.22)", 1.2);
      glow(c, ox, oy, 8, "#9fd0ff");
      // Raio de luz que entorta ao passar perto da massa.
      c.strokeStyle = "rgba(255,217,122,.85)"; c.lineWidth = 2.2; c.beginPath();
      for (var lx = 20; lx <= W - 20; lx += 6) {
        var bend = 34 * Math.exp(-Math.pow((lx - cx) / 150, 2));
        var ly = 44 + bend;
        if (lx === 20) c.moveTo(lx, ly); else c.lineTo(lx, ly);
      }
      c.stroke();
    },
    sim_transit: function (c, W, H, t, L) {
      base(c, W, H);
      var sx = 205, sy = H / 2;
      glow(c, sx, sy, 74, "#ffe9c4");
      var cycle = (t % 7) / 7;
      var px = sx - 150 + cycle * 300;
      var py = sy + 12;
      if (px > sx - 92 && px < sx + 92) disc(c, px, py, 19, "#0a0c16");
      else glow(c, px, py, 13, "#7ab8e0");
      // Curva de luz sincronizada.
      var gx0 = 420, gx1 = W - 42, gy = 96;
      line(c, gx0, gy + 64, gx1, gy + 64, "rgba(244,241,234,.3)", 1.2);
      c.strokeStyle = "rgba(170,210,255,.95)"; c.lineWidth = 2.6; c.beginPath();
      for (var x = gx0; x <= gx1; x += 3) {
        var f = (x - gx0) / (gx1 - gx0);
        var dip = 52 * Math.exp(-Math.pow((f - 0.5) / 0.085, 2));
        if (x === gx0) c.moveTo(x, gy + dip); else c.lineTo(x, gy + dip);
      }
      c.stroke();
      var mf = cycle, mdip = 52 * Math.exp(-Math.pow((mf - 0.5) / 0.085, 2));
      glow(c, gx0 + mf * (gx1 - gx0), gy + mdip, 6, "#e8c98a");
      label(c, L.light_curve, (gx0 + gx1) / 2, 52);
    },
    sim_doppler: function (c, W, H, t) {
      base(c, W, H);
      var cx = W * 0.36, cy = H / 2;
      var wob = Math.sin(t * 1.7) * 46;
      for (var i = 1; i <= 7; i++) {
        var rr = ((t * 52 + i * 44) % 308) + 18;
        ring(c, cx + wob * 0.4, cy, rr, rr * 0.52,
          "rgba(140,190,255," + Math.max(0.05, 0.5 - rr / 700) + ")", 2);
      }
      glow(c, cx + wob, cy, 25, "#fff3d6");
      line(c, cx + wob + 34, cy, cx + wob + 34 + Math.cos(t * 1.7) * 62, cy,
        "rgba(244,241,234,.85)", 2.6);
      // Espectro: linhas deslocam com a velocidade radial.
      var bx = W * 0.66, bw = W - bx - 40, by = cy - 56;
      var grad = c.createLinearGradient(bx, 0, bx + bw, 0);
      grad.addColorStop(0, "#5a6cff"); grad.addColorStop(0.35, "#4ac8a0");
      grad.addColorStop(0.6, "#ffd97a"); grad.addColorStop(1, "#e05a4e");
      c.fillStyle = grad; c.fillRect(bx, by, bw, 112);
      c.fillStyle = "rgba(3,4,10,.88)";
      [0.18, 0.34, 0.52, 0.7, 0.86].forEach(function (f) {
        var shift = Math.cos(t * 1.7) * 0.045;
        c.fillRect(bx + (f + shift) * bw - 3, by, 6, 112);
      });
      label(c, "λ", bx + bw / 2, by + 142);
    },
    sim_moon_phases: function (c, W, H, t, L) {
      base(c, W, H);
      var cx = W * 0.38, cy = H / 2;
      glow(c, 56, cy, 30, "#ffd97a");
      label(c, L.sun, 56, cy + 54);
      for (var i = -2; i <= 2; i++)
        line(c, 92, cy + i * 30, cx - 118, cy + i * 30, "rgba(255,217,122,.28)", 2);
      ring(c, cx, cy, 118, 118, "rgba(150,175,255,.4)", 1.4);
      earth(c, cx, cy, 34, 0.41);
      label(c, L.earth, cx, cy + 62);
      var phase = (t % 16) / 16;
      var a = Math.PI + phase * TAU; // nova entre Sol e Terra
      var mx = cx + Math.cos(a) * 118, my = cy + Math.sin(a) * 118;
      moonGlyph(c, mx, my, 17, phase);
      // Como se vê da Terra.
      var ix = W * 0.78;
      moonGlyph(c, ix, cy - 12, 62, phase);
      var names = L.phaseNames || [];
      label(c, names[Math.round(phase * 8) % 8] || "", ix, cy + 84);
    },
    sim_seasons: function (c, W, H, t, L) {
      base(c, W, H);
      var cx = W / 2, cy = H / 2;
      ring(c, cx, cy, 330, 104, "rgba(150,175,255,.45)", 1.6);
      glow(c, cx, cy, 24, "#ffd97a");
      label(c, L.sun, cx, cy + 48);
      var tilt = 0.41;
      var spots = [[330, 0, L.solstice_dec], [0, -104, L.equinox_mar],
        [-330, 0, L.solstice_jun], [0, 104, L.equinox_sep]];
      spots.forEach(function (s) {
        earth(c, cx + s[0], cy + s[1], 15, tilt);
        label(c, s[2], cx + s[0], cy + s[1] + 40);
      });
      var a = t * TAU / 18;
      earth(c, cx + Math.cos(a) * 330, cy + Math.sin(a) * 104, 21, tilt);
    },
    sim_eclipses: function (c, W, H, t, L) {
      base(c, W, H);
      var cy = H / 2;
      var cycle = (t % 12) / 12;
      var solar = cycle < 0.5;
      var f = solar ? cycle * 2 : (cycle - 0.5) * 2;
      glow(c, 92, cy, 42, "#ffd97a");
      label(c, L.sun, 92, cy + 70);
      var ex = solar ? 640 : 430;
      // Cone de sombra.
      c.fillStyle = "rgba(0,0,0,.55)";
      c.beginPath();
      c.moveTo(134, cy - 40); c.lineTo(W - 30, cy - 6);
      c.lineTo(W - 30, cy + 6); c.lineTo(134, cy + 40);
      c.closePath(); c.fill();
      c.fillStyle = "rgba(255,217,122,.10)";
      c.beginPath();
      c.moveTo(134, cy - 40); c.lineTo(W - 30, cy - 92);
      c.lineTo(W - 30, cy + 92); c.lineTo(134, cy + 40);
      c.closePath(); c.fill();
      earth(c, ex, cy, 36, 0.41);
      label(c, L.earth, ex, cy + 66);
      var mx = solar ? ex - 190 + Math.sin(f * Math.PI) * 26 : ex + 215;
      var my = cy + Math.cos(f * TAU) * (solar ? 8 : 30) * (f < 0.5 ? 1 : -1) * 0 + (solar ? 0 : Math.sin(f * TAU) * 6);
      if (!solar && f > 0.3 && f < 0.7) { // Lua dentro da sombra: avermelha
        glow(c, mx, my, 22, "#c85a3a"); disc(c, mx, my, 19, "#8a3a28");
      } else moonGlyph(c, mx, my, 20, solar ? 0 : 0.5);
      label(c, L.moon, mx, my + 48);
      label(c, solar ? L.solar + " · " + L.eclipse : L.lunar + " · " + L.eclipse,
        W / 2, 42);
      label(c, L.shadow_word, W - 120, cy - 66);
    },
    sim_tides: function (c, W, H, t, L) {
      base(c, W, H);
      var cx = W * 0.42, cy = H / 2;
      var a = t * TAU / 14;
      var mx = cx + Math.cos(a) * 300, my = cy + Math.sin(a) * 104;
      ring(c, cx, cy, 300, 104, "rgba(150,175,255,.35)", 1.4);
      // Bojo de maré apontado para a Lua (e o oposto).
      c.save(); c.translate(cx, cy); c.rotate(Math.atan2(my - cy, mx - cx));
      c.fillStyle = "rgba(90,160,220,.5)";
      c.beginPath(); c.ellipse(0, 0, 86, 56, 0, 0, 7); c.fill();
      c.restore();
      earth(c, cx, cy, 52, 0.41);
      label(c, L.earth, cx, cy + 92);
      moonGlyph(c, mx, my, 24, ((t % 14) / 14 + 0.5) % 1);
      label(c, L.moon, mx, my + 50);
      line(c, cx, cy, mx, my, "rgba(244,241,234,.25)", 1.4, [4, 6]);
    },
    sim_kepler: function (c, W, H, t) {
      base(c, W, H);
      var cx = W / 2, cy = H / 2, aA = 330, bB = 112, ecc = 0.58;
      var fx = cx - aA * ecc;
      ring(c, cx, cy, aA, bB, "rgba(150,175,255,.55)", 1.6);
      glow(c, fx, cy, 23, "#ffd97a");
      function pos(M) { // Kepler: resolve E a partir de M
        var E = M;
        for (var i = 0; i < 6; i++) E = E - (E - ecc * Math.sin(E) - M) / (1 - ecc * Math.cos(E));
        return [cx + aA * Math.cos(E), cy + bB * Math.sin(E)];
      }
      var M = t * TAU / 12;
      // Setores de áreas iguais em tempos iguais.
      [0, Math.PI].forEach(function (off, k) {
        var p0 = pos(M + off), p1 = pos(M + off + 0.62);
        c.fillStyle = k ? "rgba(150,200,255,.30)" : "rgba(232,201,138,.32)";
        c.beginPath(); c.moveTo(fx, cy); c.lineTo(p0[0], p0[1]);
        c.lineTo(p1[0], p1[1]); c.closePath(); c.fill();
      });
      var p = pos(M);
      glow(c, p[0], p[1], 11, "#e07a4e");
      line(c, fx, cy, p[0], p[1], "rgba(244,241,234,.4)", 1.4);
    },
    sim_spectrum: function (c, W, H, t, L) {
      base(c, W, H);
      var bands = [[L.radio_band, "#5a6cff", 175], [L.microwave, "#4aa3ff", 95],
        [L.infrared, "#e05a4e", 125], [L.visible_light, "#ffd97a", 52],
        [L.ultraviolet, "#9a6cff", 105], [L.x_rays, "#c9a0ff", 95],
        [L.gamma_rays, "#f4f1ea", 95]];
      var x = 42, total = bands.reduce(function (s, b) { return s + b[2]; }, 0);
      var scale = (W - 84) / total;
      // Onda por cima: comprimento de onda encolhe da esquerda à direita.
      c.strokeStyle = "rgba(244,241,234,.9)"; c.lineWidth = 2.2; c.beginPath();
      var phase = 0;
      for (var px = 42; px <= W - 42; px += 3) {
        var f = (px - 42) / (W - 84);
        phase += 0.012 + f * f * 0.55;
        var y = 74 + Math.sin(phase * TAU - t * 3) * 30;
        if (px === 42) c.moveTo(px, y); else c.lineTo(px, y);
      }
      c.stroke();
      bands.forEach(function (b) {
        var bw = b[2] * scale;
        c.fillStyle = b[1];
        c.globalAlpha = b[0] === L.visible_light ? 1 : 0.55;
        c.fillRect(x, H / 2 - 34, bw - 6, 92);
        c.globalAlpha = 1;
        label(c, b[0], x + bw / 2 - 3, H / 2 + 88);
        x += bw;
      });
      var sweep = 42 + ((t % 9) / 9) * (W - 84);
      line(c, sweep, H / 2 - 48, sweep, H / 2 + 72, "rgba(244,241,234,.8)", 2);
    },
    sim_expansion: function (c, W, H, t, L) {
      base(c, W, H);
      var cx = W / 2, cy = H / 2;
      var cycle = (t % 10) / 10;
      var scale = 0.24 + cycle * 0.76;
      var seed = 7, pts = [];
      for (var i = 0; i < 90; i++) {
        seed = (seed * 16807) % 2147483647; var u = seed / 2147483647;
        seed = (seed * 16807) % 2147483647; var v = seed / 2147483647;
        pts.push([u - 0.5, v - 0.5]);
      }
      c.strokeStyle = "rgba(150,175,255,.20)"; c.lineWidth = 1;
      for (var gI = -2; gI <= 2; gI++) {
        line(c, cx + gI * 150 * scale, cy - 300 * scale, cx + gI * 150 * scale, cy + 300 * scale,
          "rgba(150,175,255,.18)", 1);
        line(c, cx - 400 * scale, cy + gI * 76 * scale, cx + 400 * scale, cy + gI * 76 * scale,
          "rgba(150,175,255,.18)", 1);
      }
      pts.forEach(function (p, i) {
        var x = cx + p[0] * 820 * scale, y = cy + p[1] * 330 * scale;
        glow(c, x, y, i % 9 === 0 ? 4.4 : 2.2, i % 9 === 0 ? "#ffe9c4" : "#cfd8ff");
      });
      glow(c, cx, cy, 6, "#ffffff");
      label(c, cycle < 0.5 ? L.past : L.present, cx, H - 26);
    },
    sim_star_life: function (c, W, H, t, L) {
      base(c, W, H);
      var stages = [[L.nebula, "#9ab8ff", 40], [L.main_sequence, "#ffe9c4", 34],
        [L.red_giant, "#ff9a5a", 66], [L.white_dwarf, "#e8e4da", 17]];
      var cycle = (t % 15) / 15;
      var active = Math.floor(cycle * stages.length);
      stages.forEach(function (st, i) {
        var x = 130 + i * 200;
        var pulse = i === active ? 1 + Math.sin(t * 4) * 0.07 : 0.72;
        c.globalAlpha = i === active ? 1 : 0.45;
        glow(c, x, H / 2 - 14, st[2] * pulse, st[1]);
        c.globalAlpha = 1;
        label(c, st[0], x, H - 42);
        if (i < stages.length - 1)
          line(c, x + st[2] + 16, H / 2 - 14, x + 200 - stages[i + 1][2] - 16, H / 2 - 14,
            "rgba(244,241,234,.5)", 2);
      });
    },
    sim_black_hole: function (c, W, H, t, L) {
      base(c, W, H);
      var cx = W / 2, cy = H / 2;
      var g = c.createRadialGradient(cx, cy, 30, cx, cy, 215);
      g.addColorStop(0, "rgba(255,160,70,.5)"); g.addColorStop(0.45, "rgba(255,110,40,.16)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      c.fillStyle = g; c.beginPath(); c.arc(cx, cy, 215, 0, 7); c.fill();
      // Disco de acreção: partículas em órbita, mais rápido por dentro.
      for (var i = 0; i < 130; i++) {
        var seed = (i * 2654435761) % 1000 / 1000;
        var seed2 = (i * 40503 + 77) % 1000 / 1000;
        var rad = 74 + seed * 165;
        var speed = 130 / rad;
        var a = seed2 * TAU + t * speed * 2.2;
        var x = cx + Math.cos(a) * rad, y = cy + Math.sin(a) * rad * 0.30;
        var behind = Math.sin(a) < 0;
        c.globalAlpha = behind ? 0.35 : 0.95;
        disc(c, x, y, 2.6 - seed * 1.2, seed < 0.4 ? "#ffd9a0" : "#ff9a5a");
      }
      c.globalAlpha = 1;
      disc(c, cx, cy, 54, "#000");
      c.strokeStyle = "rgba(255,220,180,.95)"; c.lineWidth = 3.4;
      c.beginPath(); c.arc(cx, cy, 57, 0, 7); c.stroke();
      label(c, L.event_horizon, cx, cy + 96);
      label(c, L.accretion_disk, cx + 238, cy - 66);
    },
    sim_milky_way: function (c, W, H, t, L) {
      base(c, W, H);
      var cx = W / 2, cy = H / 2;
      for (var arm = 0; arm < 4; arm++) {
        c.strokeStyle = "rgba(205,212,240," + (arm % 2 ? ".26" : ".44") + ")";
        c.lineWidth = 15; c.lineCap = "round"; c.beginPath();
        for (var i = 0; i <= 90; i++) {
          var f = i / 90;
          var ang = arm * Math.PI / 2 + f * 2.6 + t * 0.05 * (1.4 - f);
          var rad = 18 + f * 300;
          var x = cx + Math.cos(ang) * rad, y = cy + Math.sin(ang) * rad * 0.44;
          if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
        }
        c.stroke();
      }
      c.lineCap = "butt";
      glow(c, cx, cy, 30, "#ffe9c4");
      c.fillStyle = "#ffe9c4";
      c.beginPath(); c.ellipse(cx, cy, 52, 25, 0, 0, 7); c.fill();
      var sa = 0.7 + t * 0.11;
      var sx = cx + Math.cos(sa) * 196, sy = cy + Math.sin(sa) * 196 * 0.44;
      ring(c, cx, cy, 196, 196 * 0.44, "rgba(255,217,122,.3)", 1.2);
      glow(c, sx, sy, 6, "#ffd97a");
      label(c, L.sun, sx + 14, sy + 5, "left");
    },
    sim_distances: function (c, W, H, t, L) {
      base(c, W, H);
      var items = [[L.earth + "–" + L.moon, 70], ["1 " + (L.au || "AU"), 215],
        [L.light_years, 400], ["parsec", 545], [L.galaxy, 720]];
      var cy = H / 2;
      line(c, 56, cy, W - 46, cy, "rgba(150,175,255,.55)", 2.4);
      var sweep = 56 + ((t % 9) / 9) * (W - 102);
      items.forEach(function (it) {
        var x = 56 + it[1] * (W - 102) / 780;
        var lit = sweep >= x;
        glow(c, x, cy, lit ? 9 : 6, lit ? "#ffd97a" : "#8a94b8");
        label(c, it[0], x, cy + 48);
      });
      glow(c, sweep, cy, 7, "#ffffff");
      label(c, L.log_scale, W / 2, 48);
    },
    sim_retrograde: function (c, W, H, t) {
      base(c, W, H);
      var cx = 268, cy = H / 2;
      glow(c, cx, cy, 24, "#ffd97a");
      ring(c, cx, cy, 104, 104, "rgba(122,184,224,.55)", 1.6);
      ring(c, cx, cy, 188, 188, "rgba(224,122,78,.55)", 1.6);
      var ea = t * TAU / 10, ma = t * TAU / 18.8 + 0.8;
      var ex = cx + Math.cos(ea) * 104, ey = cy + Math.sin(ea) * 104;
      var mx = cx + Math.cos(ma) * 188, my = cy + Math.sin(ma) * 188;
      earth(c, ex, ey, 13, 0.41);
      glow(c, mx, my, 12, "#e07a4e");
      line(c, ex, ey, mx, my, "rgba(244,241,234,.45)", 1.6, [4, 5]);
      // Laço aparente de Marte contra o fundo, a desenhar-se.
      var lx = 660, ly = cy;
      c.strokeStyle = "rgba(244,241,234,.85)"; c.lineWidth = 2.4; c.beginPath();
      var upto = Math.floor(((t % 18.8) / 18.8) * 140);
      for (var i = 0; i <= upto; i++) {
        var a = i / 140 * TAU;
        var x = lx + Math.cos(a) * 128 + Math.sin(a * 3) * 30;
        var y = ly + Math.sin(a) * 48;
        if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
      }
      c.stroke();
      var la = upto / 140 * TAU;
      glow(c, lx + Math.cos(la) * 128 + Math.sin(la * 3) * 30, ly + Math.sin(la) * 48, 7, "#e07a4e");
    },
    sim_lagrange: function (c, W, H, t, L) {
      base(c, W, H);
      var sx = 150, sy = H / 2, ex = 560, ey = H / 2;
      var rot = Math.sin(t * 0.35) * 0.05;
      glow(c, sx, sy, 36, "#ffd97a");
      label(c, L.sun, sx, sy + 62);
      ring(c, sx, sy, ex - sx, (ex - sx) * 0.30, "rgba(122,184,224,.4)", 1.4);
      earth(c, ex, ey, 20, 0.41);
      label(c, L.earth, ex, ey + 48);
      var pts = [["L1", ex - 92, ey], ["L2", ex + 96, ey],
        ["L3", sx - 96, ey], ["L4", (sx + ex) / 2, ey - 118], ["L5", (sx + ex) / 2, ey + 118]];
      pts.forEach(function (p) {
        var pulse = 5 + Math.sin(t * 3 + p[1]) * 1.6;
        glow(c, p[1], p[2] + rot * (p[1] - sx), pulse, "#e8c98a");
        label(c, p[0], p[1], p[2] + rot * (p[1] - sx) - 16);
      });
      // Webb em órbita halo à volta de L2.
      var wa = t * 1.5;
      var wx = ex + 96 + Math.cos(wa) * 26, wy = ey + Math.sin(wa) * 15;
      ring(c, ex + 96, ey, 26, 15, "rgba(244,241,234,.35)", 1.2);
      glow(c, wx, wy, 6, "#ffffff");
      label(c, "Webb", wx + 12, wy + 4, "left");
    },
    sim_pulsar: function (c, W, H, t) {
      base(c, W, H);
      var px = W * 0.40, py = H / 2;
      var tilt = -0.6, spin = t * 2.6;
      // Feixes que varrem como um farol.
      [0, Math.PI].forEach(function (off) {
        var a = tilt + Math.sin(spin + off) * 0.9;
        var dirx = Math.cos(a + off), diry = Math.sin(a + off) * 0.55;
        var grad = c.createLinearGradient(px, py, px + dirx * 330, py + diry * 330);
        grad.addColorStop(0, "rgba(170,210,255,.8)");
        grad.addColorStop(1, "rgba(170,210,255,0)");
        c.fillStyle = grad;
        c.beginPath(); c.moveTo(px, py);
        c.lineTo(px + dirx * 330 - diry * 44, py + diry * 330 + dirx * 20);
        c.lineTo(px + dirx * 330 + diry * 44, py + diry * 330 - dirx * 20);
        c.closePath(); c.fill();
      });
      line(c, px, 18, px, H - 18, "rgba(170,210,255,.35)", 1.6, [4, 6]);
      glow(c, px, py, 18, "#dfe9ff");
      // Pulso registado quando o feixe cruza a linha de vista.
      var gx0 = W * 0.68, gx1 = W - 36, gy = H / 2 + 52;
      line(c, gx0, gy, gx1, gy, "rgba(244,241,234,.3)", 1.2);
      c.strokeStyle = "rgba(170,210,255,.95)"; c.lineWidth = 2.4; c.beginPath();
      for (var x = gx0; x <= gx1; x += 3) {
        var f = (x - gx0) / (gx1 - gx0);
        var pulse = Math.pow(Math.max(0, Math.sin(f * TAU * 4 - t * 5.2)), 14) * 96;
        if (x === gx0) c.moveTo(x, gy - pulse); else c.lineTo(x, gy - pulse);
      }
      c.stroke();
    },
    sim_magnetosphere: function (c, W, H, t, L) {
      base(c, W, H);
      var ex = W * 0.42, ey = H / 2;
      // Linhas do campo magnético, comprimidas do lado do Sol.
      c.strokeStyle = "rgba(150,200,255,.5)"; c.lineWidth = 1.6;
      [62, 94, 130, 170].forEach(function (r) {
        c.beginPath();
        c.ellipse(ex - r * 0.42, ey, r, r * 0.74, 0, 0, 7);
        c.stroke();
      });
      earth(c, ex, ey, 38, 0.3);
      label(c, L.earth, ex, ey + 92);
      // Vento solar: partículas que chegam e são desviadas.
      for (var i = 0; i < 46; i++) {
        var seed = (i * 137) % 100 / 100;
        var lane = (seed - 0.5) * 250;
        var prog = ((t * 0.14 + seed * 3.7) % 1);
        var x = W - 24 - prog * (W - 60);
        var deflect = Math.exp(-Math.pow((x - (ex + 120)) / 130, 2)) *
          Math.sign(lane || 1) * 74;
        var y = ey + lane + deflect;
        disc(c, x, y, 2.4, "rgba(255,217,122,.9)");
      }
      glow(c, W - 36, ey, 22, "#ffd97a");
      label(c, L.solar_wind, W - 92, 42);
      // Auroras nos polos, a tremular.
      [-1, 1].forEach(function (s) {
        for (var k = 0; k < 5; k++) {
          c.strokeStyle = "rgba(110,255,180," + (0.34 - k * 0.05) + ")";
          c.lineWidth = 3;
          c.beginPath();
          for (var j = 0; j <= 20; j++) {
            var f = j / 20;
            var x = ex - 30 + f * 60;
            var y = ey + s * (44 + k * 7) + Math.sin(f * 9 + t * 3 + k) * 5;
            if (j === 0) c.moveTo(x, y); else c.lineTo(x, y);
          }
          c.stroke();
        }
      });
    },
    sim_precession: function (c, W, H, t, L) {
      base(c, W, H);
      var cx = W / 2, cy = H - 66;
      earth(c, cx, cy, 32, 0.41);
      label(c, L.earth, cx, cy + 58);
      ring(c, cx, 82, 205, 42, "rgba(150,200,255,.5)", 1.6);
      var a = t * TAU / 16;
      var tx = cx + Math.cos(a) * 205, ty = 82 + Math.sin(a) * 42;
      line(c, cx, cy - 18, tx, ty, "rgba(244,241,234,.9)", 2.6);
      glow(c, tx, ty, 6, "#ffffff");
      glow(c, cx - 66, 64, 6, "#ffffff"); label(c, "Polaris", cx - 66, 40);
      glow(c, cx + 205, 82, 6, "#ffffff"); label(c, "Vega", cx + 205, 58);
      label(c, "≈26 000 " + L.years, cx, 34);
      label(c, L.rotation_axis, cx - 190, cy - 92);
    },
    sim_rotation_curve: function (c, W, H, t, L) {
      base(c, W, H);
      var x0 = 116, x1 = W - 70, yb = H - 54, yt = 44;
      line(c, x0, yt, x0, yb, "rgba(244,241,234,.4)", 1.6);
      line(c, x0, yb, x1, yb, "rgba(244,241,234,.4)", 1.6);
      var upto = Math.min(1, (t % 8) / 5.5);
      function curve(observed, style) {
        c.strokeStyle = style; c.lineWidth = 2.8; c.beginPath();
        for (var x = x0; x <= x0 + (x1 - x0) * upto; x += 4) {
          var f = (x - x0) / (x1 - x0);
          var v = observed ? Math.min(1, f / 0.25) * (1 - 0.06 * f)
            : (f < 0.25 ? f / 0.25 : Math.pow(0.25 / f, 0.5));
          var y = yb - (yb - yt - 26) * v;
          if (x === x0) c.moveTo(x, y); else c.lineTo(x, y);
        }
        c.stroke();
      }
      curve(false, "rgba(224,122,78,.9)");
      curve(true, "rgba(170,210,255,.95)");
      label(c, L.observed, x1 - 120, yt + 26);
      label(c, L.visible_matter, x1 - 120, yb - 92);
      // Galáxia a rodar no canto: as bordas não abrandam.
      var gx = 196, gy = 96;
      for (var arm = 0; arm < 2; arm++) {
        c.strokeStyle = "rgba(205,212,240,.5)"; c.lineWidth = 7; c.lineCap = "round";
        c.beginPath();
        for (var i = 0; i <= 40; i++) {
          var f = i / 40;
          var ang = arm * Math.PI + f * 2.4 + t * 0.7;
          var rad = 6 + f * 56;
          var x = gx + Math.cos(ang) * rad, y = gy + Math.sin(ang) * rad * 0.5;
          if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
        }
        c.stroke();
      }
      c.lineCap = "butt";
      glow(c, gx, gy, 10, "#ffe9c4");
    },
    sim_hr_diagram: function (c, W, H, t, L) {
      base(c, W, H);
      var x0 = 116, x1 = W - 64, yb = H - 54, yt = 42;
      line(c, x0, yt, x0, yb, "rgba(244,241,234,.4)", 1.6);
      line(c, x0, yb, x1, yb, "rgba(244,241,234,.4)", 1.6);
      label(c, L.luminosity_word, x0, 28, "left");
      label(c, L.hot_left + " →", x1, H - 18, "right");
      var seed = 13;
      function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
      var reveal = Math.min(1, (t % 10) / 6);
      for (var i = 0; i < 110; i++) {
        var f = rnd(), jx = (rnd() - 0.5) * 24, jy = (rnd() - 0.5) * 22;
        if (i / 110 > reveal) continue;
        glow(c, x0 + 26 + f * (x1 - x0 - 60) + jx, yt + 22 + f * (yb - yt - 48) + jy,
          2.8, f < 0.3 ? "#bcd2ff" : f < 0.65 ? "#fff3d6" : "#ffb08a");
      }
      for (var j = 0; j < 18; j++)
        glow(c, x1 - 250 + rnd() * 190, yt + 16 + rnd() * 56, 4.6, "#ff9a5a");
      for (var k = 0; k < 16; k++)
        glow(c, x0 + 40 + rnd() * 210, yb - 44 + rnd() * 28, 2.4, "#e8e4da");
      label(c, L.red_giant, x1 - 150, yt + 96);
      label(c, L.white_dwarf, x0 + 130, yb - 62);
      label(c, L.main_sequence, x0 + 330, yb - 96);
      // Uma estrela a evoluir ao longo da sequência e a sair dela.
      var f2 = (t % 12) / 12;
      var exx = x0 + 90 + f2 * 330;
      var eyy = yt + 60 + f2 * 120 - Math.pow(Math.max(0, f2 - 0.72) / 0.28, 2) * 150;
      glow(c, exx, eyy, 8, "#ffffff");
      ring(c, exx, eyy, 15, 15, "rgba(255,217,122,.8)", 2);
    },
    sim_analemma: function (c, W, H, t) {
      base(c, W, H);
      var cx = W / 2, cy = H / 2;
      line(c, cx, 22, cx, H - 22, "rgba(244,241,234,.28)", 1.4, [4, 6]);
      function pt(a) {
        return [cx + Math.sin(a) * 66 * Math.cos(a * 0.5 + 0.4), cy - Math.cos(a) * 114];
      }
      c.strokeStyle = "rgba(255,217,122,.4)"; c.lineWidth = 2; c.beginPath();
      for (var i = 0; i <= 120; i++) {
        var p = pt(i / 120 * TAU);
        if (i === 0) c.moveTo(p[0], p[1]); else c.lineTo(p[0], p[1]);
      }
      c.stroke();
      for (var m = 0; m < 12; m++) {
        var pm = pt(m / 12 * TAU);
        disc(c, pm[0], pm[1], 4, "rgba(255,217,122,.75)");
      }
      var now = pt((t % 14) / 14 * TAU);
      glow(c, now[0], now[1], 13, "#ffd97a");
      // Horizonte em baixo, para ler como céu.
      line(c, 40, H - 30, W - 40, H - 30, "rgba(232,201,138,.45)", 1.6);
    }
  };
  window.AetheriaSims = SIMS;
})();

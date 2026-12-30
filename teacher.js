/* Aetheria web — modo professor e ferramentas do aluno. */
(function () {
  "use strict";
  var LANGS = ["pt", "en", "it", "ru", "ca", "sco"];
  var L = {
    ws_q1: ["Qual objeto culmina primeiro esta noite, e a que horas?",
      "Which object culminates first tonight, and at what time?",
      "Quale oggetto culmina per primo stasera, e a che ora?",
      "Какой объект кульминирует первым этой ночью и во сколько?",
      "Quin objecte culmina primer aquesta nit, i a quina hora?",
      "Whit object culminates first the nicht, an at whit time?"],
    ws_q2: ["Escolha dois objetos do roteiro e estime a distância angular entre eles com a mão estendida (punho ≈ 10°). Depois confira na calculadora de separação.",
      "Pick two objects from the itinerary and estimate the angular separation with your outstretched hand (fist ≈ 10°). Then check with the separation calculator.",
      "Scegli due oggetti dell'itinerario e stima la distanza angolare con la mano tesa (pugno ≈ 10°). Poi controlla con il calcolatore di separazione.",
      "Выберите два объекта из маршрута и оцените угловое расстояние вытянутой рукой (кулак ≈ 10°). Затем проверьте калькулятором разделения.",
      "Tria dos objectes de l'itinerari i estima la distància angular amb la mà estesa (puny ≈ 10°). Després comprova-ho amb la calculadora de separació.",
      "Pick twa objects frae the itinerary an estimate the angular separation wi yer ootstretched haund (fist ≈ 10°). Syne check wi the separation calculator."],
    ws_q3: ["Qual é a fase da Lua hoje e quanto dela está iluminada? A maré tende a ser viva ou morta?",
      "What is the Moon's phase today and how much is lit? Will the tide tend to be spring or neap?",
      "Qual è la fase della Luna oggi e quanta è illuminata? La marea tende a essere viva o morta?",
      "Какая сегодня фаза Луны и сколько освещено? Прилив скорее сизигийный или квадратурный?",
      "Quina és la fase de la Lluna avui i quanta està il·luminada? La marea tendeix a ser viva o morta?",
      "Whit is the Muin's phase the day an hou much is lichtit? Will the tide tend tae be spring or neap?"],
    ws_q4: ["Aponte o objeto mais brilhante do roteiro na carta do céu. Qual é a magnitude dele?",
      "Point out the brightest object in the itinerary on the sky chart. What is its magnitude?",
      "Indica l'oggetto più luminoso dell'itinerario sulla carta del cielo. Qual è la sua magnitudine?",
      "Покажите самый яркий объект маршрута на карте неба. Какая у него величина?",
      "Assenyala l'objecte més brillant de l'itinerari a la carta del cel. Quina és la seva magnitud?",
      "Pynt oot the brichtest object in the itinerary on the sky cairt. Whit is its magnitude?"],
    ws_q5: ["A que horas começa a escuridão astronômica? Por que observar antes disso rende menos?",
      "At what time does astronomical darkness begin? Why does observing before that yield less?",
      "A che ora inizia il buio astronomico? Perché osservare prima rende meno?",
      "Во сколько начинается астрономическая темнота? Почему наблюдать раньше менее полезно?",
      "A quina hora comença la foscor astronòmica? Per què observar abans rendeix menys?",
      "At whit time does astronomical darkness begin? Why does observin afore that yield less?"],
    lessons_list: [
      [["O céu desta noite", "Tonight's sky", "Il cielo di stasera", "Небо этой ночи", "El cel d'aquesta nit", "The nicht's sky"],
       ["Carta do céu + roteiro + ficha de aula", "Sky chart + itinerary + worksheet", "Carta del cielo + itinerario + scheda", "Карта неба + маршрут + лист занятия", "Carta del cel + itinerari + fitxa", "Sky cairt + itinerary + worksheet"]],
      [["Lua: fases, marés e eclipses", "Moon: phases, tides and eclipses", "Luna: fasi, maree ed eclissi", "Луна: фазы, приливы и затмения", "Lluna: fases, marees i eclipsis", "Muin: phases, tides an eclipses"],
       ["Calendário da Lua + laboratório de marés + Estudos (fases, eclipses)", "Moon calendar + tides lab + Studies (phases, eclipses)", "Calendario lunare + laboratorio maree + Studi (fasi, eclissi)", "Календарь Луны + лабораторная приливов + «Исследования» (фазы, затмения)", "Calendari de la Lluna + laboratori de marees + Estudis (fases, eclipsis)", "Muin calendar + tides lab + Studies (phases, eclipses)"]],
      [["Planetas e Kepler", "Planets and Kepler", "Pianeti e Keplero", "Планеты и Кеплер", "Planetes i Kepler", "Planets an Kepler"],
       ["Laboratório de Kepler + visibilidade anual + Estudos (Kepler)", "Kepler lab + annual visibility + Studies (Kepler)", "Laboratorio Keplero + visibilità annuale + Studi (Keplero)", "Лабораторная Кеплера + годовая видимость + «Исследования» (Кеплер)", "Laboratori de Kepler + visibilitat anual + Estudis (Kepler)", "Kepler lab + annual visibility + Studies (Kepler)"]],
      [["Estrelas: cor, brilho e distância", "Stars: colour, brightness and distance", "Stelle: colore, luminosità e distanza", "Звёзды: цвет, яркость и расстояние", "Estrelles: color, brillantor i distància", "Starns: colour, brichtness an distance"],
       ["Diagrama H–R + paralaxe + Doppler", "H–R diagram + parallax + Doppler", "Diagramma H–R + parallasse + Doppler", "Диаграмма Г–Р + параллакс + Доплер", "Diagrama H–R + paral·laxi + Doppler", "H–R diagram + parallax + Doppler"]],
      [["Galáxias e expansão", "Galaxies and expansion", "Galassie ed espansione", "Галактики и расширение", "Galàxies i expansió", "Galaxies an expansion"],
       ["Laboratório de Hubble + Cefeidas + calculadora do universo", "Hubble lab + Cepheids + universe calculator", "Laboratorio Hubble + Cefeidi + calcolatore dell'universo", "Лабораторная Хаббла + цефеиды + калькулятор Вселенной", "Laboratori de Hubble + Cefeides + calculadora de l'univers", "Hubble lab + Cepheids + universe calculator"]],
      [["Instrumentos e observação", "Instruments and observing", "Strumenti e osservazione", "Инструменты и наблюдения", "Instruments i observació", "Instruments an observin"],
       ["Calculadora de telescópio + céu escuro (Bortle) + diário", "Telescope calculator + dark sky (Bortle) + log", "Calcolatore telescopio + cielo buio (Bortle) + diario", "Калькулятор телескопа + тёмное небо (Бортль) + дневник", "Calculadora de telescopi + cel fosc (Bortle) + diari", "Telescope calculator + dark sky (Bortle) + log"]]
    ],
    formulas_list: [
      ["T² = a³ — ano do planeta (anos) a partir da distância ao Sol (UA)",
       "T² = a³ — planet's year (years) from distance to the Sun (AU)",
       "T² = a³ — anno del pianeta (anni) dalla distanza dal Sole (UA)",
       "T² = a³ — год планеты (годы) по расстоянию до Солнца (а. е.)",
       "T² = a³ — any del planeta (anys) des de la distància al Sol (UA)",
       "T² = a³ — planet's year (years) frae distance tae the Sun (AU)"],
      ["d (pc) = 1 / p (″) — distância pela paralaxe",
       "d (pc) = 1 / p (″) — distance from parallax",
       "d (pc) = 1 / p (″) — distanza dalla parallasse",
       "d (пк) = 1 / p (″) — расстояние по параллаксу",
       "d (pc) = 1 / p (″) — distància per la paral·laxi",
       "d (pc) = 1 / p (″) — distance frae parallax"],
      ["m − M = 5·log₁₀(d/10 pc) — módulo de distância",
       "m − M = 5·log₁₀(d/10 pc) — distance modulus",
       "m − M = 5·log₁₀(d/10 pc) — modulo di distanza",
       "m − M = 5·log₁₀(d/10 пк) — модуль расстояния",
       "m − M = 5·log₁₀(d/10 pc) — mòdul de distància",
       "m − M = 5·log₁₀(d/10 pc) — distance modulus"],
      ["v = H₀·d — lei de Hubble (H₀ ≈ 70 km/s/Mpc)",
       "v = H₀·d — Hubble's law (H₀ ≈ 70 km/s/Mpc)",
       "v = H₀·d — legge di Hubble (H₀ ≈ 70 km/s/Mpc)",
       "v = H₀·d — закон Хаббла (H₀ ≈ 70 км/с/Мпк)",
       "v = H₀·d — llei de Hubble (H₀ ≈ 70 km/s/Mpc)",
       "v = H₀·d — Hubble's law (H₀ ≈ 70 km/s/Mpc)"],
      ["Δλ/λ = v/c — efeito Doppler (velocidades pequenas)",
       "Δλ/λ = v/c — Doppler effect (small speeds)",
       "Δλ/λ = v/c — effetto Doppler (velocità piccole)",
       "Δλ/λ = v/c — эффект Доплера (малые скорости)",
       "Δλ/λ = v/c — efecte Doppler (velocitats petites)",
       "Δλ/λ = v/c — Doppler effect (sma speeds)"],
      ["Ampliação = focal do telescópio / focal da ocular",
       "Magnification = telescope focal length / eyepiece focal length",
       "Ingrandimento = focale telescopio / focale oculare",
       "Увеличение = фокусное расстояние телескопа / окуляра",
       "Augment = focal del telescopi / focal de l'ocular",
       "Magnification = telescope focal length / eyepiece focal length"],
      ["Queda do trânsito = (R planeta / R estrela)²",
       "Transit dip = (R planet / R star)²",
       "Calo del transito = (R pianeta / R stella)²",
       "Падение при транзите = (R планеты / R звезды)²",
       "Caiguda del trànsit = (R planeta / R estrella)²",
       "Transit dip = (R planet / R starn)²"],
      ["Rₛ = 2,95 km × (M / M☉) — raio de Schwarzschild",
       "Rₛ = 2.95 km × (M / M☉) — Schwarzschild radius",
       "Rₛ = 2,95 km × (M / M☉) — raggio di Schwarzschild",
       "Rₛ = 2,95 км × (M / M☉) — радиус Шварцшильда",
       "Rₛ = 2,95 km × (M / M☉) — radi de Schwarzschild",
       "Rₛ = 2.95 km × (M / M☉) — Schwarzschild radius"]
    ]
  };
  function tr(ctx, k) { var a = L[k]; return a ? a[Math.max(0, LANGS.indexOf(ctx.lang))] : k; }

  function render(ctx, tLab, tTools, rows, esc, fmt) {
    var li = Math.max(0, LANGS.indexOf(ctx.lang));
    var t = function (k) { return tr(ctx, k); };
    var teacher = document.getElementById("teacherRoot");
    var student = document.getElementById("studentRoot");
    if (!teacher || !student) return;
    var items = ctx.itinerary || [];
    var moon = ctx.A.moon(ctx.state.when);
    var sepAns = items.length > 1 && items[0].ra != null && items[1].ra != null ?
      items[0].name + " ↔ " + items[1].name + ": " +
      fmt(ctx, ctx.A.separation(items[0].ra, items[0].dec, items[1].ra, items[1].dec), 1) + "°" : "—";
    var tw = ctx.A.twilights(new Date(ctx.state.when.getFullYear(), ctx.state.when.getMonth(),
      ctx.state.when.getDate()), ctx.state.lat, ctx.state.lon);
    var answers = [
      items.length ? items[0].name + " · " + ctx.fmtTime(items[0].when) : "—",
      sepAns,
      ctx.phaseName(moon.phaseAngle) + " · " + fmt(ctx, moon.illum * 100, 0) + "%",
      items.length ? items.slice().sort(function (a, b) { return b.maxAlt - a.maxAlt; })[0].name : "—",
      tw.astronomical.dusk ? ctx.fmtTime(tw.astronomical.dusk) : "—"
    ];
    teacher.innerHTML =
      '<section class="ferramenta" id="tool-professor"><h3>' + esc(tTools("teacher")) + "</h3>" +
      "<h4>" + esc(tLab("worksheet")) + '</h4><p class="nota">' + esc(tLab("worksheet_hint")) + "</p>" +
      '<div class="ficha-aula"><p><strong>' + esc(ctx.fmtDateTime(ctx.state.when)) + "</strong></p><ol>" +
      items.slice(0, 10).map(function (i) {
        return "<li><strong>" + esc(ctx.fmtTime(i.when)) + " — " + esc(i.name) + "</strong> · " +
          esc(ctx.t("max_alt")) + " " + fmt(ctx, i.maxAlt, 0) + "° · " + esc(i.note) + "</li>";
      }).join("") + "</ol><ol>" +
      ["ws_q1", "ws_q2", "ws_q3", "ws_q4", "ws_q5"].map(function (q) {
        return "<li>" + esc(t(q)) + "</li>";
      }).join("") + "</ol>" +
      '<p><button type="button" id="wsPrint">' + esc(tTools("print")) + "</button> " +
      '<button type="button" id="wsKey">' + esc(tLab("answer_key")) + "</button></p>" +
      '<div id="wsAnswers" hidden><h4>' + esc(tLab("answer_key")) + '</h4><p><button type="button" id="wsKeyPrint">' + esc(tTools("print")) + "</button></p><ol>" +
      answers.map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") +
      "</ol></div></div>" +

      "<h4>" + esc(tLab("quiz")) + '</h4><p class="nota">' + esc(tLab("quiz_hint")) + "</p>" +
      '<div id="quizBox"></div>' +

      "<h4>" + esc(tLab("random_object")) + '</h4><p class="nota">' + esc(tLab("random_hint")) + "</p>" +
      '<div class="controles"><button type="button" id="drawObject">' + esc(tLab("draw_object")) +
      '</button></div><div class="resultado" id="drawOut" aria-live="polite"></div>' +

      "<h4>" + esc(tLab("lessons")) + '</h4><p class="nota">' + esc(tLab("lessons_hint")) + "</p>" +
      '<div class="glossario">' + L.lessons_list.map(function (x) {
        return '<div class="glossario-item"><strong>' + esc(x[0][li]) + "</strong><p>" +
          esc(x[1][li]) + "</p></div>";
      }).join("") + "</div></section>";

    student.innerHTML =
      '<section class="ferramenta" id="tool-aluno"><h3>' + esc(tTools("student")) + "</h3>" +
      "<h4>" + esc(tLab("formulas")) + '</h4><div class="glossario">' +
      L.formulas_list.map(function (f) {
        return '<div class="glossario-item"><p>' + esc(f[li]) + "</p></div>";
      }).join("") + "</div>" +
      "<h4>" + esc(tLab("constants")) + '</h4><table class="lab-tabela">' +
      [["c", "299 792,458 km/s"], ["1 UA / AU", "149 597 870,7 km"],
       ["1 pc", "3,26156 " + ctx.t("light_years")], ["1 " + ctx.t("light_years"), "9,4607×10¹² km"],
       ["M☉", "1,9885×10³⁰ kg"], ["R☉", "695 700 km"], ["L☉", "3,828×10²⁶ W"],
       ["G", "6,6743×10⁻¹¹ m³·kg⁻¹·s⁻²"]].map(function (r) {
        return "<tr><td><strong>" + esc(r[0]) + "</strong></td><td>" + esc(r[1]) + "</td></tr>";
      }).join("") + "</table>" +
      "<h4>" + esc(tLab("downloads")) + '</h4><div class="controles">' +
      '<button type="button" id="dlStars">' + esc(tLab("dl_stars")) + "</button>" +
      '<button type="button" id="dlMessier">' + esc(tLab("dl_messier")) + "</button>" +
      '<button type="button" id="dlPlanets">' + esc(tLab("dl_planets")) + "</button></div></section>";

    document.getElementById("wsPrint").addEventListener("click", function () { window.printOnly("print-ws"); });
    document.getElementById("wsKeyPrint").addEventListener("click", function () { window.printOnly("print-key"); });
    document.getElementById("wsKey").addEventListener("click", function () {
      var a = document.getElementById("wsAnswers"); a.hidden = !a.hidden;
    });
    document.getElementById("drawObject").addEventListener("click", function () {
      var pool = items.length ? items : ctx.stars.slice(0, 20).map(function (s) {
        return { name: s.name, note: ctx.conName(s.constellation), maxAlt: 0, when: ctx.state.when };
      });
      var pick = pool[Math.floor(Math.random() * pool.length)];
      document.getElementById("drawOut").innerHTML = rows([[pick.name,
        (pick.when ? ctx.fmtTime(pick.when) + " · " : "") + (pick.note || "")]]);
    });

    var gloss = (window.AETHERIA_GLOSSARY || {})[ctx.lang] ||
      (window.AETHERIA_GLOSSARY || {}).en || [];
    var quizScore = 0, quizCount = 0, quizLast = -1;
    function quiz() {
      var box = document.getElementById("quizBox");
      if (!gloss.length) { box.innerHTML = ""; return; }
      if (quizCount >= 10) {
        box.innerHTML = "<p><strong>" + esc(tLab("quiz_done")) + " " + quizScore + "/10</strong></p>" +
          '<button type="button" id="quizAgain">' + esc(tLab("quiz_again")) + "</button>";
        document.getElementById("quizAgain").addEventListener("click", function () {
          quizScore = 0; quizCount = 0; quiz();
        });
        return;
      }
      var idx = Math.floor(Math.random() * gloss.length);
      if (gloss.length > 1 && idx === quizLast) idx = (idx + 1) % gloss.length;
      quizLast = idx;
      var opts = [idx];
      while (opts.length < 3) {
        var j = Math.floor(Math.random() * gloss.length);
        if (opts.indexOf(j) < 0) opts.push(j);
      }
      opts.sort(function () { return Math.random() - 0.5; });
      box.innerHTML = "<p><strong>" + esc(gloss[idx].term) + '</strong></p><div class="quiz-opcoes">' +
        opts.map(function (o) {
          return '<button type="button" data-quiz="' + o + '">' + esc(gloss[o].def) + "</button>";
        }).join("") + '</div><p id="quizFeedback" aria-live="polite"></p>' +
        '<button type="button" id="quizNext">' + esc(tLab("quiz_next")) + "</button>" +
        ' <span class="nota">' + (quizCount + 1) + "/10 · " + quizScore + "</span>";
      Array.prototype.forEach.call(box.querySelectorAll("[data-quiz]"), function (b) {
        b.addEventListener("click", function () {
          var right = +b.dataset.quiz === idx;
          quizCount++; if (right) quizScore++;
          document.getElementById("quizFeedback").textContent =
            right ? tLab("quiz_right") : tLab("quiz_wrong");
          Array.prototype.forEach.call(box.querySelectorAll("[data-quiz]"), function (x) {
            if (+x.dataset.quiz === idx) x.classList.add("ativo");
            x.disabled = true;
          });
        });
      });
      document.getElementById("quizNext").addEventListener("click", quiz);
    }
    quiz();

    function download(name, text) {
      var a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([text], { type: "text/csv" }));
      a.download = name; a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    }
    function csv(head, rowsArr) {
      return head + "\n" + rowsArr.map(function (r) {
        return r.map(function (x) {
          return '"' + String(x == null ? "" : x).replace(/"/g, '""') + '"';
        }).join(",");
      }).join("\n");
    }
    document.getElementById("dlStars").addEventListener("click", function () {
      download("aetheria-estrelas.csv", csv("name,ra_deg,dec_deg,mag,constellation,distance_ly",
        ctx.stars.map(function (s) {
          return [s.name, s.ra, s.dec, s.mag, ctx.conName(s.constellation), s.distanceLy || ""];
        })));
    });
    document.getElementById("dlMessier").addEventListener("click", function () {
      download("aetheria-messier.csv", csv("designation,name,ra_deg,dec_deg,mag,constellation",
        ctx.messier.map(function (m) {
          return [m.designation, (ctx.lang === "pt" ? (m.namePt || m.nameEn) : (m.nameEn || m.namePt)) || "", m.ra, m.dec, m.mag, ctx.conName(m.constellation)];
        })));
    });
    document.getElementById("dlPlanets").addEventListener("click", function () {
      download("aetheria-planetas.csv", csv("name,ra_deg,dec_deg,distance_au,elongation_deg",
        ctx.bodiesAt(ctx.state.when).map(function (b) {
          return [b.name, b.pos.ra.toFixed(3), b.pos.dec.toFixed(3),
            b.pos.distAu ? b.pos.distAu.toFixed(4) : "", b.pos.elong ? b.pos.elong.toFixed(1) : ""];
        })));
    });
  }

  window.AETHERIA_TEACHER = { render: render, strings: L };
  var tr2 = typeof document !== "undefined" && document.getElementById("teacherRoot");
  if (tr2 && !tr2.innerHTML && window.AETHERIA_TOOLS) window.AETHERIA_TOOLS.render();
})();

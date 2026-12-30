/* Aetheria web — ferramentas de aula: calculadoras, calendário da Lua,
   visibilidade anual, céu escuro, diário de observação e glossário.
   Tudo calculado nesta máquina; o diário fica no navegador. */
(function () {
  "use strict";
  var LANGS = ["pt", "en", "it", "ru", "ca", "sco"];
  var L = {
    intro: ["Escolha uma ferramenta. Tudo já vem com um exemplo preenchido — mude os números e veja o resultado na hora.",
      "Pick a tool. Everything comes with an example filled in — change the numbers and see the result at once.",
      "Scegli uno strumento. Tutto ha già un esempio compilato: cambia i numeri e vedi subito il risultato.",
      "Выберите инструмент. Везде уже заполнен пример — меняйте числа и сразу видите результат.",
      "Tria una eina. Tot ve amb un exemple omplert: canvia els números i veu el resultat a l'instant.",
      "Pick a tool. Awthing comes wi an example filled in — chynge the nummers an see the result at ance."],
    telescope: ["Telescópio e binóculo", "Telescope and binoculars", "Telescopio e binocolo", "Телескоп и бинокль", "Telescopi i binocles", "Telescope an binoculars"],
    telescope_hint: ["A abertura é o diâmetro da lente ou espelho. Quanto maior, mais luz e mais detalhe.",
      "Aperture is the diameter of the lens or mirror. Bigger means more light and more detail.",
      "L'apertura è il diametro della lente o dello specchio. Più è grande, più luce e più dettaglio.",
      "Апертура — диаметр линзы или зеркала. Чем больше, тем больше света и деталей.",
      "L'obertura és el diàmetre de la lent o el mirall. Com més gran, més llum i més detall.",
      "Aperture is the diameter o the lens or mirror. Bigger means mair licht an mair detail."],
    aperture: ["Abertura (mm)", "Aperture (mm)", "Apertura (mm)", "Апертура (мм)", "Obertura (mm)", "Aperture (mm)"],
    focal: ["Distância focal (mm)", "Focal length (mm)", "Lunghezza focale (mm)", "Фокусное расстояние (мм)", "Distància focal (mm)", "Focal length (mm)"],
    eyepiece: ["Ocular (mm)", "Eyepiece (mm)", "Oculare (mm)", "Окуляр (мм)", "Ocular (mm)", "Eyepiece (mm)"],
    afov: ["Campo aparente da ocular (°)", "Eyepiece apparent field (°)", "Campo apparente dell'oculare (°)", "Видимое поле окуляра (°)", "Camp aparent de l'ocular (°)", "Eyepiece apparent field (°)"],
    magnification: ["Ampliação", "Magnification", "Ingrandimento", "Увеличение", "Augment", "Magnification"],
    focal_ratio: ["Razão focal", "Focal ratio", "Rapporto focale", "Относительное отверстие", "Relació focal", "Focal ratio"],
    exit_pupil: ["Pupila de saída", "Exit pupil", "Pupilla d'uscita", "Выходной зрачок", "Pupil·la de sortida", "Exit pupil"],
    true_field: ["Campo real no céu", "True field in the sky", "Campo reale nel cielo", "Истинное поле на небе", "Camp real al cel", "True field in the sky"],
    limiting_mag: ["Estrela mais fraca visível (magnitude limite)", "Faintest star visible (limiting magnitude)", "Stella più debole visibile (magnitudine limite)", "Самая слабая видимая звезда (предельная величина)", "Estrella més feble visible (magnitud límit)", "Faintest starn seen (limitin magnitude)"],
    dawes: ["Detalhe mais fino (resolução de Dawes)", "Finest detail (Dawes resolution)", "Dettaglio più fine (risoluzione di Dawes)", "Самый мелкий деталь (разрешение по Доусу)", "Detall més fi (resolució de Dawes)", "Finest detail (Dawes resolution)"],
    max_useful: ["Ampliação máxima útil (regra prática)", "Maximum useful magnification (rule of thumb)", "Ingrandimento massimo utile (regola pratica)", "Максимальное полезное увеличение (практическое правило)", "Augment màxim útil (regla pràctica)", "Maximum uisefu magnification (rule o thumb)"],
    conversions: ["Conversões e coordenadas", "Conversions and coordinates", "Conversioni e coordinate", "Переводы и координаты", "Conversions i coordenades", "Conversions an coordinates"],
    radec_hint: ["Ascensão reta e declinação são o «endereço» fixo do objeto no céu. Altura e azimute dizem onde ele está agora, daqui.",
      "Right ascension and declination are the object's fixed “address” in the sky. Altitude and azimuth say where it is now, from here.",
      "Ascensione retta e declinazione sono l'«indirizzo» fisso dell'oggetto nel cielo. Altezza e azimut dicono dov'è ora, da qui.",
      "Прямое восхождение и склонение — «адрес» объекта на небе. Высота и азимут говорят, где он сейчас отсюда.",
      "L'ascensió recta i la declinació són l'«adreça» fixa de l'objecte al cel. L'altura i l'azimut diuen on és ara, des d'aquí.",
      "Richt ascension an declination are the object's fixed “address” in the sky. Heicht an azimuth say whaur it is nou, frae here."],
    ra_h: ["Ascensão reta (horas)", "Right ascension (hours)", "Ascensione retta (ore)", "Прямое восхождение (часы)", "Ascensió recta (hores)", "Richt ascension (oors)"],
    dec_d: ["Declinação (°)", "Declination (°)", "Declinazione (°)", "Склонение (°)", "Declinació (°)", "Declination (°)"],
    now_here: ["Agora, daqui", "Now, from here", "Ora, da qui", "Сейчас, отсюда", "Ara, des d'aquí", "Nou, frae here"],
    separation: ["Distância angular entre dois objetos", "Angular separation between two objects", "Distanza angolare tra due oggetti", "Угловое расстояние между двумя объектами", "Distància angular entre dos objectes", "Angular separation atween twa objects"],
    object_a: ["Objeto A", "Object A", "Oggetto A", "Объект А", "Objecte A", "Object A"],
    object_b: ["Objeto B", "Object B", "Oggetto B", "Объект Б", "Objecte B", "Object B"],
    mag_flux: ["Magnitude, brilho e distância", "Magnitude, brightness and distance", "Magnitudine, luminosità e distanza", "Величина, яркость и расстояние", "Magnitud, brillantor i distància", "Magnitude, brichtness an distance"],
    mag_hint: ["Magnitude menor = mais brilhante. Cinco magnitudes de diferença = 100 vezes mais brilho.",
      "Smaller magnitude = brighter. Five magnitudes apart = 100 times brighter.",
      "Magnitudine minore = più luminoso. Cinque magnitudini di differenza = 100 volte più luminoso.",
      "Меньшая величина = ярче. Разница в пять величин = в 100 раз ярче.",
      "Magnitud menor = més brillant. Cinc magnituds de diferència = 100 vegades més brillant.",
      "Smawer magnitude = brichtter. Five magnitudes apairt = 100 times brichtter."],
    mag1: ["Magnitude 1", "Magnitude 1", "Magnitudine 1", "Величина 1", "Magnitud 1", "Magnitude 1"],
    mag2: ["Magnitude 2", "Magnitude 2", "Magnitudine 2", "Величина 2", "Magnitud 2", "Magnitude 2"],
    brightness_ratio: ["Quantas vezes o 1 é mais brilhante que o 2", "How many times brighter 1 is than 2", "Quante volte l'1 è più luminoso del 2", "Во сколько раз 1 ярче, чем 2", "Quantes vegades l'1 és més brillant que el 2", "Hou mony times brichtter 1 is than 2"],
    abs_mag: ["Magnitude absoluta (a 10 parsecs)", "Absolute magnitude (at 10 parsecs)", "Magnitudine assoluta (a 10 parsec)", "Абсолютная величина (на 10 парсеках)", "Magnitud absoluta (a 10 parsecs)", "Absolute magnitude (at 10 parsecs)"],
    distance_pc: ["Distância (parsecs)", "Distance (parsecs)", "Distanza (parsec)", "Расстояние (парсеки)", "Distància (parsecs)", "Distance (parsecs)"],
    units: ["Distâncias no espaço", "Distances in space", "Distanze nello spazio", "Расстояния в космосе", "Distàncies a l'espai", "Distances in space"],
    value: ["Valor", "Value", "Valore", "Значение", "Valor", "Value"],
    from: ["De", "From", "Da", "Из", "De", "Frae"],
    angular_size: ["Tamanho aparente", "Apparent size", "Dimensione apparente", "Видимый размер", "Mida aparent", "Seen size"],
    real_size: ["Tamanho real (km)", "Real size (km)", "Dimensione reale (km)", "Настоящий размер (км)", "Mida real (km)", "Real size (km)"],
    dist_km: ["Distância (km)", "Distance (km)", "Distanza (km)", "Расстояние (км)", "Distància (km)", "Distance (km)"],
    moon_cal: ["Calendário da Lua", "Moon calendar", "Calendario della Luna", "Календарь Луны", "Calendari de la Lluna", "Muin calendar"],
    moon_cal_hint: ["Cada quadradinho é um dia: fase, iluminação e hora em que a Lua nasce, daqui.",
      "Each square is a day: phase, illumination and moonrise time, from here.",
      "Ogni quadratino è un giorno: fase, illuminazione e ora in cui sorge la Luna, da qui.",
      "Каждый квадратик — день: фаза, освещённость и время восхода Луны отсюда.",
      "Cada quadret és un dia: fase, il·luminació i hora en què surt la Lluna, des d'aquí.",
      "Ilka square is a day: phase, lichtin an muinrise time, frae here."],
    prev_month: ["← Mês anterior", "← Previous month", "← Mese precedente", "← Предыдущий месяц", "← Mes anterior", "← Previous month"],
    next_month: ["Mês seguinte →", "Next month →", "Mese successivo →", "Следующий месяц →", "Mes següent →", "Next month →"],
    annual: ["Visibilidade ao longo do ano", "Visibility through the year", "Visibilità durante l'anno", "Видимость в течение года", "Visibilitat al llarg de l'any", "Visibility through the year"],
    annual_hint: ["Cada coluna é um mês, cada linha uma hora da noite. Quanto mais claro, mais alto o objeto está no céu daqui.",
      "Each column is a month, each row an hour of the night. Brighter means higher in the sky from here.",
      "Ogni colonna è un mese, ogni riga un'ora della notte. Più è chiaro, più l'oggetto è alto nel cielo da qui.",
      "Каждый столбец — месяц, каждая строка — час ночи. Чем светлее, тем выше объект на небе отсюда.",
      "Cada columna és un mes, cada fila una hora de la nit. Com més clar, més alt és l'objecte al cel des d'aquí.",
      "Ilka column is a month, ilka row an oor o the nicht. Brichtter means heicher in the sky frae here."],
    best_nights: ["Melhores noites (culmina perto da meia-noite)", "Best nights (culminates near midnight)", "Notti migliori (culmina verso mezzanotte)", "Лучшие ночи (кульминация около полуночи)", "Millors nits (culmina cap a mitjanit)", "Best nichts (culminates near midnicht)"],
    bortle: ["Seu céu é escuro?", "How dark is your sky?", "Quanto è buio il tuo cielo?", "Насколько тёмное ваше небо?", "Com de fosc és el teu cel?", "Hou dark is yer sky?"],
    bortle_hint: ["Escolha o lugar parecido com o seu. Sem dados externos: é uma estimativa honesta para planejar a observação.",
      "Pick the place that looks like yours. No external data: an honest estimate to plan observing.",
      "Scegli il luogo simile al tuo. Nessun dato esterno: una stima onesta per pianificare l'osservazione.",
      "Выберите место, похожее на ваше. Без внешних данных: честная оценка для планирования наблюдений.",
      "Tria el lloc semblant al teu. Sense dades externes: una estimació honesta per planificar l'observació.",
      "Pick the place that looks like yours. Nae external data: an honest estimate tae plan observin."],
    bortle_places: [["Centro de cidade grande", "Big city centre", "Centro di grande città", "Центр большого города", "Centre de ciutat gran", "Big city centre"],
      ["Cidade pequena / subúrbio", "Small town / suburb", "Cittadina / sobborgo", "Маленький город / пригород", "Ciutat petita / suburbi", "Sma toun / suburb"],
      ["Interior, longe de cidades", "Countryside, far from cities", "Campagna, lontano dalle città", "Сельская местность, вдали от городов", "Camp, lluny de ciutats", "Kintra, faur frae cities"],
      ["Lugar remoto, sem luz nenhuma", "Remote place, no lights at all", "Luogo remoto, nessuna luce", "Отдалённое место, совсем без света", "Lloc remot, sense cap llum", "Remote place, nae lichts at aw"]],
    bortle_out: ["Escala de Bortle {b} · estrela mais fraca a olho nu ≈ magnitude {m}. {tip}",
      "Bortle scale {b} · faintest star to the naked eye ≈ magnitude {m}. {tip}",
      "Scala di Bortle {b} · stella più debole a occhio nudo ≈ magnitudine {m}. {tip}",
      "Шкала Бортля {b} · самая слабая звезда невооружённым глазом ≈ величина {m}. {tip}",
      "Escala de Bortle {b} · estrella més feble a ull nu ≈ magnitud {m}. {tip}",
      "Bortle scale {b} · faintest starn tae the naked ee ≈ magnitude {m}. {tip}"],
    bortle_tips: [["Só Lua, planetas e as estrelas mais brilhantes. Galáxias, esqueça daqui.",
      "Only Moon, planets and the brightest stars. Galaxies: forget it from here.",
      "Solo Luna, pianeti e le stelle più luminose. Galassie: dimenticale da qui.",
      "Только Луна, планеты и самые яркие звёзды. Галактики отсюда не видны.",
      "Només Lluna, planetes i les estrelles més brillants. Galàxies: oblida-ho des d'aquí.",
      "Juist Muin, planets an the brichtest starns. Galaxies: forget it frae here."],
      ["Constelações inteiras e os aglomerados brilhantes aparecem.",
      "Whole constellations and bright clusters show up.",
      "Costellazioni intere e ammassi luminosi si vedono.",
      "Видны целые созвездия и яркие скопления.",
      "Es veuen constel·lacions senceres i cúmuls brillants.",
      "Haill constellations an bricht clusters shaw up."],
      ["Via Láctea visível e galáxias brilhantes no telescópio pequeno.",
      "Milky Way visible and bright galaxies in a small telescope.",
      "Via Lattea visibile e galassie luminose nel piccolo telescopio.",
      "Виден Млечный Путь, а яркие галактики — в маленький телескоп.",
      "Via Làctia visible i galàxies brillants amb telescopi petit.",
      "Milky Way seen, an bricht galaxies in a sma telescope."],
      ["O céu que os astrônomos sonham: Via Láctea com sombra, milhares de estrelas.",
      "The sky astronomers dream of: Milky Way casting shadow, thousands of stars.",
      "Il cielo che gli astronomi sognano: Via Lattea che fa ombra, migliaia di stelle.",
      "Небо, о котором мечтают астрономы: Млечный Путь отбрасывает тень, тысячи звёзд.",
      "El cel que somien els astrònoms: Via Làctia que fa ombra, milers d'estrelles.",
      "The sky astronomers dream o: Milky Way castin shadda, thoosands o starns."]],
    log: ["Diário de observação", "Observation log", "Diario di osservazione", "Дневник наблюдений", "Diari d'observació", "Observation log"],
    log_hint: ["Fica guardado só neste navegador, nesta máquina. Exporte para não perder.",
      "Stored only in this browser, on this machine. Export it so you do not lose it.",
      "Resta solo in questo browser, su questa macchina. Esportalo per non perderlo.",
      "Хранится только в этом браузере, на этой машине. Экспортируйте, чтобы не потерять.",
      "Es guarda només en aquest navegador, en aquesta màquina. Exporta-ho per no perdre-ho.",
      "Bides juist in this brouser, on this machine. Export it sae ye dinna lose it."],
    log_date: ["Data e hora", "Date and time", "Data e ora", "Дата и время", "Data i hora", "Date an time"],
    log_object: ["O que você viu", "What you saw", "Cosa hai visto", "Что вы видели", "Què has vist", "Whit ye saw"],
    log_instrument: ["Instrumento", "Instrument", "Strumento", "Инструмент", "Instrument", "Instrument"],
    log_seeing: ["Céu (1 péssimo – 5 perfeito)", "Sky (1 awful – 5 perfect)", "Cielo (1 pessimo – 5 perfetto)", "Небо (1 ужасно – 5 идеально)", "Cel (1 pèssim – 5 perfecte)", "Sky (1 awfu – 5 perfect)"],
    log_notes: ["Notas", "Notes", "Note", "Заметки", "Notes", "Notes"],
    log_add_btn: ["Guardar no diário", "Save to log", "Salva nel diario", "Сохранить в дневник", "Desa al diari", "Save tae log"],
    log_empty: ["Nada registado ainda. Observe uma coisa hoje e guarde aqui.",
      "Nothing recorded yet. Observe one thing today and save it here.",
      "Ancora niente registrato. Osserva una cosa oggi e salvala qui.",
      "Пока ничего не записано. Понаблюдайте что-нибудь сегодня и сохраните здесь.",
      "Encara res registrat. Observa una cosa avui i desa-la aquí.",
      "Naethin recorded yet. Observe ae thing the day an save it here."],
    log_delete: ["Apagar", "Delete", "Elimina", "Удалить", "Esborra", "Delete"],
    log_export_csv: ["Exportar CSV", "Export CSV", "Esporta CSV", "Экспорт CSV", "Exporta CSV", "Export CSV"],
    log_export_txt: ["Exportar texto", "Export text", "Esporta testo", "Экспорт текста", "Exporta text", "Export text"],
    print: ["Imprimir", "Print", "Stampa", "Печать", "Imprimeix", "Print"],
    glossary: ["Glossário sem complicação", "Glossary without the fuss", "Glossario senza complicazioni", "Глоссарий без сложностей", "Glossari sense complicacions", "Glossary athoot the fuss"],
    glossary_ph: ["Buscar termo… (ex.: magnitude)", "Search a term… (e.g. magnitude)", "Cerca un termine… (es. magnitudine)", "Найти термин… (напр. величина)", "Cerca un terme… (p. ex. magnitud)", "Seek a term… (e.g. magnitude)"],
    invalid: ["Confira os números: algum está vazio ou impossível.",
      "Check the numbers: one is empty or impossible.",
      "Controlla i numeri: uno è vuoto o impossibile.",
      "Проверьте числа: одно пустое или невозможное.",
      "Comprova els números: algun és buit o impossible.",
      "Check the nummers: ane is empty or impossible."],
    labs: ["Laboratórios", "Laboratories", "Laboratori", "Лабораторные работы", "Laboratoris", "Laboratories"],
    teacher: ["Para o professor", "For the teacher", "Per l'insegnante", "Для преподавателя", "Per al professor", "For the teacher"],
    student: ["Para o aluno", "For the student", "Per lo studente", "Для студента", "Per a l'alumne", "For the student"],
    gloss_none: ["Nenhum termo com esse nome. Tente outra palavra.", "No term by that name. Try another word.", "Nessun termine con questo nome. Prova un'altra parola.", "Такого термина нет. Попробуйте другое слово.", "Cap terme amb aquest nom. Prova una altra paraula.", "Nae term bi that name. Try anither word."]
  };
  function tr(ctx, k) { var a = L[k]; return a ? a[Math.max(0, LANGS.indexOf(ctx.lang))] : k; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fmt(ctx, x, d) { return isFinite(x) ? ctx.num(x, d == null ? 2 : d) : "—"; }

  /* ---------- matemática pura (testável) ---------- */
  var CALC = {
    telescope: function (apertureMm, focalMm, eyepieceMm, afovDeg) {
      if (!(apertureMm > 0 && focalMm > 0 && eyepieceMm > 0)) return null;
      var mag = focalMm / eyepieceMm;
      return { magnification: mag, focalRatio: focalMm / apertureMm,
        exitPupil: apertureMm / mag,
        trueField: afovDeg > 0 ? afovDeg / mag : null,
        limitingMag: 2.7 + 5 * Math.log10(apertureMm),
        dawesArcsec: 116 / apertureMm, maxUseful: 2 * apertureMm };
    },
    separation: function (ra1, dec1, ra2, dec2) {
      var D = Math.PI / 180;
      var c = Math.sin(dec1 * D) * Math.sin(dec2 * D) +
        Math.cos(dec1 * D) * Math.cos(dec2 * D) * Math.cos((ra1 - ra2) * D);
      return Math.acos(Math.max(-1, Math.min(1, c))) / D;
    },
    brightnessRatio: function (m1, m2) { return Math.pow(10, 0.4 * (m2 - m1)); },
    absoluteMag: function (m, distPc) { return distPc > 0 ? m - 5 * Math.log10(distPc / 10) : null; },
    distanceModulus: function (distPc) { return distPc > 0 ? 5 * Math.log10(distPc / 10) : null; },
    convert: function (value, from, to) {
      var toPc = { pc: 1, ly: 1 / 3.261563777, au: 1 / 206264.806, km: 1 / 3.085677581e13, m: 1 / 3.085677581e16 };
      if (!(from in toPc) || !(to in toPc)) return null;
      return value * toPc[from] / toPc[to];
    },
    angularSizeDeg: function (sizeKm, distKm) {
      return distKm > 0 ? 2 * Math.atan(sizeKm / 2 / distKm) * 180 / Math.PI : null;
    }
  };

  var monthOffset = 0;
  function render(anchor) {
    var root = document.getElementById("toolsRoot");
    if (!root || !window.__aetheriaCtx) return;
    var ctx = window.__aetheriaCtx();
    var t = function (k) { return tr(ctx, k); };
    var bodies = ctx.bodiesAt(ctx.state.when);
    var objOptions = bodies.filter(function (b) { return b.key !== "sun"; })
      .map(function (b) { return { name: b.name, ra: b.pos.ra, dec: b.pos.dec }; })
      .concat(ctx.stars.slice(0, 40).map(function (s) { return { name: s.name, ra: s.ra, dec: s.dec }; }));
    function options(sel) {
      return objOptions.map(function (o, i) {
        return '<option value="' + i + '"' + (i === sel ? " selected" : "") + ">" + esc(o.name) + "</option>";
      }).join("");
    }
    root.innerHTML =
      '<p class="nota ferramentas-intro">' + esc(t("intro")) + "</p>" +
      '<nav class="ferramentas-nav" aria-label="' + esc(ctx.t("nav_tools")) + '">' +
      [["telescopio", t("telescope")], ["conversoes", t("conversions")], ["lua", t("moon_cal")],
       ["anual", t("annual")], ["bortle", t("bortle")], ["diario", t("log")],
       ["laboratorios", t("labs")], ["professor", t("teacher")], ["aluno", t("student")],
       ["glossario", t("glossary")]].map(function (x) {
        return '<button type="button" data-anchor="' + x[0] + '">' + esc(x[1]) + "</button>";
      }).join("") + "</nav>" +

      '<section class="ferramenta" id="tool-telescopio"><h3>' + esc(t("telescope")) + "</h3>" +
      '<p class="nota">' + esc(t("telescope_hint")) + "</p>" +
      '<div class="controles">' +
      field("telAperture", t("aperture"), 150) + field("telFocal", t("focal"), 1200) +
      field("telEyepiece", t("eyepiece"), 25) + field("telAfov", t("afov"), 52) +
      '</div><div class="resultado" id="telOut" aria-live="polite"></div></section>' +

      '<section class="ferramenta" id="tool-conversoes"><h3>' + esc(t("conversions")) + "</h3>" +
      '<p class="nota">' + esc(t("radec_hint")) + "</p>" +
      '<div class="controles">' + field("raH", t("ra_h"), 5.92, "0.01") + field("decD", t("dec_d"), 7.4, "0.1") +
      '</div><div class="resultado" id="radecOut" aria-live="polite"></div>' +
      "<h4>" + esc(t("separation")) + '</h4><div class="controles">' +
      '<label>' + esc(t("object_a")) + '<select id="sepA">' + options(1) + "</select></label>" +
      '<label>' + esc(t("object_b")) + '<select id="sepB">' + options(9) + "</select></label>" +
      '</div><div class="resultado" id="sepOut" aria-live="polite"></div>' +
      "<h4>" + esc(t("mag_flux")) + '</h4><p class="nota">' + esc(t("mag_hint")) + "</p>" +
      '<div class="controles">' + field("mag1", t("mag1"), 0, "0.1") + field("mag2", t("mag2"), 5, "0.1") +
      field("distPc", t("distance_pc"), 100) +
      '</div><div class="resultado" id="magOut" aria-live="polite"></div>' +
      "<h4>" + esc(t("units")) + '</h4><div class="controles">' +
      field("unitVal", t("value"), 1, "any") +
      '<label>' + esc(t("from")) + '<select id="unitFrom">' +
      ["pc", "ly", "au", "km"].map(function (u) { return '<option value="' + u + '">' + u + "</option>"; }).join("") +
      '</select></label></div><div class="resultado" id="unitOut" aria-live="polite"></div>' +
      "<h4>" + esc(t("angular_size")) + '</h4><div class="controles">' +
      field("angSize", t("real_size"), 3474) + field("angDist", t("dist_km"), 384400) +
      '</div><div class="resultado" id="angOut" aria-live="polite"></div></section>' +

      '<section class="ferramenta" id="tool-lua"><h3>' + esc(t("moon_cal")) + "</h3>" +
      '<p class="nota">' + esc(t("moon_cal_hint")) + "</p>" +
      '<div class="controles"><button type="button" id="moonPrev">' + esc(t("prev_month")) +
      '</button><strong id="moonMonth"></strong><button type="button" id="moonNext">' +
      esc(t("next_month")) + '</button></div><div class="lua-grade" id="moonGrid"></div></section>' +

      '<section class="ferramenta" id="tool-anual"><h3>' + esc(t("annual")) + "</h3>" +
      '<p class="nota">' + esc(t("annual_hint")) + "</p>" +
      '<div class="controles"><label>' + esc(ctx.t("planet")) + '<select id="annualBody">' +
      bodies.filter(function (b) { return b.key !== "sun"; }).map(function (b) {
        return '<option value="' + b.key + '"' + (b.key === "jupiter" ? " selected" : "") + ">" + esc(b.name) + "</option>";
      }).join("") + '</select></label></div>' +
      '<canvas id="annualCanvas" width="920" height="340" role="img" aria-label="' + esc(t("annual")) + '"></canvas>' +
      '<div class="resultado" id="annualOut" aria-live="polite"></div></section>' +

      '<section class="ferramenta" id="tool-bortle"><h3>' + esc(t("bortle")) + "</h3>" +
      '<p class="nota">' + esc(t("bortle_hint")) + "</p>" +
      '<div class="controles bortle-opcoes" role="radiogroup" aria-label="' + esc(t("bortle")) + '">' +
      L.bortle_places.map(function (p, i) {
        return '<button type="button" role="radio" aria-checked="' + (i === 1) + '" data-bortle="' + i +
          '" class="' + (i === 1 ? "ativo" : "") + '">' + esc(p[Math.max(0, LANGS.indexOf(ctx.lang))]) + "</button>";
      }).join("") + '</div><div class="resultado" id="bortleOut" aria-live="polite"></div></section>' +

      '<section class="ferramenta" id="tool-diario"><h3>' + esc(t("log")) + "</h3>" +
      '<p class="nota">' + esc(t("log_hint")) + "</p>" +
      '<div class="controles">' +
      '<label>' + esc(t("log_date")) + '<input id="logDate" type="datetime-local"></label>' +
      '<label>' + esc(t("log_object")) + '<input id="logObject" type="text" placeholder="Júpiter / M42 / Lua"></label>' +
      '<label>' + esc(t("log_instrument")) + '<input id="logInstrument" type="text" placeholder="150 mm / binóculo 10×50 / olho nu"></label>' +
      '<label>' + esc(t("log_seeing")) + '<input id="logSeeing" type="number" min="1" max="5" step="1" value="3"></label>' +
      '<label class="largo">' + esc(t("log_notes")) + '<input id="logNotes" type="text"></label>' +
      '<button type="button" id="logAdd">' + esc(t("log_add_btn")) + "</button></div>" +
      '<div id="logList"></div>' +
      '<div class="controles"><button type="button" id="logCsv">' + esc(t("log_export_csv")) +
      '</button><button type="button" id="logTxt">' + esc(t("log_export_txt")) +
      '</button><button type="button" id="logPrint">' + esc(t("print")) + "</button></div></section>" +

      '<div id="labsRoot"></div>' +

      '<section class="ferramenta" id="tool-glossario"><h3>' + esc(t("glossary")) + "</h3>" +
      '<div class="controles"><label class="largo"><span class="sr">' + esc(t("glossary")) +
      '</span><input id="glossSearch" type="search" placeholder="' + esc(t("glossary_ph")) + '"></label></div>' +
      '<div class="glossario" id="glossList"></div></section>';

    function field(id, label, val, step) {
      return "<label>" + esc(label) + '<input id="' + id + '" type="number" step="' +
        (step || "any") + '" value="' + val + '"></label>';
    }
    function val(id) { var el = document.getElementById(id); return el ? parseFloat(el.value) : NaN; }
    function on(ids, fn) {
      ids.forEach(function (id) {
        var el = document.getElementById(id);
        if (el) { el.addEventListener("input", fn); el.addEventListener("change", fn); }
      }); fn();
    }
    function rows(pairs) {
      return "<dl>" + pairs.map(function (p) {
        return "<div><dt>" + esc(p[0]) + "</dt><dd>" + esc(p[1]) + "</dd></div>";
      }).join("") + "</dl>";
    }

    on(["telAperture", "telFocal", "telEyepiece", "telAfov"], function () {
      var r = CALC.telescope(val("telAperture"), val("telFocal"), val("telEyepiece"), val("telAfov"));
      document.getElementById("telOut").innerHTML = r ? rows([
        [t("magnification"), fmt(ctx, r.magnification, 0) + "×"],
        [t("focal_ratio"), "f/" + fmt(ctx, r.focalRatio, 1)],
        [t("exit_pupil"), fmt(ctx, r.exitPupil, 1) + " mm"],
        [t("true_field"), r.trueField ? fmt(ctx, r.trueField, 2) + "°" : "—"],
        [t("limiting_mag"), fmt(ctx, r.limitingMag, 1)],
        [t("dawes"), fmt(ctx, r.dawesArcsec, 2) + "″"],
        [t("max_useful"), fmt(ctx, r.maxUseful, 0) + "×"]]) : esc(t("invalid"));
    });
    on(["raH", "decD"], function () {
      var ra = val("raH") * 15, dec = val("decD");
      var aa = isFinite(ra) && isFinite(dec) ?
        ctx.A.altAz(ra, dec, ctx.state.when, ctx.state.lat, ctx.state.lon) : null;
      document.getElementById("radecOut").innerHTML = aa ? rows([
        [t("now_here") + " · " + ctx.t("altitude"), fmt(ctx, aa.alt, 1) + "°"],
        [ctx.t("azimuth"), fmt(ctx, aa.az, 1) + "°"]]) : esc(t("invalid"));
    });
    on(["sepA", "sepB"], function () {
      var a = objOptions[+document.getElementById("sepA").value];
      var b = objOptions[+document.getElementById("sepB").value];
      document.getElementById("sepOut").innerHTML = rows([[a.name + " ↔ " + b.name,
        fmt(ctx, CALC.separation(a.ra, a.dec, b.ra, b.dec), 2) + "°"]]);
    });
    on(["mag1", "mag2", "distPc"], function () {
      var m1 = val("mag1"), m2 = val("mag2"), d = val("distPc");
      document.getElementById("magOut").innerHTML =
        isFinite(m1) && isFinite(m2) && d > 0 ? rows([
          [t("brightness_ratio"), fmt(ctx, CALC.brightnessRatio(m1, m2), 1) + "×"],
          [t("abs_mag"), fmt(ctx, CALC.absoluteMag(m1, d), 2)]]) : esc(t("invalid"));
    });
    on(["unitVal", "unitFrom"], function () {
      var v = val("unitVal"), from = document.getElementById("unitFrom").value;
      var names = { pc: "parsec", ly: ctx.t("light_years"), au: ctx.t("au"), km: "km" };
      document.getElementById("unitOut").innerHTML = isFinite(v) ? rows(
        ["pc", "ly", "au", "km"].filter(function (u) { return u !== from; }).map(function (u) {
          var x = CALC.convert(v, from, u);
          return [names[u], (Math.abs(x) >= 10000 || (Math.abs(x) < 0.001 && x !== 0)) ?
            x.toExponential(3) : fmt(ctx, x, 4)];
        })) : esc(t("invalid"));
    });
    on(["angSize", "angDist"], function () {
      var a = CALC.angularSizeDeg(val("angSize"), val("angDist"));
      document.getElementById("angOut").innerHTML = a ? rows([
        [t("angular_size"), fmt(ctx, a, 3) + "° = " + fmt(ctx, a * 60, 1) + "′"]]) : esc(t("invalid"));
    });

    /* calendário da Lua */
    function renderMoon() {
      var base = new Date(ctx.state.when.getFullYear(), ctx.state.when.getMonth() + monthOffset, 1);
      var y = base.getFullYear(), mo = base.getMonth();
      document.getElementById("moonMonth").textContent =
        base.toLocaleDateString({ pt: "pt-BR", en: "en-GB", it: "it-IT", ru: "ru-RU", ca: "ca-ES", sco: "en-GB" }[ctx.lang] || "pt-BR", { month: "long", year: "numeric" });
      var days = new Date(y, mo + 1, 0).getDate(), html = "";
      for (var d = 1; d <= days; d++) {
        var noon = new Date(y, mo, d, 12);
        var moon = ctx.A.moon(noon);
        var rs = ctx.A.riseSet(function (x) { return ctx.A.moon(x); },
          new Date(y, mo, d), ctx.state.lat, ctx.state.lon, 0.125);
        html += '<div class="lua-dia"><strong>' + d + "</strong><span>" +
          esc(ctx.phaseName(moon.phaseAngle)) + "</span><span>" +
          fmt(ctx, moon.illum * 100, 0) + "% · ↑ " + esc(ctx.fmtTime(rs.rise)) + "</span></div>";
      }
      document.getElementById("moonGrid").innerHTML = html;
    }
    document.getElementById("moonPrev").addEventListener("click", function () { monthOffset--; renderMoon(); });
    document.getElementById("moonNext").addEventListener("click", function () { monthOffset++; renderMoon(); });
    renderMoon();

    /* visibilidade anual */
    function renderAnnual() {
      var key = document.getElementById("annualBody").value;
      var canvas = document.getElementById("annualCanvas");
      var g = canvas.getContext("2d"), W = canvas.width, H = canvas.height;
      var year = ctx.state.when.getFullYear();
      g.fillStyle = "#000"; g.fillRect(0, 0, W, H);
      var best = [];
      for (var m = 0; m < 12; m++) {
        var mid = new Date(year, m, 15, 0);
        var fn = key === "moon" ? function (x) { return ctx.A.moon(x); }
          : function (x) { return ctx.A.planet(key, x); };
        var rs = ctx.A.riseSet(fn, new Date(year, m, 15), ctx.state.lat, ctx.state.lon,
          key === "moon" ? 0.125 : -0.583);
        if (rs.transit && rs.maxAlt > 10) {
          var th = rs.transit.getHours() + rs.transit.getMinutes() / 60;
          var distMid = Math.min(Math.abs(th - 0), Math.abs(th - 24));
          best.push({ m: m, score: distMid, alt: rs.maxAlt, when: rs.transit });
        }
        for (var hi = 0; hi < 13; hi++) {
          var hr = (18 + hi) % 24;
          var when = new Date(year, m, 15, hr);
          var p = fn(when);
          var aa = ctx.A.altAz(p.ra, p.dec, when, ctx.state.lat, ctx.state.lon);
          var sun = ctx.A.sun(when);
          var sunAA = ctx.A.altAz(sun.ra, sun.dec, when, ctx.state.lat, ctx.state.lon);
          var v = aa.alt <= 0 || sunAA.alt > -12 ? 0 : Math.min(1, aa.alt / 60);
          g.fillStyle = "rgba(216,178,106," + (0.04 + 0.92 * v).toFixed(3) + ")";
          g.fillRect(46 + m * (W - 56) / 12, 8 + hi * (H - 40) / 13, (W - 56) / 12 - 2, (H - 40) / 13 - 2);
        }
        g.fillStyle = "#cfc9bd"; g.font = "13px system-ui"; g.textAlign = "center";
        g.fillText(new Date(year, m, 1).toLocaleDateString(ctx.lang === "sco" ? "en-GB" : undefined,
          { month: "short" }), 46 + (m + 0.5) * (W - 56) / 12, H - 12);
      }
      g.textAlign = "right";
      [18, 21, 0, 3, 6].forEach(function (hr) {
        var hi = (hr + 24 - 18) % 24;
        g.fillText(hr + "h", 40, 8 + (hi + 0.7) * (H - 40) / 13);
      });
      best.sort(function (a, b) { return a.score - b.score; });
      document.getElementById("annualOut").innerHTML = rows([[t("best_nights"),
        best.slice(0, 3).map(function (b) {
          return new Date(year, b.m, 15).toLocaleDateString(ctx.lang === "sco" ? "en-GB" : undefined,
            { month: "long" }) + " (" + fmt(ctx, b.alt, 0) + "°)";
        }).join(" · ") || "—"]]);
    }
    document.getElementById("annualBody").addEventListener("change", renderAnnual);
    renderAnnual();

    /* Bortle */
    var bortleData = [[8, 4.0], [6, 5.0], [4, 6.0], [1, 7.5]];
    function renderBortle(i) {
      var li = Math.max(0, LANGS.indexOf(ctx.lang));
      document.getElementById("bortleOut").innerHTML = "<p>" + esc(t("bortle_out")
        .replace("{b}", bortleData[i][0]).replace("{m}", fmt(ctx, bortleData[i][1], 1))
        .replace("{tip}", L.bortle_tips[i][li])) + "</p>";
      Array.prototype.forEach.call(root.querySelectorAll("[data-bortle]"), function (b) {
        var on2 = +b.dataset.bortle === i;
        b.classList.toggle("ativo", on2); b.setAttribute("aria-checked", String(on2));
      });
    }
    Array.prototype.forEach.call(root.querySelectorAll("[data-bortle]"), function (b) {
      b.addEventListener("click", function () { renderBortle(+b.dataset.bortle); });
    });
    renderBortle(1);

    /* diário */
    function loadLog() {
      try { return JSON.parse(localStorage.getItem("aetheria-log") || "[]"); }
      catch (e) { return []; }
    }
    function saveLog(x) { try { localStorage.setItem("aetheria-log", JSON.stringify(x)); } catch (e) {} }
    function renderLog() {
      var log = loadLog();
      document.getElementById("logList").innerHTML = log.length ?
        '<div class="lista">' + log.map(function (e, i) {
          return '<div class="evento"><time>' + esc(e.date.replace("T", " ")) + '</time><span class="que">' +
            esc(e.object) + "</span><small>" + esc(e.instrument) + " · " + esc(t("log_seeing")) +
            ": " + esc(e.seeing) + (e.notes ? " · " + esc(e.notes) : "") +
            '</small><button type="button" data-log-del="' + i + '">' + esc(t("log_delete")) + "</button></div>";
        }).join("") + "</div>" : '<p class="nota">' + esc(t("log_empty")) + "</p>";
      Array.prototype.forEach.call(root.querySelectorAll("[data-log-del]"), function (b) {
        b.addEventListener("click", function () {
          var x = loadLog(); x.splice(+b.dataset.logDel, 1); saveLog(x); renderLog();
        });
      });
    }
    var prefill = "";
    try { prefill = localStorage.getItem("aetheria-log-prefill") || ""; } catch (e) {}
    if (prefill) {
      document.getElementById("logObject").value = prefill;
      try { localStorage.removeItem("aetheria-log-prefill"); } catch (e) {}
    }
    var nowLocal = new Date(ctx.state.when.getTime() - ctx.state.when.getTimezoneOffset() * 60000);
    document.getElementById("logDate").value = nowLocal.toISOString().slice(0, 16);
    document.getElementById("logAdd").addEventListener("click", function () {
      var obj = document.getElementById("logObject").value.trim();
      if (!obj) { document.getElementById("logObject").focus(); return; }
      var log = loadLog();
      var seeing = Math.min(5, Math.max(1, Math.round(parseFloat(document.getElementById("logSeeing").value) || 3)));
      document.getElementById("logSeeing").value = seeing;
      log.unshift({ date: document.getElementById("logDate").value || nowLocal.toISOString().slice(0, 16),
        object: obj, instrument: document.getElementById("logInstrument").value.trim(),
        seeing: seeing,
        notes: document.getElementById("logNotes").value.trim() });
      saveLog(log); renderLog();
      document.getElementById("logNotes").value = "";
    });
    function download(name, text, type) {
      var a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([text], { type: type }));
      a.download = name; a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    }
    document.getElementById("logCsv").addEventListener("click", function () {
      var csv = "date,object,instrument,seeing,notes\n" + loadLog().map(function (e) {
        return [e.date, e.object, e.instrument, e.seeing, e.notes].map(function (x) {
          return '"' + String(x || "").replace(/"/g, '""') + '"';
        }).join(",");
      }).join("\n");
      download("aetheria-diario.csv", csv, "text/csv");
    });
    document.getElementById("logTxt").addEventListener("click", function () {
      download("aetheria-diario.txt", loadLog().map(function (e) {
        return e.date.replace("T", " ") + " — " + e.object + " (" + e.instrument +
          ", " + e.seeing + "/5) " + e.notes;
      }).join("\n"), "text/plain");
    });
    document.getElementById("logPrint").addEventListener("click", function () { window.printOnly("print-log"); });
    renderLog();

    /* glossário */
    function renderGloss(q) {
      var g = (window.AETHERIA_GLOSSARY || {})[ctx.lang] ||
        (window.AETHERIA_GLOSSARY || {}).en || [];
      var nq = ctx.norm(q || "");
      document.getElementById("glossList").innerHTML = g.filter(function (x) {
        return !nq || ctx.norm(x.term + " " + x.def).indexOf(nq) >= 0;
      }).map(function (x) {
        return '<div class="glossario-item"><strong>' + esc(x.term) + "</strong><p>" +
          esc(x.def) + "</p></div>";
      }).join("") || '<p class="nota">' + esc(t("gloss_none")) + "</p>";
    }
    document.getElementById("glossSearch").addEventListener("input", function () {
      renderGloss(this.value);
    });
    renderGloss("");

    Array.prototype.forEach.call(root.querySelectorAll("[data-anchor]"), function (b) {
      b.addEventListener("click", function () {
        var el = document.getElementById("tool-" + b.dataset.anchor) ||
          document.getElementById("labs-" + b.dataset.anchor);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    if (window.AETHERIA_LABS) window.AETHERIA_LABS.render(ctx, t, rows, field, on, val, fmt, esc);
    if (anchor) {
      var target = document.getElementById("tool-" + anchor);
      if (target) target.scrollIntoView({ block: "start" });
    }
  }

  window.AETHERIA_TOOLS = { render: render, calc: CALC, strings: L };
  /* Abertura direta em #ferramentas: a vista já está ativa quando
     este arquivo carrega, então renderiza já. */
  var sec = typeof document !== "undefined" && document.getElementById("ferramentas");
  if (sec && sec.classList && sec.classList.contains("ativa")) render();
})();

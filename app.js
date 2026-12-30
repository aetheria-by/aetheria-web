(function () {
  "use strict";
  var DATA = window.AETHERIA_DATA, A = window.Astro;
  var CAT = window.AETHERIA_CATALOGS || {};
  var STARS = CAT.stars && CAT.stars.length ? CAT.stars : DATA.stars;
  var SEGMENTS = CAT.segments && CAT.segments.length ? CAT.segments : DATA.segments;
  var MESSIER = CAT.messier || [], CONSTELLATIONS = CAT.constellations || [];
  var BLACKHOLES = CAT.blackHoles || [], QUASARS = CAT.quasars || [];
  var SHOWERS = CAT.showers || [], FIGURES = CAT.figures || [], HISTORIC = CAT.historic || [];
  MESSIER.forEach(function (m) {
    if (m.mag == null) m.mag = m.magnitude;
    if (!m.kind) m.kind = m.type;
    if (!m.namePt) m.namePt = m.nameEn && lang === "en" ? m.nameEn : null;
  });
  SHOWERS.forEach(function (sh) {
    if (sh.ra == null) { sh.ra = sh.radiantRa; sh.dec = sh.radiantDec; }
    if (!sh.namePt) sh.namePt = sh.name;
  });
  var $ = function (id) { return document.getElementById(id); };
  function localName(pt, en) { return lang === "pt" ? (pt || en) : (en || pt); }
  var CAT_I18N = window.AETHERIA_CATALOG_I18N || {};
  function catText(section, id) {
    return (CAT_I18N[lang] && CAT_I18N[lang][section] && CAT_I18N[lang][section][id]) || null;
  }
  function catAliases(section, id) {
    return Object.keys(CAT_I18N).map(function (l) {
      var x = CAT_I18N[l][section] && CAT_I18N[l][section][id];
      return x ? (x.name || "") : ""; }).join(" ");
  }
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };

  var I18N = {
    pt: { home_eyebrow: "Astronomia no navegador · sem conta", lbl_chart: "Ao vivo", lbl_tonight: "Roteiro", lbl_bodies: "Hoje", lbl_events: "Calendário", lbl_studies: "Aprender", lbl_class: "Universidades", lbl_android: "Aplicativo", lbl_now: "Agora", nav_chart: "Carta do céu", nav_tonight: "Esta noite", nav_bodies: "Lua, Sol e planetas", nav_events: "Eventos", nav_studies: "Estudos",
      language: "Idioma", hero_title: "O céu de verdade, de onde você está.",
      use_location: "Usar minha localização", latitude: "Latitude", longitude: "Longitude", apply: "Aplicar",
      place_default: "Padrão: São Paulo. A localização exata fica nesta máquina.", place_set: "Local aplicado. A coordenada exata fica nesta máquina.",
      date_time: "Data e hora", live: "ao vivo · agora", labels: "Rótulos", constellations: "Constelações",
      search: "Buscar objeto", chart_hint: "Arraste para deslocar · roda do mouse aproxima no cursor · clique abre a ficha · duplo clique centra", place: "Lugar", layers: "Camadas", reset_view: "Recentrar",
      itinerary: "Roteiro da noite", itinerary_hint: "Objetos em ordem de culminação (ponto mais alto) durante a noite, daqui.",
      next_events: "Próximos eventos", eclipses: "Eclipses",
      eclipse_credit: "Catálogo embutido do aplicativo. Previsões de eclipses de Fred Espenak, NASA/GSFC. Horários do máximo em hora local.",
      sun: "Sol", moon: "Lua", mercury: "Mercúrio", venus: "Vênus", mars: "Marte", jupiter: "Júpiter", saturn: "Saturno", uranus: "Urano", neptune: "Netuno",
      rise: "Nascer", set: "Pôr", transit: "Culminação", altitude: "Altura", azimuth: "Azimute", distance: "Distância",
      illumination: "Iluminação", age: "Idade", days: "dias", phase: "Fase", elongation: "Elongação",
      new_moon: "Lua nova", first_quarter: "Quarto crescente", full_moon: "Lua cheia", last_quarter: "Quarto minguante",
      waxing_crescent: "Crescente", waxing_gibbous: "Gibosa crescente", waning_gibbous: "Gibosa minguante", waning_crescent: "Minguante",
      equinox_mar: "Equinócio de março", solstice_jun: "Solstício de junho", equinox_sep: "Equinócio de setembro", solstice_dec: "Solstício de dezembro",
      solar: "Solar", lunar: "Lunar", total: "total", annular: "anular", partial: "parcial", penumbral: "penumbral",
      eclipse: "Eclipse", brazil: "visível de algum lugar do Brasil", magnitude: "Magnitude", duration: "duração",
      star: "Estrela", planet: "Planeta", constellation: "Constelação", below: "abaixo do horizonte", above: "acima do horizonte",
      tonight_dark: "Escuridão astronômica", sunset: "Pôr do Sol", sunrise: "Nascer do Sol", moon_illum: "Lua iluminada",
      max_alt: "altura máxima", studies_note: "Verbetes do aplicativo, texto íntegro nos seis idiomas.", all: "Tudo",
      team: "Equipe", failures: "Fracassos e custos", geo_denied: "Localização negada ou indisponível; ajuste manualmente.",
      live_now: "ao vivo", anchored: "instante escolhido",
      con_names: "Nomes das constelações", milky_way: "Via Láctea", messier: "Messier",
      grid: "Grade alt-az", eq_grid: "Grade equatorial", trails: "Trilha do Sol e da Lua",
      mag_limit: "Magnitude limite", projector: "Modo projetor", share_link: "Copiar link deste céu",
      link_copied: "Link copiado: quem abrir vê este céu, neste lugar e instante.",
      print_itinerary: "Imprimir roteiro", compare: "Comparar dois instantes",
      compare_hint: "O mesmo lugar, dois céus: útil para mostrar a rotação da Terra e o movimento da Lua em aula.",
      instant_a: "Instante A", instant_b: "Instante B", compare_go: "Comparar",
      deep_sky: "Céu profundo", black_hole: "Buraco negro", quasar: "Quasar",
      shower: "Chuva de meteoros", figure: "Astrônomo", historic: "Objeto histórico",
      study_entry: "Verbete de Estudos", distance_ly: "Distância", light_years: "anos-luz",
      spectral: "Tipo espectral", temperature: "Temperatura", radius_solar: "Raio (Sóis)",
      luminosity_solar: "Luminosidade (Sóis)", confirmed_planets: "Planetas confirmados",
      mass_solar: "Massa (Sóis)", redshift: "Desvio para o vermelho", equipment: "Equipamento",
      naked_eye: "olho nu", binoculars: "binóculo", telescope_eq: "telescópio", camera_eq: "câmera",
      nebula: "Nebulosa", cluster: "Aglomerado", galaxy: "Galáxia",
      twilight_civil: "Crepúsculo civil", twilight_nautical: "Crepúsculo náutico",
      shower_peak: "pico", per_hour: "por hora", photo_credit: "Foto",
      sun_trail_note: "trilha do dia", moon_age_short: "idade da Lua",
      cardinal_n: "N", cardinal_e: "L", cardinal_s: "S", cardinal_w: "O",
      earth: "Terra", sim_pause: "Pausar", sim_play: "Retomar", light_curve: "curva de luz", observed: "observado", visible_matter: "só matéria visível", log_scale: "escala logarítmica", luminosity_word: "luminosidade", hot_left: "temperatura (quente à esquerda)", radio_band: "rádio", microwave: "micro-ondas", infrared: "infravermelho", visible_light: "visível", ultraviolet: "ultravioleta", x_rays: "raios X", gamma_rays: "gama", event_horizon: "horizonte de eventos", accretion_disk: "disco de acreção", solar_wind: "vento solar", red_giant: "gigante vermelha", white_dwarf: "anã branca", supernova: "supernova", main_sequence: "sequência principal", past: "passado", present: "hoje", years: "anos", shadow_word: "sombra", rotation_axis: "eixo de rotação",
      nav_home: "Início", card_class_d: "Abre no navegador, sem instalar. Projetor e roteiro imprimível.", card_android_d: "Gratuito no GitHub · 25 MB · sem conta, sem anúncio.", home_foot: "Gratuito · sem conta · sem e-mail · sem anúncio · seis idiomas", feat_chart_t: "Carta do céu", feat_chart_d: "Arraste, aproxime com a roda do mouse, clique e abra a ficha.", feat_tonight_t: "Esta noite", feat_tonight_d: "O roteiro da noite, em ordem de culminação. Imprimível.", feat_bodies_t: "Lua, Sol e planetas", feat_bodies_d: "Fase da Lua, planetas, nascer e pôr — hoje ou em qualquer data.", feat_events_t: "Eventos e eclipses", feat_events_d: "Chuvas de meteoros, conjunções e eclipses vistos daqui.", feat_studies_t: "Estudos", feat_studies_d: "52 verbetes, 23 representações animadas para projetar.", uni_title: "Para sala de aula e universidades", android_title: "Android 13.8.200",
      meta_desc: "Aetheria: carta do céu, Lua, planetas, eclipses, roteiro da noite e 52 verbetes de Estudos, calculados no seu computador, em seis idiomas. Gratuito, sem conta, sem e-mail, sem anúncio. Para sala de aula, laboratório e quintal.", stars_return: "as estrelas voltam ao anoitecer", nav_tools: "Ferramentas", lbl_tools: "Laboratório", feat_tools_t: "Ferramentas e laboratórios", feat_tools_d: "Calculadoras, laboratórios com dados reais, glossário e ficha de aula imprimível.", lbl_log: "Observar", feat_log_t: "Diário de observação", feat_log_d: "Registe o que viu, com instrumento e céu. Fica nesta máquina, exporta em CSV.", log_add: "Registar no diário", close: "Fechar", apparent_size: "Tamanho aparente", au: "UA", conjunction: "Conjunção", search_ph: "Buscar: Sírius, Júpiter, Lua…", study_search_ph: "Buscar em Estudos…", skip_content: "Saltar para o conteúdo", chart_aria: "Carta do céu interativa. Arraste com o mouse para deslocar a vista, roda do mouse para aproximar onde o cursor está, clique num objeto para abrir a ficha, duplo clique para centrar.", categories: "Categorias de Estudos", sections: "Seções", results: "Resultados", place_mine: "Minha localização", start_word: "Início", end_word: "Fim", _fim: "" },
    en: { home_eyebrow: "Astronomy in your browser · no account", lbl_chart: "Live", lbl_tonight: "Itinerary", lbl_bodies: "Today", lbl_events: "Calendar", lbl_studies: "Learn", lbl_class: "Universities", lbl_android: "App", lbl_now: "Now", nav_chart: "Sky chart", nav_tonight: "Tonight", nav_bodies: "Moon, Sun and planets", nav_events: "Events", nav_studies: "Studies",
      language: "Language", hero_title: "The real sky, from where you stand.",
      use_location: "Use my location", latitude: "Latitude", longitude: "Longitude", apply: "Apply",
      place_default: "Default: São Paulo. The exact location stays on this machine.", place_set: "Place applied. The exact coordinate stays on this machine.",
      date_time: "Date and time", live: "live · now", labels: "Labels", constellations: "Constellations",
      search: "Search object", chart_hint: "Drag to pan · mouse wheel zooms at the cursor · click opens the sheet · double-click centres", place: "Place", layers: "Layers", reset_view: "Recentre",
      itinerary: "Night itinerary", itinerary_hint: "Objects in order of culmination (highest point) during the night, from here.",
      next_events: "Upcoming events", eclipses: "Eclipses",
      eclipse_credit: "Catalogue embedded from the app. Eclipse predictions by Fred Espenak, NASA/GSFC. Maximum times in local time.",
      sun: "Sun", moon: "Moon", mercury: "Mercury", venus: "Venus", mars: "Mars", jupiter: "Jupiter", saturn: "Saturn", uranus: "Uranus", neptune: "Neptune",
      rise: "Rise", set: "Set", transit: "Culmination", altitude: "Altitude", azimuth: "Azimuth", distance: "Distance",
      illumination: "Lichtin", age: "Age", days: "days", phase: "Phase", elongation: "Elongation",
      new_moon: "New Moon", first_quarter: "First quarter", full_moon: "Full Moon", last_quarter: "Last quarter",
      waxing_crescent: "Waxing crescent", waxing_gibbous: "Waxing gibbous", waning_gibbous: "Waning gibbous", waning_crescent: "Waning crescent",
      equinox_mar: "March equinox", solstice_jun: "June solstice", equinox_sep: "September equinox", solstice_dec: "December solstice",
      solar: "Solar", lunar: "Lunar", total: "total", annular: "annular", partial: "partial", penumbral: "penumbral",
      eclipse: "Eclipse", brazil: "visible from somewhere in Brazil", magnitude: "Magnitude", duration: "duration",
      star: "Star", planet: "Planet", constellation: "Constellation", below: "below the horizon", above: "above the horizon",
      tonight_dark: "Astronomical darkness", sunset: "Sunset", sunrise: "Sunrise", moon_illum: "Moon illuminated",
      max_alt: "maximum altitude", studies_note: "Entries from the app, full text in all six languages.", all: "All",
      team: "Team", failures: "Failures and costs", geo_denied: "Location denied or unavailable; set it manually.",
      live_now: "live", anchored: "chosen instant",
      con_names: "Constellation names", milky_way: "Milky Way", messier: "Messier",
      grid: "Alt-az grid", eq_grid: "Equatorial grid", trails: "Sun and Moon trails",
      mag_limit: "Magnitude limit", projector: "Projector wey", share_link: "Copy link to this sky",
      link_copied: "Link copied: whoever opens it sees this sky, at this place and instant.",
      print_itinerary: "Print itinerary", compare: "Compare two instants",
      compare_hint: "Same place, two skies: useful to show Earth rotation and the Moon moving in class.",
      instant_a: "Instant A", instant_b: "Instant B", compare_go: "Compare",
      deep_sky: "Deep sky", black_hole: "Black hole", quasar: "Quasar",
      shower: "Meteor shower", figure: "Astronomer", historic: "Historic object",
      study_entry: "Studies entry", distance_ly: "Distance", light_years: "light-years",
      spectral: "Spectral type", temperature: "Temperature", radius_solar: "Radius (Suns)",
      luminosity_solar: "Luminosity (Suns)", confirmed_planets: "Confirmed planets",
      mass_solar: "Mass (Suns)", redshift: "Redshift", equipment: "Equipment",
      naked_eye: "naked eye", binoculars: "binoculars", telescope_eq: "telescope", camera_eq: "camera",
      nebula: "Nebula", cluster: "Cluster", galaxy: "Galaxy",
      twilight_civil: "Civil twilight", twilight_nautical: "Nautical twilight",
      shower_peak: "peak", per_hour: "per hour", photo_credit: "Photo",
      sun_trail_note: "day trail", moon_age_short: "Moon age",
      cardinal_n: "N", cardinal_e: "E", cardinal_s: "S", cardinal_w: "W",
      earth: "Earth", sim_pause: "Pause", sim_play: "Resume", light_curve: "light curve", observed: "observed", visible_matter: "visible matter only", log_scale: "logarithmic scale", luminosity_word: "luminosity", hot_left: "temperature (hot on the left)", radio_band: "radio", microwave: "microwave", infrared: "infrared", visible_light: "visible", ultraviolet: "ultraviolet", x_rays: "X-rays", gamma_rays: "gamma", event_horizon: "event horizon", accretion_disk: "accretion disk", solar_wind: "solar wind", red_giant: "red giant", white_dwarf: "white dwarf", supernova: "supernova", main_sequence: "main sequence", past: "past", present: "today", years: "years", shadow_word: "shadow", rotation_axis: "rotation axis",
      nav_home: "Home", card_class_d: "Opens in the browser, nothing to install. Projector and printable itinerary.", card_android_d: "Free on GitHub · 25 MB · no account, no ads.", home_foot: "Free · no account · no e-mail · no ads · six languages", feat_chart_t: "Sky chart", feat_chart_d: "Drag, zoom with the mouse wheel, click to open the card.", feat_tonight_t: "Tonight", feat_tonight_d: "Tonight's itinerary, in culmination order. Printable.", feat_bodies_t: "Moon, Sun and planets", feat_bodies_d: "Moon phase, planets, rise and set — today or any date.", feat_events_t: "Events and eclipses", feat_events_d: "Meteor showers, conjunctions and eclipses seen from here.", feat_studies_t: "Studies", feat_studies_d: "52 entries, 23 animated representations to project.", uni_title: "For the classroom and universities", android_title: "Android 13.8.200",
      meta_desc: "Aetheria: sky chart, Moon, planets, eclipses, tonight's itinerary and 52 Studies entries, computed on your computer, in six languages. Free, no account, no e-mail, no ads. For classroom, laboratory and backyard.", stars_return: "the stars come back at nightfall", nav_tools: "Tools", lbl_tools: "Laboratory", feat_tools_t: "Tools and laboratories", feat_tools_d: "Calculators, labs with real data, glossary and a printable class worksheet.", lbl_log: "Observe", feat_log_t: "Observation log", feat_log_d: "Record what you saw, with instrument and sky. Stays on this machine, exports as CSV.", log_add: "Add to log", close: "Close", apparent_size: "Apparent size", au: "AU", conjunction: "Conjunction", search_ph: "Search: Sirius, Jupiter, Moon…", study_search_ph: "Search Studies…", skip_content: "Skip to content", chart_aria: "Interactive sky chart. Drag with the mouse to pan, mouse wheel zooms at the cursor, click an object to open its card, double-click to centre.", categories: "Studies categories", sections: "Sections", results: "Results", place_mine: "My location", start_word: "Start", end_word: "End", _fim: "" },
    it: { home_eyebrow: "Astronomia nel browser · senza account", lbl_chart: "Dal vivo", lbl_tonight: "Itinerario", lbl_bodies: "Oggi", lbl_events: "Calendario", lbl_studies: "Imparare", lbl_class: "Università", lbl_android: "Applicazione", lbl_now: "Ora", nav_chart: "Carta del cielo", nav_tonight: "Stanotte", nav_bodies: "Luna, Sole e pianeti", nav_events: "Eventi", nav_studies: "Studi",
      hero_title: "Il cielo vero, da dove sei.", use_location: "Usa la mia posizione", apply: "Applica", live: "dal vivo · ora",
      sun: "Sole", moon: "Luna", mercury: "Mercurio", venus: "Venere", mars: "Marte", jupiter: "Giove", saturn: "Saturno", uranus: "Urano", neptune: "Nettuno",
      rise: "Sorge", set: "Tramonta", altitude: "Altezza", azimuth: "Azimut", distance: "Distanza", illumination: "Illuminazione",
      new_moon: "Luna nuova", first_quarter: "Primo quarto", full_moon: "Luna piena", last_quarter: "Ultimo quarto",
      eclipse: "Eclissi", solar: "Solare", lunar: "Lunare", total: "totale", annular: "anulare", partial: "parziale", penumbral: "penombrale", all: "Tutto",
      language: "Lingua",
      latitude: "Latitudine", longitude: "Longitudine",
      place_default: "Predefinito: São Paulo. La posizione esatta resta su questa macchina.", place_set: "Luogo applicato. La coordinata esatta resta su questa macchina.",
      date_time: "Data e ora", labels: "Etichette", constellations: "Costellazioni",
      search: "Cerca oggetto", chart_hint: "Trascina per spostare · la rotellina ingrandisce sul cursore · clic per la scheda · doppio clic per centrare", place: "Luogo", layers: "Livelli", reset_view: "Ricentra",
      itinerary: "Itinerario della notte", itinerary_hint: "Oggetti in ordine di culminazione (punto più alto) durante la notte, da qui.",
      next_events: "Prossimi eventi", eclipses: "Eclissi",
      eclipse_credit: "Catalogo incorporato dell'applicazione. Previsioni di eclissi di Fred Espenak, NASA/GSFC. Orari del massimo in ora locale.",
      transit: "Culminazione", age: "Età", days: "giorni", phase: "Fase", elongation: "Elongazione",
      waxing_crescent: "Crescente", waxing_gibbous: "Gibbosa crescente", waning_gibbous: "Gibbosa calante", waning_crescent: "Calante",
      equinox_mar: "Equinozio di marzo", solstice_jun: "Solstizio di giugno", equinox_sep: "Equinozio di settembre", solstice_dec: "Solstizio di dicembre",
      brazil: "visibile da qualche parte del Brasile", magnitude: "Magnitudine", duration: "durata",
      star: "Stella", planet: "Pianeta", constellation: "Costellazione", below: "sotto l'orizzonte", above: "sopra l'orizzonte",
      tonight_dark: "Buio astronomico", sunset: "Tramonto del Sole", sunrise: "Sorgere del Sole", moon_illum: "Luna illuminata",
      max_alt: "altezza massima", studies_note: "Voci dell'applicazione, testo integrale nelle sei lingue.",
      team: "Squadra", failures: "Fallimenti e costi", geo_denied: "Posizione negata o non disponibile; impostala manualmente.",
      live_now: "dal vivo", anchored: "istante scelto",
      con_names: "Nomi delle costellazioni", milky_way: "Via Lattea", messier: "Messier",
      grid: "Griglia alt-az", eq_grid: "Griglia equatoriale", trails: "Percorso del Sole e della Luna",
      mag_limit: "Magnitudine limite", projector: "Modalità proiettore", share_link: "Copia il link di questo cielo",
      link_copied: "Link copiato: chi lo apre vede questo cielo, in questo luogo e in questo istante.",
      print_itinerary: "Stampa l'itinerario", compare: "Confronta due istanti",
      compare_hint: "Lo stesso luogo, due cieli: utile per mostrare in classe la rotazione della Terra e il movimento della Luna.",
      instant_a: "Istante A", instant_b: "Istante B", compare_go: "Confronta",
      deep_sky: "Cielo profondo", black_hole: "Buco nero", quasar: "Quasar",
      shower: "Pioggia di meteore", figure: "Astronomo", historic: "Oggetto storico",
      study_entry: "Voce di Studi", distance_ly: "Distanza", light_years: "anni luce",
      spectral: "Tipo spettrale", temperature: "Temperatura", radius_solar: "Raggio (Soli)",
      luminosity_solar: "Luminosità (Soli)", confirmed_planets: "Pianeti confermati",
      mass_solar: "Massa (Soli)", redshift: "Spostamento verso il rosso", equipment: "Attrezzatura",
      naked_eye: "occhio nudo", binoculars: "binocolo", telescope_eq: "telescopio", camera_eq: "fotocamera",
      nebula: "Nebulosa", cluster: "Ammasso", galaxy: "Galassia",
      twilight_civil: "Crepuscolo civile", twilight_nautical: "Crepuscolo nautico",
      shower_peak: "picco", per_hour: "all'ora", photo_credit: "Foto",
      sun_trail_note: "percorso del giorno", moon_age_short: "età della Luna",
      cardinal_n: "N", cardinal_e: "E", cardinal_s: "S", cardinal_w: "O",
      earth: "Terra", sim_pause: "Pausa", sim_play: "Riprendi", light_curve: "curva di luce", observed: "osservato", visible_matter: "solo materia visibile", log_scale: "scala logaritmica", luminosity_word: "luminosità", hot_left: "temperatura (caldo a sinistra)", radio_band: "radio", microwave: "microonde", infrared: "infrarosso", visible_light: "visibile", ultraviolet: "ultravioletto", x_rays: "raggi X", gamma_rays: "gamma", event_horizon: "orizzonte degli eventi", accretion_disk: "disco di accrescimento", solar_wind: "vento solare", red_giant: "gigante rossa", white_dwarf: "nana bianca", supernova: "supernova", main_sequence: "sequenza principale", past: "passato", present: "oggi", years: "anni", shadow_word: "ombra", rotation_axis: "asse di rotazione",
      nav_home: "Inizio", card_class_d: "Si apre nel browser, senza installare. Proiettore e itinerario stampabile.", card_android_d: "Gratuito su GitHub · 25 MB · senza account, senza pubblicità.", home_foot: "Gratuito · senza account · senza e-mail · senza pubblicità · sei lingue", feat_chart_t: "Carta del cielo", feat_chart_d: "Trascina, ingrandisci con la rotellina, clicca e apri la scheda.", feat_tonight_t: "Stanotte", feat_tonight_d: "L'itinerario della notte, in ordine di culminazione. Stampabile.", feat_bodies_t: "Luna, Sole e pianeti", feat_bodies_d: "Fase della Luna, pianeti, sorgere e tramonto — oggi o in qualsiasi data.", feat_events_t: "Eventi ed eclissi", feat_events_d: "Piogge di meteore, congiunzioni ed eclissi viste da qui.", feat_studies_t: "Studi", feat_studies_d: "52 voci, 23 rappresentazioni animate da proiettare.", uni_title: "Per l'aula e le università", android_title: "Android 13.8.200",
      meta_desc: "Aetheria: carta del cielo, Luna, pianeti, eclissi, itinerario della notte e 52 voci di Studi, calcolati sul tuo computer, in sei lingue. Gratuito, senza account, senza e-mail, senza pubblicità. Per aula, laboratorio e giardino.", stars_return: "le stelle tornano al calar della notte", nav_tools: "Strumenti", lbl_tools: "Laboratorio", feat_tools_t: "Strumenti e laboratori", feat_tools_d: "Calcolatori, laboratori con dati reali, glossario e scheda di lezione stampabile.", lbl_log: "Osservare", feat_log_t: "Diario di osservazione", feat_log_d: "Registra ciò che hai visto, con strumento e cielo. Resta su questa macchina, esporta in CSV.", log_add: "Aggiungi al diario", close: "Chiudi", apparent_size: "Dimensione apparente", au: "UA", conjunction: "Congiunzione", search_ph: "Cerca: Sirio, Giove, Luna…", study_search_ph: "Cerca negli Studi…", skip_content: "Salta al contenuto", chart_aria: "Carta del cielo interattiva. Trascina con il mouse per spostare, la rotellina ingrandisce sul cursore, clicca un oggetto per la scheda, doppio clic per centrare.", categories: "Categorie di Studi", sections: "Sezioni", results: "Risultati", place_mine: "La mia posizione", start_word: "Inizio", end_word: "Fine", _fim: "" },
    ru: { home_eyebrow: "Астрономия в браузере · без учётной записи", lbl_chart: "Вживую", lbl_tonight: "Маршрут", lbl_bodies: "Сегодня", lbl_events: "Календарь", lbl_studies: "Учиться", lbl_class: "Университеты", lbl_android: "Приложение", lbl_now: "Сейчас", nav_chart: "Карта неба", nav_tonight: "Сегодня ночью", nav_bodies: "Луна, Солнце и планеты", nav_events: "События", nav_studies: "Исследования",
      hero_title: "Настоящее небо — оттуда, где вы стоите.", use_location: "Использовать моё местоположение", apply: "Применить", live: "вживую · сейчас",
      sun: "Солнце", moon: "Луна", mercury: "Меркурий", venus: "Венера", mars: "Марс", jupiter: "Юпитер", saturn: "Сатурн", uranus: "Уран", neptune: "Нептун",
      rise: "Восход", set: "Заход", altitude: "Высота", azimuth: "Азимут", distance: "Расстояние", illumination: "Освещённость",
      new_moon: "Новолуние", first_quarter: "Первая четверть", full_moon: "Полнолуние", last_quarter: "Последняя четверть",
      eclipse: "Затмение", solar: "Солнечное", lunar: "Лунное", total: "полное", annular: "кольцеобразное", partial: "частное", penumbral: "полутеневое", all: "Все",
      language: "Язык",
      latitude: "Широта", longitude: "Долгота",
      place_default: "По умолчанию — Сан-Паулу. Точное местоположение остаётся на этой машине.", place_set: "Место применено. Точная координата остаётся на этой машине.",
      date_time: "Дата и время", labels: "Подписи", constellations: "Созвездия",
      search: "Найти объект", chart_hint: "Тяните, чтобы сдвинуть вид · колесо мыши приближает к курсору · щелчок открывает карточку · двойной щелчок центрирует", place: "Место", layers: "Слои", reset_view: "По центру",
      itinerary: "Маршрут ночи", itinerary_hint: "Объекты в порядке кульминации (самой высокой точки) в течение ночи, отсюда.",
      next_events: "Ближайшие события", eclipses: "Затмения",
      eclipse_credit: "Встроенный каталог приложения. Прогнозы затмений — Фред Эспенак, NASA/GSFC. Время максимума — местное.",
      transit: "Кульминация", age: "Возраст", days: "дней", phase: "Фаза", elongation: "Элонгация",
      waxing_crescent: "Растущий серп", waxing_gibbous: "Растущая Луна", waning_gibbous: "Убывающая Луна", waning_crescent: "Убывающий серп",
      equinox_mar: "Мартовское равноденствие", solstice_jun: "Июньское солнцестояние", equinox_sep: "Сентябрьское равноденствие", solstice_dec: "Декабрьское солнцестояние",
      brazil: "видно откуда-нибудь в Бразилии", magnitude: "Магнитуда", duration: "продолжительность",
      star: "Звезда", planet: "Планета", constellation: "Созвездие", below: "ниже горизонта", above: "выше горизонта",
      tonight_dark: "Астрономическая темнота", sunset: "Заход Солнца", sunrise: "Восход Солнца", moon_illum: "Освещённая часть Луны",
      max_alt: "максимальная высота", studies_note: "Статьи из приложения, полный текст — на шести языках.",
      team: "Команда", failures: "Неудачи и затраты", geo_denied: "Местоположение запрещено или недоступно; задайте вручную.",
      live_now: "вживую", anchored: "выбранный момент",
      con_names: "Названия созвездий", milky_way: "Млечный Путь", messier: "Мессье",
      grid: "Сетка «высота — азимут»", eq_grid: "Экваториальная сетка", trails: "Путь Солнца и Луны",
      mag_limit: "Предельная магнитуда", projector: "Режим проектора", share_link: "Скопировать ссылку на это небо",
      link_copied: "Ссылка скопирована: кто её откроет, увидит это небо — в этом месте и в этот момент.",
      print_itinerary: "Распечатать маршрут", compare: "Сравнить два момента",
      compare_hint: "Одно место — два неба: удобно показать на занятии вращение Земли и движение Луны.",
      instant_a: "Момент A", instant_b: "Момент B", compare_go: "Сравнить",
      deep_sky: "Глубокое небо", black_hole: "Чёрная дыра", quasar: "Квазар",
      shower: "Метеорный поток", figure: "Астроном", historic: "Исторический объект",
      study_entry: "Статья из «Исследований»", distance_ly: "Расстояние", light_years: "световых лет",
      spectral: "Спектральный класс", temperature: "Температура", radius_solar: "Радиус (в радиусах Солнца)",
      luminosity_solar: "Светимость (в светимостях Солнца)", confirmed_planets: "Подтверждённые планеты",
      mass_solar: "Масса (в массах Солнца)", redshift: "Красное смещение", equipment: "Оборудование",
      naked_eye: "невооружённым глазом", binoculars: "бинокль", telescope_eq: "телескоп", camera_eq: "фотоаппарат",
      nebula: "Туманность", cluster: "Скопление", galaxy: "Галактика",
      twilight_civil: "Гражданские сумерки", twilight_nautical: "Навигационные сумерки",
      shower_peak: "пик", per_hour: "в час", photo_credit: "Фото",
      sun_trail_note: "путь за день", moon_age_short: "возраст Луны",
      cardinal_n: "С", cardinal_e: "В", cardinal_s: "Ю", cardinal_w: "З",
      earth: "Земля", sim_pause: "Пауза", sim_play: "Продолжить", light_curve: "кривая блеска", observed: "наблюдается", visible_matter: "только видимая материя", log_scale: "логарифмическая шкала", luminosity_word: "светимость", hot_left: "температура (горячее слева)", radio_band: "радио", microwave: "микроволны", infrared: "инфракрасный", visible_light: "видимый", ultraviolet: "ультрафиолет", x_rays: "рентген", gamma_rays: "гамма", event_horizon: "горизонт событий", accretion_disk: "аккреционный диск", solar_wind: "солнечный ветер", red_giant: "красный гигант", white_dwarf: "белый карлик", supernova: "сверхновая", main_sequence: "главная последовательность", past: "прошлое", present: "сегодня", years: "лет", shadow_word: "тень", rotation_axis: "ось вращения",
      nav_home: "Главная", card_class_d: "Открывается в браузере, без установки. Проектор и маршрут для печати.", card_android_d: "Бесплатно на GitHub · 25 МБ · без учётной записи и рекламы.", home_foot: "Бесплатно · без учётной записи · без почты · без рекламы · шесть языков", feat_chart_t: "Карта неба", feat_chart_d: "Тяните, приближайте колесом мыши, нажимайте — и карточка открыта.", feat_tonight_t: "Сегодня ночью", feat_tonight_d: "Маршрут ночи — по порядку кульминации. Можно распечатать.", feat_bodies_t: "Луна, Солнце и планеты", feat_bodies_d: "Фаза Луны, планеты, восход и заход — сегодня или в любую дату.", feat_events_t: "События и затмения", feat_events_d: "Метеорные потоки, соединения и затмения — как видно отсюда.", feat_studies_t: "Исследования", feat_studies_d: "52 статьи, 23 анимированных представления для проектора.", uni_title: "Для аудитории и университетов", android_title: "Android 13.8.200",
      meta_desc: "«Аетерия»: карта неба, Луна, планеты, затмения, маршрут ночи и 52 статьи «Исследований» — расчёт на вашем компьютере, на шести языках. Бесплатно, без учётной записи, без почты, без рекламы. Для аудитории, лаборатории и двора.", stars_return: "звёзды вернутся с наступлением темноты", nav_tools: "Инструменты", lbl_tools: "Лаборатория", feat_tools_t: "Инструменты и лабораторные работы", feat_tools_d: "Калькуляторы, лабораторные работы с реальными данными, глоссарий и печатный лист для занятия.", lbl_log: "Наблюдать", feat_log_t: "Дневник наблюдений", feat_log_d: "Записывайте увиденное: инструмент и небо. Хранится на этой машине, экспорт в CSV.", log_add: "В дневник", close: "Закрыть", apparent_size: "Видимый размер", au: "а. е.", conjunction: "Соединение", search_ph: "Найти: Сириус, Юпитер, Луна…", study_search_ph: "Найти в «Исследованиях»…", skip_content: "Перейти к содержимому", chart_aria: "Интерактивная карта неба. Тяните мышью, чтобы сдвинуть вид, колесо приближает к курсору, щелчок по объекту открывает карточку, двойной щелчок центрирует.", categories: "Категории «Исследований»", sections: "Разделы", results: "Результаты", place_mine: "Моё местоположение", start_word: "Начало", end_word: "Конец", _fim: "" },
    ca: { home_eyebrow: "Astronomia al navegador · sense compte", lbl_chart: "En directe", lbl_tonight: "Itinerari", lbl_bodies: "Avui", lbl_events: "Calendari", lbl_studies: "Aprendre", lbl_class: "Universitats", lbl_android: "Aplicació", lbl_now: "Ara", nav_chart: "Carta del cel", nav_tonight: "Aquesta nit", nav_bodies: "Lluna, Sol i planetes", nav_events: "Esdeveniments", nav_studies: "Estudis",
      hero_title: "El cel de veritat, des d'on ets.", use_location: "Usa la meva ubicació", apply: "Aplica", live: "en directe · ara",
      sun: "Sol", moon: "Lluna", mercury: "Mercuri", venus: "Venus", mars: "Mart", jupiter: "Júpiter", saturn: "Saturn", uranus: "Urà", neptune: "Neptú",
      rise: "Sortida", set: "Posta", altitude: "Altitud", azimuth: "Azimut", distance: "Distància", illumination: "Il·luminació",
      new_moon: "Lluna nova", first_quarter: "Quart creixent", full_moon: "Lluna plena", last_quarter: "Quart minvant",
      eclipse: "Eclipsi", solar: "Solar", lunar: "Lunar", total: "total", annular: "anular", partial: "parcial", penumbral: "penombral", all: "Tot",
      language: "Idioma",
      latitude: "Latitud", longitude: "Longitud",
      place_default: "Per defecte: São Paulo. La ubicació exacta queda en aquesta màquina.", place_set: "Lloc aplicat. La coordenada exacta queda en aquesta màquina.",
      date_time: "Data i hora", labels: "Etiquetes", constellations: "Constel·lacions",
      search: "Cerca un objecte", chart_hint: "Arrossega per desplaçar · la roda apropa al cursor · clic per a la fitxa · doble clic per centrar", place: "Lloc", layers: "Capes", reset_view: "Recentra",
      itinerary: "Itinerari de la nit", itinerary_hint: "Objectes en ordre de culminació (punt més alt) durant la nit, des d'aquí.",
      next_events: "Propers esdeveniments", eclipses: "Eclipsis",
      eclipse_credit: "Catàleg integrat de l'aplicació. Previsions d'eclipsis de Fred Espenak, NASA/GSFC. Hores del màxim en hora local.",
      transit: "Culminació", age: "Edat", days: "dies", phase: "Fase", elongation: "Elongació",
      waxing_crescent: "Creixent", waxing_gibbous: "Gibosa creixent", waning_gibbous: "Gibosa minvant", waning_crescent: "Minvant",
      equinox_mar: "Equinocci de març", solstice_jun: "Solstici de juny", equinox_sep: "Equinocci de setembre", solstice_dec: "Solstici de desembre",
      brazil: "visible des d'algun lloc del Brasil", magnitude: "Magnitud", duration: "durada",
      star: "Estrella", planet: "Planeta", constellation: "Constel·lació", below: "sota l'horitzó", above: "sobre l'horitzó",
      tonight_dark: "Foscor astronòmica", sunset: "Posta de Sol", sunrise: "Sortida de Sol", moon_illum: "Lluna il·luminada",
      max_alt: "alçada màxima", studies_note: "Entrades de l'aplicació, text íntegre en les sis llengües.",
      team: "Equip", failures: "Fracassos i costos", geo_denied: "Ubicació denegada o no disponible; ajusta-la manualment.",
      live_now: "en directe", anchored: "instant triat",
      con_names: "Noms de les constel·lacions", milky_way: "Via Làctia", messier: "Messier",
      grid: "Graella altazimutal", eq_grid: "Graella equatorial", trails: "Recorregut del Sol i de la Lluna",
      mag_limit: "Magnitud límit", projector: "Mode projector", share_link: "Copia l'enllaç d'aquest cel",
      link_copied: "Enllaç copiat: qui l'obri veu aquest cel, en aquest lloc i en aquest instant.",
      print_itinerary: "Imprimeix l'itinerari", compare: "Compara dos instants",
      compare_hint: "El mateix lloc, dos cels: útil per mostrar a classe la rotació de la Terra i el moviment de la Lluna.",
      instant_a: "Instant A", instant_b: "Instant B", compare_go: "Compara",
      deep_sky: "Cel profund", black_hole: "Forat negre", quasar: "Quàsar",
      shower: "Pluja de meteors", figure: "Astrònom", historic: "Objecte històric",
      study_entry: "Entrada d'Estudis", distance_ly: "Distància", light_years: "anys llum",
      spectral: "Tipus espectral", temperature: "Temperatura", radius_solar: "Radi (Sols)",
      luminosity_solar: "Lluminositat (Sols)", confirmed_planets: "Planetes confirmats",
      mass_solar: "Massa (Sols)", redshift: "Desplaçament cap al vermell", equipment: "Equipament",
      naked_eye: "ull nu", binoculars: "binocles", telescope_eq: "telescopi", camera_eq: "càmera",
      nebula: "Nebulosa", cluster: "Cúmul", galaxy: "Galàxia",
      twilight_civil: "Crepuscle civil", twilight_nautical: "Crepuscle nàutic",
      shower_peak: "pic", per_hour: "per hora", photo_credit: "Foto",
      sun_trail_note: "recorregut del dia", moon_age_short: "edat de la Lluna",
      cardinal_n: "N", cardinal_e: "E", cardinal_s: "S", cardinal_w: "O",
      earth: "Terra", sim_pause: "Pausa", sim_play: "Reprèn", light_curve: "corba de llum", observed: "observat", visible_matter: "només matèria visible", log_scale: "escala logarítmica", luminosity_word: "lluminositat", hot_left: "temperatura (calent a l'esquerra)", radio_band: "ràdio", microwave: "microones", infrared: "infraroig", visible_light: "visible", ultraviolet: "ultraviolat", x_rays: "raigs X", gamma_rays: "gamma", event_horizon: "horitzó d'esdeveniments", accretion_disk: "disc d'acreció", solar_wind: "vent solar", red_giant: "gegant vermella", white_dwarf: "nana blanca", supernova: "supernova", main_sequence: "seqüència principal", past: "passat", present: "avui", years: "anys", shadow_word: "ombra", rotation_axis: "eix de rotació",
      nav_home: "Inici", card_class_d: "S'obre al navegador, sense instal·lar. Projector i itinerari imprimible.", card_android_d: "Gratuït a GitHub · 25 MB · sense compte, sense anuncis.", home_foot: "Gratuït · sense compte · sense correu · sense anuncis · sis llengües", feat_chart_t: "Carta del cel", feat_chart_d: "Arrossega, apropa amb la roda del ratolí, clica i obre la fitxa.", feat_tonight_t: "Aquesta nit", feat_tonight_d: "L'itinerari de la nit, en ordre de culminació. Imprimible.", feat_bodies_t: "Lluna, Sol i planetes", feat_bodies_d: "Fase de la Lluna, planetes, sortida i posta — avui o en qualsevol data.", feat_events_t: "Esdeveniments i eclipsis", feat_events_d: "Pluges de meteors, conjuncions i eclipsis vistos des d'aquí.", feat_studies_t: "Estudis", feat_studies_d: "52 entrades, 23 representacions animades per projectar.", uni_title: "Per a l'aula i les universitats", android_title: "Android 13.8.200",
      meta_desc: "Aetheria: carta del cel, Lluna, planetes, eclipsis, itinerari de la nit i 52 entrades d'Estudis, calculats al teu ordinador, en sis idiomes. Gratuït, sense compte, sense correu, sense anuncis. Per a l'aula, el laboratori i el pati.", stars_return: "les estrelles tornen en fer-se fosc", nav_tools: "Eines", lbl_tools: "Laboratori", feat_tools_t: "Eines i laboratoris", feat_tools_d: "Calculadores, laboratoris amb dades reals, glossari i fitxa de classe imprimible.", lbl_log: "Observar", feat_log_t: "Diari d'observació", feat_log_d: "Registra el que has vist, amb instrument i cel. Es queda en aquesta màquina, exporta en CSV.", log_add: "Afegeix al diari", close: "Tanca", apparent_size: "Mida aparent", au: "UA", conjunction: "Conjunció", search_ph: "Cerca: Sírius, Júpiter, Lluna…", study_search_ph: "Cerca als Estudis…", skip_content: "Salta al contingut", chart_aria: "Carta del cel interactiva. Arrossega amb el ratolí per desplaçar, la roda apropa al cursor, clica un objecte per a la fitxa, doble clic per centrar.", categories: "Categories d'Estudis", sections: "Seccions", results: "Resultats", place_mine: "La meva ubicació", start_word: "Inici", end_word: "Fi", _fim: "" },
    sco: { home_eyebrow: "Astronomy in yer brouser · nae accoont", lbl_chart: "Live", lbl_tonight: "Route", lbl_bodies: "The day", lbl_events: "Kalender", lbl_studies: "Learnin", lbl_class: "Universities", lbl_android: "App", lbl_now: "Nou", nav_chart: "Sky cairt", nav_tonight: "The nicht", nav_bodies: "Muin, Sun an planets", nav_events: "Happenins", nav_studies: "Learnin",
      hero_title: "The real sky, frae whaur ye staun.", use_location: "Uise ma location", apply: "Apply", live: "live · nou",
      sun: "Sun", moon: "Muin", mercury: "Mercury", venus: "Venus", mars: "Mars", jupiter: "Jupiter", saturn: "Saturn", uranus: "Uranus", neptune: "Neptune",
      rise: "Rise", set: "Set", altitude: "Heicht", azimuth: "Azimuth", distance: "Distance", illumination: "Lichtin",
      new_moon: "New Muin", first_quarter: "First quarter", full_moon: "Fou Muin", last_quarter: "Last quarter",
      eclipse: "Eclipse", solar: "Solar", lunar: "Lunar", total: "total", annular: "annular", partial: "partial", penumbral: "penumbral", all: "Aw",
      language: "Leid",
      latitude: "Latitude", longitude: "Longitude",
      place_default: "Default: São Paulo. Yer exact location bides on this machine.", place_set: "Place set. The exact coordinate bides on this machine.",
      date_time: "Date an time", labels: "Labels", constellations: "Constellations",
      search: "Seek an object", chart_hint: "Drag tae shift the view · moose wheel zooms at the cursor · click opens the caird · double-click centres", place: "Place", layers: "Layers", reset_view: "Recentre",
      itinerary: "Route o the nicht", itinerary_hint: "Objects in order o culmination (their heichest pynt) throu the nicht, frae here.",
      next_events: "Events tae come", eclipses: "Eclipses",
      eclipse_credit: "Catalogue built intae the app. Eclipse predictions bi Fred Espenak, NASA/GSFC. Times o the maximum in local time.",
      transit: "Heichest pynt", age: "Age", days: "days", phase: "Phase", elongation: "Elongation",
      waxing_crescent: "Waxin crescent", waxing_gibbous: "Waxin gibbous", waning_gibbous: "Wanin gibbous", waning_crescent: "Wanin crescent",
      equinox_mar: "Mairch equinox", solstice_jun: "Juin solstice", equinox_sep: "September equinox", solstice_dec: "December solstice",
      brazil: "visible frae somewhaur in Brazil", magnitude: "Magnitude", duration: "lenth",
      star: "Starn", planet: "Planet", constellation: "Constellation", below: "aneth the horizon", above: "abuin the horizon",
      tonight_dark: "Astronomical mirk", sunset: "Sundoun", sunrise: "Sunup", moon_illum: "Muin lit",
      max_alt: "heichest", studies_note: "Entries frae the app, the fou text in aw sax leids.",
      team: "Team", failures: "Failures an costs", geo_denied: "Location denied or no available; set it yersel.",
      live_now: "live", anchored: "pickit moment",
      con_names: "Names o the constellations", milky_way: "Milky Wey", messier: "Messier",
      grid: "Heicht-an-azimuth grid", eq_grid: "Equatorial grid", trails: "Sun an Muin trails",
      mag_limit: "Magnitude leemit", projector: "Projector mode", share_link: "Copy the link tae this sky",
      link_copied: "Link copiet: whaever opens it sees this same sky, in this place an at this moment.",
      print_itinerary: "Print the route o the nicht", compare: "Compare twa moments",
      compare_hint: "The same place, twa skies: guid for shawin in cless hou the Yird turns an the Muin moves.",
      instant_a: "Moment A", instant_b: "Moment B", compare_go: "Compare",
      deep_sky: "Deep sky", black_hole: "Black hole", quasar: "Quasar",
      shower: "Meteor shooer", figure: "Astronomer", historic: "Object frae history",
      study_entry: "Studies airticle", distance_ly: "Distance", light_years: "licht-years",
      spectral: "Spectral kynd", temperature: "Temperatur", radius_solar: "Radius (Suns)",
      luminosity_solar: "Luminosity (Suns)", confirmed_planets: "Planets confirmit",
      mass_solar: "Mass (Suns)", redshift: "Reidshift", equipment: "Gear",
      naked_eye: "nakit ee", binoculars: "field glesses", telescope_eq: "telescope", camera_eq: "camera",
      nebula: "Nebula", cluster: "Starn cluster", galaxy: "Galaxy",
      twilight_civil: "Civil twilicht", twilight_nautical: "Nautical twilicht",
      shower_peak: "peak", per_hour: "ilka oor", photo_credit: "Photie",
      sun_trail_note: "trail o the day", moon_age_short: "age o the Muin",
      cardinal_n: "N", cardinal_e: "E", cardinal_s: "S", cardinal_w: "W",
      earth: "Yird", sim_pause: "Haud", sim_play: "Gang on", light_curve: "licht curve", observed: "seen", visible_matter: "seen maiter alane", log_scale: "log scale", luminosity_word: "lichtness", hot_left: "temperature (het on the left)", radio_band: "radio", microwave: "microwaves", infrared: "infrared", visible_light: "seen licht", ultraviolet: "ultraviolet", x_rays: "X-rays", gamma_rays: "gamma", event_horizon: "event horizon", accretion_disk: "accretion disk", solar_wind: "solar wind", red_giant: "reid giant", white_dwarf: "white dwarf", supernova: "supernova", main_sequence: "main sequence", past: "past", present: "the day", years: "year", shadow_word: "shade", rotation_axis: "rotation axis",
      nav_home: "Hame", card_class_d: "Opens in the brouser, naethin tae install. Projector an a route ye can print.", card_android_d: "Free on GitHub · 25 MB · nae accoont, nae adverts.", home_foot: "Free · nae accoont · nae e-mail · nae adverts · sax leids", feat_chart_t: "Sky cairt", feat_chart_d: "Drag, zoom wi the moose wheel, click an open the caird.", feat_tonight_t: "The nicht", feat_tonight_d: "The route o the nicht, in culmination order. Print it.", feat_bodies_t: "Muin, Sun an planets", feat_bodies_d: "The Muin's phase, planets, rise an set — the day or ony date.", feat_events_t: "Happenins an eclipses", feat_events_d: "Meteor shooers, conjunctions an eclipses seen frae here.", feat_studies_t: "Studies", feat_studies_d: "52 airticles, 23 movin representations tae project.", uni_title: "For the clessroom an universities", android_title: "Android 13.8.200",
      meta_desc: "Aetheria: sky cairt, Muin, planets, eclipses, the route o the nicht an 52 Studies airticles, calculatit on yer ain computer, in sax leids. Free, nae accoont, nae e-mail, nae adverts. For the clessroom, the laboratory an the yaird.", stars_return: "the starns come back at nichtfaa", nav_tools: "Tools", lbl_tools: "Laboratory", feat_tools_t: "Tools an laboratories", feat_tools_d: "Calculators, labs wi real data, glossary an a cless worksheet ye can print.", lbl_log: "Observe", feat_log_t: "Observation log", feat_log_d: "Record whit ye saw, wi instrument an sky. Bides on this machine, exports as CSV.", log_add: "Add tae log", close: "Steek", apparent_size: "Seen size", au: "AU", conjunction: "Conjunction", search_ph: "Seek: Sirius, Jupiter, Muin…", study_search_ph: "Seek in Studies…", skip_content: "Skip tae the content", chart_aria: "Interactive sky cairt. Drag wi the moose tae shift the view, the moose wheel zooms at the cursor, click an object tae open its caird, double-click tae centre.", categories: "Studies categories", sections: "Sections", results: "Results", place_mine: "Ma location", start_word: "Stairt", end_word: "End", _fim: "" }
  };
  var lang = "pt";
  function t(k) { return (I18N[lang] && I18N[lang][k]) || I18N.en[k] || I18N.pt[k] || k; }
  var locale = function () { return { pt: "pt-BR", en: "en-GB", it: "it-IT", ru: "ru-RU", ca: "ca-ES", sco: "en-GB" }[lang]; };
  var fmtTime = function (d) { return d ? d.toLocaleTimeString(locale(), { hour: "2-digit", minute: "2-digit" }) : "—"; };
  var fmtDateTime = function (d) { return d.toLocaleString(locale(), { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }); };
  var num = function (x, dec) { return x.toLocaleString(locale(), { minimumFractionDigits: dec, maximumFractionDigits: dec }); };

  /* Nomes das constelações por idioma. Inglês e Scots usam o nome
     latino nas cartas — é o uso real deles, não falta de tradução. */
  var CON_NAMES = {
    pt: { Andromeda:"Andrômeda", Aquarius:"Aquário", Aquila:"Águia", Aries:"Áries", Auriga:"Cocheiro", "Boötes":"Boieiro", Cancer:"Câncer", "Canes Venatici":"Cães de Caça", "Canis Major":"Cão Maior", "Canis Minor":"Cão Menor", Capricornus:"Capricórnio", Carina:"Quilha", Cassiopeia:"Cassiopeia", Centaurus:"Centauro", Cetus:"Baleia", "Coma Berenices":"Cabeleira de Berenice", Crux:"Cruzeiro do Sul", Cygnus:"Cisne", Draco:"Dragão", Eridanus:"Erídano", Gemini:"Gêmeos", Hercules:"Hércules", Hydra:"Hidra", Leo:"Leão", Lepus:"Lebre", Lyra:"Lira", Monoceros:"Unicórnio", Ophiuchus:"Ofiúco", Orion:"Órion", Pegasus:"Pégaso", Perseus:"Perseu", Pisces:"Peixes", "Piscis Austrinus":"Peixe Austral", Puppis:"Popa", Sagitta:"Flecha", Sagittarius:"Sagitário", Scorpius:"Escorpião", Scutum:"Escudo", Serpens:"Serpente", Taurus:"Touro", Triangulum:"Triângulo", "Ursa Major":"Ursa Maior", "Ursa Minor":"Ursa Menor", Virgo:"Virgem", Vulpecula:"Raposa" },
    it: { Andromeda:"Andromeda", Aquarius:"Acquario", Aquila:"Aquila", Aries:"Ariete", Auriga:"Auriga", "Boötes":"Boote", Cancer:"Cancro", "Canes Venatici":"Cani da Caccia", "Canis Major":"Cane Maggiore", "Canis Minor":"Cane Minore", Capricornus:"Capricorno", Carina:"Carena", Cassiopeia:"Cassiopea", Centaurus:"Centauro", Cetus:"Balena", "Coma Berenices":"Chioma di Berenice", Crux:"Croce del Sud", Cygnus:"Cigno", Draco:"Dragone", Eridanus:"Eridano", Gemini:"Gemelli", Hercules:"Ercole", Hydra:"Idra", Leo:"Leone", Lepus:"Lepre", Lyra:"Lira", Monoceros:"Unicorno", Ophiuchus:"Ofiuco", Orion:"Orione", Pegasus:"Pegaso", Perseus:"Perseo", Pisces:"Pesci", "Piscis Austrinus":"Pesce Australe", Puppis:"Poppa", Sagitta:"Freccia", Sagittarius:"Sagittario", Scorpius:"Scorpione", Scutum:"Scudo", Serpens:"Serpente", Taurus:"Toro", Triangulum:"Triangolo", "Ursa Major":"Orsa Maggiore", "Ursa Minor":"Orsa Minore", Virgo:"Vergine", Vulpecula:"Volpetta" },
    ru: { Andromeda:"Андромеда", Aquarius:"Водолей", Aquila:"Орёл", Aries:"Овен", Auriga:"Возничий", "Boötes":"Волопас", Cancer:"Рак", "Canes Venatici":"Гончие Псы", "Canis Major":"Большой Пёс", "Canis Minor":"Малый Пёс", Capricornus:"Козерог", Carina:"Киль", Cassiopeia:"Кассиопея", Centaurus:"Центавр", Cetus:"Кит", "Coma Berenices":"Волосы Вероники", Crux:"Южный Крест", Cygnus:"Лебедь", Draco:"Дракон", Eridanus:"Эридан", Gemini:"Близнецы", Hercules:"Геркулес", Hydra:"Гидра", Leo:"Лев", Lepus:"Заяц", Lyra:"Лира", Monoceros:"Единорог", Ophiuchus:"Змееносец", Orion:"Орион", Pegasus:"Пегас", Perseus:"Персей", Pisces:"Рыбы", "Piscis Austrinus":"Южная Рыба", Puppis:"Корма", Sagitta:"Стрела", Sagittarius:"Стрелец", Scorpius:"Скорпион", Scutum:"Щит", Serpens:"Змея", Taurus:"Телец", Triangulum:"Треугольник", "Ursa Major":"Большая Медведица", "Ursa Minor":"Малая Медведица", Virgo:"Дева", Vulpecula:"Лисичка" },
    ca: { Andromeda:"Andròmeda", Aquarius:"Aquari", Aquila:"Àguila", Aries:"Àries", Auriga:"Cotxer", "Boötes":"Bover", Cancer:"Càncer", "Canes Venatici":"Llebrers", "Canis Major":"Ca Major", "Canis Minor":"Ca Menor", Capricornus:"Capricorn", Carina:"Quilla", Cassiopeia:"Cassiopea", Centaurus:"Centaure", Cetus:"Balena", "Coma Berenices":"Cabellera de Berenice", Crux:"Creu del Sud", Cygnus:"Cigne", Draco:"Drac", Eridanus:"Erídan", Gemini:"Bessons", Hercules:"Hèrcules", Hydra:"Hidra", Leo:"Lleó", Lepus:"Llebre", Lyra:"Lira", Monoceros:"Unicorn", Ophiuchus:"Ofiüc", Orion:"Orió", Pegasus:"Pegàs", Perseus:"Perseu", Pisces:"Peixos", "Piscis Austrinus":"Peix Austral", Puppis:"Popa", Sagitta:"Fletxa", Sagittarius:"Sagitari", Scorpius:"Escorpí", Scutum:"Escut", Serpens:"Serp", Taurus:"Taure", Triangulum:"Triangle", "Ursa Major":"Óssa Major", "Ursa Minor":"Óssa Menor", Virgo:"Verge", Vulpecula:"Guineueta" }
  };
  function conName(name) {
    if (!name) return name;
    var m = CON_NAMES[lang];
    return (m && m[name]) || name;
  }
  function conAliases(name) {
    if (!name) return "";
    return [name].concat(Object.keys(CON_NAMES).map(function (l) {
      return CON_NAMES[l][name] || ""; })).join(" ");
  }

  var state = { lat: -23.55, lon: -46.63, placeKind: "default", when: new Date(), live: true,
    centerAlt: 34, centerAz: 0, fov: 64, studyCat: "", studyQuery: "" };
  function placeNameLabel() {
    if (state.placeKind === "mine") return t("place_mine");
    if (state.placeKind === "custom")
      return num(state.lat, 2) + "°, " + num(state.lon, 2) + "°";
    return "São Paulo";
  }
  function updatePlaceUI() {
    var b = $("placeToggle");
    if (b) b.textContent = t("place") + " · " + placeNameLabel();
  }
  var PLANET_KEYS = ["mercury", "venus", "mars", "jupiter", "saturn", "uranus", "neptune"];
  var PLANET_COLORS = { mercury: "#c9b8a3", venus: "#f2e3c2", mars: "#e07a4e", jupiter: "#e3c9a0",
    saturn: "#e8d9ae", uranus: "#a8d8d8", neptune: "#7a9ae0" };

  function bodiesAt(date) {
    var out = [{ key: "sun", name: t("sun"), pos: A.sun(date), color: "#ffd97a", r: 9 },
               { key: "moon", name: t("moon"), pos: A.moon(date), color: "#e8e4da", r: 8 }];
    PLANET_KEYS.forEach(function (k) {
      out.push({ key: k, name: t(k), pos: A.planet(k, date), color: PLANET_COLORS[k], r: k === "jupiter" || k === "venus" ? 5 : 4 });
    });
    return out;
  }
  function posFn(key) {
    if (key === "sun") return A.sun;
    if (key === "moon") return A.moon;
    return function (d) { return A.planet(key, d); };
  }
  function dayStart(d) { var x = new Date(d); x.setHours(0, 0, 0, 0); return x; }
  var moonAgeCache = {};
  function moonAgeDays(date) {
    var key = Math.floor(date.getTime() / 3600000);
    if (moonAgeCache[key] != null) return moonAgeCache[key];
    var t = date.getTime(), step = 12 * 3600000;
    function diff(tt) { var d = A.moon(new Date(tt)).phaseAngle; return d > 180 ? d - 360 : d; }
    var prevT = t, prev = diff(t), found = null;
    for (var i = 0; i < 80; i++) {
      var nt = prevT - step, nd = diff(nt);
      if (nd < 0 && prev >= 0) {
        var lo = nt, hi = prevT;
        for (var j = 0; j < 28; j++) { var mid = (lo + hi) / 2;
          if (diff(mid) < 0) lo = mid; else hi = mid; }
        found = (t - (lo + hi) / 2) / 86400000; break;
      }
      prevT = nt; prev = nd;
    }
    if (found == null) found = A.moon(date).ageDays;
    moonAgeCache = {}; moonAgeCache[key] = found;
    return found;
  }
  function phaseName(angle) {
    var names = ["new_moon", "waxing_crescent", "first_quarter", "waxing_gibbous",
      "full_moon", "waning_gibbous", "last_quarter", "waning_crescent"];
    return t(names[Math.round(angle / 45) % 8]);
  }

  /* ---------- Carta do céu ---------- */
  var canvas = $("sky"), ctx = canvas.getContext("2d"), drawn = [];
  function chartScale(w, h) {
    // A carta é uma janela retangular, não um disco: em retrato a escala
    // segue a largura (com folga), para o céu encher o quadro sem o
    // campo vertical explodir; em paisagem segue a altura.
    var ref = w >= h ? h : Math.min(h, w * 1.55);
    return ref / (4 * Math.tan(state.fov / 4 * Math.PI / 180));
  }
  function starVisibility(sunAlt) {
    /* De dia não há estrela no céu real: somem por completo com o Sol
       acima de -1°, e voltam aos poucos pelo crepúsculo até -12°. */
    if (sunAlt >= -1) return 0;
    if (sunAlt <= -12) return 1;
    return (-1 - sunAlt) / 11;
  }
  function skyColors(sunAlt) {
    // Céu da carta pela altura do Sol: dia azul profundo, crepúsculo
    // com faixa quente no horizonte, noite quase preta. Nunca um buraco
    // preto às nove da manhã.
    var stops = [[-18, [4, 6, 13], [10, 14, 30]], [-12, [7, 10, 24], [24, 26, 52]],
      [-6, [14, 20, 44], [74, 52, 66]], [0, [24, 44, 78], [122, 84, 74]],
      [8, [22, 52, 88], [54, 88, 124]], [25, [24, 60, 102], [64, 102, 140]]];
    var a = stops[0], b = stops[stops.length - 1];
    for (var i = 0; i < stops.length - 1; i++)
      if (sunAlt >= stops[i][0] && sunAlt <= stops[i + 1][0]) { a = stops[i]; b = stops[i + 1]; break; }
    if (sunAlt < stops[0][0]) { a = b = stops[0]; }
    if (sunAlt > stops[stops.length - 1][0]) { a = b = stops[stops.length - 1]; }
    var f = b[0] === a[0] ? 0 : (sunAlt - a[0]) / (b[0] - a[0]);
    function mix(u, v) { return u.map(function (x, j) { return Math.round(x + (v[j] - x) * f); }); }
    return { top: mix(a[1], b[1]), horizon: mix(a[2], b[2]) };
  }
  function rgb(c, alpha) { return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + (alpha == null ? 1 : alpha) + ")"; }
  function groundBoundaryY(x, w, h) {
    // Y do horizonte nesta coluna da janela retangular (círculo do
    // horizonte na projeção estereográfica, ramo visível). O chão é a
    // faixa abaixo desta linha — nunca um cone nem um disco.
    var S = chartScale(w, h), a1 = state.centerAlt * Math.PI / 180;
    if (Math.abs(state.centerAlt) < 0.05) return h / 2;
    var X = (x - w / 2) / S;
    var cot = Math.cos(a1) / Math.sin(a1), csc = 1 / Math.sin(a1);
    var inside = 4 * csc * csc - X * X;
    if (inside < 0) return null;
    var Y = 2 * cot - Math.sign(state.centerAlt) * Math.sqrt(inside);
    return h / 2 - Y * S;
  }
  function project(alt, az, w, h) {
    // Projeção estereográfica centrada em (centerAlt, centerAz): a vista é
    // uma janela sobre o céu, como um mapa — arrastar desloca, não gira.
    var D = Math.PI / 180;
    var a1 = state.centerAlt * D, z1 = state.centerAz * D, a = alt * D, z = az * D;
    var cosc = Math.sin(a1) * Math.sin(a) + Math.cos(a1) * Math.cos(a) * Math.cos(z - z1);
    if (cosc < -0.2) return null;
    var k = 2 / (1 + cosc);
    var x = k * Math.cos(a) * Math.sin(z - z1);
    var y = k * (Math.cos(a1) * Math.sin(a) - Math.sin(a1) * Math.cos(a) * Math.cos(z - z1));
    var S = chartScale(w, h);
    return { x: w / 2 + x * S, y: h / 2 - y * S, cosc: cosc };
  }
  function unproject(px, py, w, h) {
    // Inversa da projeção: que altitude/azimute está sob este pixel.
    var D = Math.PI / 180;
    var S = chartScale(w, h);
    var x = (px - w / 2) / S, y = (h / 2 - py) / S;
    var rho = Math.hypot(x, y);
    if (rho < 1e-9) return { alt: state.centerAlt, az: state.centerAz };
    var c = 2 * Math.atan(rho / 2);
    var a1 = state.centerAlt * D, z1 = state.centerAz * D;
    var alt = Math.asin(Math.cos(c) * Math.sin(a1) + y * Math.sin(c) * Math.cos(a1) / rho);
    var az = z1 + Math.atan2(x * Math.sin(c),
      rho * Math.cos(a1) * Math.cos(c) - y * Math.sin(a1) * Math.sin(c));
    return { alt: alt / D, az: A.norm360(az / D) };
  }
  function clampCenter() {
    state.centerAlt = Math.max(-6, Math.min(88, state.centerAlt));
    state.centerAz = A.norm360(state.centerAz);
  }
  function anchorTo(px, py, anchor) {
    // Move o centro até o ponto do céu `anchor` ficar sob o pixel (px,py):
    // é isto que faz o arrastar seguir o cursor como num mapa.
    var w = canvas.clientWidth, h = canvas.clientHeight;
    for (var i = 0; i < 12; i++) {
      var cur = unproject(px, py, w, h);
      var dAz = ((anchor.az - cur.az + 540) % 360) - 180;
      state.centerAz += dAz;
      state.centerAlt += anchor.alt - cur.alt;
      clampCenter();
    }
  }

  function drawPath(points, style, width, dash) {
    ctx.strokeStyle = style; ctx.lineWidth = width || 1;
    ctx.setLineDash(dash || []); ctx.beginPath();
    var started = false, prev = null;
    points.forEach(function (pt) {
      if (!pt) { started = false; prev = null; return; }
      if (prev && Math.hypot(pt.x - prev.x, pt.y - prev.y) > Math.max(w0, h0) * 0.6) started = false;
      if (!started) { ctx.moveTo(pt.x, pt.y); started = true; } else ctx.lineTo(pt.x, pt.y);
      prev = pt;
    });
    ctx.stroke(); ctx.setLineDash([]);
  }
  var w0 = 0, h0 = 0, drawnLabels = [];
  function drawSky() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = canvas.clientWidth, h = canvas.clientHeight; w0 = w; h0 = h;
    if (!w || !h) return; /* carta escondida atrás da página inicial */
    if (canvas.width !== w * dpr) { canvas.width = w * dpr; canvas.height = h * dpr; }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var date = state.when;
    var sunPos = A.sun(date);
    var sunAA = A.altAz(sunPos.ra, sunPos.dec, date, state.lat, state.lon);
    var colors = skyColors(sunAA.alt);
    var grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, rgb(colors.top));
    grad.addColorStop(1, rgb(colors.horizon));
    ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h);
    // Brilho do Sol perto do horizonte (crepúsculo) ou no céu diurno.
    var sunP = project(sunAA.alt, sunAA.az, w, h);
    if (sunP && sunAA.alt > -18) {
      var glowR = Math.max(w, h) * (sunAA.alt < 2 ? 0.55 : 0.4);
      var sg = ctx.createRadialGradient(sunP.x, sunP.y, 0, sunP.x, sunP.y, glowR);
      sg.addColorStop(0, sunAA.alt < 2 ? "rgba(255,170,90,.34)" : "rgba(255,230,170,.20)");
      sg.addColorStop(1, "rgba(255,190,110,0)");
      ctx.fillStyle = sg; ctx.fillRect(0, 0, w, h);
    }
    var chip = $("sunChip");
    if (chip) {
      if (sunAA.alt > -1) {
        var dirs = [t("cardinal_n"), t("cardinal_n") + t("cardinal_e"), t("cardinal_e"),
          t("cardinal_s") + t("cardinal_e"), t("cardinal_s"), t("cardinal_s") + t("cardinal_w"),
          t("cardinal_w"), t("cardinal_n") + t("cardinal_w")];
        chip.textContent = "☀ " + t("sun") + " " + num(sunAA.alt, 0) + "°" +
          (sunAA.alt < 80 ? " · " + dirs[Math.round(sunAA.az / 45) % 8] : "") +
          " · " + t("stars_return");
        chip.hidden = false;
      } else chip.hidden = true;
    }
    var darkness = sunAA.alt <= -12 ? 1 : sunAA.alt >= 2 ? 0.35 :
      1 - (sunAA.alt + 12) / 14 * 0.65;
    var starVis = starVisibility(sunAA.alt);
    drawn = []; drawnLabels = [];

    /* ----- posições de tudo o que pode entrar na janela ----- */
    var bodyList = bodiesAt(date).map(function (b) {
      var aa = A.altAz(b.pos.ra, b.pos.dec, date, state.lat, state.lon);
      return { b: b, aa: aa, p: project(aa.alt, aa.az, w, h),
        r: b.key === "moon" ? 11 : b.r };
    }).filter(function (o) { return o.p && o.aa.alt > -12 &&
      o.p.x > -24 && o.p.x < w + 24 && o.p.y > -24 && o.p.y < h + 24; });
    var magLimit = $("magLimit") ? parseFloat($("magLimit").value) : 2.5;
    if (!isFinite(magLimit)) magLimit = 2.5;
    var starPos = {};
    STARS.forEach(function (s) {
      var aa = A.altAz(s.ra, s.dec, date, state.lat, state.lon);
      starPos[s.name] = { star: s, aa: aa, p: project(aa.alt, aa.az, w, h) };
    });
    // Só estrelas úteis: as brilhantes com nome que um professor aponta.
    // Quem entra, entra com o nome ao lado; sem ruído de pontinhos.
    var starList = starVis < 0.12 ? [] : STARS.filter(function (s) {
      var o = starPos[s.name];
      return s.mag <= magLimit && o.p && o.aa.alt > 0.5 &&
        o.p.x > -16 && o.p.x < w + 16 && o.p.y > -16 && o.p.y < h + 16;
    }).sort(function (a, b) { return a.mag - b.mag; });
    // Objetos menores (Messier, buracos negros, quasares) só com zoom:
    // na vista aberta são ruído; pela busca e pelas camadas continuam lá.
    var minorVisible = $("messier") && $("messier").checked && state.fov < 70 && starVis > 0.35;
    function nearBody(p, dist) {
      return bodyList.some(function (o) {
        return Math.hypot(o.p.x - p.x, o.p.y - p.y) < dist;
      });
    }
    var messierList = [], exoticList = [];
    if (minorVisible) {
      MESSIER.forEach(function (m) {
        if (m.ra == null || (m.mag != null && m.mag > (state.fov > 60 ? 8 : 10.5))) return;
        var aa = A.altAz(m.ra, m.dec, date, state.lat, state.lon);
        if (aa.alt < 0.5) return;
        var p = project(aa.alt, aa.az, w, h);
        if (!p || p.x < 0 || p.x > w || p.y < 0 || p.y > h || nearBody(p, 46)) return;
        messierList.push({ m: m, aa: aa, p: p });
      });
      BLACKHOLES.concat(QUASARS).forEach(function (b) {
        var aa = A.altAz(b.ra, b.dec, date, state.lat, state.lon);
        if (aa.alt < 0.5) return;
        var p = project(aa.alt, aa.az, w, h);
        if (!p || p.x < 0 || p.x > w || p.y < 0 || p.y > h || nearBody(p, 52)) return;
        exoticList.push({ b: b, aa: aa, p: p });
      });
    }

    /* ----- rótulos: corpos primeiro, depois o resto, sem sobrepor ----- */
    var obstacles = [
      { x: 8, y: 6, w: Math.min(580, w * 0.45), h: 40 },
      { x: w - Math.min(660, w * 0.5), y: 6, w: Math.min(660, w * 0.5), h: 40 },
      { x: w / 2 - 340, y: h - 118, w: 680, h: 118 }];
    bodyList.forEach(function (o) {
      obstacles.push({ x: o.p.x - o.r - 2, y: o.p.y - o.r - 2,
        w: o.r * 2 + 4, h: o.r * 2 + 4 });
    });
    messierList.concat(exoticList).forEach(function (o) {
      obstacles.push({ x: o.p.x - 7, y: o.p.y - 7, w: 14, h: 14 });
    });
    var labelDraw = [];
    function boxHits(box) {
      var all = obstacles.concat(drawnLabels);
      for (var i = 0; i < all.length; i++) {
        var b = all[i];
        if (box.x < b.x + b.w + 2 && box.x + box.w + 2 > b.x &&
            box.y < b.y + b.h + 2 && box.y + box.h + 2 > b.y) return true;
      }
      return false;
    }
    function placeLabel(text, x, y, r, font, color, force) {
      if (!$("labels").checked) return false;
      ctx.font = font;
      var tw = ctx.measureText ? ctx.measureText(text).width : text.length * 7;
      var size = parseInt(font.match(/(\d+)px/)[1], 10), bh = size + 5;
      var cands = [[r + 6, 4, "left"], [-(r + 6), 4, "right"],
        [0, -(r + 7), "center"], [0, r + size + 3, "center"],
        [r + 5, -(r + 2), "left"], [r + 5, r + size, "left"],
        [-(r + 5), -(r + 2), "right"], [-(r + 5), r + size, "right"]];
      for (var i = 0; i < cands.length; i++) {
        var dx = cands[i][0], dy = cands[i][1], align = cands[i][2];
        var bx = align === "left" ? x + dx : align === "right" ? x + dx - tw : x + dx - tw / 2;
        var box = { x: bx, y: y + dy - size, w: tw, h: bh };
        if (box.x < 3 || box.y < 3 || box.x + box.w > w - 3 || box.y + box.h > h - 3) continue;
        if (boxHits(box)) continue;
        drawnLabels.push({ text: text, x: box.x, y: box.y, w: box.w, h: box.h });
        labelDraw.push({ text: text, x: box.x, y: box.y + size, font: font, color: color });
        return true;
      }
      if (force) { // corpo celeste nunca fica sem nome: candidato preso
        // à janela com a menor sobreposição possível
        var best = null, bestScore = Infinity;
        cands.concat([[r + 16, 4, "left"], [-(r + 16), 4, "right"],
          [0, -(r + 24), "center"], [0, r + size + 20, "center"]]).forEach(function (cd) {
          var bx = cd[2] === "left" ? x + cd[0] : cd[2] === "right" ? x + cd[0] - tw : x + cd[0] - tw / 2;
          var box = { x: Math.max(3, Math.min(w - tw - 3, bx)),
            y: Math.max(3, Math.min(h - bh - 3, y + cd[1] - size)), w: tw, h: bh };
          var score = 0;
          obstacles.concat(drawnLabels).forEach(function (b) {
            var ox = Math.min(box.x + box.w, b.x + b.w) - Math.max(box.x, b.x);
            var oy = Math.min(box.y + box.h, b.y + b.h) - Math.max(box.y, b.y);
            if (ox > 0 && oy > 0) score += ox * oy;
          });
          if (score < bestScore) { bestScore = score; best = box; }
        });
        drawnLabels.push({ text: text, x: best.x, y: best.y, w: best.w, h: best.h });
        labelDraw.push({ text: text, x: best.x, y: best.y + size, font: font, color: color });
        return true;
      }
      return false;
    }
    bodyList.forEach(function (o) {
      placeLabel(o.b.name, o.p.x, o.p.y, o.r, "600 13px system-ui",
        "rgba(244,241,234,.95)", true);
    });
    // Pontos cardeais localizados, sentados no horizonte.
    var cardinals = [[t("cardinal_n"), 0], [t("cardinal_e"), 90],
      [t("cardinal_s"), 180], [t("cardinal_w"), 270]];
    cardinals.forEach(function (cd) {
      var p = project(0, cd[1], w, h);
      if (!p || p.x < 14 || p.x > w - 14) return;
      var by = groundBoundaryY(p.x, w, h);
      var y = by == null ? p.y : by;
      if (y < -10 || y > h + 10) return;
      // Abaixo da linha, na faixa do chão; se a faixa for fina, acima.
      var ly = y + 22 < h - 4 ? y + 22 : y - 10;
      placeLabel(cd[0], p.x, ly - 4, 2, "600 15px system-ui",
        "rgba(244,241,234,.85)", false);
    });
    exoticList.forEach(function (o) {
      o.labeled = placeLabel(o.b.name, o.p.x, o.p.y, 7, "11px system-ui",
        "rgba(255,190,140,.92)", false);
    });
    var shownStars = [];
    starList.forEach(function (s) {
      var o = starPos[s.name];
      var r = Math.max(1.4, 4.2 - s.mag * 0.7);
      if (placeLabel(s.name, o.p.x, o.p.y, r, "12px system-ui",
          "rgba(244,241,234," + (0.85 * Math.min(1, starVis * 1.6)) + ")", false))
        shownStars.push({ s: s, o: o, r: r });
      else if (!$("labels").checked) shownStars.push({ s: s, o: o, r: r });
    });
    if ($("conNames") && $("conNames").checked && state.fov < 120 && starVis > 0.35) {
      CONSTELLATIONS.forEach(function (cn) {
        if (cn.ra == null) return;
        var aa = A.altAz(cn.ra, cn.dec, date, state.lat, state.lon);
        if (aa.alt < 3) return;
        var p = project(aa.alt, aa.az, w, h);
        if (p && p.x > 30 && p.x < w - 30 && p.y > 20 && p.y < h - 12)
          placeLabel(conName(cn.name), p.x, p.y, 10, "600 12px system-ui",
            "rgba(170,190,255,.55)", false);
      });
    }
    if (state.fov < 65) messierList.forEach(function (o) {
      placeLabel(o.m.designation, o.p.x, o.p.y, 6, "11px system-ui",
        "rgba(232,201,138,.85)", false);
    });

    /* ----- desenho ----- */
    if ($("milkyway") && $("milkyway").checked && darkness > 0.4) {
      var band = A.galacticBand().map(function (pt) {
        var aa = A.altAz(pt.ra, pt.dec, date, state.lat, state.lon);
        return aa.alt > -15 ? project(aa.alt, aa.az, w, h) : null;
      });
      ctx.lineCap = "round";
      drawPath(band, "rgba(190,200,235," + (0.04 * darkness) + ")", Math.min(w, h) * 0.15);
      drawPath(band, "rgba(205,212,240," + (0.05 * darkness) + ")", Math.min(w, h) * 0.07);
      drawPath(band, "rgba(225,228,245," + (0.06 * darkness) + ")", Math.min(w, h) * 0.03);
      ctx.lineCap = "butt";
    }
    if ($("grid") && $("grid").checked) {
      [15, 30, 45, 60, 75].forEach(function (alt) {
        var pts = [];
        for (var az = 0; az <= 360; az += 3) pts.push(project(alt, az, w, h));
        drawPath(pts, "rgba(232,201,138,.13)", 1);
        var lp = project(alt, state.centerAz, w, h);
        if (lp && lp.x > 0 && lp.x < w && lp.y > 0 && lp.y < h) {
          ctx.fillStyle = "rgba(232,201,138,.55)"; ctx.font = "11px system-ui"; ctx.textAlign = "left";
          ctx.fillText(alt + "°", lp.x + 6, lp.y - 4);
        }
      });
      for (var az2 = 0; az2 < 360; az2 += 30) {
        var pts2 = [];
        for (var alt2 = 0; alt2 <= 90; alt2 += 3) pts2.push(project(alt2, az2, w, h));
        drawPath(pts2, "rgba(232,201,138,.10)", 1);
      }
    }
    if ($("eqGrid") && $("eqGrid").checked) {
      [-60, -30, 0, 30, 60].forEach(function (dec) {
        var pts = [];
        for (var ra = 0; ra <= 360; ra += 3) {
          var aa = A.altAz(ra, dec, date, state.lat, state.lon);
          pts.push(aa.alt > -5 ? project(aa.alt, aa.az, w, h) : null);
        }
        drawPath(pts, dec === 0 ? "rgba(150,200,255,.28)" : "rgba(150,200,255,.13)", 1);
      });
      for (var rah = 0; rah < 24; rah += 2) {
        var pts3 = [];
        for (var dec2 = -80; dec2 <= 80; dec2 += 4) {
          var aa2 = A.altAz(rah * 15, dec2, date, state.lat, state.lon);
          pts3.push(aa2.alt > -5 ? project(aa2.alt, aa2.az, w, h) : null);
        }
        drawPath(pts3, "rgba(150,200,255,.10)", 1);
      }
    }
    if ($("trails") && $("trails").checked) {
      [["sun", "rgba(255,217,122,.55)"], ["moon", "rgba(232,228,218,.5)"]].forEach(function (cfg) {
        var pts = [], base = dayStart(date).getTime();
        for (var i = 0; i <= 96; i++) {
          var tt = new Date(base + i * 900000);
          var pos = posFn(cfg[0])(tt);
          var aa = A.altAz(pos.ra, pos.dec, tt, state.lat, state.lon);
          pts.push(aa.alt > -3 ? project(aa.alt, aa.az, w, h) : null);
        }
        drawPath(pts, cfg[1], 1.6, [5, 5]);
      });
    }
    // Linhas só entre estrelas mostradas (com nome), discretas.
    if ($("lines").checked) {
      var shownSet = {};
      shownStars.forEach(function (o) { shownSet[o.s.name] = true; });
      ctx.strokeStyle = "rgba(150,175,255," + (0.32 * starVis) + ")";
      ctx.lineWidth = 1; ctx.beginPath();
      SEGMENTS.forEach(function (seg) {
        if (!shownSet[seg[0]] || !shownSet[seg[1]]) return;
        var a = starPos[seg[0]], b = starPos[seg[1]];
        if (a && b && a.p && b.p && a.aa.alt > -2 && b.aa.alt > -2) {
          ctx.moveTo(a.p.x, a.p.y); ctx.lineTo(b.p.x, b.p.y);
        }
      });
      ctx.stroke();
    }
    shownStars.forEach(function (o) {
      ctx.globalAlpha = (o.o.aa.alt < 0 ? 0.3 : 0.95) * starVis;
      ctx.fillStyle = o.s.mag < 1 ? "#ffffff" : "#dbe4ff";
      ctx.beginPath(); ctx.arc(o.o.p.x, o.o.p.y, o.r, 0, 7); ctx.fill();
      ctx.globalAlpha = 1;
      drawn.push({ x: o.o.p.x, y: o.o.p.y, name: o.s.name, kind: t("star"),
        ra: o.s.ra, dec: o.s.dec, star: o.s,
        extra: conName(o.s.constellation) + " · mag " + num(o.s.mag, 2) });
    });
    messierList.forEach(function (o) {
      ctx.strokeStyle = "rgba(232,201,138,.5)"; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.arc(o.p.x, o.p.y, 4.5, 0, 7); ctx.stroke();
      ctx.beginPath(); ctx.arc(o.p.x, o.p.y, 1.3, 0, 7);
      ctx.fillStyle = "rgba(232,201,138,.9)"; ctx.fill();
      drawn.push({ x: o.p.x, y: o.p.y,
        name: o.m.designation + (localName(o.m.namePt, o.m.nameEn || o.m.name) ? " · " + localName(o.m.namePt, o.m.nameEn || o.m.name) : ""),
        kind: t("deep_sky"), ra: o.m.ra, dec: o.m.dec, messier: o.m });
    });
    exoticList.forEach(function (o) {
      ctx.strokeStyle = "rgba(255,150,80,.85)"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(o.p.x, o.p.y, 6, 0, 7); ctx.stroke();
      ctx.fillStyle = "#000"; ctx.beginPath(); ctx.arc(o.p.x, o.p.y, 3.8, 0, 7); ctx.fill();
      drawn.push({ x: o.p.x, y: o.p.y, name: o.b.name,
        kind: o.b.massSolar != null ? t("black_hole") : t("quasar"),
        ra: o.b.ra, dec: o.b.dec, exotic: o.b });
    });
    // Chão: faixa abaixo da linha do horizonte, atravessando o retângulo.
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.clip();
    if (state.centerAlt > 55) {
      // Olhando quase para o zênite, o chão rodeia a janela: exterior
      // do círculo do horizonte, recortado ao retângulo.
      var S = chartScale(w, h), a1 = state.centerAlt * Math.PI / 180;
      ctx.beginPath(); ctx.rect(0, 0, w, h);
      ctx.arc(w / 2, h / 2 - 2 * Math.cos(a1) / Math.sin(a1) * S,
        2 * S / Math.sin(a1), 0, 7);
      ctx.fillStyle = "rgba(5,7,12,.94)"; ctx.fill("evenodd");
      ctx.strokeStyle = "rgba(232,201,138,.35)"; ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(w / 2, h / 2 - 2 * Math.cos(a1) / Math.sin(a1) * S,
        2 * S / Math.sin(a1), 0, 7);
      ctx.stroke();
    } else {
      var step = Math.max(6, w / 140);
      ctx.beginPath();
      for (var gx = 0; gx <= w; gx += step) {
        var gy = groundBoundaryY(gx, w, h);
        gy = gy == null ? h + 60 : Math.max(-60, Math.min(h + 60, gy));
        if (gx === 0) ctx.moveTo(gx, gy); else ctx.lineTo(gx, gy);
      }
      ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath();
      var gg = ctx.createLinearGradient(0, h * 0.55, 0, h);
      gg.addColorStop(0, "rgba(18,22,34,.80)");
      gg.addColorStop(1, "rgba(3,4,8,.97)");
      ctx.fillStyle = gg; ctx.fill();
      ctx.strokeStyle = "rgba(232,201,138,.4)"; ctx.lineWidth = 1.2;
      ctx.beginPath();
      var hStarted = false;
      for (var hx = 0; hx <= w; hx += step) {
        var hy = groundBoundaryY(hx, w, h);
        if (hy == null || hy < -4 || hy > h + 4) { hStarted = false; continue; }
        if (!hStarted) { ctx.moveTo(hx, hy); hStarted = true; }
        else ctx.lineTo(hx, hy);
      }
      ctx.stroke();
    }
    ctx.restore();
    // Corpos por cima do chão (apagados quando abaixo do horizonte).
    bodyList.forEach(function (o) {
      var b = o.b;
      ctx.globalAlpha = o.aa.alt < 0 ? 0.35 : 1;
      if (b.key === "moon") drawMoonGlyph(o.p.x, o.p.y, 11, b.pos.phaseAngle);
      else {
        ctx.fillStyle = b.color;
        ctx.shadowColor = b.color; ctx.shadowBlur = b.key === "sun" ? 26 : 12;
        ctx.beginPath(); ctx.arc(o.p.x, o.p.y, b.r, 0, 7); ctx.fill();
        ctx.shadowBlur = 0;
        if (b.key === "saturn") {
          ctx.strokeStyle = "rgba(232,217,174,.8)"; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.ellipse(o.p.x, o.p.y, 10, 3.4, -0.35, 0, 7); ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      drawn.push({ x: o.p.x, y: o.p.y, name: b.name,
        kind: b.key === "sun" || b.key === "moon" ? "" : t("planet"),
        key: b.key, ra: b.pos.ra, dec: b.pos.dec });
    });
    ctx.textAlign = "left";
    labelDraw.forEach(function (lb) {
      ctx.font = lb.font; ctx.fillStyle = lb.color;
      ctx.fillText(lb.text, lb.x, lb.y);
    });
    $("chartInfo").textContent = fmtDateTime(date) + " · " + (state.live ? t("live_now") : t("anchored")) +
      " · " + placeNameLabel();
  }
  function drawMoonGlyph(x, y, r, phaseAngle) {
    ctx.save();
    if (state.lat < 0) { ctx.translate(x, 0); ctx.scale(-1, 1); ctx.translate(-x, 0); }
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.clip();
    ctx.fillStyle = "#3a3f4d"; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    var k = Math.cos(phaseAngle * Math.PI / 180);
    ctx.fillStyle = "#e8e4da";
    ctx.beginPath();
    if (phaseAngle <= 180) { // crescente: luz à direita (hemisfério norte); espelha no sul
      ctx.arc(x, y, r, -Math.PI / 2, Math.PI / 2, false);
      ctx.ellipse(x, y, Math.abs(k) * r, r, 0, Math.PI / 2, -Math.PI / 2, k > 0);
    } else {
      ctx.arc(x, y, r, Math.PI / 2, Math.PI * 1.5, false);
      ctx.ellipse(x, y, Math.abs(k) * r, r, 0, -Math.PI / 2, Math.PI / 2, k > 0);
    }
    ctx.fill(); ctx.restore();
  }
  var drag = null, moved = 0, pointers = {};
  function canvasPoint(e) {
    var rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }
  canvas.addEventListener("pointerdown", function (e) {
    canvas.setPointerCapture(e.pointerId);
    var p = canvasPoint(e);
    pointers[e.pointerId] = p;
    if (Object.keys(pointers).length === 1) {
      drag = { anchor: unproject(p.x, p.y, canvas.clientWidth, canvas.clientHeight) };
      moved = 0;
    } else drag = null;
  });
  canvas.addEventListener("pointermove", function (e) {
    if (!pointers[e.pointerId]) return;
    var p = canvasPoint(e), prev = pointers[e.pointerId];
    pointers[e.pointerId] = p;
    var ids = Object.keys(pointers);
    if (ids.length === 2) {
      // Pinça: aproxima/afasta mantendo o ponto médio ancorado.
      var a = pointers[ids[0]], b = pointers[ids[1]];
      var other = ids[0] == e.pointerId ? b : a;
      var dNow = Math.hypot(a.x - b.x, a.y - b.y);
      var dPrev = Math.hypot(prev.x - other.x, prev.y - other.y);
      var mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      if (dPrev > 0 && dNow > 0) {
        var anchor = unproject(mid.x, mid.y, canvas.clientWidth, canvas.clientHeight);
        state.fov = Math.max(22, Math.min(165, state.fov * dPrev / dNow));
        anchorTo(mid.x, mid.y, anchor);
        moved += 10;
        drawSky();
      }
      return;
    }
    if (!drag) return;
    moved += Math.abs(p.x - prev.x) + Math.abs(p.y - prev.y);
    anchorTo(p.x, p.y, drag.anchor);
    drawSky();
  });
  function endPointer(e) {
    var wasDrag = drag, p = canvasPoint(e);
    delete pointers[e.pointerId];
    if (Object.keys(pointers).length === 0) drag = null;
    if (!wasDrag || moved > 6) return;
    var best = null, bd = 28;
    drawn.forEach(function (o) {
      var d = Math.hypot(o.x - p.x, o.y - p.y);
      if (d < bd) { bd = d; best = o; }
    });
    if (best) openFicha(best);
  }
  canvas.addEventListener("pointerup", endPointer);
  canvas.addEventListener("pointercancel", function (e) {
    delete pointers[e.pointerId]; drag = null;
  });
  canvas.addEventListener("wheel", function (e) {
    e.preventDefault();
    var p = canvasPoint(e);
    var anchor = unproject(p.x, p.y, canvas.clientWidth, canvas.clientHeight);
    var factor = Math.exp(Math.max(-240, Math.min(240, e.deltaY)) * 0.0016);
    state.fov = Math.max(22, Math.min(165, state.fov * factor));
    anchorTo(p.x, p.y, anchor);
    drawSky();
  }, { passive: false });
  canvas.addEventListener("dblclick", function (e) {
    var p = canvasPoint(e);
    var target = unproject(p.x, p.y, canvas.clientWidth, canvas.clientHeight);
    state.centerAlt = target.alt; state.centerAz = target.az; clampCenter();
    drawSky();
  });
  canvas.addEventListener("keydown", function (e) {
    var step = Math.max(2, state.fov / 9);
    if (e.key === "ArrowLeft") state.centerAz -= step;
    else if (e.key === "ArrowRight") state.centerAz += step;
    else if (e.key === "ArrowUp") state.centerAlt += step;
    else if (e.key === "ArrowDown") state.centerAlt -= step;
    else if (e.key === "+" || e.key === "=") state.fov = Math.max(22, state.fov * 0.82);
    else if (e.key === "-") state.fov = Math.min(165, state.fov * 1.22);
    else if (e.key === "0") resetView();
    else return;
    clampCenter();
    e.preventDefault(); drawSky();
  });
  function resetView() {
    state.centerAlt = 34;
    state.centerAz = state.lat < 0 ? 0 : 180;
    state.fov = 64;
  }

  var lastFicha = null;
  function openFicha(o) {
    lastFicha = o;
    var aa = A.altAz(o.ra, o.dec, state.when, state.lat, state.lon);
    var rows = "";
    function row(k, v) { rows += "<dt>" + esc(k) + "</dt><dd>" + esc(v) + "</dd>"; }
    var sub = o.kind || "";
    if (o.extra) row(t("constellation"), o.extra);
    if (o.star) {
      var st = o.star;
      if (st.distanceLy != null) row(t("distance_ly"), num(st.distanceLy, st.distanceLy < 100 ? 1 : 0) + " " + t("light_years"));
      if (st.spectralType) row(t("spectral"), st.spectralType);
      if (st.tempK != null) row(t("temperature"), Math.round(st.tempK).toLocaleString(locale()) + " K");
      if (st.radiusSolar != null) row(t("radius_solar"), num(st.radiusSolar, st.radiusSolar < 10 ? 2 : 0));
      if (st.luminositySolar != null) row(t("luminosity_solar"), Math.round(st.luminositySolar).toLocaleString(locale()));
      if (st.planets && st.planets.length) row(t("confirmed_planets"), st.planets.join(", "));
    }
    if (o.messier) {
      var m = o.messier;
      if (m.kind) row(t("deep_sky"), t(String(m.kind).toLowerCase()) !== String(m.kind).toLowerCase()
        ? t(String(m.kind).toLowerCase()) : (m.typeLabel || m.kind));
      if (m.ngc) row("NGC/IC", m.ngc);
      if (m.sizeArcmin != null) row(t("apparent_size"),
        num(m.sizeArcmin, m.sizeArcmin < 10 ? 1 : 0) + "′");
      if (m.constellation) row(t("constellation"), conName(m.constellation));
      if (m.mag != null) row(t("magnitude"), num(m.mag, 1));
      if (m.distanceLy != null) row(t("distance_ly"), Math.round(m.distanceLy).toLocaleString(locale()) + " " + t("light_years"));
      if (m.equipment) row(t("equipment"), t({ naked_eye: "naked_eye", NAKED_EYE: "naked_eye",
        binoculars: "binoculars", BINOCULARS: "binoculars", telescope: "telescope_eq",
        TELESCOPE: "telescope_eq", camera: "camera_eq", CAMERA: "camera_eq" }[m.equipment] || "binoculars"));
    }
    if (o.exotic) {
      var ex = o.exotic;
      if (ex.constellation) row(t("constellation"), conName(ex.constellation));
      if (ex.massSolar != null) row(t("mass_solar"), Math.round(ex.massSolar).toLocaleString(locale()));
      if (ex.distanceLy != null) row(t("distance_ly"), Math.round(ex.distanceLy).toLocaleString(locale()) + " " + t("light_years"));
      if (ex.mag != null || ex.magnitude != null) row(t("magnitude"), num(ex.mag != null ? ex.mag : ex.magnitude, 1));
      if (ex.redshift != null) row(t("redshift"), num(ex.redshift, 3));
      if (ex.distanceGly != null) row(t("distance_ly"), num(ex.distanceGly, 2) + " ×10⁹ " + t("light_years"));
    }
    if (!o.noCenter) {
    row(t("altitude"), num(aa.alt, 1) + "° · " + (aa.alt >= 0 ? t("above") : t("below")));
    row(t("azimuth"), num(aa.az, 1) + "°");
    row("RA", num(o.ra / 15, 2) + " h"); row("Dec", num(o.dec, 1) + "°");
    }
    if (!o.key && !o.noCenter) {
      var rsFixed = A.riseSet(function () { return { ra: o.ra, dec: o.dec }; },
        dayStart(state.when), state.lat, state.lon, 0);
      row(t("rise"), fmtTime(rsFixed.rise));
      row(t("transit"), fmtTime(rsFixed.transit) + " · " + num(rsFixed.maxAlt, 0) + "°");
      row(t("set"), fmtTime(rsFixed.set));
    }
    if (o.key) {
      var rs = A.riseSet(posFn(o.key), dayStart(state.when), state.lat, state.lon,
        o.key === "moon" ? 0.125 : -0.583);
      row(t("rise"), fmtTime(rs.rise)); row(t("transit"), fmtTime(rs.transit)); row(t("set"), fmtTime(rs.set));
      var pos = posFn(o.key)(state.when);
      if (o.key === "moon") {
        row(t("phase"), phaseName(pos.phaseAngle));
        row(t("age"), num(moonAgeDays(state.when), 1) + " " + t("days"));
        row(t("illumination"), num(pos.illum * 100, 0) + "%");
        row(t("distance"), Math.round(pos.distKm).toLocaleString(locale()) + " km");
      } else if (pos.distAu) {
        row(t("distance"), num(pos.distAu, 3) + " " + t("au"));
        if (pos.elong != null && o.key !== "sun") row(t("elongation"), num(pos.elong, 0) + "°");
        if (o.key !== "sun") row(t("magnitude"), num(A.planetMagnitude(o.key, state.when), 1));
      }
    }
    $("fichaTitle").textContent = o.name;
    $("fichaBody").innerHTML = (sub ? '<div class="sub ficha-sub">' + esc(sub) + "</div>" : "") +
      (rows ? "<dl>" + rows + "</dl>" : "") +
      (o.history ? '<p class="ficha-historia">' + esc(o.history) + "</p>" : "") +
      '<p><button type="button" id="fichaLog">' + esc(t("log_add")) + "</button></p>";
    $("ficha").hidden = false;
    var lb = $("fichaLog");
    if (lb) lb.addEventListener("click", function () {
      try { localStorage.setItem("aetheria-log-prefill", o.name); } catch (e) {}
      showView("ferramentas");
      if (window.AETHERIA_TOOLS) window.AETHERIA_TOOLS.render("diario");
    });
  }
  $("fichaClose").addEventListener("click", function () { $("ficha").hidden = true; });

  /* ---------- Busca de objetos ---------- */
  var CYR = {а:"a",б:"b",в:"v",г:"g",д:"d",е:"e",ё:"e",ж:"zh",з:"z",и:"i",й:"i",к:"k",л:"l",м:"m",н:"n",о:"o",п:"p",р:"r",с:"s",т:"t",у:"u",ф:"f",х:"h",ц:"ts",ч:"ch",ш:"sh",щ:"shch",ъ:"",ы:"y",ь:"",э:"e",ю:"yu",я:"ya",і:"i",ї:"i",є:"e",ґ:"g"};
  var norm = function (s) {
    return String(s == null ? "" : s).toLowerCase()
      .replace(/[а-яёіїєґ]/g, function (c) { return CYR[c] || c; })
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/ß/g, "ss").replace(/æ/g, "ae").replace(/œ/g, "oe").replace(/ø/g, "o");
  };
  /* Nomes russos das estrelas brilhantes (busca em cirílico) e das
     chuvas (nome mostrado em russo/inglês, busca em qualquer idioma). */
  var STAR_RU = { Sirius:"Сириус", Canopus:"Канопус", "Rigil Kentaurus":"Ригель Кентавра Толиман", Arcturus:"Арктур", Vega:"Вега", Capella:"Капелла", Rigel:"Ригель", Procyon:"Процион", Achernar:"Ахернар", Betelgeuse:"Бетельгейзе", Hadar:"Хадар Агена", Acrux:"Акрукс", Altair:"Альтаир", Aldebaran:"Альдебаран", Antares:"Антарес", Spica:"Спика", Pollux:"Поллукс", Fomalhaut:"Фомальгаут", Deneb:"Денеб", Mimosa:"Мимоза Бекрукс", Regulus:"Регул", Adhara:"Адхара", Castor:"Кастор", Shaula:"Шаула", Gacrux:"Гакрукс", Bellatrix:"Беллатрикс", Elnath:"Эльнат", Alnilam:"Альнилам", Alnitak:"Альнитак", Alioth:"Алиот", Dubhe:"Дубхе", Wezen:"Везен", Alkaid:"Бенетнаш Алькаид", Sargas:"Саргас", Alhena:"Альхена", Mirzam:"Мирзам", Polaris:"Полярная звезда", Hamal:"Хамаль", Nunki:"Нунки", Menkent:"Менкент", Alpheratz:"Альферац", Mirach:"Мирах", Kochab:"Кохаб", Algieba:"Альгиеба", Saiph:"Саиф", Denebola:"Денебола", Almach:"Аламак", Mintaka:"Минтака", Mizar:"Мицар", Sadr:"Садр", Schedar:"Шедар", Caph:"Каф", Dschubba:"Джубба", Merak:"Мерак", Scheat:"Шеат", Phecda:"Фекда", Megrez:"Мегрец", Aludra:"Алудра", Markab:"Маркаб", Zosma:"Зосма", Ruchbah:"Рукба", Lesath:"Лесат", Tarazed:"Таразед", Porrima:"Поррима", Albireo:"Альбирео", Sulafat:"Сулафат", Segin:"Сегин", Sheliak:"Шелиак", Wasat:"Васат", Ain:"Аин", Zavijava:"Завиджава", Alshain:"Альшаин" };
  var SHOWER_NAMES = {
    en: { QUA:"Quadrantids", GUM:"Gamma Ursae Minorids", ACE:"Alpha Centaurids", LYR:"Lyrids", PPU:"Pi Puppids", ETA:"Eta Aquariids", ELY:"Eta Lyrids", JBO:"June Bootids", JPE:"July Pegasids", GDR:"July Gamma Draconids", SDA:"Southern Delta Aquariids", CAP:"Alpha Capricornids", ERI:"Eta Eridanids", PER:"Perseids", KCG:"Kappa Cygnids", AUR:"Aurigids", SPE:"September Epsilon Perseids", SLY:"September Lyncids", OCT:"October Camelopardalids", DRA:"Draconids", EGE:"Epsilon Geminids", ORI:"Orionids", LMI:"Leonis Minorids", STA:"Southern Taurids", NTA:"Northern Taurids", LEO:"Leonids", AMO:"Alpha Monocerotids", NOO:"November Orionids", PHO:"Phoenicids", PUP:"Puppid-Velids", MON:"Monocerotids", HYD:"Sigma Hydrids", GEM:"Geminids", URS:"Ursids", COM:"Coma Berenicids" },
    ru: { QUA:"Квадрантиды", GUM:"Гамма-Урса-Минориды", ACE:"Альфа-Центавриды", LYR:"Лириды", PPU:"Пи-Пуппиды", ETA:"Эта-Аквариды", ELY:"Эта-Лириды", JBO:"Июньские Боотиды", JPE:"Июльские Пегасиды", GDR:"Июльские Гамма-Дракониды", SDA:"Южные Дельта-Аквариды", CAP:"Альфа-Каприкорниды", ERI:"Эта-Эриданиды", PER:"Персеиды", KCG:"Каппа-Цигниды", AUR:"Ауригиды", SPE:"Сентябрьские Эпсилон-Персеиды", SLY:"Сентябрьские Линциды", OCT:"Октябрьские Камелопардалиды", DRA:"Дракониды", EGE:"Эпсилон-Геминиды", ORI:"Ориониды", LMI:"Леонис-Минориды", STA:"Южные Тауриды", NTA:"Северные Тауриды", LEO:"Леониды", AMO:"Альфа-Моноцеротиды", NOO:"Ноябрьские Ориониды", PHO:"Фенициды", PUP:"Пуппиды-Велиды", MON:"Моноцеротиды", HYD:"Сигма-Гидриды", GEM:"Геминиды", URS:"Урсиды", COM:"Кома-Беренициды" }
  };
  function showerName(sh) {
    if (lang === "pt") return sh.name;
    var m = SHOWER_NAMES[lang];
    return (m && m[sh.code]) || SHOWER_NAMES.en[sh.code] || sh.name;
  }
  function showerAliases(sh) {
    return [sh.name, SHOWER_NAMES.en[sh.code] || "", SHOWER_NAMES.ru[sh.code] || ""].join(" ");
  }
  $("search").addEventListener("input", function () {
    var q = norm(this.value.trim()), box = $("searchResults");
    if (q.length < 2) { box.innerHTML = ""; this.setAttribute("aria-expanded", "false"); return; }
    var hits = [];
    bodiesAt(state.when).forEach(function (b) {
      var aliases = Object.keys(I18N).map(function (l) { return I18N[l][b.key]; }).join(" ");
      if (norm(b.name + " " + aliases).indexOf(q) >= 0) hits.push({ name: b.name, kind: b.key === "sun" || b.key === "moon" ? "" : t("planet"),
        key: b.key, ra: b.pos.ra, dec: b.pos.dec });
    });
    STARS.forEach(function (s) {
      if (norm(s.name + " " + (STAR_RU[s.name] || "")).indexOf(q) >= 0 || norm(conAliases(s.constellation)).indexOf(q) >= 0)
        hits.push({ name: s.name, kind: t("star"), ra: s.ra, dec: s.dec, star: s,
          extra: conName(s.constellation) + " · mag " + num(s.mag, 2) });
    });
    MESSIER.forEach(function (m) {
      var label = m.designation + (localName(m.namePt, m.nameEn || m.name) ? " · " + localName(m.namePt, m.nameEn || m.name) : "");
      if (norm(label).indexOf(q) >= 0 || norm(conAliases(m.constellation)).indexOf(q) >= 0)
        hits.push({ name: label, kind: t("deep_sky"), ra: m.ra, dec: m.dec, messier: m });
    });
    CONSTELLATIONS.forEach(function (c) {
      var label = conName(c.name);
      if (label && norm(label + " " + conAliases(c.name)).indexOf(q) >= 0 && c.ra != null)
        hits.push({ name: label, kind: t("constellation"), ra: c.ra, dec: c.dec });
    });
    BLACKHOLES.concat(QUASARS).forEach(function (b) {
      if (norm(b.name).indexOf(q) >= 0)
        hits.push({ name: b.name, kind: b.massSolar != null ? t("black_hole") : t("quasar"),
          ra: b.ra, dec: b.dec, exotic: b });
    });
    SHOWERS.forEach(function (sh) {
      var label = showerName(sh);
      if (label && norm(label + " " + showerAliases(sh)).indexOf(q) >= 0 && sh.ra != null)
        hits.push({ name: label, kind: t("shower"), ra: sh.ra, dec: sh.dec,
          history: (sh.peakMonth ? t("shower_peak") + " " + sh.peakDay + "/" + sh.peakMonth : "") +
            (sh.zhr ? " · ~" + sh.zhr + " " + t("per_hour") : "") });
    });
    FIGURES.forEach(function (f) {
      var tr = catText("figures", f.id);
      if (norm(f.name + " " + (f.aliases || []).join(" ") + " " + catAliases("figures", f.id)).indexOf(q) >= 0)
        hits.push({ name: (tr && tr.name) || f.name, kind: t("figure"), ra: 0, dec: 0, noCenter: true,
          history: [f.dates || f.years, (tr && tr.bio) || f.bio || (tr && tr.summary) || f.summary || ""].filter(Boolean).join("\n\n") });
    });
    HISTORIC.forEach(function (f) {
      var tr = catText("historic", f.id);
      var label = (tr && tr.name) || f.namePt || f.name;
      if (label && norm(label + " " + f.name + " " + (f.aliases || []).join(" ") + " " +
          catAliases("historic", f.id)).indexOf(q) >= 0)
        hits.push({ name: label, kind: t("historic"), ra: 0, dec: 0, noCenter: true,
          history: [f.years, (tr && tr.history) || f.history || (tr && tr.summary) || f.summary || ""].filter(Boolean).join("\n\n") });
    });
    DATA.studies.forEach(function (st) {
      var tx = studyText(st);
      var allTitles = Object.keys(STUDIES_I18N[st.id] || {}).map(function (l) {
        return STUDIES_I18N[st.id][l].title || ""; }).join(" ");
      if (norm(st.title + " " + tx.title + " " + allTitles + " " + st.keywords +
          " " + (tx.summary || "") + " " + (tx.body || "")).indexOf(q) >= 0)
        hits.push({ name: tx.title, kind: t("study_entry"), ra: 0, dec: 0, studyId: st.id });
    });
    hits.sort(function (x, y) {
      function rank(o) { var n = norm(o.name);
        return n === q ? 0 : n.indexOf(q) === 0 ? 1 : 2; }
      return rank(x) - rank(y);
    });
    box.innerHTML = hits.slice(0, 12).map(function (o, i) {
      return '<button type="button" role="option" data-i="' + i + '"><span>' + esc(o.name) +
        "</span><small>" + esc(o.kind || o.extra || "") + "</small></button>";
    }).join("");
    this.setAttribute("aria-expanded", hits.length ? "true" : "false");
    Array.prototype.forEach.call(box.querySelectorAll("button"), function (btn) {
      btn.addEventListener("click", function () {
        var o = hits[+btn.dataset.i];
        box.innerHTML = "";
        if (o.studyId) { showView("estudos"); openStudy(o.studyId); return; }
        if (o.noCenter) { openFicha(o); return; }
        var aa = A.altAz(o.ra, o.dec, state.when, state.lat, state.lon);
        state.centerAlt = Math.max(2, Math.min(88, aa.alt)); state.centerAz = aa.az;
        state.fov = Math.min(state.fov, 80);
        $("search").value = o.name;
        showView("carta"); drawSky(); openFicha(o);
      });
    });
  });
  $("searchForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var first = $("searchResults").querySelector ?
      $("searchResults").querySelector("button") : null;
    if (first) first.click();
  });
  $("search").addEventListener("keydown", function (e) {
    if (e.key !== "ArrowDown") return;
    var first = $("searchResults").querySelector ?
      $("searchResults").querySelector("button") : null;
    if (first) { e.preventDefault(); first.focus(); }
  });

  /* ---------- Cartões: corpos, esta noite, roteiro ---------- */
  function card(title, sub, rows, extraHtml) {
    return '<article class="cartao"><p class="cartao-titulo">' + esc(title) + '</p><div class="sub">' + esc(sub) + "</div>" +
      (extraHtml || "") + "<dl>" + rows.map(function (r) {
        return "<dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd>"; }).join("") + "</dl></article>";
  }
  function renderBodies() {
    var date = state.when, ds = dayStart(date);
    $("bodies").innerHTML = bodiesAt(date).map(function (b) {
      var aa = A.altAz(b.pos.ra, b.pos.dec, date, state.lat, state.lon);
      var rs = A.riseSet(posFn(b.key), ds, state.lat, state.lon, b.key === "moon" ? 0.125 : -0.583);
      var rows = [[t("altitude"), num(aa.alt, 1) + "°"], [t("azimuth"), num(aa.az, 0) + "°"]];
      [[t("rise"), rs.rise, ""], [t("transit"), rs.transit, " · " + num(rs.maxAlt, 0) + "°"],
       [t("set"), rs.set, ""]].sort(function (x, y) {
          return (x[1] ? x[1].getTime() : Infinity) - (y[1] ? y[1].getTime() : Infinity);
        }).forEach(function (r) { rows.push([r[0], fmtTime(r[1]) + r[2]]); });
      var extra = "";
      if (b.key === "moon") {
        rows.unshift([t("phase"), phaseName(b.pos.phaseAngle)],
          [t("illumination"), num(b.pos.illum * 100, 0) + "%"],
          [t("age"), num(moonAgeDays(date), 1) + " " + t("days")],
          [t("distance"), Math.round(b.pos.distKm).toLocaleString(locale()) + " km"]);
        extra = '<canvas class="lua-desenho" width="120" height="120" aria-hidden="true"></canvas>';
      } else if (b.key === "sun") {
        rows.unshift([t("distance"), num(b.pos.distAu, 3) + " " + t("au")],
          [t("magnitude"), num(-26.74, 1)],
          [t("apparent_size"), num(2 * Math.atan(696000 / (b.pos.distAu * 149597870.7)) * 3437.75, 0) + "′"]);
      } else {
        rows.unshift([t("distance"), num(b.pos.distAu, 2) + " " + t("au")],
          [t("elongation"), num(b.pos.elong, 0) + "°"],
          [t("magnitude"), num(A.planetMagnitude(b.key, date), 1)]);
      }
      return card(b.name, aa.alt >= 0 ? t("above") : t("below"), rows, extra);
    }).join("");
    var mc = document.querySelector(".lua-desenho");
    if (mc) {
      var saveCtx = ctx; ctx = mc.getContext("2d");
      drawMoonGlyph(60, 60, 52, A.moon(date).phaseAngle); ctx = saveCtx;
    }
  }
  function sunAltAt(time) {
    var s = A.sun(new Date(time));
    return A.altAz(s.ra, s.dec, new Date(time), state.lat, state.lon).alt;
  }
  function crossing(from, to, target, falling) {
    var step = 10 * 60000, prevT = from, prev = sunAltAt(from) - target;
    for (var tt = from + step; tt <= to; tt += step) {
      var v = sunAltAt(tt) - target;
      if (falling ? (prev > 0 && v <= 0) : (prev < 0 && v >= 0)) {
        var lo = prevT, hi = tt;
        for (var i = 0; i < 24; i++) {
          var mid = (lo + hi) / 2, mv = sunAltAt(mid) - target;
          if (falling ? mv > 0 : mv < 0) lo = mid; else hi = mid;
        }
        return new Date((lo + hi) / 2);
      }
      prevT = tt; prev = v;
    }
    return null;
  }
  function renderTonight() {
    var base = state.when.getHours() < 12 ?
      new Date(state.when.getTime() - 86400000) : state.when;
    var noon = dayStart(base).getTime() + 12 * 3600000;
    var sunset = crossing(noon, noon + 14 * 3600000, -0.583, true);
    var darkStart = crossing(noon, noon + 16 * 3600000, -18, true);
    var darkEnd = darkStart ? crossing(darkStart.getTime(), darkStart.getTime() + 16 * 3600000, -18, false) : null;
    var sunrise = darkEnd ? crossing(darkEnd.getTime() - 3 * 3600000, darkEnd.getTime() + 6 * 3600000, -0.583, false) : null;
    var moon = A.moon(state.when);
    $("tonight").innerHTML =
      card(t("sunset"), fmtDateTime(sunset || state.when), [[t("sunset"), fmtTime(sunset)], [t("sunrise"), fmtTime(sunrise)]]) +
      card(t("tonight_dark"), "", [[t("start_word"), fmtTime(darkStart)], [t("end_word"), fmtTime(darkEnd)]]) +
      card(t("moon"), phaseName(moon.phaseAngle), [[t("moon_illum"), num(moon.illum * 100, 0) + "%"],
        [t("age"), num(moonAgeDays(state.when), 1) + " " + t("days")]]) +
      (function () {
        var tw = A.twilights(dayStart(base), state.lat, state.lon);
        return card(t("twilight_civil") + " / " + t("twilight_nautical"), "",
          [[t("twilight_civil"), fmtTime(tw.civil.dusk) + " → " + fmtTime(tw.civil.dawn)],
           [t("twilight_nautical"), fmtTime(tw.nautical.dusk) + " → " + fmtTime(tw.nautical.dawn)]]);
      })() +
      SHOWERS.filter(function (sh) {
        if (!sh.peakMonth || sh.visibility === "none") return false;
        return [-1, 0, 1].some(function (dy) {
          return Math.abs(showerPeak(sh, state.when.getFullYear() + dy) - state.when) < 4 * 86400000;
        });
      }).map(function (sh) {
        return card(showerName(sh), t("shower"),
          [[t("shower_peak"), (function () { var p = showerPeak(sh, state.when.getFullYear());
              return p.getDate() + "/" + (p.getMonth() + 1); })()],
           [t("per_hour"), sh.zhr ? "~" + sh.zhr : "—"]]);
      }).join("");
    // Roteiro: culminações dentro da noite (pôr → nascer), planetas + Lua + estrelas brilhantes
    var from = (darkStart || sunset) ? (darkStart || sunset).getTime() : noon,
        to = (darkEnd || sunrise) ? (darkEnd || sunrise).getTime() : noon + 12 * 3600000;
    var items = [];
    bodiesAt(state.when).forEach(function (b) {
      if (b.key === "sun") return;
      [dayStart(new Date(from)), dayStart(new Date(to))].forEach(function (ds) {
        var rs = A.riseSet(posFn(b.key), ds, state.lat, state.lon, b.key === "moon" ? 0.125 : -0.583);
        if (rs.transit && rs.transit.getTime() >= from && rs.transit.getTime() <= to && rs.maxAlt > 5)
          items.push({ name: b.name, when: rs.transit, maxAlt: rs.maxAlt, ra: b.pos.ra, dec: b.pos.dec, note: b.key === "moon" ? phaseName(moon.phaseAngle) : t("planet") });
      });
    });
    STARS.filter(function (s) { return s.mag < 1.2; }).forEach(function (s) {
      var fn = function () { return { ra: s.ra, dec: s.dec }; };
      [dayStart(new Date(from)), dayStart(new Date(to))].forEach(function (ds) {
        var rs = A.riseSet(fn, ds, state.lat, state.lon, 0);
        if (rs.transit && rs.transit.getTime() >= from && rs.transit.getTime() <= to && rs.maxAlt > 15)
          items.push({ name: s.name, when: rs.transit, maxAlt: rs.maxAlt, ra: s.ra, dec: s.dec, note: conName(s.constellation) + " · mag " + num(s.mag, 1) });
      });
    });
    MESSIER.filter(function (m) { return m.mag != null && m.mag < 7; }).forEach(function (m) {
      var fn = function () { return { ra: m.ra, dec: m.dec }; };
      [dayStart(new Date(from)), dayStart(new Date(to))].forEach(function (ds) {
        var rs = A.riseSet(fn, ds, state.lat, state.lon, 0);
        if (rs.transit && rs.transit.getTime() >= from && rs.transit.getTime() <= to && rs.maxAlt > 20)
          items.push({ name: m.designation + (localName(m.namePt, m.nameEn || m.name) ? " · " + localName(m.namePt, m.nameEn || m.name) : ""),
            when: rs.transit, maxAlt: rs.maxAlt, ra: m.ra, dec: m.dec, note: t("deep_sky") + " · mag " + num(m.mag, 1) });
      });
    });
    var seen = {};
    items = items.filter(function (i) {
      var k = i.name + Math.round(i.when.getTime() / 600000);
      if (seen[k]) return false; seen[k] = 1; return true;
    }).sort(function (a, b) { return a.when - b.when; }).slice(0, 32);
    window.__aetheriaItinerary = items;
    $("itinerary").innerHTML = items.map(function (i) {
      return "<li><time>" + fmtTime(i.when) + "</time><strong>" + esc(i.name) + "</strong> · " +
        t("max_alt") + " " + num(i.maxAlt, 0) + "°<small>" + esc(i.note) + "</small></li>";
    }).join("") || '<li class="nota">—</li>';
  }

  /* ---------- Eventos e eclipses ---------- */
  var conjCache = { key: "", list: [] };
  function conjunctions(now) {
    var key = lang + "|" + Math.floor(now.getTime() / 3600000);
    if (conjCache.key === key) return conjCache.list;
    var out = [], keys = ["moon"].concat(PLANET_KEYS);
    for (var i = 0; i < keys.length; i++) for (var j = i + 1; j < keys.length; j++) {
      var stepH = keys[i] === "moon" ? 3 : 12, prev = null, prevT = null, rising = 0;
      for (var h = 0; h <= 150 * 24; h += stepH) {
        var tt = new Date(now.getTime() + h * 3600000);
        var p1 = posFn(keys[i])(tt), p2 = posFn(keys[j])(tt);
        var sep = A.separation(p1.ra, p1.dec, p2.ra, p2.dec);
        if (prev != null && sep > prev) {
          rising++;
          if (rising === 1 && prev < 3.5 && prevT > now) {
            var lo = prevT.getTime() - stepH * 3600000, hi = prevT.getTime() + stepH * 3600000;
            var sepAt = function (tt) { var d = new Date(tt);
              var u = posFn(keys[i])(d), v = posFn(keys[j])(d);
              return A.separation(u.ra, u.dec, v.ra, v.dec); };
            for (var k = 0; k < 36; k++) {
              var m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3;
              if (sepAt(m1) < sepAt(m2)) hi = m2; else lo = m1;
            }
            var whenMin = new Date((lo + hi) / 2), sepMin = sepAt(whenMin.getTime());
            if (sepMin < 3 && whenMin > now)
              out.push({ when: whenMin, what: t("conjunction") + ": " + t(keys[i]) + " · " + t(keys[j]),
                note: num(sepMin, 1) + "°" });
          }
        } else rising = 0;
        prev = sep; prevT = tt;
      }
    }
    out.sort(function (x, y) { return x.when - y.when; });
    conjCache = { key: key, list: out.slice(0, 6) };
    return conjCache.list;
  }
  function showerPeak(sh, year) {
    var ov = sh.peakOverrides && sh.peakOverrides[String(year)];
    return new Date(year, (ov ? ov.month : sh.peakMonth) - 1, ov ? ov.day : (sh.peakDay || 1), 12);
  }
  function renderEvents() {
    var now = state.when, ev = [];
    [[0, "new_moon"], [90, "first_quarter"], [180, "full_moon"], [270, "last_quarter"]].forEach(function (p) {
      var d = A.nextMoonPhase(now, p[0]);
      if (d) ev.push({ when: d, what: t(p[1]) });
      if (d) { var d2 = A.nextMoonPhase(new Date(d.getTime() + 86400000), p[0]);
        if (d2) ev.push({ when: d2, what: t(p[1]) }); }
    });
    [[0, "equinox_mar"], [90, "solstice_jun"], [180, "equinox_sep"], [270, "solstice_dec"]].forEach(function (p) {
      var d = A.nextSeason(now, p[0]);
      if (d) ev.push({ when: d, what: t(p[1]) });
    });
    SHOWERS.forEach(function (sh) {
      if (!sh.peakMonth || sh.visibility === "none") return;
      for (var y = now.getFullYear(); y <= now.getFullYear() + 1; y++) {
        var peak = showerPeak(sh, y);
        if (peak.getTime() + 86400000 > now && peak - now < 200 * 86400000) {
          ev.push({ when: peak, what: showerName(sh) + " · " + t("shower_peak"),
            note: sh.zhr ? "~" + sh.zhr + " " + t("per_hour") : "" });
          break;
        }
      }
    });
    ev = ev.concat(conjunctions(now));
    ev.sort(function (a, b) { return a.when - b.when; });
    $("events").innerHTML = ev.slice(0, 12).map(function (e) {
      return '<div class="evento"><time>' + fmtDateTime(e.when) + '</time><span class="que">' + esc(e.what) + "</span>" +
        (e.note ? "<small>" + esc(e.note) + "</small>" : "") + "</div>";
    }).join("");
    var upcoming = DATA.eclipses.filter(function (e) {
      return new Date(e.date + "T" + e.timeTd + "Z").getTime() > now.getTime() - 86400000;
    }).sort(function (x, y) {
      return new Date(x.date + "T" + x.timeTd + "Z") - new Date(y.date + "T" + y.timeTd + "Z");
    }).slice(0, 10);
    $("eclipses").innerHTML = upcoming.map(function (e) {
      var when = new Date(new Date(e.date + "T" + e.timeTd + "Z").getTime() - 69000);
      return '<div class="evento"><time>' + fmtDateTime(when) + '</time><span class="que">' +
        esc(t("eclipse") + " " + t(e.kind).toLowerCase() + " " + t(e.type)) + "</span>" +
        (e.brazil ? '<span class="selo">' + esc(t("brazil")) + "</span>" : "") +
        "<small>" + esc((catText("eclipses", e.id) || {}).region || e.region) +
        (e.central ? " · " + esc((catText("eclipses", e.id) || {}).central || e.central) : "") +
        " · " + t("magnitude") + " " + num(e.magnitude, 3) +
        (e.duration ? " · " + t("duration") + " " + esc(e.duration) : "") + "</small></div>";
    }).join("");
  }

  /* Fotos de Estudos: imagem real remota (NASA/ESA-ESO/Wikimedia, só
     <img>, sem scripts nem rastreio) com a foto local embutida como
     reserva quando não há rede ou a URL falha. Crédito e licença
     mostrados por baixo de cada imagem. */
  var STUDY_PHOTOS = {"sim_eclipses": {"file": "photos/study_sim_eclipses.jpg", "credit": "NASA Armstrong Flight Research Center / NASA/Carla Thomas · Public domain", "remote": "https://images-assets.nasa.gov/image/AFRC2017-0233-009/AFRC2017-0233-009~medium.jpg", "remoteCredit": "NASA Armstrong Flight Research Center / NASA/Carla Thomas · Public domain"}, "sim_black_hole": {"file": "photos/study_sim_black_hole.jpg", "credit": "Event Horizon Telescope · CC BY 4.0", "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Black_hole_-_Messier_87_crop_max_res.jpg/1280px-Black_hole_-_Messier_87_crop_max_res.jpg", "remoteCredit": "Event Horizon Telescope · CC BY 4.0"}, "sim_milky_way": {"file": "photos/study_sim_milky_way.jpg", "credit": "ESO/S. Brunier · CC BY 4.0", "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/ESO_-_Milky_Way.jpg/1280px-ESO_-_Milky_Way.jpg", "remoteCredit": "ESO/S. Brunier · CC BY 4.0"}, "sim_pulsar": {"file": "photos/study_sim_pulsar.jpg", "credit": "X-ray: (Chandra) NASA/CXC/SAO, (IXPE) NASA/MSFC; Optical: NASA/ESA/STScI · Public domain", "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Crab_Nebula_composite_Chandra_25.jpg/1280px-Crab_Nebula_composite_Chandra_25.jpg", "remoteCredit": "NASA/CXC/SAO (Chandra) · Public domain"}, "sim_magnetosphere": {"file": "photos/study_sim_magnetosphere.jpg", "credit": "Joe Acaba, NASA · Public domain", "remote": "https://images-assets.nasa.gov/image/iss058e005282/iss058e005282~medium.jpg", "remoteCredit": "NASA/JSC · Public domain"}, "telescope": {"file": "photos/study_telescope.jpg", "credit": "Zde · CC BY-SA 4.0", "remote": "https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e002151/GSFC_20171208_Archive_e002151~medium.jpg", "remoteCredit": "NASA/GSFC (Hubble) · Public domain"}, "reflectors": {"file": "photos/study_reflectors.jpg", "credit": "NASA · Public domain", "remote": "https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e000422/GSFC_20171208_Archive_e000422~medium.jpg", "remoteCredit": "NASA/GSFC (Webb) · Public domain"}, "photography": {"file": "photos/study_photography.jpg", "credit": "John William Draper · Public domain", "remote": "https://upload.wikimedia.org/wikipedia/commons/3/34/John_W_Draper-The_first_Moon_Photograph_1840.jpg", "remoteCredit": "John William Draper · Public domain"}, "exoplanets": {"file": "photos/study_exoplanets.jpg", "credit": "NASA/Regina Mitchell-Ryall, Tom Farrar · Public domain", "remote": "https://images-assets.nasa.gov/image/PIA26601/PIA26601~medium.jpg", "remoteCredit": "NASA/JPL-Caltech · Public domain"}, "observatories": {"file": "photos/study_observatories.jpg", "credit": "ESO/J. Girard (djulik.com) · CC BY 4.0", "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Laser_Towards_Milky_Ways_Centre.jpg/1280px-Laser_Towards_Milky_Ways_Centre.jpg", "remoteCredit": "ESO/Yuri Beletsky · CC BY 4.0"}, "radio": {"file": "photos/study_radio.jpg", "credit": "ALMA (ESO/NAOJ/NRAO) · CC BY 4.0", "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/ALMA_Dwarfed_by_Mountain_Peaks.jpg/1280px-ALMA_Dwarfed_by_Mountain_Peaks.jpg", "remoteCredit": "ALMA (ESO/NAOJ/NRAO) · CC BY 4.0"}, "expansion": {"file": "photos/study_expansion.jpg", "credit": "NASA and the European Space Agency · Public domain", "remote": "https://images-assets.nasa.gov/image/PIA12110/PIA12110~medium.jpg", "remoteCredit": "NASA/ESA (Hubble) · Public domain"}};
  /* ---------- Estudos ---------- */
  var STUDIES_I18N = window.AETHERIA_STUDIES_I18N || {};
  function studyText(st) {
    var tr = STUDIES_I18N[st.id] && STUDIES_I18N[st.id][lang];
    return tr || st;
  }
  var CATEGORY_I18N = {
    en: { "Representações animadas": "Animated representations", "Simulações": "Simulations", "Instrumentos": "Instruments", "Métodos": "Methods",
      "Astrônomos": "Astronomers", "Missões": "Missions", "Observatórios": "Observatories",
      "Linha do tempo": "Timeline" },
    it: { "Representações animadas": "Rappresentazioni animate", "Simulações": "Simulazioni", "Instrumentos": "Strumenti", "Métodos": "Metodi",
      "Astrônomos": "Astronomi", "Missões": "Missioni", "Observatórios": "Osservatori",
      "Linha do tempo": "Linea del tempo" },
    ru: { "Representações animadas": "Анимированные представления", "Simulações": "Симуляции", "Instrumentos": "Инструменты", "Métodos": "Методы",
      "Astrônomos": "Астрономы", "Missões": "Миссии", "Observatórios": "Обсерватории",
      "Linha do tempo": "Хронология" },
    ca: { "Representações animadas": "Representacions animades", "Simulações": "Simulacions", "Instrumentos": "Instruments", "Métodos": "Mètodes",
      "Astrônomos": "Astrònoms", "Missões": "Missions", "Observatórios": "Observatoris",
      "Linha do tempo": "Línia del temps" },
    sco: { "Representações animadas": "Animatit representations", "Simulações": "Simulations", "Instrumentos": "Instruments", "Métodos": "Methods",
      "Astrônomos": "Astronomers", "Missões": "Missions", "Observatórios": "Observatories",
      "Linha do tempo": "Timeline" }
  };
  function catName(c) { return (CATEGORY_I18N[lang] && CATEGORY_I18N[lang][c]) || c; }
  function renderStudies() {
    var cats = [];
    DATA.studies.forEach(function (s) { if (cats.indexOf(s.category) < 0) cats.push(s.category); });
    $("studyCats").innerHTML = ['<button type="button" data-cat="" aria-pressed="' +
      (state.studyCat === "") + '">' + esc(t("all")) + "</button>"].concat(cats.map(function (c) {
        return '<button type="button" data-cat="' + esc(c) + '" aria-pressed="' +
          (state.studyCat === c) + '">' + esc(catName(c)) + "</button>";
      })).join("");
    Array.prototype.forEach.call($("studyCats").querySelectorAll("button"), function (b) {
      b.addEventListener("click", function () { state.studyCat = b.dataset.cat; renderStudies(); });
    });
    if (state.studyQuery || state.studyCat) {
      var det = $("studyDetail");
      if (det && !det.hidden && state._studyOpenFilter !== state.studyCat + "|" + state.studyQuery) {
        det.hidden = true;
        if (simAnim && window.cancelAnimationFrame) { cancelAnimationFrame(simAnim); simAnim = null; }
      }
    }
    state._studyOpenFilter = state.studyCat + "|" + state.studyQuery;
    var q = norm(state.studyQuery);
    var list = DATA.studies.filter(function (s) {
      if (state.studyCat && s.category !== state.studyCat) return false;
      var tx = studyText(s);
      if (q && norm(tx.title + " " + tx.summary + " " + tx.body + " " + s.title + " " + s.keywords).indexOf(q) < 0) return false;
      return true;
    });
    $("studies").innerHTML = list.map(function (s) {
      var tx = studyText(s);
      return '<button type="button" class="estudo" data-id="' + esc(s.id) + '">' +
        (s.years ? '<div class="anos">' + esc(s.years) + " · " + esc(catName(s.category)) + "</div>" :
          '<div class="anos">' + esc(catName(s.category)) + "</div>") +
        "<span class=\"estudo-titulo\">" + esc(tx.title) + "</span><p>" + esc(tx.summary) + "</p></button>";
    }).join("") || '<p class="nota">—</p>';
    Array.prototype.forEach.call($("studies").querySelectorAll(".estudo"), function (b) {
      b.addEventListener("click", function () { openStudy(b.dataset.id); });
    });
  }
  function openStudy(id) {
    var s = DATA.studies.filter(function (x) { return x.id === id; })[0];
    if (!s) return;
    var photo = STUDY_PHOTOS[s.id];
    var tx = studyText(s);
    var html = '<div class="anos">' + esc((s.years ? s.years + " · " : "") + catName(s.category)) + "</div>" +
      "<h3>" + esc(tx.title) + '</h3><p class="resumo">' + esc(tx.summary) + "</p>" +
      (photo ? '<figure class="verbete-foto"><img src="' + esc(photo.remote || photo.file) +
        '" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer"' +
        (photo.remote ? ' data-fallback="' + esc(photo.file) +
          '" data-credit-local="' + esc(t("photo_credit") + ": " + photo.credit) + '"' : "") + ">" +
        "<figcaption>" + esc(t("photo_credit") + ": " + (photo.remoteCredit || photo.credit)) +
        "</figcaption></figure>" : "") +
      "<p>" + esc(tx.body) + "</p>";
    if (tx.team) html += "<h4>" + esc(t("team")) + "</h4><p>" + esc(tx.team) + "</p>";
    if (tx.failures) html += "<h4>" + esc(t("failures")) + "</h4><p>" + esc(tx.failures) + "</p>";
    if (s.id.indexOf("sim_") === 0)
      html += '<div class="sim-wrap"><canvas id="studySim" width="860" height="300" role="img" aria-label="' +
        esc(tx.title) + '"></canvas><div class="sim-bar">' +
        '<button type="button" id="simPause">' + esc(t("sim_pause")) + "</button>" +
        '<span class="nota">' + esc(tx.title) + "</span></div></div>";
    var box = $("studyDetail");
    state.openStudyId = id;
    box.innerHTML = html; box.hidden = false;
    var img = box.querySelector ? box.querySelector("img[data-fallback]") : null;
    if (img) img.addEventListener("error", function () {
      if (img.dataset.fallback) {
        img.src = img.dataset.fallback; img.dataset.fallback = "";
        var cap = box.querySelector ? box.querySelector("figcaption") : null;
        if (cap && img.dataset.creditLocal) cap.textContent = img.dataset.creditLocal;
      }
    });
    var sim = document.getElementById("studySim");
    if (sim) animateStudySim(sim, s.id);
    else if (simAnim && window.cancelAnimationFrame) {
      cancelAnimationFrame(simAnim); simAnim = null; state.openSimId = null;
    }
    var reduced = window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    box.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }
  $("studySearch").addEventListener("input", function () {
    state.studyQuery = this.value.trim(); renderStudies();
  });
  $("studySearchForm").addEventListener("submit", function (e) { e.preventDefault(); });


  function simLabels() {
    var keys = ["sun", "moon", "earth", "light_curve", "observed",
      "visible_matter", "log_scale", "luminosity_word", "hot_left",
      "radio_band", "microwave", "infrared", "visible_light", "ultraviolet",
      "x_rays", "gamma_rays", "event_horizon", "accretion_disk", "solar_wind",
      "red_giant", "white_dwarf", "supernova", "main_sequence", "nebula",
      "galaxy", "light_years", "past", "present", "years", "shadow_word",
      "rotation_axis", "solar", "lunar", "eclipse", "equinox_mar",
      "solstice_jun", "equinox_sep", "solstice_dec", "au"];
    var out = {};
    keys.forEach(function (k) { out[k] = t(k); });
    out.phaseNames = [0, 45, 90, 135, 180, 225, 270, 315].map(phaseName);
    return out;
  }
  window.__aetheriaSimLabels = simLabels;
  window.__aetheriaI18N = I18N;
  var simAnim = null;
  function animateStudySim(cv, id) {
    if (simAnim && window.cancelAnimationFrame) cancelAnimationFrame(simAnim);
    simAnim = null;
    state.openSimId = id;
    /* Desenha na largura real: no celular o canvas de 860px encolhido
       deixava os rótulos com ~5px. Agora o rótulo tem 14px de verdade. */
    var cssW = cv.clientWidth || 860;
    var W = 860, H = 300, scale = Math.min(1, cssW / 860);
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = cssW * dpr; cv.height = Math.round(cssW * H / W) * dpr;
    var c = cv.getContext("2d");
    if (c.setTransform) c.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0);
    c.__labelScale = Math.min(2.6, 1 / scale);
    var draw = window.AetheriaSims && window.AetheriaSims[id];
    if (!draw) return;
    var labels = simLabels();
    var reduced = window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var btn = document.getElementById("simPause");
    if (reduced || !window.requestAnimationFrame) {
      draw(c, W, H, 2.3, labels); // quadro parado, completo
      if (btn) btn.hidden = true;
      return;
    }
    var paused = false, start = null, pausedAt = 0, offset = 0;
    function frame(now) {
      if (start == null) start = now;
      draw(c, W, H, (now - start) / 1000 - offset, labels);
      if (!paused) simAnim = requestAnimationFrame(frame);
    }
    simAnim = requestAnimationFrame(frame);
    if (btn) btn.addEventListener("click", function () {
      paused = !paused;
      btn.textContent = t(paused ? "sim_play" : "sim_pause");
      if (paused) { pausedAt = performance.now(); }
      else {
        offset += (performance.now() - pausedAt) / 1000;
        simAnim = requestAnimationFrame(frame);
      }
    });
  }
  /* ---------- Lugar, tempo, idioma ---------- */

  /* Painel da abertura: o dado de hoje dentro dos cards, como um
     painel "esta noite" — Lua, escuridão, planeta e próximo evento
     calculados aqui, sem rede. */
  function renderHome() {
    var box = $("homeNow"); if (!box) return;
    var now = state.when, moon = A.moon(now);
    var noon = dayStart(now).getTime() + 12 * 3600000;
    var sunset = crossing(noon, noon + 14 * 3600000, -0.583, true);
    var dark = crossing(noon, noon + 16 * 3600000, -18, true);
    var dateTxt = now.toLocaleDateString(locale(),
      { weekday: "short", day: "numeric", month: "short" });
    function chip(label, value) {
      return '<span class="chip"><small>' + esc(label) + "</small><strong>" +
        esc(value) + "</strong></span>";
    }
    box.innerHTML =
      chip(t("place"), placeNameLabel()) +
      chip(t("lbl_now"), dateTxt + " · " + fmtTime(now)) +
      chip(t("moon"), phaseName(moon.phaseAngle) + " · " + num(moon.illum * 100, 0) + "%") +
      chip(t("tonight_dark"), fmtTime(dark));
    var td = $("homeTonightData");
    if (td) td.textContent = t("moon_illum") + " " + num(moon.illum * 100, 0) +
      "%" + (dark ? " · " + t("tonight_dark") + " " + fmtTime(dark) : "");
    var bd = $("homeBodiesData");
    if (bd) {
      var at = dark || new Date(noon + 9 * 3600000), best = null;
      PLANET_KEYS.forEach(function (k) {
        var p = A.planet(k, at);
        var aa = A.altAz(p.ra, p.dec, at, state.lat, state.lon);
        var mag = A.planetMagnitude(k, at);
        if (aa.alt > 8 && (!best || mag < best.mag)) best = { k: k, mag: mag };
      });
      bd.textContent = best ? t(best.k) + " · mag " + num(best.mag, 1)
        : phaseName(moon.phaseAngle) + " · " + num(moon.illum * 100, 0) + "%";
    }
    var ed = $("homeEventsData");
    if (ed) {
      var ev = [];
      [[0, "new_moon"], [90, "first_quarter"], [180, "full_moon"], [270, "last_quarter"]]
        .forEach(function (p) {
          var d = A.nextMoonPhase(now, p[0]); if (d) ev.push({ when: d, what: t(p[1]) });
        });
      [[0, "equinox_mar"], [90, "solstice_jun"], [180, "equinox_sep"], [270, "solstice_dec"]]
        .forEach(function (p) {
          var d = A.nextSeason(now, p[0]); if (d) ev.push({ when: d, what: t(p[1]) });
        });
      SHOWERS.forEach(function (sh) {
        if (!sh.peakMonth || sh.visibility === "none") return;
        var peak = showerPeak(sh, now.getFullYear());
        if (peak.getTime() + 86400000 <= now) peak = showerPeak(sh, now.getFullYear() + 1);
        ev.push({ when: peak, what: localName(sh.namePt, sh.name) + " · " + t("shower_peak") });
      });
      ev = ev.concat(conjunctions(now));
      ev.sort(function (x, y) { return x.when - y.when; });
      if (ev.length) ed.textContent = ev[0].what + " · " +
        ev[0].when.toLocaleDateString(locale(), { day: "numeric", month: "short" });
    }
  }
  function renderAll() { updatePlaceUI(); syncWhenLabels(); drawSky(); renderHome(); renderBodies(); renderTonight(); renderEvents(); syncUrl(); }
  $("placeForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var lat = parseFloat($("lat").value), lon = parseFloat($("lon").value);
    if (isFinite(lat) && isFinite(lon)) {
      state.lat = Math.max(-90, Math.min(90, lat));
      state.lon = Math.max(-180, Math.min(180, lon));
      state.placeKind = Math.abs(state.lat + 23.55) < 0.005 &&
        Math.abs(state.lon + 46.63) < 0.005 ? "default" : "custom";
      $("placeNote").textContent = t("place_set");
      renderAll();
    }
  });
  $("geoBtn").addEventListener("click", function () {
    if (!navigator.geolocation) { $("placeNote").textContent = t("geo_denied"); return; }
    navigator.geolocation.getCurrentPosition(function (pos) {
      state.lat = Math.round(pos.coords.latitude * 100) / 100;
      state.lon = Math.round(pos.coords.longitude * 100) / 100;
      state.placeKind = "mine";
      $("lat").value = state.lat; $("lon").value = state.lon;
      $("placeNote").textContent = t("place_set");
      renderAll();
    }, function () { $("placeNote").textContent = t("geo_denied"); },
      { timeout: 10000, maximumAge: 600000 });
  });
  function syncWhenLabels() {
    /* O campo datetime-local mostra a data no formato do sistema
       (ex.: 12/30/2026, 10:00 PM em português). O rótulo visível é
       nosso, no idioma do site; o campo fica transparente por cima
       só para abrir o seletor nativo. */
    var w = $("whenTxt"); if (w) w.textContent = fmtDateTime(state.when);
    [["whenA", "whenATxt"], ["whenB", "whenBTxt"]].forEach(function (p) {
      var inp = $(p[0]), txt = $(p[1]);
      if (inp && txt) { var d = new Date(inp.value);
        txt.textContent = isNaN(d) ? "—" : fmtDateTime(d); }
    });
  }
  function syncWhenInput() {
    var d = state.when, pad = function (n) { return String(n).padStart(2, "0"); };
    $("when").value = d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) +
      "T" + pad(d.getHours()) + ":" + pad(d.getMinutes());
    syncWhenLabels();
  }
  $("when").addEventListener("change", function () {
    var d = new Date(this.value);
    if (!isNaN(d)) { state.when = d; state.live = false; renderAll(); }
  });
  $("minusHour").addEventListener("click", function () {
    state.when = new Date(state.when.getTime() - 3600000); state.live = false; syncWhenInput(); renderAll();
  });
  $("plusHour").addEventListener("click", function () {
    state.when = new Date(state.when.getTime() + 3600000); state.live = false; syncWhenInput(); renderAll();
  });
  $("liveBtn").addEventListener("click", function () {
    state.when = new Date(); state.live = true; syncWhenInput(); renderAll();
  });
  $("labels").addEventListener("change", drawSky);
  $("lines").addEventListener("change", drawSky);
  function applyLang() {
    document.documentElement.lang = { pt: "pt-BR", en: "en", it: "it", ru: "ru", ca: "ca", sco: "en" }[lang];
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function (el) {
      el.textContent = t(el.dataset.i18n);
    });
    $("studiesNote").textContent = t("studies_note");
    $("search").placeholder = t("search_ph");
    $("studySearch").placeholder = t("study_search_ph");
    $("fichaClose").setAttribute("aria-label", t("close"));
    if ($("skipLink")) $("skipLink").textContent = t("skip_content");
    if (canvas.setAttribute) canvas.setAttribute("aria-label", t("chart_aria"));
    document.title = "Aetheria — " + t("hero_title").replace(/\.$/, "");
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t("meta_desc"));
    if ($("mainNav")) $("mainNav").setAttribute("aria-label", t("sections"));
    if ($("searchResults")) $("searchResults").setAttribute("aria-label", t("results"));
    if ($("studyCats")) $("studyCats").setAttribute("aria-label", t("categories"));
    if ($("timeGroup")) $("timeGroup").setAttribute("aria-label", t("date_time"));
    if ($("lang")) $("lang").setAttribute("aria-label", t("language"));
  }
  $("lang").addEventListener("change", function () {
    lang = this.value;
    applyLang();
    renderAll(); renderStudies();
    if (window.AETHERIA_TOOLS) window.AETHERIA_TOOLS.render();
    if (state.openStudyId && !$("studyDetail").hidden) openStudy(state.openStudyId);
    if (lastFicha && !$("ficha").hidden) openFicha(lastFicha);
  });
  var resizeTimer = null;
  window.addEventListener("resize", function () {
    drawSky();
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      var sim = document.getElementById("studySim");
      if (sim && state.openSimId && currentView === "estudos")
        animateStudySim(sim, state.openSimId);
    }, 250);
  });
  setInterval(function () {
    if (!state.live) return;
    state.when = new Date(); syncWhenInput(); drawSky(); renderHome();
    if (currentView === "noite") renderTonight();
    if (currentView === "corpos") renderBodies();
    if (currentView === "eventos") renderEvents();
  }, 30000);


  /* ---------- Ferramentas de aula ---------- */
  function stateQuery() {
    var q = new URLSearchParams();
    q.set("lat", state.lat.toFixed(2)); q.set("lon", state.lon.toFixed(2));
    q.set("lang", lang);
    if (!state.live) q.set("when", state.when.toISOString());
    return q;
  }
  function skyUrl() {
    var q = stateQuery();
    q.set("alt", state.centerAlt.toFixed(1));
    q.set("az", state.centerAz.toFixed(1));
    q.set("fov", state.fov.toFixed(0));
    return location.href.split(/[?#]/)[0] + "?" + q.toString() + "#carta";
  }
  var currentView = "inicio";
  function syncUrl() {
    if (currentView !== "carta") return; /* a página inicial não vira link de céu */
    try { history.replaceState(null, "", skyUrl()); } catch (e) { /* arquivo local */ }
  }
  window.__aetheriaSyncUrl = syncUrl;
  window.__aetheriaCtx = function () {
    return { lang: lang, state: state, A: A, t: t, num: num, esc: esc,
      fmtTime: fmtTime, fmtDateTime: fmtDateTime, bodiesAt: bodiesAt,
      phaseName: phaseName, moonAgeDays: moonAgeDays, showView: showView,
      itinerary: window.__aetheriaItinerary || [], stars: STARS, messier: MESSIER,
      showers: SHOWERS, norm: norm, showerName: showerName, conName: conName };
  };
  window.__aetheriaState = state;
  window.__aetheriaProject = project;
  window.__aetheriaUnproject = unproject;
  window.__aetheriaDrawSky = drawSky;
  window.__aetheriaGroundBoundaryY = groundBoundaryY;
  window.__aetheriaSkyColors = skyColors;
  window.__aetheriaConName = conName;
  window.__aetheriaStarVisibility = starVisibility;
  window.__aetheriaPlaceLabel = placeNameLabel;
  window.__aetheriaLabels = function () { return drawnLabels; };
  window.__aetheriaDrawn = function () { return drawn; };
  window.__aetheriaCardinals = function () {
    return [t("cardinal_n"), t("cardinal_e"), t("cardinal_s"), t("cardinal_w")];
  };
  function readUrl() {
    try {
      var q = new URLSearchParams(location.search);
      var lat = parseFloat(q.get("lat")), lon = parseFloat(q.get("lon"));
      if (isFinite(lat)) state.lat = Math.max(-90, Math.min(90, lat));
      if (isFinite(lon)) state.lon = Math.max(-180, Math.min(180, lon));
      if (isFinite(lat) || isFinite(lon))
        state.placeKind = Math.abs(state.lat + 23.55) < 0.005 &&
          Math.abs(state.lon + 46.63) < 0.005 ? "default" : "custom";
      $("lat").value = state.lat; $("lon").value = state.lon;
      var alt = parseFloat(q.get("alt")), az = parseFloat(q.get("az")),
        fov = parseFloat(q.get("fov"));
      if (isFinite(alt)) state.centerAlt = Math.max(-6, Math.min(88, alt));
      if (isFinite(az)) state.centerAz = A.norm360(az);
      if (isFinite(fov)) state.fov = Math.max(22, Math.min(165, fov));
      state._urlView = isFinite(alt) || isFinite(az) || isFinite(fov);
      if (q.get("when")) {
        var d = new Date(q.get("when"));
        if (!isNaN(d)) { state.when = d; state.live = false; }
      }
      if (q.get("lang") && I18N[q.get("lang")]) {
        lang = q.get("lang"); $("lang").value = lang;
        applyLang();
      }
    } catch (e) { /* sem parâmetros */ }
  }
  if ($("shareBtn")) $("shareBtn").addEventListener("click", function () {
    syncUrl();
    var url = skyUrl();
    if (navigator.clipboard && navigator.clipboard.writeText)
      navigator.clipboard.writeText(url).then(function () {
        $("chartInfo").textContent = t("link_copied");
      }, function () { $("chartInfo").textContent = url; });
    else $("chartInfo").textContent = url;
  });
  if ($("projectorBtn")) $("projectorBtn").addEventListener("click", function () {
    document.body.classList.toggle("projetor");
    if (document.body.classList.contains("projetor") &&
        document.documentElement.requestFullscreen)
      document.documentElement.requestFullscreen().catch(function () {});
    else if (document.exitFullscreen && document.fullscreenElement) document.exitFullscreen();
    setTimeout(drawSky, 60);
  });
  if (document.addEventListener) document.addEventListener("fullscreenchange", function () {
    if (!document.fullscreenElement && document.body.classList.contains("projetor")) {
      document.body.classList.remove("projetor"); setTimeout(drawSky, 60);
    }
  });
  window.printOnly = function (cls) {
    document.body.classList.add(cls);
    var done = function () { document.body.classList.remove(cls); window.removeEventListener("afterprint", done); };
    window.addEventListener("afterprint", done);
    window.print();
    setTimeout(done, 1000);
  };
  if ($("printBtn")) $("printBtn").addEventListener("click", function () { window.printOnly("print-roteiro"); });
  ["conNames", "milkyway", "messier", "grid", "eqGrid", "trails"].forEach(function (id) {
    if ($(id)) $(id).addEventListener("change", drawSky);
  });
  if ($("magLimit")) $("magLimit").addEventListener("input", function () {
    $("magLimitOut").textContent = num(parseFloat(this.value), 1);
    drawSky();
  });
  function compareCard(label, date) {
    var moon = A.moon(date), sun = A.sun(date);
    var rows = [[t("moon") + " · " + t("phase"), phaseName(moon.phaseAngle)],
      [t("illumination"), num(moon.illum * 100, 0) + "%"],
      [t("age"), num(moonAgeDays(state.when), 1) + " " + t("days")],
      [t("sun") + " · " + t("altitude"),
        num(A.altAz(sun.ra, sun.dec, date, state.lat, state.lon).alt, 1) + "°"]];
    PLANET_KEYS.forEach(function (k) {
      var p = A.planet(k, date);
      var aa = A.altAz(p.ra, p.dec, date, state.lat, state.lon);
      rows.push([t(k), num(aa.alt, 0) + "° · " + num(aa.az, 0) + "° · mag " +
        num(A.planetMagnitude(k, date), 1)]);
    });
    return card(label + " · " + fmtDateTime(date), num(state.lat, 2) + "°, " + num(state.lon, 2) + "°", rows);
  }
  if ($("compareBtn")) $("compareBtn").addEventListener("click", function () {
    var a = new Date($("whenA").value), b = new Date($("whenB").value);
    if (isNaN(a) || isNaN(b)) {
      $("compareOut").innerHTML = '<p class="nota">' + esc(t("compare_hint")) + "</p>";
      return;
    }
    $("compareOut").innerHTML = compareCard("A", a) + compareCard("B", b);
  });

  /* ---------- Vistas e painéis ---------- */
  var VIEWS = ["inicio", "carta", "noite", "corpos", "eventos", "estudos", "ferramentas"];
  /* O site abre na página inicial. Só um link partilhado de céu
     (#carta ou ?lat/&lon/&when) ou uma vista nomeada no hash salta
     direto para dentro. */
  function initialViewFrom(hash, search) {
    var h = String(hash || "").replace(/^#/, "");
    if (VIEWS.indexOf(h) >= 0) return h;
    try {
      var q = new URLSearchParams(search || "");
      if (q.get("lat") || q.get("lon") || q.get("when")) return "carta";
    } catch (e) { /* sem parâmetros */ }
    return "inicio";
  }
  window.__aetheriaInitialViewFrom = initialViewFrom;
  function showView(name) {
    currentView = name;
    VIEWS.forEach(function (v) {
      var el = $(v);
      if (el && el.classList) el.classList.toggle("ativa", v === name);
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-view]"), function (b) {
      if (b.dataset.view === name) b.setAttribute("aria-current", "page");
      else if (b.removeAttribute) b.removeAttribute("aria-current");
    });
    if (name !== "estudos" && simAnim && window.cancelAnimationFrame) {
      cancelAnimationFrame(simAnim); simAnim = null;
    }
    try {
      history.replaceState(null, "", name === "carta" ? skyUrl() :
        location.href.split(/[?#]/)[0] + "?" + stateQuery().toString() +
        (name === "inicio" ? "" : "#" + name));
    } catch (e) { /* arquivo local */ }
    if (document.body && document.body.classList)
      document.body.classList.toggle("vista-secundaria", name !== "carta");
    if ($("skipLink")) $("skipLink").setAttribute("href", "#" + name);
    if (name === "estudos" && state.openSimId && !$("studyDetail").hidden) {
      var simEl = document.getElementById("studySim");
      if (simEl) animateStudySim(simEl, state.openSimId);
    }
    if (name === "carta") drawSky();
    if (name === "ferramentas" && window.AETHERIA_TOOLS) window.AETHERIA_TOOLS.render();
  }
  window.__aetheriaShowView = showView;
  Array.prototype.forEach.call(document.querySelectorAll("[data-view]"), function (b) {
    b.addEventListener("click", function () { showView(b.dataset.view); });
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-view-link]"), function (a) {
    a.addEventListener("click", function (e) { e.preventDefault(); showView(a.dataset.viewLink); });
  });
  function togglePanel(id, btnId) {
    var panel = $(id), btn = $(btnId), abrir = panel.hidden;
    ["placePanel", "layersPanel"].forEach(function (p) { $(p).hidden = true; });
    ["placeToggle", "layersToggle"].forEach(function (b) {
      $(b).setAttribute("aria-expanded", "false");
    });
    panel.hidden = !abrir;
    btn.setAttribute("aria-expanded", String(abrir));
  }
  if ($("placeToggle")) $("placeToggle").addEventListener("click", function () {
    togglePanel("placePanel", "placeToggle");
  });
  if ($("layersToggle")) $("layersToggle").addEventListener("click", function () {
    togglePanel("layersPanel", "layersToggle");
  });
  if ($("resetView")) $("resetView").addEventListener("click", function () {
    resetView(); drawSky();
  });
  if (document.addEventListener) document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    $("ficha").hidden = true;
    $("placePanel").hidden = true; $("layersPanel").hidden = true;
    $("placeToggle").setAttribute("aria-expanded", "false");
    $("layersToggle").setAttribute("aria-expanded", "false");
    $("searchResults").innerHTML = "";
    if (document.body.classList.contains("projetor")) {
      document.body.classList.remove("projetor");
      if (document.exitFullscreen && document.fullscreenElement) document.exitFullscreen();
      setTimeout(drawSky, 60);
    }
  });

  readUrl();
  showView(initialViewFrom(location.hash, location.search));
  if (!state._urlView) resetView();
  syncWhenInput();
  ["whenA", "whenB"].forEach(function (id) {
    if ($(id)) $(id).addEventListener("change", syncWhenLabels);
  });
  if ($("whenA")) { $("whenA").value = $("when").value;
    var plus = new Date(state.when.getTime() + 6 * 3600000), pad2 = function (n) { return String(n).padStart(2, "0"); };
    $("whenB").value = plus.getFullYear() + "-" + pad2(plus.getMonth() + 1) + "-" + pad2(plus.getDate()) +
      "T" + pad2(plus.getHours()) + ":" + pad2(plus.getMinutes()); }
  renderAll();
  renderStudies();
})();

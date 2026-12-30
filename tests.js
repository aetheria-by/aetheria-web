/* Testes locais da versão web: cálculos contra valores conhecidos e
   execução da página num DOM simulado mínimo. Rodar: node tests.js */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const dir = __dirname;
let failures = 0;
function check(name, cond, detail) {
  console.log((cond ? "ok   " : "FALHA") + " " + name + (detail ? " — " + detail : ""));
  if (!cond) failures++;
}
function near(a, b, tol) { return Math.abs(a - b) <= tol; }

/* ---------- cálculos ---------- */
global.window = global;
require(path.join(dir, "astro.js"));
const A = window.Astro;
const sp = { lat: -23.55, lon: -46.63 };
const d1 = new Date("2026-12-29T21:00:00-03:00");
check("declinação do Sol fim de dezembro", near(A.sun(d1).dec, -23.18, 0.15), A.sun(d1).dec.toFixed(2));
check("equinócio março 2027", near(A.nextSeason(new Date("2027-01-01T00:00Z"), 0).getTime(),
  new Date("2027-03-20T20:25:00Z").getTime(), 10 * 60000), A.nextSeason(new Date("2027-01-01T00:00Z"), 0).toISOString());
check("solstício junho 2027", near(A.nextSeason(new Date("2027-01-01T00:00Z"), 90).getTime(),
  new Date("2027-06-21T14:11:00Z").getTime(), 10 * 60000));
const rsSun = A.riseSet(A.sun, new Date("2026-12-29T00:00:00-03:00"), sp.lat, sp.lon, -0.583);
check("nascer do Sol SP 29/12 ~05:22", near(rsSun.rise.getTime(), new Date("2026-12-29T05:22:00-03:00").getTime(), 6 * 60000), rsSun.rise.toString());
check("pôr do Sol SP 29/12 ~18:54", near(rsSun.set.getTime(), new Date("2026-12-29T18:54:00-03:00").getTime(), 6 * 60000), rsSun.set.toString());
const moon = A.moon(d1);
check("Lua 29/12 iluminação ~58%", near(moon.illum, 0.58, 0.06), (moon.illum * 100).toFixed(0) + "%");
check("Lua distância plausível", moon.distKm > 350000 && moon.distKm < 410000, Math.round(moon.distKm) + " km");
check("próxima Lua nova ~07/01/2027", near(A.nextMoonPhase(d1, 0).getTime(),
  new Date("2027-01-07T20:24:00Z").getTime(), 3600000), A.nextMoonPhase(d1, 0).toISOString());
check("separação Sirius–Betelgeuse ~27°", near(A.separation(101.29, -16.72, 88.79, 7.41), 27.1, 0.4));
const band = A.galacticBand();
check("Via Láctea l=0 no centro galáctico", near(band[0].ra, 266.405, 0.01) && near(band[0].dec, -28.936, 0.01));
check("Via Láctea l=180 anticentro", near(band[45].ra, 86.405, 0.01) && near(band[45].dec, 28.936, 0.01));
check("magnitude Júpiter plausível", A.planetMagnitude("jupiter", d1) > -3 && A.planetMagnitude("jupiter", d1) < -1.5,
  A.planetMagnitude("jupiter", d1).toFixed(2));
check("magnitude Vênus plausível", A.planetMagnitude("venus", d1) > -5 && A.planetMagnitude("venus", d1) < -3.5,
  A.planetMagnitude("venus", d1).toFixed(2));
const tw = A.twilights(new Date("2026-12-29T00:00:00-03:00"), sp.lat, sp.lon);
check("crepúsculos em ordem", tw.civil.dusk < tw.nautical.dusk && tw.nautical.dusk < tw.astronomical.dusk &&
  tw.astronomical.dawn < tw.nautical.dawn && tw.nautical.dawn < tw.civil.dawn);
["mercury", "venus", "mars", "jupiter", "saturn", "uranus", "neptune"].forEach(k => {
  const p = A.planet(k, d1);
  check("planeta " + k + " posição finita", isFinite(p.ra) && isFinite(p.dec) && p.distAu > 0,
    "RA " + p.ra.toFixed(1) + " Dec " + p.dec.toFixed(1) + " " + p.distAu.toFixed(2) + " UA");
});

/* ---------- dados ---------- */
require(path.join(dir, "data.js"));
const DATA = window.AETHERIA_DATA;
check("estudos presentes", DATA.studies.length === 52, DATA.studies.length + " verbetes");
check("eclipses presentes", DATA.eclipses.length === 24, DATA.eclipses.length + "");
let catalogs = null;
if (fs.existsSync(path.join(dir, "catalogs.js"))) {
  require(path.join(dir, "catalogs.js"));
  catalogs = window.AETHERIA_CATALOGS;
  const names = new Set(catalogs.stars.map(s => s.name));
  check("catálogo de estrelas", catalogs.stars.length >= 100, catalogs.stars.length + "");
  check("segmentos só citam estrelas existentes",
    catalogs.segments.every(seg => names.has(seg[0]) && names.has(seg[1])),
    catalogs.segments.length + " segmentos");
  check("Messier presente", catalogs.messier.length === 110, catalogs.messier.length + "");
}

/* ---------- página em DOM simulado ---------- */
function fakeEl(id) {
  return { id, children: [], style: {}, dataset: {}, value: "", textContent: "",
    innerHTML: "", checked: true, hidden: false, clientWidth: 1100, clientHeight: 700,
    width: 0, height: 0, classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
    handlers: {}, addEventListener(ev, fn) { (this.handlers[ev] = this.handlers[ev] || []).push(fn); }, setAttribute() {}, getAttribute: () => null,
    querySelectorAll: () => [], querySelector: () => null,
    scrollIntoView() {}, close() {}, showModal() {}, focus() {},
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 1100, height: 700 }),
    setPointerCapture() {},
    getContext: () => new Proxy({}, { get: (t, p) => {
      if (p === "createRadialGradient" || p === "createLinearGradient")
        return () => ({ addColorStop() {} });
      if (p === "measureText") return () => ({ width: 40 });
      return typeof p === "string" ? function () {} : undefined;
    }, set: () => true }) };
}
const els = {};
const sandbox = {
  console, setInterval: () => 0, clearInterval() {}, setTimeout, URLSearchParams,
  navigator: {}, location: { search: "?lat=-23.55&lon=-46.63&lang=pt", href: "http://127.0.0.1/" },
  history: { replaceState() {} },
  document: {
    getElementById: id => els[id] || (els[id] = fakeEl(id)),
    querySelectorAll: () => [], querySelector: () => null,
    documentElement: { lang: "pt-BR" }, body: fakeEl("body"),
    createElement: () => fakeEl("x"), title: "",
  },
};
sandbox.window = sandbox;
sandbox.window.addEventListener = () => {};
sandbox.window.devicePixelRatio = 1;
vm.createContext(sandbox);
try {
  ["data.js", "catalogs.js", "studies-i18n.js", "astro.js", "sims.js", "app.js"].forEach(f => {
    const p = path.join(dir, f);
    if (fs.existsSync(p)) vm.runInContext(fs.readFileSync(p, "utf8"), sandbox, { filename: f });
  });
  check("página executa sem erro no DOM simulado", true);
  check("cartões de corpos renderizados", (els.bodies.innerHTML || "").includes("cartao"));
  check("roteiro renderizado", (els.itinerary.innerHTML || "").length > 0);
  check("eventos renderizados", (els.events.innerHTML || "").includes("evento"));
  check("estudos renderizados", (els.studies.innerHTML || "").includes("estudo"));
} catch (e) {
  check("página executa sem erro no DOM simulado", false, e.stack.split("\n").slice(0, 3).join(" | "));
}

/* ---------- interação com o mouse (carta como mapa) ---------- */
try {
  const st = sandbox.__aetheriaState, proj = sandbox.__aetheriaProject,
    unproj = sandbox.__aetheriaUnproject, sky = els.sky;
  const fire = (ev, e) => (sky.handlers[ev] || []).forEach(fn => fn(e));
  const evAt = (x, y, extra) => Object.assign({ clientX: x, clientY: y, pointerId: 1,
    preventDefault() {} }, extra || {});
  check("vista inicial não é o círculo do zênite",
    st.centerAlt < 60 && st.fov <= 120, "alt " + st.centerAlt + " fov " + st.fov);
  // Arrastar: o ponto do céu sob o cursor segue o cursor.
  const anchor = unproj(550, 350, 1100, 700);
  fire("pointerdown", evAt(550, 350));
  fire("pointermove", evAt(700, 430));
  const after = unproj(700, 430, 1100, 700);
  check("arrastar desloca como mapa (âncora segue o cursor)",
    Math.abs(after.alt - anchor.alt) < 0.6 &&
    Math.abs(((after.az - anchor.az + 540) % 360) - 180) < 0.6,
    "alt " + anchor.alt.toFixed(1) + "→" + after.alt.toFixed(1) +
    " az " + anchor.az.toFixed(1) + "→" + after.az.toFixed(1));
  fire("pointerup", evAt(700, 430));
  // Roda do mouse: aproxima mantendo o ponto sob o cursor.
  const beforeWheel = unproj(300, 200, 1100, 700), fovBefore = st.fov;
  fire("wheel", evAt(300, 200, { deltaY: -240 }));
  const afterWheel = unproj(300, 200, 1100, 700);
  check("roda do mouse aproxima no cursor",
    st.fov < fovBefore && Math.abs(afterWheel.alt - beforeWheel.alt) < 0.6 &&
    Math.abs(((afterWheel.az - beforeWheel.az + 540) % 360) - 180) < 0.6,
    "fov " + fovBefore.toFixed(0) + "→" + st.fov.toFixed(0));
  // Duplo clique centra no ponto clicado.
  const target = unproj(800, 250, 1100, 700);
  fire("dblclick", evAt(800, 250));
  check("duplo clique centra",
    Math.abs(st.centerAlt - Math.max(-6, Math.min(88, target.alt))) < 0.6 &&
    Math.abs(((st.centerAz - target.az + 540) % 360) - 180) < 0.6,
    "centro alt " + st.centerAlt.toFixed(1) + " az " + st.centerAz.toFixed(1));
  // Teclado: setas deslocam, + aproxima.
  const az0 = st.centerAz, fov0 = st.fov;
  fire("keydown", { key: "ArrowRight", preventDefault() {} });
  fire("keydown", { key: "+", preventDefault() {} });
  check("teclado desloca e aproxima", st.centerAz !== az0 && st.fov < fov0);
  // Projeção/inversa consistentes.
  const p = proj(40, 123, 1100, 700), back = unproj(p.x, p.y, 1100, 700);
  check("projeção e inversa consistentes",
    Math.abs(back.alt - 40) < 0.01 && Math.abs(back.az - 123) < 0.01);
} catch (e) {
  check("interação com o mouse", false, e.stack.split("\n").slice(0, 3).join(" | "));
}


/* ---------- carta retangular: chão, céu diurno, rótulos ---------- */
try {
  const st = sandbox.__aetheriaState, sky = els.sky;
  sky.clientWidth = 412; sky.clientHeight = 760;
  els.magLimit.value = "2.5";
  st.lat = -23.55; st.lon = -46.63;
  st.when = new Date("2026-12-30T09:15:00-03:00"); st.live = false;
  st.centerAlt = 20; st.centerAz = 0; st.fov = 76;
  sandbox.__aetheriaDrawSky();
  const by = sandbox.__aetheriaGroundBoundaryY(206, 412, 760);
  check("horizonte no terço inferior (retrato)", by > 760 * 0.6 && by < 760 * 0.82,
    "y=" + by.toFixed(0) + "/760");
  let agree = 0, total = 0;
  for (let gx = 20; gx < 412; gx += 36) for (let gy = 20; gy < 760; gy += 36) {
    const b = sandbox.__aetheriaGroundBoundaryY(gx, 412, 760);
    if (Math.abs(gy - b) < 26) continue;
    total++;
    if ((gy > b) === (sandbox.__aetheriaUnproject(gx, gy, 412, 760).alt < 0)) agree++;
  }
  check("chão é a faixa abaixo do horizonte, sem cone", total > 40 && agree === total,
    agree + "/" + total + " pontos");
  const labels = sandbox.__aetheriaLabels();
  let overlaps = 0;
  for (let i = 0; i < labels.length; i++) for (let j = i + 1; j < labels.length; j++) {
    const a = labels[i], b = labels[j];
    if (a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y) overlaps++;
  }
  check("zero sobreposições de rótulo (retrato, dia)", overlaps === 0,
    labels.length + " rótulos");
  const drawnDay = sandbox.__aetheriaDrawn().filter(o => o.star);
  check("de dia não há estrela na carta (céu real)",
    drawnDay.length === 0 && sandbox.__aetheriaStarVisibility(20) === 0 &&
    sandbox.__aetheriaStarVisibility(-1) === 0 &&
    sandbox.__aetheriaStarVisibility(-12) === 1 &&
    sandbox.__aetheriaStarVisibility(-6.5) > 0.4 &&
    sandbox.__aetheriaStarVisibility(-6.5) < 0.6);
  st.when = new Date("2026-12-30T22:00:00-03:00");
  sandbox.__aetheriaDrawSky();
  const nightLabels = sandbox.__aetheriaLabels();
  const drawnStars = sandbox.__aetheriaDrawn().filter(o => o.star);
  check("toda estrela mostrada tem nome e é útil (mag ≤ 2,5)",
    drawnStars.length > 0 && drawnStars.every(o => o.star.mag <= 2.5 &&
      nightLabels.some(l => l.text === o.name)),
    drawnStars.map(o => o.name).join(", "));
  check("constelação no roteiro/ficha em português, não latim",
    sandbox.__aetheriaConName("Taurus") === "Touro" &&
    sandbox.__aetheriaConName("Orion") === "Órion" &&
    sandbox.__aetheriaConName("Auriga") === "Cocheiro" &&
    drawnStars.every(o => !/Taurus|Orion|Auriga/.test(o.extra || "")),
    drawnStars.map(o => o.extra).join(" | "));
  check("lugar padrão tem nome, não coordenada solta",
    sandbox.__aetheriaPlaceLabel() === "São Paulo");
  st.when = new Date("2026-12-30T09:15:00-03:00");
  sandbox.__aetheriaDrawSky();
  check("sem anéis menores na vista aberta",
    !sandbox.__aetheriaDrawn().some(o => o.messier || o.exotic));
  check("cardeais em português N/L/S/O",
    sandbox.__aetheriaCardinals().join("") === "NLSO",
    sandbox.__aetheriaCardinals().join(" "));
  const day = sandbox.__aetheriaSkyColors(42), night = sandbox.__aetheriaSkyColors(-30);
  check("céu diurno azul profundo, noite quase preta",
    day.top[2] > day.top[0] + 40 && day.top[2] > night.top[2] + 60 &&
    night.top[2] < 24,
    "dia rgb(" + day.top + ") noite rgb(" + night.top + ")");
  // Desktop 1920×1080, mesmo instante.
  sky.clientWidth = 1920; sky.clientHeight = 1080;
  sandbox.__aetheriaDrawSky();
  const dl = sandbox.__aetheriaLabels();
  let dOver = 0;
  for (let i = 0; i < dl.length; i++) for (let j = i + 1; j < dl.length; j++) {
    const a = dl[i], b = dl[j];
    if (a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y) dOver++;
  }
  const dBy = sandbox.__aetheriaGroundBoundaryY(960, 1920, 1080);
  check("desktop: horizonte baixo e zero sobreposições",
    dOver === 0 && dBy > 1080 * 0.62 && dBy < 1080 * 0.85,
    "y=" + dBy.toFixed(0) + " rótulos=" + dl.length);
  // Vista virada para o Sol da manhã: corpos nomeados, sem sobrepor.
  st.centerAlt = 35; st.centerAz = 65;
  sandbox.__aetheriaDrawSky();
  const bl = sandbox.__aetheriaLabels();
  let bOver = 0;
  for (let i = 0; i < bl.length; i++) for (let j = i + 1; j < bl.length; j++) {
    const a = bl[i], b = bl[j];
    if (a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y) bOver++;
  }
  check("corpos nomeados sem sobreposição (vista para o Sol)",
    bOver === 0 && bl.some(l => l.text === "Sol"),
    bl.map(l => l.text).join(", "));
  st.centerAlt = 20; st.centerAz = 0;
  sky.clientWidth = 1100; sky.clientHeight = 700;
} catch (e) {
  check("carta retangular", false, e.stack.split("\n").slice(0, 3).join(" | "));
}

/* ---------- representações animadas e imagens ---------- */
try {
  const simIds = DATA.studies.filter(s => s.id.indexOf("sim_") === 0).map(s => s.id);
  const sims = sandbox.AetheriaSims || {};
  check("23 representações presentes", simIds.length === 23 &&
    simIds.every(id => typeof sims[id] === "function"), simIds.length + "");
  function recordingCtx(log) {
    const grad = { addColorStop() {} };
    return new Proxy({}, {
      get: (t, p) => {
        if (p === "createLinearGradient" || p === "createRadialGradient") return () => grad;
        if (p === "measureText") return () => ({ width: 40 });
        return (...a) => log.push(p + ":" + a.map(x =>
          typeof x === "number" ? x.toFixed(1) : x).join(","));
      },
      set: () => true });
  }
  const labels = sandbox.__aetheriaSimLabels();
  const animated = simIds.filter(id => {
    const a = [], b = [];
    sims[id](recordingCtx(a), 860, 300, 0.4, labels);
    sims[id](recordingCtx(b), 860, 300, 3.1, labels);
    return a.length > 20 && a.join("|") !== b.join("|");
  });
  check("representações animadas (quadro muda com o tempo)",
    animated.length === 23, animated.length + "/23");
  const appText = fs.readFileSync(path.join(dir, "app.js"), "utf8");
  const remotes = [...appText.matchAll(/"remote":\s*"(https:[^"]+)"/g)].map(m => m[1]);
  const hosts = new Set(remotes.map(u => new URL(u).hostname));
  check("12 imagens remotas só de NASA/Wikimedia",
    remotes.length === 12 &&
    [...hosts].every(h => ["images-assets.nasa.gov", "thumb.wikimedia.org",
      "upload.wikimedia.org"].includes(h)),
    [...hosts].join(", "));
  check("fallback local e crédito em cada foto",
    (appText.match(/"file": "photos\//g) || []).length === 12 &&
    (appText.match(/"remoteCredit":/g) || []).length === 12 &&
    appText.includes("data-fallback") && appText.includes('referrerpolicy="no-referrer"'));
  const i18n = sandbox.__aetheriaI18N;
  const langs = Object.keys(i18n);
  const keySets = langs.map(l => Object.keys(i18n[l]).sort().join(","));
  check("seis idiomas com as mesmas chaves",
    langs.length === 6 && keySets.every(k => k === keySets[0]),
    langs.map(l => l + ":" + Object.keys(i18n[l]).length).join(" "));
  check("sem rodapé fixo nem chave footer",
    langs.every(l => !("footer" in i18n[l])));
} catch (e) {
  check("representações e imagens", false, e.stack.split("\n").slice(0, 3).join(" | "));
}

/* ---------- página inicial (cards) ---------- */
try {
  const iv = sandbox.__aetheriaInitialViewFrom;
  check("site abre na página inicial, não na carta",
    iv("", "") === "inicio" && iv("#", "?lang=pt") === "inicio");
  check("link partilhado de céu abre direto na carta",
    iv("#carta", "") === "carta" &&
    iv("", "?lat=-23.55&lon=-46.63") === "carta" &&
    iv("", "?when=2026-12-30T21:00:00-03:00") === "carta");
  check("hash de vista nomeada abre nessa vista",
    iv("#estudos", "") === "estudos" && iv("#inicio", "?lat=-23.55") === "inicio");
  const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
  check("landing é a vista ativa no HTML, carta não",
    /id="inicio"[^>]*class="vista[^"]*ativa"/.test(html) &&
    !/id="carta"[^>]*class="vista[^"]*ativa"/.test(html));
  check("nav começa em Início e marca volta à landing",
    html.indexOf('data-view="inicio"') < html.indexOf('data-view="carta"') &&
    html.includes('class="marca" href="#inicio" data-view-link="inicio"'));
  const inicio = html.slice(html.indexOf('id="inicio"'), html.indexOf('id="carta"'));
  check("abertura é grade de cards, sem prosa de apresentação",
    (inicio.match(/class="card[ "]/g) || []).length === 9 &&
    !/class="hero|numeros|inicio-bloco|cta-/.test(inicio) &&
    ["carta","noite","corpos","eventos","estudos"].every(v =>
      inicio.includes('data-view-link="' + v + '"')));
  const css = fs.readFileSync(path.join(dir, "style.css"), "utf8");
  check("cards lado a lado também no celular (2 colunas, nunca 1)",
    /@media \(max-width:640px\)\{[\s\S]*?\.cards\{grid-template-columns:repeat\(2,1fr\)/.test(css) &&
    !/\.cards\{grid-template-columns:1fr/.test(css));
  check("abertura é painel bento assimétrico com dado ao vivo",
    inicio.includes('class="cards bento"') && inicio.includes('id="homeNow"') &&
    inicio.includes('id="homeTonightData"') && inicio.includes('id="homeBodiesData"') &&
    inicio.includes('id="homeEventsData"') &&
    /\.card-carta\{grid-column:span 2;grid-row:span 2\}/.test(css) &&
    (els.homeNow.innerHTML || "").includes("chip") &&
    (els.homeTonightData.textContent || "").includes("%"));
  check("foto de cada card é do assunto do card (arquivos card_*)",
    ["card_carta","card_noite","card_corpos","card_eventos","card_estudos","card_sala"]
      .every(n => inicio.includes("photos/" + n + ".jpg")) &&
    inicio.includes("photos/study_telescope.jpg") &&
    inicio.includes("photos/study_observatories.jpg"));
  check("data/hora com rótulo próprio no idioma, campo transparente",
    html.includes('id="whenTxt"') && html.includes('id="whenATxt"') &&
    html.includes('id="whenBTxt"'));
  check("landing liga ao Android 13.8.200 no GitHub",
    html.includes("https://github.com/aetheria-by/aetheria/releases/tag/13.8.200"));
  const i18n = sandbox.__aetheriaI18N;
  const landingKeys = ["nav_home", "hero_title", "feat_chart_t", "feat_chart_d",
    "feat_tonight_t", "feat_bodies_t", "feat_events_t", "feat_studies_t",
    "feat_studies_d", "uni_title", "card_class_d", "android_title",
    "card_android_d", "home_foot", "home_eyebrow", "lbl_chart", "lbl_tonight",
    "lbl_bodies", "lbl_events", "lbl_studies", "lbl_class", "lbl_android", "lbl_now"];
  check("strings da landing nos seis idiomas",
    Object.keys(i18n).every(l => landingKeys.every(k => i18n[l][k])));
  check("privacidade honesta, sem absoluto nos seis idiomas",
    Object.keys(i18n).every(l =>
      !/nada (mais )?sai|nothing (else )?leaves|nient'altro esce|res m[eé]s surt|naethin else leaves/i
        .test(Object.values(i18n[l]).join(" "))) &&
    !html.includes("<footer"));
} catch (e) {
  check("página inicial", false, e.stack.split("\n").slice(0, 3).join(" | "));
}


/* ---------- passagem completa: vistas, eventos, toque, preto puro ---------- */
try {
  const css = fs.readFileSync(path.join(dir, "style.css"), "utf8");
  const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
  const appText = fs.readFileSync(path.join(dir, "app.js"), "utf8");
  check("vistas de texto em preto puro, sem degradê nem foto de fundo",
    css.includes(".vista-texto{overflow-y:auto;background:#000}") &&
    css.includes(".vista-inicio{background:#000}") &&
    !/\.vista-(texto|inicio|carta)\{[^}]*url\(/.test(css));
  check("sem seletor solto quebrando o modo projetor",
    !css.includes("body.vista-secundaria") && css.includes("body.projetor{font-size:20px}"));
  check("alvos de toque de pelo menos 44px",
    css.includes("min-height:44px") && css.includes(".fechar{position:absolute;top:14px;right:14px;width:44px;height:44px") &&
    css.includes(".resultados button{") && css.includes("min-height:48px"));
  check("grades lado a lado no celular nas vistas de texto",
    /@media \(max-width:900px\)\{[\s\S]*?\.grade\{grid-template-columns:repeat\(2,1fr\)/.test(css) &&
    css.includes(".estudos-grade{grid-template-columns:repeat(2,1fr)}"));
  check("impressão sem o bloco comparar", html.includes('class="comparar"') &&
    css.includes(".comparar{display:none!important}"));
  check("rótulo dourado em cada vista de texto",
    ["lbl_tonight","lbl_bodies","lbl_events","lbl_studies"].every(k =>
      html.includes('class="vista-rotulo" data-i18n="' + k + '"')));
  check("eventos incluem conjunções e picos de chuva",
    (els.events.innerHTML || "").includes("Conjunção") &&
    appText.includes("function conjunctions"));
  check("categorias de Estudos traduzidas e com aria-pressed",
    appText.includes("esc(catName(c))") && appText.includes('aria-pressed="') &&
    !appText.includes('role="tab"'));
  const i18n = sandbox.__aetheriaI18N;
  check("chaves novas nos seis idiomas",
    Object.keys(i18n).every(l => ["close","apparent_size","au","conjunction",
      "search_ph","study_search_ph","skip_content","chart_aria"].every(k => i18n[l][k])));
  check("altitude em português, Heicht só no Scots",
    i18n.pt.altitude === "Altura" && i18n.sco.altitude === "Heicht" &&
    i18n.pt.magnitude === "Magnitude");
  check("vista inicial da carta enquadrada (alt 34, fov 64)",
    appText.includes("state.centerAlt = 34") && appText.includes("state.fov = 64"));
  check("ficha de pessoa sem linhas astronômicas inventadas",
    appText.includes("if (!o.noCenter)") && !appText.includes('row("", o.kind)'));
  check("busca aceita nomes dos corpos em qualquer idioma",
    appText.includes("I18N[l][b.key]"));
  check("estado ativo visível (aria-current/aria-pressed com CSS)",
    css.includes('.topo nav button[aria-current="page"]') &&
    css.includes('.categorias button[aria-pressed="true"]'));
  check("topo quebra em portátil, nav e barra sem scroll invisível",
    css.includes("@media (max-width:1380px)") &&
    !css.includes("scrollbar-width:none"));
  check("impressão legível em papel branco",
    css.includes(".miolo h3,.vista-rotulo,") && css.includes(".cartao dt,.cartao dd"));
  check("eclipses ordenados por data na renderização",
    appText.includes("sort(function (x, y)") &&
    (els.eclipses.innerHTML || "").length > 0);
  check("pico de chuva usa o override do ano (Quadrântidas 4/1)",
    appText.includes("function showerPeak") && appText.includes("peakOverrides") &&
    appText.includes('sh.visibility === "none"'));
  check("idade da Lua desde a última Lua nova, não linear",
    appText.includes("function moonAgeDays"));
  check("link partilhado leva centro e campo da carta",
    appText.includes('q.set("alt"') && appText.includes('q.set("fov"'));
  check("nomes Messier/constelações/chuvas no idioma certo",
    appText.includes("function localName") &&
    (appText.match(/localName\(/g) || []).length >= 8);
} catch (e) {
  check("passagem completa", false, e.stack.split("\n").slice(0, 3).join(" | "));
}

/* ---------- regras do projeto ---------- */
const allText = ["index.html", "app.js", "astro.js", "style.css"]
  .map(f => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
if (fs.existsSync(path.join(dir, "studies-i18n.js"))) {
  require(path.join(dir, "studies-i18n.js"));
  const si = window.AETHERIA_STUDIES_I18N, ids = Object.keys(si);
  check("Estudos traduzidos do app", ids.length >= 36 &&
    ["en","it","ru","ca","sco"].every(l => ids.every(id => si[id][l] && si[id][l].body)),
    ids.length + " verbetes × 5 idiomas");
}
check("sem signo/horóscopo", !/hor[óo]scopo|signo da lua|zod[ií]aco/i.test(allText));
check("sem analytics nem scripts de rede (só <img>)", !/google-analytics|gtag|fetch\(|XMLHttpRequest|sendBeacon/.test(allText));


/* ---------- ferramentas, laboratórios, traduções completas ---------- */
try {
  const satEdge = A.planetMagnitude("saturn", new Date("2025-03-23T00:00:00Z"));
  const satOpen = A.planetMagnitude("saturn", new Date("2017-10-15T00:00:00Z"));
  check("Saturno com termo dos anéis (borda fraca, aberto brilhante)",
    satEdge > 1.0 && satOpen < 0.8, satEdge.toFixed(2) + " / " + satOpen.toFixed(2));

  require(path.join(dir, "catalog-i18n.js"));
  const ci = window.AETHERIA_CATALOG_I18N;
  check("bios/históricos/eclipses traduzidos nos 5 idiomas",
    ["en","it","ru","ca","sco"].every(l =>
      Object.keys(ci[l].figures).length === 16 &&
      Object.keys(ci[l].historic).length === 7 &&
      Object.keys(ci[l].eclipses).length === 24 &&
      Object.values(ci[l].figures).every(f => f.name && f.bio) &&
      Object.values(ci[l].eclipses).every(e => e.region)));
  check("região de eclipse russa em cirílico, sem abreviatura solta",
    /[а-яА-Я]/.test(Object.values(ci.ru.eclipses)[0].region));

  require(path.join(dir, "glossary.js"));
  const gl = window.AETHERIA_GLOSSARY;
  check("glossário 28 termos nos seis idiomas",
    ["pt","en","it","ru","ca","sco"].every(l =>
      gl[l].length === 28 && gl[l].every(x => x.term && x.def)));

  global.localStorage = { _m: {}, getItem(k) { return this._m[k] || null; },
    setItem(k, v) { this._m[k] = v; }, removeItem(k) { delete this._m[k]; } };
  require(path.join(dir, "tools.js"));
  require(path.join(dir, "labs.js"));
  require(path.join(dir, "teacher.js"));
  const TC = window.AETHERIA_TOOLS.calc, LC = window.AETHERIA_LABS.calc;
  const tel = TC.telescope(150, 1200, 25, 52);
  check("telescópio 150/1200 ocular 25 = 48×, f/8, pupila 3,1mm",
    near(tel.magnification, 48, 0.01) && near(tel.focalRatio, 8, 0.01) &&
    near(tel.exitPupil, 3.125, 0.01) && near(tel.dawesArcsec, 0.773, 0.01));
  check("separação angular conhecida", near(TC.separation(0, 0, 90, 0), 90, 0.001));
  check("5 magnitudes = 100× brilho", near(TC.brightnessRatio(0, 5), 100, 0.01));
  check("módulo de distância 100pc = 5", near(TC.distanceModulus(100), 5, 0.001));
  check("1 pc = 3,26156 anos-luz", near(TC.convert(1, "pc", "ly"), 3.26156, 0.0001));
  check("Lua tamanho aparente ~0,52°", near(TC.angularSizeDeg(3474, 384400), 0.518, 0.005));
  check("Kepler a=4 → T=8 anos", near(LC.keplerPeriod(4), 8, 0.001));
  check("Hubble ajuste das galáxias ~70", near(LC.hubbleFit([[10,700],[20,1400],[50,3500]]), 70, 0.01));
  const cep = LC.cepheid(10, 15);
  check("Cefeida P=10d M≈-4,16, distância ~68kpc",
    near(cep.absMag, -4.16, 0.01) && near(cep.distPc, 68000, 3000), Math.round(cep.distPc) + " pc");
  check("paralaxe 0,1″ = 10 pc", near(LC.parallaxPc(0.1), 10, 0.001));
  check("trânsito Júpiter/Sol ~1%", near(LC.transitDepth(11.2, 1), 0.0105, 0.001));
  check("Doppler H-alfa 656,3→660 ≈ 1690 km/s",
    near(LC.dopplerKms(656.3, 660), 1690, 30), Math.round(LC.dopplerKms(656.3, 660)) + "");
  const cos = LC.cosmology(1);
  check("cosmologia z=1: lookback ~7,9 mil milhões anos, ~3,3 Gpc",
    near(cos.lookbackGyr, 7.9, 0.3) && near(cos.comovingMpc, 3300, 150),
    cos.lookbackGyr.toFixed(2) + " / " + Math.round(cos.comovingMpc));
  const bh = LC.blackHole(10);
  check("buraco negro 10 M☉: Rs≈29,5 km", near(bh.schwarzschildKm, 29.53, 0.05));
  const stringsOk = [window.AETHERIA_TOOLS.strings, window.AETHERIA_LABS.strings]
    .every(S => Object.values(S).every(v =>
      (v.length === 6 && v.every(x => typeof x === "string" && x)) ||
      v.every(row => Array.isArray(row) && row.length === 6 &&
        row.every(x => typeof x === "string" && x))));
  check("strings de ferramentas/labs nos seis idiomas", stringsOk);
  const appText2 = fs.readFileSync(path.join(dir, "app.js"), "utf8");
  check("busca transliterada do cirílico + aliases russos de estrelas",
    appText2.includes("CYR") && appText2.includes("STAR_RU") &&
    appText2.includes("Полярная"));
  check("chip do Sol de dia na carta", appText2.includes("sunChip") &&
    fs.readFileSync(path.join(dir, "index.html"), "utf8").includes('id="sunChip"'));
  check("meta description segue o idioma", appText2.includes('meta[name="description"]'));
  const cssText = fs.readFileSync(path.join(dir, "style.css"), "utf8");
  const teacherText = fs.readFileSync(path.join(dir, "teacher.js"), "utf8");
  const toolsText = fs.readFileSync(path.join(dir, "tools.js"), "utf8");
  check("impressão só do alvo (ficha/chave/diário/roteiro)",
    appText2.includes("printOnly") && cssText.includes("body.print-ws") &&
    cssText.includes("body.print-key") && cssText.includes("body.print-log") &&
    teacherText.includes('printOnly("print-ws")') &&
    teacherText.includes('printOnly("print-key")') &&
    toolsText.includes('printOnly("print-log")'));
  check("quiz com fim, placar e sem repetir seguida",
    teacherText.includes("quizCount >= 10") && teacherText.includes("quizLast"));
  check("diário: céu limitado a 1–5 e data com reserva",
    toolsText.includes("Math.min(5, Math.max(1") &&
    toolsText.includes("nowLocal.toISOString()"));
  check("CSV com constelação no idioma do site",
    teacherText.includes("ctx.conName(s.constellation)") &&
    teacherText.includes("ctx.conName(m.constellation)"));
} catch (e) {
  check("ferramentas e laboratórios", false, e.stack.split("\n").slice(0, 3).join(" | "));
}

console.log(failures ? "\n" + failures + " falha(s)" : "\ntudo certo");
process.exit(failures ? 1 : 0);

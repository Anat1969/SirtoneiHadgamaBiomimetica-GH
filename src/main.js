import "./styles.css";
import { FILES, LEVELS } from "./data.js";
import { SCENES } from "./scenes.js";
import { PLACES } from "./places.js";
import CATALOG from "./catalog.json";

const BIOMATIC = "https://biomatic-weld.vercel.app";
const KINGDOMS = [["animal", "חי"], ["plant", "צומח"], ["mineral", "דומם"]];
const stage = document.getElementById("stage");
const filesNav = document.getElementById("files");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const FAIL_MS = 2200;
const PLAY_MS = 5200;

/* כל מקור בקטלוג, עם הנושא ותת־הנושא שלו */
const SOURCES = CATALOG.flatMap(t => t.subs.flatMap(s =>
  s.sources.map(x => ({ ...x, topic: t, sub: s }))));
const fileOf = key => FILES.find(f => f.key === key);
const sourceOf = key => SOURCES.find(x => x.key === key);

/* הבא בתור: עוברים לאתגר הבא אחרי התיק האחרון, ולוקחים בו את המקור הראשון שעוד לא נפתח */
function nextInLine() {
  const last = sourceOf(FILES[FILES.length - 1].key);
  const start = CATALOG.indexOf(last.topic);
  for (let i = 1; i <= CATALOG.length; i++) {
    const t = CATALOG[(start + i) % CATALOG.length];
    const hit = SOURCES.find(x => x.topic === t && !fileOf(x.key));
    if (hit) return hit;
  }
  return null;
}

let file = null;
let step = 0;
let anchor = "";
let view = "steps";
let phase = "fix";
let failTimer = null;
let playTimer = null;

function readHash() {
  const [k, s] = decodeURIComponent(location.hash.slice(1)).split("/");
  file = fileOf(k) || null;
  anchor = ["place", "photo", "schema", "sheet"].includes(s) ? s : "";
  view = file && anchor && PLACES[file.key] ? "place" : "steps";
  if (anchor === "place" || (anchor === "photo" && !PLACES[file?.key]?.photo)) anchor = PLACES[file?.key]?.photo ? "photo" : "schema";
  const n = parseInt(s, 10);
  step = file && Number.isFinite(n) ? Math.min(Math.max(n, 0), file.steps.length - 1) : 0;
}

/* ניווט בתוך נושא: מכל דף לכל המחשה שלו */
function tabs(active) {
  const p = PLACES[file.key];
  if (!p) return "";
  const items = [["mech", `#${file.key}/0`, "המנגנון"], p.photo && ["photo", `#${file.key}/photo`, "התמונה"],
    ["schema", `#${file.key}/schema`, "החתך"], ["sheet", `#${file.key}/sheet`, "דף ההחלטה"]].filter(Boolean);
  return `<nav class="tabs" aria-label="ההמחשות של הנושא">${items.map(([k, h, l]) =>
    `<a href="${h}" data-tab="${k}" class="${k === active ? "current" : ""}" ${k === active ? 'aria-current="page"' : ""}>${l}</a>`).join("")}</nav>`;
}

function focusAnchor() {
  stage.querySelectorAll(".tabs a").forEach(a => {
    const on = a.dataset.tab === anchor;
    a.classList.toggle("current", on);
    if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
  const el = stage.querySelector(`#sec-${anchor}`);
  const first = stage.querySelector(".pair > :first-child");
  if (!el || el === first) scrollTo(0, 0); else el.scrollIntoView();
}

function go(n) {
  const next = Math.min(Math.max(n, 0), file.steps.length - 1);
  const target = `#${file.key}/${next}`;
  if (location.hash === target) enter(); else location.hash = target;
}

function enter() {
  clearTimeout(failTimer);
  const s = file.steps[step];
  if (s.kind === "failure" && !calm) {
    phase = "fail";
    failTimer = setTimeout(() => { phase = "fix"; paint(); }, FAIL_MS);
  } else phase = "fix";
  paint();
}

function paint() {
  const s = file.steps[step];
  const svg = stage.querySelector(".scene");
  svg.dataset.pic = step === 0 ? "nature" : "build";
  svg.dataset.flow = phase === "fail" ? s.flow : "normal";
  svg.querySelectorAll("[data-part]").forEach(el => {
    const n = +el.dataset.part;
    el.classList.toggle("on", n < step || (n === step && phase === "fix"));
    el.classList.toggle("new", n === step);
  });
  svg.querySelectorAll("[data-fail]").forEach(el =>
    el.classList.toggle("on", +el.dataset.fail === step && phase === "fail"));

  stage.querySelectorAll(".chain button").forEach((b, i) => {
    b.classList.toggle("current", i === step);
    b.classList.toggle("done", i < step);
    b.setAttribute("aria-current", i === step ? "step" : "false");
  });

  const card = stage.querySelector(".card");
  card.dataset.phase = phase;
  card.innerHTML = `
    <div class="card-top">
      <span class="mono">${step + 1} מתוך ${file.steps.length}</span>
      <span class="level level-${s.level}">${LEVELS[s.level]}</span>
    </div>
    <h2>${s.title}</h2>
    ${s.kind === "failure" ? `
      <p class="row bad"><span class="mono">מה ישתבש</span>${s.fail}</p>
      <p class="row good"><span class="mono">החלק שנולד</span>${s.part}</p>` : ""}
    <p class="text">${s.text}</p>`;

  stage.querySelector("#prev").disabled = step === 0;
  stage.querySelector("#next").disabled = step === file.steps.length - 1;
  stage.querySelector(".closing").classList.toggle("on", step === file.steps.length - 1 && phase === "fix");
}

function setPlaying(on) {
  clearInterval(playTimer);
  playTimer = null;
  const b = stage.querySelector("#play");
  if (!b) return;
  b.textContent = on ? "עצירה" : "הפעלה";
  b.classList.toggle("active", on);
  if (!on) return;
  if (step === file.steps.length - 1) go(0);
  playTimer = setInterval(() => {
    if (step >= file.steps.length - 1) return setPlaying(false);
    go(step + 1);
  }, PLAY_MS);
}

function renderNav() {
  filesNav.innerHTML = `<a href="#" class="${file ? "" : "current"}">המפה</a>` + FILES.map(f => {
    const src = sourceOf(f.key);
    return `<a href="#${f.key}/0" class="${f === file ? "current" : ""}"><span class="mono">${src.topic.name}</span>${src.name}</a>`;
  }).join("");
}

function renderMap() {
  const next = nextInLine();
  stage.innerHTML = `
  <section class="head">
    <h1>${FILES.length} מנגנונים פתוחים מתוך ${SOURCES.length}</h1>
    <p>אותו סדר כמו בביומימטיקה: אתגר, תת־נושא, ושלושה מקורות. בכל תיק רואים איך הגילוי הופך למנגנון, תקלה אחר תקלה.</p>
  </section>
  <section class="status">
    <h2>מה יש ומה חסר</h2>
    <div class="tally">
      ${[[FILES.length, "מנגנונים"], [FILES.filter(f => PLACES[f.key]).length, "הדמיות במקום"], [FILES.filter(f => PLACES[f.key]?.photo).length, "תמונות מציאותיות"], [SOURCES.length - FILES.length, "מקורות שעוד לא נפתחו"]]
        .map(([n, l]) => `<div><strong>${n}</strong><span>${l}</span></div>`).join("")}
    </div>
    <div class="table">
      <div class="tr th"><span>אתגר</span><span>מקור</span><span>מנגנון</span><span>חתך</span><span>תמונה</span></div>
      ${CATALOG.map(t => {
        const open = FILES.filter(f => sourceOf(f.key).topic === t);
        if (!open.length) return `<div class="tr"><span>${t.name}</span><span class="no">אין תיק פתוח</span><span class="no">חסר</span><span class="no">חסר</span><span class="no">חסר</span></div>`;
        return open.map(f => {
          const pl = PLACES[f.key];
          return `<div class="tr"><span>${t.name}</span><span>${sourceOf(f.key).name}</span>
            <a class="yes" href="#${f.key}/0">יש</a>
            ${pl ? `<a class="yes" href="#${f.key}/schema">יש</a>` : `<span class="no">חסר</span>`}
            ${pl?.photo ? `<a class="yes" href="#${f.key}/photo">יש</a>` : `<span class="no">חסר</span>`}</div>`;
        }).join("");
      }).join("")}
    </div>
    <p class="nextline"><span class="mono">איך ממשיכים</span>
      ${[FILES.find(f => !PLACES[f.key]) && `הדמיה במקום: ${sourceOf(FILES.find(f => !PLACES[f.key]).key).name}`,
         FILES.find(f => PLACES[f.key] && !PLACES[f.key].photo) && `תמונה מציאותית: ${sourceOf(FILES.find(f => PLACES[f.key] && !PLACES[f.key].photo).key).name}`,
         next && `המנגנון הבא בתור: ${next.name} (${next.topic.name})`].filter(Boolean).map(x => `<span>${x}</span>`).join("")}
    </p>
  </section>
  <section class="map">
    ${CATALOG.map(t => `
    <div class="topic">
      <h2>${t.name}<span class="mono">${t.subs.flatMap(s => s.sources).filter(x => fileOf(x.key)).length} מתוך ${t.subs.flatMap(s => s.sources).length}</span></h2>
      <div class="kings"><span></span>${KINGDOMS.map(k => `<span class="mono">${k[1]}</span>`).join("")}</div>
      ${t.subs.map(s => `
      <div class="subrow">
        <span>${s.name}</span>
        ${KINGDOMS.map(([k]) => {
          const x = s.sources.find(y => y.kingdom === k);
          if (!x) return `<span class="cell"></span>`;
          if (fileOf(x.key)) return `<a class="cell ready ${PLACES[x.key] ? "placed" : ""}" href="#${x.key}/0" title="${x.strategy}">${x.name}</a>`;
          return `<span class="cell ${next && next.key === x.key ? "next" : ""}" title="${x.strategy}">${x.name}</span>`;
        }).join("")}
      </div>`).join("")}
    </div>`).join("")}
  </section>
  <section class="maplegend">
    <span><span class="cell ready" style="background:var(--nav);color:#fff">תיק פתוח</span></span>
    <span><span class="cell ready placed" style="background:var(--nav);color:#fff">תיק עם הדמיה במקום</span></span>
    <span><span class="cell next">הבא בתור</span></span>
    <span><span class="cell">עוד לא נפתח</span></span>
    <a class="cell ready" href="${BIOMATIC}" target="_blank" rel="noopener">אל מהטבע אל הבניין</a>
  </section>`;
}

function renderFile() {
  const src = sourceOf(file.key);
  stage.innerHTML = `
  <section class="head">
    <div class="crumb">
      <a href="#">המפה</a><span>${src.topic.name}</span><span>${src.sub.name}</span><span>${src.name}</span>
      <a href="${BIOMATIC}/#${src.topic.key}/${src.sub.key}" target="_blank" rel="noopener">המקור בביומימטיקה</a>
    </div>
    <h1>${file.insight}</h1>
    <p>${file.lead}</p>
    ${tabs("mech")}
  </section>
  <section class="work">
    <aside class="side">
      <ol class="chain">
        ${file.steps.map((s, i) => `<li><button type="button" data-i="${i}" class="k-${s.kind}">
          <span class="mono">${i + 1}</span><span>${s.title}</span></button></li>`).join("")}
      </ol>
      <article class="card" aria-live="polite"></article>
      <div class="controls">
        <button type="button" id="prev">הקודם</button>
        <button type="button" id="next" class="primary">הבא</button>
        <button type="button" id="play">הפעלה</button>
      </div>
    </aside>
    <figure class="draw">
      ${SCENES[file.scene]()}
      <figcaption>
        ${file.legend
          ? file.legend.map(([l, c]) => `<span class="key custom" style="--c:${c}">${l}</span>`).join("")
          : `<span class="key air">זרימה</span><span class="key wind">סביבה</span>`}
        <span class="key bad">תקלה</span><span class="key good">חלק שנולד</span>
      </figcaption>
    </figure>
  </section>
  <section class="closing">
    <div class="size">
      <span class="mono">סדר גודל</span>
      <strong>${file.sizing.figure}</strong>
      <p>${file.sizing.text}</p>
      <small>${file.sizing.note}</small>
    </div>
    <div class="novel">
      <span class="mono">מה אולי חדש · ${LEVELS.guess}</span>
      <p><mark>${file.novelty}</mark></p>
      <small>${file.disclaimer}</small>
    </div>
    <div class="refs">
      <span class="mono">מקורות</span>
      <ul>${file.refs.map(r => `<li>${r}</li>`).join("")}</ul>
    </div>
  </section>
  ${tabs("mech")}`;

  stage.querySelector(".chain").addEventListener("click", e => {
    const b = e.target.closest("button");
    if (b) { setPlaying(false); go(+b.dataset.i); }
  });
  stage.querySelector("#prev").addEventListener("click", () => { setPlaying(false); go(step - 1); });
  stage.querySelector("#next").addEventListener("click", () => { setPlaying(false); go(step + 1); });
  stage.querySelector("#play").addEventListener("click", () => setPlaying(!playTimer));
  enter();
}

function renderPlace() {
  const src = sourceOf(file.key);
  const p = PLACES[file.key];
  const list = a => `<ul>${a.map(x => `<li>${x}</li>`).join("")}</ul>`;
  stage.innerHTML = `
  <section class="head">
    <div class="crumb">
      <a href="#">המפה</a><span>${src.topic.name}</span><span>${src.name}</span>
    </div>
    <h1>${p.title}</h1>
    <p>${p.lead}</p>
    ${tabs(anchor)}
  </section>
  <section class="place">
    <div class="pair" style="--pos:50%">
      ${p.photo ? `<figure class="pane" id="sec-photo">
        <figcaption class="mono">התמונה</figcaption>
        <div class="compare">
          <div class="layer"><img src="${p.photo.before}" alt="${p.before.label}"></div>
          <div class="layer top"><img src="${p.photo.after}" alt="${p.after.label}"></div>
          <span class="cut"></span>
          <span class="tag tag-before">${p.before.label}</span>
          <span class="tag tag-after">${p.after.label}</span>
        </div>
      </figure>` : ""}
      <figure class="pane" id="sec-schema">
        <figcaption class="mono">החתך</figcaption>
        <div class="compare">
          <div class="layer">${p.before.svg()}</div>
          <div class="layer top">${p.after.svg()}</div>
          <span class="cut"></span>
          <span class="tag tag-before">${p.before.label}</span>
          <span class="tag tag-after">${p.after.label}</span>
        </div>
      </figure>
    </div>
    <div class="slide">
      <button type="button" data-pos="100">${p.after.label}</button>
      <input type="range" id="pos" min="0" max="100" value="50" aria-label="מעבר בין היום למוצע">
      <button type="button" data-pos="0">${p.before.label}</button>
    </div>
    ${p.photo ? `<small class="photonote">${p.photo.note}</small>` : ""}
    <div class="two">
      <div><span class="mono">${p.after.label}</span>${list(p.after.points)}</div>
      <div><span class="mono">${p.before.label}</span>${list(p.before.points)}</div>
    </div>
  </section>
  <section class="mech">
    <a class="mini" href="#${file.key}/0" aria-label="המנגנון: ${file.insight}">${SCENES[file.scene]()}</a>
    <div>
      <span class="mono">המנגנון שמאחורי ההדמיה</span>
      <h2>${file.insight}</h2>
      <p>${file.steps.length - 2} חלקים, וכל אחד מהם הוא תשובה לתקלה אחת.</p>
      <a class="tolink" href="#${file.key}/0">לראות אותו נבנה, תקלה אחר תקלה</a>
    </div>
  </section>
  <section class="scales">
    <h2>מי מחזיק איזה חלק</h2>
    <div class="three">
      ${p.scales.map(([scale, who, what]) => `<div><span class="mono">${scale}</span><strong>${who}</strong><p>${what}</p></div>`).join("")}
    </div>
  </section>
  <section class="sheet" id="sec-sheet">
    <h2>דף החלטה <span class="level">${LEVELS.reading}</span></h2>
    <div class="three">
      ${p.sheet.map(([h, a]) => `<div><span class="mono">${h}</span>${list(a)}</div>`).join("")}
    </div>
    <p class="first"><span class="mono">הצעד הראשון</span><mark>${p.first}</mark></p>
    <small>${p.note}</small>
    <div class="slide end">
      <button type="button" id="print">הדפסת הדף</button>
    </div>
  </section>
  ${tabs("")}`;

  const fig = stage.querySelector(".pair");
  const mini = stage.querySelector(".mini svg");
  mini.dataset.pic = "build"; mini.dataset.flow = "normal";
  mini.querySelectorAll("[data-part]").forEach(el => el.classList.add("on"));
  const range = stage.querySelector("#pos");
  const set = v => { range.value = v; fig.style.setProperty("--pos", v + "%"); };
  range.addEventListener("input", () => set(range.value));
  stage.querySelectorAll("[data-pos]").forEach(b => b.addEventListener("click", () => set(b.dataset.pos)));
  stage.querySelector("#print").addEventListener("click", () => print());
}

function render() {
  clearTimeout(failTimer);
  clearInterval(playTimer);
  playTimer = null;
  renderNav();
  if (file && view === "place") renderPlace(); else if (file) renderFile(); else renderMap();
  scrollTo(0, 0);
  if (file && view === "place") focusAnchor();
}

addEventListener("hashchange", () => {
  const prev = file, was = view;
  readHash();
  if (file && file === prev && view === "place" && was === "place") focusAnchor();
  else if (file !== prev || !file || view !== was) render(); else enter();
});
addEventListener("keydown", e => {
  if (!file || view === "place" || e.target.closest("ai-menu, input, textarea")) return;
  if (e.key === "ArrowLeft") go(step + 1);
  if (e.key === "ArrowRight") go(step - 1);
});

readHash();
render();

if ("serviceWorker" in navigator && import.meta.env.PROD) navigator.serviceWorker.register("/sw.js");

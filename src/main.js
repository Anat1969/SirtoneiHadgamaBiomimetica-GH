import "./styles.css";
import { FILES, LEVELS } from "./data.js";
import { SCENES } from "./scenes.js";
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
let phase = "fix";
let failTimer = null;
let playTimer = null;

function readHash() {
  const [k, s] = decodeURIComponent(location.hash.slice(1)).split("/");
  file = fileOf(k) || null;
  const n = parseInt(s, 10);
  step = file && Number.isFinite(n) ? Math.min(Math.max(n, 0), file.steps.length - 1) : 0;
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
          if (fileOf(x.key)) return `<a class="cell ready" href="#${x.key}/0" title="${x.strategy}">${x.name}</a>`;
          return `<span class="cell ${next && next.key === x.key ? "next" : ""}" title="${x.strategy}">${x.name}</span>`;
        }).join("")}
      </div>`).join("")}
    </div>`).join("")}
  </section>
  <section class="maplegend">
    <span><span class="cell ready" style="background:var(--ink);color:#fff">תיק פתוח</span></span>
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
  </section>`;

  stage.querySelector(".chain").addEventListener("click", e => {
    const b = e.target.closest("button");
    if (b) { setPlaying(false); go(+b.dataset.i); }
  });
  stage.querySelector("#prev").addEventListener("click", () => { setPlaying(false); go(step - 1); });
  stage.querySelector("#next").addEventListener("click", () => { setPlaying(false); go(step + 1); });
  stage.querySelector("#play").addEventListener("click", () => setPlaying(!playTimer));
  enter();
}

function render() {
  clearTimeout(failTimer);
  clearInterval(playTimer);
  playTimer = null;
  renderNav();
  if (file) renderFile(); else renderMap();
  scrollTo(0, 0);
}

addEventListener("hashchange", () => {
  const prev = file;
  readHash();
  if (file !== prev || !file) render(); else enter();
});
addEventListener("keydown", e => {
  if (!file || e.target.closest("ai-menu, input, textarea")) return;
  if (e.key === "ArrowLeft") go(step + 1);
  if (e.key === "ArrowRight") go(step - 1);
});

readHash();
render();

if ("serviceWorker" in navigator && import.meta.env.PROD) navigator.serviceWorker.register("/sw.js");

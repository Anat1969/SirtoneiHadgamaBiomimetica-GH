import "./styles.css";
import { FILES, LEVELS } from "./data.js";
import { SCENES } from "./scenes.js";

const stage = document.getElementById("stage");
const filesNav = document.getElementById("files");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const FAIL_MS = 2200;
const PLAY_MS = 5200;

let file = FILES[0];
let step = 0;
let phase = "fix";
let failTimer = null;
let playTimer = null;

function readHash() {
  const [k, s] = decodeURIComponent(location.hash.slice(1)).split("/");
  file = FILES.find(f => f.key === k) || FILES[0];
  const n = parseInt(s, 10);
  step = Number.isFinite(n) ? Math.min(Math.max(n, 0), file.steps.length - 1) : 0;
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
  b.textContent = on ? "עצירה" : "הפעלה";
  b.classList.toggle("active", on);
  if (!on) return;
  if (step === file.steps.length - 1) go(0);
  playTimer = setInterval(() => {
    if (step >= file.steps.length - 1) return setPlaying(false);
    go(step + 1);
  }, PLAY_MS);
}

function render() {
  filesNav.innerHTML = FILES.map(f =>
    `<a href="#${f.key}/0" class="${f === file ? "current" : ""}"><span class="mono">${f.topic}</span>${f.name}</a>`).join("");

  stage.innerHTML = `
  <section class="head">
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
        <span class="key air">אוויר</span><span class="key wind">רוח</span>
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

addEventListener("hashchange", () => {
  const prev = file;
  readHash();
  if (file !== prev) render(); else enter();
});
addEventListener("keydown", e => {
  if (e.target.closest("ai-menu, input, textarea")) return;
  if (e.key === "ArrowLeft") go(step + 1);
  if (e.key === "ArrowRight") go(step - 1);
});

readHash();
render();

if ("serviceWorker" in navigator && import.meta.env.PROD) navigator.serviceWorker.register("/sw.js");

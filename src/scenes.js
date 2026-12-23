/* תשריטים. כל סצנה מחזירה SVG אחד עם שתי תמונות: הטבע (שלב 0) והבניין (שלב 1 והלאה).
   data-part="N": החלק שנולד בשלב N. data-fail="N": סימון התקלה של שלב N. */

const t = (x, y, s, cls = "") =>
  `<text x="${x}" y="${y}" class="lbl ${cls}">${s}</text>`;

function ventilation() {
  const floors = [222, 295, 368];
  return `
<svg class="scene" viewBox="0 0 800 520" role="img" aria-label="תשריט המנגנון">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#EEF3FA"/><stop offset="1" stop-color="#FFFFFF"/>
    </linearGradient>
    <linearGradient id="soil" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#D9D4CA"/><stop offset="1" stop-color="#F3F1EC"/>
    </linearGradient>
    <pattern id="mesh" width="6" height="6" patternUnits="userSpaceOnUse">
      <path d="M0 6L6 0" stroke="#1F7A4D" stroke-width="1.4"/>
    </pattern>
  </defs>
  <rect width="800" height="520" fill="url(#sky)"/>

  <!-- הטבע: המחילה -->
  <g class="pic pic-nature">
    <path d="M0 300H150l50-14 50 14H540l60-62 60 62H800V520H0Z" fill="url(#soil)"/>
    <path d="M0 300H150l50-14 50 14H540l60-62 60 62H800" fill="none" stroke="#111" stroke-width="2.5"/>
    <path d="M200 290V400q0 34 34 34H566q34 0 34-34V242" fill="none" stroke="#fff" stroke-width="30" stroke-linecap="round"/>
    <path class="flow" d="M200 250V400q0 34 34 34H566q34 0 34-34V190q0-30 40-30H780"/>
    <g class="wind">
      <path class="w fast" d="M20 190H560M660 190H780"/>
      <path class="w fast" d="M20 150H780"/>
      <path class="w slow" d="M20 268H140M270 268H500"/>
    </g>
    ${t(470, 132, "תלולית גבוהה: רוח מהירה, לחץ נמוך")}
    ${t(60, 248, "תלולית שטוחה: אוויר טרי נכנס")}
    ${t(300, 470, "מחילה באורך 10 עד 30 מטר", "dim")}
  </g>

  <!-- היישום: הבניין -->
  <g class="pic pic-build">
    <rect x="0" y="440" width="800" height="80" fill="url(#soil)"/>
    <path d="M0 440H800" stroke="#111" stroke-width="2.5"/>
    <rect x="252" y="152" width="312" height="288" fill="#fff" stroke="#111" stroke-width="2.5"/>
    ${floors.map(y => `<path d="M252 ${y}H508" stroke="#111" stroke-width="1.5"/>`).join("")}
    <rect x="508" y="60" width="38" height="380" fill="#F1F1EF" stroke="#111" stroke-width="2"/>
    <path d="M508 400v26M508 330v26M508 257v26M508 184v26" stroke="#F1F1EF" stroke-width="5"/>
    <path d="M252 398v28" stroke="#fff" stroke-width="6"/>

    <g class="wind">
      <path class="w fast" d="M20 40H480M580 40H780"/>
      <path class="w fast" d="M20 84H470"/>
      <path class="w slow" d="M20 300H230"/>
      <path class="w slow" d="M20 372H200"/>
    </g>

    <path class="flow" d="M120 412H527V40q0-22 40-22H780"/>
    ${[195, 268, 341].map(y => `<path class="flow branch" d="M430 ${y}H527"/>`).join("")}

    <!-- 2: אין רוח -->
    <g data-fail="2">${t(60, 200, "אין רוח", "bad")}</g>
    <g data-part="2">
      <rect x="508" y="60" width="38" height="92" fill="#1D1D1D"/>
      <circle cx="660" cy="96" r="20" fill="#FFE45C" stroke="#111" stroke-width="1.5"/>
      <path d="M632 96H560M640 116l-56 24" stroke="#E0A800" stroke-width="2" stroke-dasharray="5 5"/>
      <circle cx="527" cy="176" r="13" fill="#fff" stroke="#1F7A4D" stroke-width="3"/>
      <path class="fan" d="M527 165v22M516 176h22" stroke="#1F7A4D" stroke-width="3"/>
      ${t(574, 181, "מאוורר גיבוי", "good")}
      ${t(574, 150, "ראש פיר כהה", "good")}
    </g>

    <!-- 3: הרוח מתהפכת -->
    <g data-fail="3">
      <path d="M780 40H580" stroke="#C8321E" stroke-width="3"/>
      <path d="M592 32l-14 8 14 8" fill="none" stroke="#C8321E" stroke-width="3"/>
      ${t(600, 24, "משב נגדי", "bad")}
    </g>
    <g data-part="3">
      <path d="M494 60h66l-12-20h-42Z" fill="#fff" stroke="#1F7A4D" stroke-width="3"/>
      <path d="M498 30h58" stroke="#1F7A4D" stroke-width="4"/>
      <path d="M510 214l34-14" stroke="#1F7A4D" stroke-width="4"/>
      ${t(574, 60, "כיפה לכל כיוון", "good")}
      ${t(574, 214, "מדף אל־חוזר", "good")}
    </g>

    <!-- 4: הרחוב נכנס -->
    <g data-fail="4">
      <rect x="92" y="414" width="70" height="20" fill="#555"/>
      <circle cx="108" cy="436" r="7" fill="#111"/><circle cx="146" cy="436" r="7" fill="#111"/>
      <g class="soot"><circle cx="180" cy="408" r="4"/><circle cx="204" cy="398" r="3"/><circle cx="222" cy="414" r="4"/><circle cx="196" cy="420" r="3"/><circle cx="238" cy="404" r="3"/></g>
      ${t(60, 384, "פיח מהרחוב", "bad")}
    </g>
    <g data-part="4">
      <rect x="244" y="394" width="16" height="36" fill="url(#mesh)" stroke="#1F7A4D" stroke-width="2"/>
      <path d="M150 440V372" stroke="#111" stroke-width="3"/>
      <circle cx="150" cy="346" r="42" fill="#DDEBDD" stroke="#1F7A4D" stroke-width="2"/>
      <circle cx="196" cy="366" r="26" fill="#DDEBDD" stroke="#1F7A4D" stroke-width="2"/>
      ${t(60, 290, "חצר מוצלת ומסנן", "good")}
    </g>

    <!-- 5: חורף -->
    <g data-fail="5">
      <path class="heat" d="M516 20q8-10 0-20M530 20q8-10 0-20M544 20q8-10 0-20"/>
      ${t(600, 24, "החום בורח", "bad")}
    </g>
    <g data-part="5">
      <path d="M510 252h34" stroke="#1F7A4D" stroke-width="5"/>
      <circle cx="527" cy="252" r="4" fill="#1F7A4D"/>
      ${t(574, 257, "תריס מווסת", "good")}
    </g>

    <!-- 6: שריפה -->
    <g data-fail="6">
      <path class="smoke" d="M300 404H527V268H380"/>
      ${t(280, 392, "עשן עולה בפיר", "bad")}
    </g>
    <g data-part="6">
      ${[190, 263, 336, 406].map(y => `<rect x="500" y="${y}" width="14" height="14" fill="#1F7A4D"/>`).join("")}
      ${t(574, 350, "מדף אש בכל קומה", "good")}
    </g>

    ${t(196, 468, "קליטה נמוכה", "dim")}
    ${t(580, 468, "פיר מעל קו הגגות", "dim")}
  </g>
</svg>`;
}

function paving() {
  const gaps = [147, 247, 347, 447, 547, 647];
  const blocks = Array.from({ length: 12 }, (_, i) => 100 + 50 * i);
  return `
<svg class="scene" viewBox="0 0 800 520" role="img" aria-label="תשריט המנגנון">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#E9EEF4"/><stop offset="1" stop-color="#FFFFFF"/>
    </linearGradient>
    <linearGradient id="soil" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#D9D4CA"/><stop offset="1" stop-color="#F3F1EC"/>
    </linearGradient>
    <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F2F8FB"/><stop offset="1" stop-color="#D5E7F0"/>
    </linearGradient>
    <pattern id="stones" width="26" height="22" patternUnits="userSpaceOnUse">
      <rect width="26" height="22" fill="#F4F2EE"/>
      <path d="M2 8l5-5 7 2 2 6-6 5-7-2Z M16 14l5-3 4 3-1 6-6 1Z" fill="#CFCBC2" stroke="#9D988D" stroke-width=".8"/>
    </pattern>
    <pattern id="mesh" width="6" height="6" patternUnits="userSpaceOnUse">
      <path d="M0 6L6 0" stroke="#1F7A4D" stroke-width="1.4"/>
    </pattern>
  </defs>
  <rect width="800" height="520" fill="url(#sky)"/>

  <!-- הטבע: הספוג -->
  <g class="pic pic-nature">
    <rect width="800" height="520" fill="url(#sea)"/>
    <rect y="450" width="800" height="70" fill="url(#soil)"/>
    <path d="M0 450H800" stroke="#111" stroke-width="2.5"/>
    <path d="M310 450C270 330 300 220 340 170H460C500 220 530 330 490 450Z" fill="#E8CDAF" stroke="#111" stroke-width="2.5"/>
    <path d="M352 450C334 340 352 240 372 172H428C448 240 466 340 448 450Z" fill="#D5E7F0" stroke="#111" stroke-width="1.5"/>
    ${[250, 310, 370, 425].map(y => `<path class="flow branch" d="M190 ${y}H372"/><path class="flow branch" d="M610 ${y}H428"/>`).join("")}
    <path class="flow" d="M400 430V40"/>
    ${t(30, 150, "נקבוביות קטנות בכל הגוף: המים נכנסים")}
    ${t(440, 80, "פתח פליטה אחד רחב: המים יוצאים")}
    ${t(280, 490, "הגוף הוא בעיקר חלל", "dim")}
  </g>

  <!-- היישום: חתך רחוב -->
  <g class="pic pic-build">
    <g class="rain">${[130, 200, 270, 340, 410, 480, 550, 620, 690].map((x, i) => `<path d="M${x} ${10 + (i % 3) * 14}V186"/>`).join("")}</g>
    <path d="M0 200H100V380H700V200H800V520H0Z" fill="url(#soil)"/>
    <rect x="100" y="238" width="600" height="142" fill="url(#stones)"/>
    <rect class="water" x="100" y="238" width="600" height="142" fill="#2F6FDE" opacity=".3"/>
    <rect x="100" y="224" width="600" height="14" fill="#E9E5DC"/>
    ${blocks.map(x => `<rect x="${x}" y="200" width="44" height="24" fill="#fff" stroke="#111" stroke-width="2"/>`).join("")}
    <path d="M0 200H100M700 200H800" stroke="#111" stroke-width="2.5"/>
    <path d="M100 224V380H700V224" fill="none" stroke="#111" stroke-width="2"/>
    <circle cx="748" cy="436" r="24" fill="#fff" stroke="#111" stroke-width="2.5"/>
    <path d="M700 372L736 414" stroke="#111" stroke-width="7"/>
    <path d="M700 372L736 414" stroke="#fff" stroke-width="3"/>

    ${gaps.map(x => `<path class="flow branch in" d="M${x} 190V366"/>`).join("")}
    ${[200, 400, 600].map(x => `<path class="flow branch seep" d="M${x} 384V436"/>`).join("")}
    <path class="flow out" d="M120 372H700L742 422"/>

    <!-- 2: סתימה -->
    <g data-fail="2">
      ${gaps.map(x => `<rect x="${x - 6}" y="196" width="12" height="8" fill="#7A5A3A"/>`).join("")}
      <path class="runoff" d="M110 192H790"/>
      ${t(120, 120, "המישקים נסתמו: המים זורמים על פני השטח", "bad")}
    </g>
    <g data-part="2">
      ${gaps.map(x => `<rect x="${x - 3}" y="200" width="6" height="24" fill="#1F7A4D"/>`).join("")}
      ${t(120, 470, "מישקים רחבים עם חצץ שנשאב ומוחלף", "good")}
    </g>

    <!-- 3: קרקע חרסיתית -->
    <g data-fail="3">
      <path d="M100 384H700" stroke="#C8321E" stroke-width="5"/>
      ${t(120, 430, "קרקע חרסיתית: המים לא מחלחלים", "bad")}
    </g>
    <g data-part="3">
      <path d="M108 372H700" stroke="#1F7A4D" stroke-width="7" stroke-dasharray="14 5"/>
      ${t(120, 470, "צינור ניקוז מחורר בתחתית המאגר", "good")}
    </g>

    <!-- 4: נגר מזוהם -->
    <g data-fail="4">
      <rect x="250" y="168" width="90" height="24" fill="#555"/>
      <circle cx="270" cy="194" r="8" fill="#111"/><circle cx="320" cy="194" r="8" fill="#111"/>
      <g class="soot drop"><circle cx="247" cy="250" r="4"/><circle cx="347" cy="290" r="4"/><circle cx="347" cy="340" r="3"/><circle cx="247" cy="320" r="3"/><circle cx="400" cy="410" r="4"/></g>
      ${t(120, 120, "שמן ופיח מהכביש יורדים אל מי התהום", "bad")}
    </g>
    <g data-part="4">
      <rect x="100" y="224" width="600" height="14" fill="url(#mesh)" stroke="#1F7A4D" stroke-width="1.5"/>
      ${t(120, 470, "שכבת סינון מעל המאגר", "good")}
    </g>

    <!-- 5: סופה חריגה -->
    <g data-fail="5">
      <rect x="100" y="184" width="600" height="16" fill="#2F6FDE" opacity=".45"/>
      ${t(120, 120, "סופה חריגה: המאגר מלא והרחוב מוצף", "bad")}
    </g>
    <g data-part="5">
      <path d="M700 250H730V412" fill="none" stroke="#1F7A4D" stroke-width="7"/>
      ${t(120, 470, "גלישת חירום מראש המאגר אל הביוב", "good")}
    </g>

    <!-- 6: עומס -->
    <g data-fail="6">
      <rect x="380" y="130" width="170" height="56" fill="#555"/>
      <circle cx="410" cy="190" r="10" fill="#111"/><circle cx="520" cy="190" r="10" fill="#111"/>
      <path d="M465 244v60M450 290l15 18 15-18" fill="none" stroke="#C8321E" stroke-width="4"/>
      ${t(120, 120, "משאית: מאגר שכולו חלל שוקע", "bad")}
    </g>
    <g data-part="6">
      <path d="M100 308H700" stroke="#1F7A4D" stroke-width="4" stroke-dasharray="3 7"/>
      ${t(120, 470, "אגרגט זוויתי שננעל, ורשת ייצוב", "good")}
    </g>

    ${t(450, 60, "ריצוף מנוקב: קולט בכל נקודה", "dim")}
    ${t(540, 500, "מוצא צר אל הביוב", "dim")}
  </g>
</svg>`;
}

function damper() {
  const floors = [120, 200, 280, 360];
  const stories = [[440, 360], [360, 280], [280, 200], [200, 120]];
  return `
<svg class="scene" viewBox="0 0 800 520" role="img" aria-label="תשריט המנגנון">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#EEF1F5"/><stop offset="1" stop-color="#FFFFFF"/>
    </linearGradient>
    <linearGradient id="soil" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#D9D4CA"/><stop offset="1" stop-color="#F3F1EC"/>
    </linearGradient>
    <pattern id="spongy" width="9" height="9" patternUnits="userSpaceOnUse">
      <rect width="9" height="9" fill="#F6EFE2"/><circle cx="4.5" cy="4.5" r="2.4" fill="none" stroke="#9D8F78" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="800" height="520" fill="url(#sky)"/>

  <!-- הטבע: ראש הנקר -->
  <g class="pic pic-nature">
    <rect x="628" width="110" height="520" fill="#B9A58C" stroke="#111" stroke-width="2.5"/>
    <path d="M650 60v90M690 200v120M662 380v90M712 40v60" stroke="#8C7A62" stroke-width="2"/>
    <g transform="translate(-237 -90) scale(1.4)">
    <g class="peck">
      <path d="M455 268C420 345 300 345 296 250C294 165 400 148 452 228" fill="none" stroke="#7A4E8A" stroke-width="7" stroke-linecap="round"/>
      <circle cx="380" cy="250" r="78" fill="#F4F1EC" stroke="#111" stroke-width="2.5"/>
      <ellipse cx="436" cy="250" rx="20" ry="50" fill="url(#spongy)" stroke="#111" stroke-width="1.2"/>
      <ellipse cx="368" cy="246" rx="36" ry="28" fill="#E7B9B0" stroke="#111" stroke-width="1.5"/>
      <path d="M455 228L612 250L455 272Z" fill="#fff" stroke="#111" stroke-width="2.5"/>
      <path d="M455 250H612" stroke="#111" stroke-width="1.5"/>
      <path d="M455 228L612 250L455 250Z" fill="#D8D2C6"/>
      <circle cx="430" cy="214" r="5" fill="#111"/>
      <path class="flow" d="M612 250H470C440 345 300 345 296 250"/>
    </g>
    </g>
    ${t(20, 90, "לשון ארוכה עוטפת את הגולגולת")}
    ${t(20, 450, "מוח קטן: סופג מעט אנרגיה")}
    ${t(330, 130, "עצם ספוגית מאחורי המקור", "dim")}
    ${t(440, 350, "מקור בשתי שכבות", "dim")}
  </g>

  <!-- היישום: שלד בניין ברעידה -->
  <g class="pic pic-build">
    <rect y="440" width="800" height="80" fill="url(#soil)"/>
    <path d="M0 440H800" stroke="#111" stroke-width="2.5"/>
    <g class="quake"><path d="M120 472H680M140 462l-20 10 20 10M660 462l20 10-20 10" fill="none" stroke="#9AA3AE" stroke-width="3"/></g>

    <g class="frame">
      <path d="M280 440V120H520V440" fill="none" stroke="#111" stroke-width="6"/>
      ${floors.slice(1).map(y => `<path d="M280 ${y}H520" stroke="#111" stroke-width="5"/>`).join("")}
      ${stories.map(([b, a]) => `<path d="M290 ${b - 4}L510 ${a + 4}" stroke="#111" stroke-width="2.5"/>
        <g transform="translate(400 ${(a + b) / 2}) rotate(-20)"><rect x="-30" y="-9" width="60" height="18" fill="#111"/><rect x="-18" y="-4" width="36" height="8" fill="#fff"/></g>`).join("")}
      <path class="flow" d="M280 440V124"/><path class="flow" d="M520 440V124"/>
      ${stories.map(([b, a]) => `<path class="flow branch" d="M290 ${b - 4}L366 ${b - 4 - 27}"/>`).join("")}

      <g data-fail="2">${stories.slice(0, 2).map(([b, a]) => `<path d="M496 ${a + 20}l28-28M496 ${a - 8}l28 28" stroke="#C8321E" stroke-width="5"/>`).join("")}</g>
      <g data-part="2">${stories.map(([b, a]) => `<rect x="280" y="${b - 22}" width="22" height="22" fill="#1F7A4D"/><rect x="498" y="${a}" width="22" height="22" fill="#1F7A4D"/>`).join("")}</g>

      <g data-part="3"><rect x="524" y="120" width="14" height="320" fill="#1F7A4D"/></g>

      <g data-fail="4"><path class="heat" d="M330 100q10-12 0-24M400 100q10-12 0-24M470 100q10-12 0-24"/></g>
      <g data-part="4">
        <rect x="262" y="420" width="276" height="8" fill="#111"/>
        ${[266, 384, 502].map(x => `<rect x="${x}" y="428" width="32" height="12" fill="#1F7A4D"/><path d="M${x} 432h32M${x} 436h32" stroke="#fff" stroke-width="1.2"/>`).join("")}
      </g>

      <g data-part="5"><path d="M300 436V124M500 436V124" stroke="#1F7A4D" stroke-width="3" stroke-dasharray="10 6"/></g>

      <g data-fail="6">${stories.map(([b, a]) => `<g transform="translate(400 ${(a + b) / 2}) rotate(-20)"><rect x="-30" y="-9" width="60" height="18" fill="#C8321E"/></g>`).join("")}</g>
      <g data-part="6">${stories.map(([b, a]) => `<g transform="translate(400 ${(a + b) / 2}) rotate(-20)"><circle cx="-38" r="6" fill="#1F7A4D"/><circle cx="38" r="6" fill="#1F7A4D"/></g>`).join("")}</g>
    </g>

    <g data-fail="3"><path d="M280 440L250 360H490L520 440" fill="none" stroke="#C8321E" stroke-width="4" stroke-dasharray="9 6"/></g>
    <g data-fail="5"><path d="M280 440L246 120H486L520 440" fill="none" stroke="#C8321E" stroke-width="4" stroke-dasharray="9 6"/></g>

    <g data-fail="2">${t(570, 250, "החיבור נשבר ראשון", "bad")}</g>
    <g data-part="2">${t(570, 250, "חיבורים חזקים מהבולם", "good")}</g>
    <g data-fail="3">${t(20, 400, "קומה רכה: כל התזוזה כאן", "bad")}</g>
    <g data-part="3">${t(570, 250, "עמוד שדרה קשיח", "good")}</g>
    <g data-fail="4">${t(570, 90, "הרעידה עוברת למעלה", "bad")}</g>
    <g data-part="4">${t(570, 420, "מבודדים בבסיס", "good")}</g>
    <g data-fail="5">${t(20, 250, "הבניין נשאר עקום", "bad")}</g>
    <g data-part="5">${t(570, 250, "כבל מתוח שמחזיר למרכז", "good")}</g>
    <g data-fail="6">${t(570, 250, "הבולמים שחוקים", "bad")}</g>
    <g data-part="6">${t(570, 250, "בולם בברגים, מוחלף", "good")}</g>

    ${t(20, 500, "האדמה זזה", "dim")}
    ${t(570, 160, "בולם בכל קומה", "dim")}
  </g>
</svg>`;
}

function glazing() {
  const trees = [250, 400, 550];
  const shelves = [176, 212, 248, 284, 320, 356, 392];
  return `
<svg class="scene" viewBox="0 0 800 520" role="img" aria-label="תשריט המנגנון">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#EEF1F5"/><stop offset="1" stop-color="#FFFFFF"/>
    </linearGradient>
    <linearGradient id="soil" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#D9D4CA"/><stop offset="1" stop-color="#F3F1EC"/>
    </linearGradient>
  </defs>
  <rect width="800" height="520" fill="url(#sky)"/>

  <!-- הטבע: חתך בקשקש של הכנף -->
  <g class="pic pic-nature">
    <rect y="420" width="800" height="100" fill="#CDBFA8"/>
    <path d="M0 420H800" stroke="#111" stroke-width="2.5"/>
    ${trees.map(x => `<rect x="${x - 6}" y="160" width="12" height="260" fill="#B9A58C" stroke="#111" stroke-width="1.5"/>
      ${shelves.map(y => `<rect x="${x - 48}" y="${y}" width="96" height="12" fill="#D9CDB8" stroke="#111" stroke-width="1.5"/>`).join("")}`).join("")}
    <path class="ray white" d="M110 30L400 176"/>
    <path class="ray blue" d="M400 176L690 30"/>
    <path class="ray white fade" d="M400 190V410"/>
    ${t(560, 110, "רק הכחול מוחזר")}
    ${t(20, 130, "אור לבן נכנס")}
    ${t(20, 470, "אין פיגמנט כחול: רק סידור", "dim")}
    ${t(440, 470, "שאר הצבעים נבלעים", "dim")}
    ${t(610, 300, "מדפים בעובי אורך גל", "dim")}
  </g>

  <!-- היישום: חתך בחזית מזוגגת -->
  <g class="pic pic-build">
    <rect y="460" width="800" height="60" fill="url(#soil)"/>
    <path d="M0 460H800" stroke="#111" stroke-width="2.5"/>
    <rect x="400" y="80" width="400" height="380" fill="#fff"/>
    <path d="M380 80H800" stroke="#111" stroke-width="6"/>
    <rect x="380" y="80" width="20" height="380" fill="#DDEAF2" stroke="#111" stroke-width="2"/>
    <path d="M374 84V456M368 84V456" stroke="#111" stroke-width="2.5"/>
    <circle cx="80" cy="70" r="26" fill="#FFE45C" stroke="#111" stroke-width="1.5"/>

    <path class="ray vis" d="M112 86L380 250L760 452"/>
    <path class="ray ir" d="M106 104L366 300"/>
    <path class="ray ir bounce" d="M366 300L150 452"/>
    <path class="ray ir leak" d="M366 300L690 452"/>

    <!-- 2: אבק ושריטות -->
    <g data-fail="2">
      <g class="soot">${[120, 200, 280, 360, 430].map(y => `<circle cx="362" cy="${y}" r="4"/>`).join("")}</g>
      ${t(20, 250, "אבק ושריטות: החום חודר", "bad")}
    </g>
    <g data-part="2">
      <rect x="368" y="82" width="10" height="376" fill="#EEF1F5"/>
      <rect x="430" y="80" width="16" height="380" fill="#DDEAF2" stroke="#111" stroke-width="2"/>
      <rect x="400" y="84" width="6" height="372" fill="#1F7A4D"/>
      ${t(470, 150, "הציפוי בתוך זיגוג כפול, מוגן", "good")}
    </g>

    <!-- 3: זווית -->
    <g data-fail="3">
      <circle cx="300" cy="26" r="20" fill="#FFE45C" stroke="#C8321E" stroke-width="3"/>
      <path class="ray ir" d="M312 44L378 190L500 452"/>
      ${t(20, 250, "שמש גבוהה: הפס זז והחום חודר", "bad")}
    </g>
    <g data-part="3">
      <rect x="270" y="76" width="110" height="10" fill="#1F7A4D"/>
      ${t(120, 60, "כנף הצללה לשמש גבוהה", "good")}
    </g>

    <!-- 4: חורף -->
    <g data-fail="4">
      <path d="M560 300h90M605 255v90M573 268l64 64M637 268l-64 64" stroke="#2F6FDE" stroke-width="3"/>
      ${t(470, 240, "חורף: גם החום הרצוי נשאר בחוץ", "bad")}
    </g>
    <g data-part="4">
      <rect x="446" y="456" width="354" height="18" fill="#1F7A4D"/>
      ${t(470, 440, "רצפה כהה ומסיבית קולטת את האור", "good")}
    </g>

    <!-- 5: סנוור ברחוב -->
    <g data-fail="5">
      <circle cx="140" cy="404" r="12" fill="#555"/><path d="M140 416v30M124 426h32" stroke="#555" stroke-width="5"/>
      <path d="M112 380l56 56M168 380l-56 56" stroke="#C8321E" stroke-width="3"/>
      ${t(20, 350, "ההחזר נוחת על הרחוב", "bad")}
    </g>
    <g data-part="5">
      <path d="M362 300L60 330M362 300L120 200M362 300L230 452" fill="none" stroke="#1F7A4D" stroke-width="2.5" stroke-dasharray="3 8"/>
      ${t(20, 500, "פני זכוכית מפזרים: ההחזר מתפזר", "good")}
    </g>

    <!-- 6: ציפורים -->
    <g data-fail="6">
      <path d="M250 150q14-16 28 0q14-16 28 0" fill="none" stroke="#111" stroke-width="4"/>
      <path d="M344 136l28 28M372 136l-28 28" stroke="#C8321E" stroke-width="4"/>
      ${t(20, 120, "ציפורים לא רואות זכוכית מחזירה", "bad")}
    </g>
    <g data-part="6">
      ${[110, 150, 190, 230, 270, 310, 350, 390, 430].map(y => `<circle cx="363" cy="${y}" r="3.5" fill="#1F7A4D"/>`).join("")}
      ${t(20, 500, "דוגמה בעל־סגול, שציפורים רואות", "good")}
    </g>

    ${t(600, 60, "פנים: אור בלי החום", "dim")}
    ${t(480, 500, "שכבות דקות על הזכוכית", "dim")}
  </g>
</svg>`;
}

function intake() {
  const path = "M60 265H200V190H330V340H460V190H590V265H760";
  const stuck = [[222,265,6],[200,168,6],[352,190,5],[330,362,5],[482,340,4],[460,168,4],[612,190,3],[590,287,3]];
  return `
<svg class="scene" viewBox="0 0 800 520" role="img" aria-label="תשריט המנגנון">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#EEF3FA"/><stop offset="1" stop-color="#FFFFFF"/>
    </linearGradient>
    <linearGradient id="soil" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#D9D4CA"/><stop offset="1" stop-color="#F3F1EC"/>
    </linearGradient>
  </defs>
  <rect width="800" height="520" fill="url(#sky)"/>

  <!-- הטבע: חתך סכמטי במעבר האף -->
  <g class="pic pic-nature">
    <rect x="90" y="130" width="620" height="270" fill="#E8D5C4" stroke="#111" stroke-width="2.5"/>
    <path d="${path}" fill="none" stroke="#fff" stroke-width="46" stroke-linejoin="round"/>
    <path class="flow" d="${path}"/>
    ${stuck.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#333"/>`).join("")}
    ${t(20, 110, "אוויר עם חלקיקים נכנס")}
    ${t(500, 110, "נקי, חם ולח אל הריאות")}
    ${t(200, 440, "בכל פנייה החלקיק הכבד ממשיך ישר ונתקע")}
    ${t(200, 475, "הגדולים נופלים ראשונים", "dim")}
  </g>

  <!-- היישום: פיר קליטה לצד הבניין -->
  <g class="pic pic-build">
    <rect y="460" width="800" height="60" fill="url(#soil)"/>
    <path d="M0 460H800" stroke="#111" stroke-width="2.5"/>
    <rect x="340" y="130" width="440" height="330" fill="#fff" stroke="#111" stroke-width="2.5"/>
    <path d="M340 240H780M340 350H780" stroke="#111" stroke-width="2"/>
    <rect x="220" y="60" width="120" height="400" fill="#F4F4F1" stroke="#111" stroke-width="2.5"/>
    <path d="M220 82V118" stroke="#F4F4F1" stroke-width="6"/>
    <path d="M340 382V418" stroke="#fff" stroke-width="6"/>
    <path d="M220 145H295M340 230H265M220 310H295" stroke="#111" stroke-width="5"/>
    <path class="flow" d="M110 100H318V190H242V270H318V400H600"/>
    <circle cx="282" cy="139" r="5" fill="#333"/><circle cx="270" cy="139" r="4" fill="#333"/>
    <circle cx="278" cy="224" r="4" fill="#333"/><circle cx="282" cy="304" r="3" fill="#333"/>
    <rect x="40" y="432" width="90" height="20" fill="#777"/><circle cx="60" cy="455" r="7" fill="#111"/><circle cx="112" cy="455" r="7" fill="#111"/>
    <g fill="#999">${[[30,410],[52,396],[80,404],[110,392],[140,412],[160,398]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join("")}</g>
    ${t(20, 60, "קליטה מעל הזיהום", "dim")}
    ${t(20, 500, "זיהום במפלס הרחוב", "dim")}
    ${t(620, 440, "פנים הבניין", "dim")}

    <!-- 2: החלקיקים הדקים עוברים -->
    <g data-fail="2">
      <g class="soot" fill="#C8321E">${[430, 480, 530, 580].map(x => `<circle cx="${x}" cy="392" r="2.5" style="fill:#C8321E"/>`).join("")}</g>
      ${t(400, 190, "החלקיקים הדקים עוברים", "bad")}
    </g>
    <g data-part="2">
      <rect x="352" y="372" width="12" height="56" fill="#1F7A4D"/>
      ${t(400, 190, "מסנן עדין בסוף, אחרי שהגס נפל", "good")}
    </g>

    <!-- 3: התנגדות -->
    <g data-fail="3">
      ${t(400, 190, "כל פנייה בולמת: פחות אוויר", "bad")}
    </g>
    <g data-part="3">
      <circle cx="400" cy="400" r="20" fill="#fff" stroke="#1F7A4D" stroke-width="4"/>
      <path d="M386 386L414 414M414 386L386 414" stroke="#1F7A4D" stroke-width="4"/>
      ${t(400, 190, "חתך רחב ומפוח שמותאם לעומס", "good")}
    </g>

    <!-- 4: האבק נערם -->
    <g data-fail="4">
      <path d="M240 143Q270 112 294 143ZM266 228Q296 200 336 228ZM240 308Q270 280 294 308Z" fill="#C8321E"/>
      ${t(400, 190, "האבק נערם ונסחף שוב", "bad")}
    </g>
    <g data-part="4">
      <path d="M214 124V146M346 209V231M214 289V311" stroke="#1F7A4D" stroke-width="8"/>
      ${t(400, 190, "פתח ניקוי ומגירה בכל פנייה", "good")}
    </g>

    <!-- 5: משטח לח -->
    <g data-fail="5">
      <path d="M226 330q10 16 0 34q10 18 0 36q10 16 0 30" fill="none" stroke="#C8321E" stroke-width="7" stroke-linecap="round"/>
      ${t(400, 190, "לח וחשוך: עובש וחיידקים", "bad")}
    </g>
    <g data-part="5">
      <path d="M228 440V478H190" fill="none" stroke="#1F7A4D" stroke-width="5"/>
      ${t(400, 190, "הרטבה לפני המסנן, עם ניקוז", "good")}
    </g>

    <!-- 6: הפליטה חוזרת -->
    <g data-fail="6">
      <rect x="430" y="92" width="22" height="38" fill="#C8321E"/>
      <path class="smoke" d="M441 88Q330 20 130 92"/>
      ${t(400, 190, "הפליטה של הבניין חוזרת פנימה", "bad")}
    </g>
    <g data-part="6">
      <rect x="730" y="50" width="22" height="80" fill="#1F7A4D"/>
      ${t(400, 190, "פליטה בצד הרחוק ומעל הקליטה", "good")}
    </g>
  </g>
</svg>`;
}

function shore() {
  const land = "M0 430L300 400V370H350V340H400V310H450V280H500V250H800V520H0Z";
  const holes = [[340,380],[365,350],[395,385],[420,345],[450,380],[480,355],[505,395],[400,410],[330,405],[460,410]];
  return `
<svg class="scene" viewBox="0 0 800 520" role="img" aria-label="תשריט המנגנון">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#EEF3FA"/><stop offset="1" stop-color="#FFFFFF"/>
    </linearGradient>
    <linearGradient id="soil" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#D9D4CA"/><stop offset="1" stop-color="#F3F1EC"/>
    </linearGradient>
  </defs>
  <rect width="800" height="520" fill="url(#sky)"/>

  <!-- הטבע: שונית צדפות בחתך -->
  <g class="pic pic-nature">
    <rect y="300" width="800" height="120" fill="#DCE9F5"/>
    <rect y="420" width="800" height="100" fill="url(#soil)"/>
    <path d="M0 420H800" stroke="#111" stroke-width="2.5"/>
    <path d="M300 420Q320 330 380 318Q450 296 500 338Q540 378 550 420Z" fill="#BDB3A2" stroke="#111" stroke-width="2.5"/>
    ${holes.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#DCE9F5" stroke="#111" stroke-width="1"/>`).join("")}
    ${[[385,312],[415,304],[445,306],[472,318]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="5" fill="#fff" stroke="#111" stroke-width="1.5"/>`).join("")}
    <path class="flow" d="M20 292q35-24 70 0t70 0t70 0t70 0"/>
    <path class="flow branch" d="M560 298q30-5 60 0t60 0t60 0t60 0"/>
    ${t(20, 240, "גל נכנס")}
    ${t(290, 270, "מתפזר בין אינספור פתחים")}
    ${t(620, 270, "מים שקטים")}
    ${t(250, 465, "צעירות מתיישבות למעלה")}
    ${t(250, 495, "השונית גדלה, ומתקנת את עצמה", "dim")}
  </g>

  <!-- היישום: קצה ים מדורג -->
  <g class="pic pic-build">
    <path d="M0 330H400V340H350V370H300V400L0 430Z" fill="#DCE9F5"/>
    <path d="M180 412L300 374V400Z" fill="#E6D3A3"/>
    <path d="${land}" fill="url(#soil)" stroke="#111" stroke-width="2.5"/>
    <g fill="#111">${[[300,378],[300,390],[350,348],[350,360],[400,318],[400,330]].map(([x, y]) => `<rect x="${x - 5}" y="${y}" width="5" height="5"/>`).join("")}</g>
    <rect x="620" y="110" width="160" height="140" fill="#fff" stroke="#111" stroke-width="2.5"/>
    <path d="M620 180H780M700 110V250" stroke="#111" stroke-width="1.5"/>
    <path class="flow" d="M20 322q30-16 60 0t60 0t60 0t60 0t60 0t60 0"/>
    ${t(640, 95, "העיר", "dim")}
    ${t(20, 500, "קצה מדורג ומחוספס במקום קיר אנכי", "dim")}

    <!-- 2: החול נעלם -->
    <g data-fail="2">
      <path d="M0 312H450" stroke="#C8321E" stroke-width="3" stroke-dasharray="8 6"/>
      <path d="M215 372l60 36M275 372l-60 36" stroke="#C8321E" stroke-width="4"/>
      ${t(20, 180, "המפלס עולה, הקצה לא זז: החול נעלם", "bad")}
    </g>
    <g data-part="2">
      <rect x="500" y="242" width="120" height="8" fill="#1F7A4D"/>
      ${t(20, 180, "רצועת נסיגה פנויה מאחורי הקצה", "good")}
    </g>

    <!-- 3: תנאים מקומיים -->
    <g data-fail="3">
      <path d="M296 372V398M346 342V368M396 312V338" stroke="#C8321E" stroke-width="5"/>
      ${t(20, 180, "המינים כאן אחרים: שום דבר לא נאחז", "bad")}
    </g>
    <g data-part="3">
      ${[[290,376],[340,346],[390,316]].map(([x, y]) => `<rect x="${x}" y="${y}" width="10" height="18" fill="#1F7A4D"/>`).join("")}
      ${t(20, 180, "לוחות ניסוי במצעים שונים, לפני הבנייה", "good")}
    </g>

    <!-- 4: סערה מוקדמת -->
    <g data-fail="4">
      <path class="runoff" d="M240 310Q400 170 580 240"/>
      ${t(20, 180, "סערה לפני שהקצה התבגר", "bad")}
    </g>
    <g data-part="4">
      <rect x="500" y="222" width="12" height="28" fill="#1F7A4D"/>
      ${t(20, 180, "מחושב לסערה גם בלי החיים", "good")}
    </g>

    <!-- 5: מחליקים -->
    <g data-fail="5">
      <circle cx="425" cy="276" r="9" fill="#555"/><path d="M425 285v20M412 292h26" stroke="#555" stroke-width="5"/>
      <path d="M405 262l40 44M445 262l-40 44" stroke="#C8321E" stroke-width="3"/>
      ${t(20, 180, "מדרגה מכוסה אצות: אנשים מחליקים", "bad")}
    </g>
    <g data-part="5">
      <path d="M452 280V258H500" fill="none" stroke="#1F7A4D" stroke-width="4"/>
      ${t(20, 180, "למעלה יבש לאנשים, למטה מחוספס לים", "good")}
    </g>

    <!-- 6: זיהום -->
    <g data-fail="6">
      <rect x="400" y="318" width="40" height="9" fill="#C8321E"/>
      <g class="soot">${[330, 350, 370].map(x => `<circle cx="${x}" cy="336" r="4" style="fill:#7A4A1E"/>`).join("")}</g>
      ${t(20, 180, "ניקוז העיר נשפך כאן: הכיסוי החי מת", "bad")}
    </g>
    <g data-part="6">
      <path d="M560 256V470H60" fill="none" stroke="#1F7A4D" stroke-width="4" stroke-dasharray="10 6"/>
      ${t(20, 180, "הניקוז מורחק ומטופל, ומעקב שנתי", "good")}
    </g>
  </g>
</svg>`;
}

function network() {
  const food = [[400,260],[230,140],[570,150],[590,380],[240,390],[400,90]];
  const web = [];
  for (let i = 0; i < food.length; i++) for (let j = i + 1; j < food.length; j++)
    web.push(`M${food[i][0]} ${food[i][1]}L${food[j][0]} ${food[j][1]}`);
  const node = (x, y, r = 14, fill = "#fff") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="#111" stroke-width="2.5"/>`;
  return `
<svg class="scene" viewBox="0 0 800 520" role="img" aria-label="תשריט המנגנון">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F1F2F4"/><stop offset="1" stop-color="#FFFFFF"/>
    </linearGradient>
  </defs>
  <rect width="800" height="520" fill="url(#sky)"/>

  <!-- הטבע: צלחת מעבדה במבט מלמעלה -->
  <g class="pic pic-nature">
    <circle cx="400" cy="260" r="225" fill="#F6F1E3" stroke="#111" stroke-width="2.5"/>
    <path d="${web.join("")}" fill="none" stroke="#CFC4A8" stroke-width="2"/>
    <path class="flow" style="stroke:#C99700" d="M230 140L400 260L590 380M570 150L400 260M240 390L400 260"/>
    ${food.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="#E8D9A8" stroke="#111" stroke-width="2"/>`).join("")}
    ${t(20, 40, "בהתחלה: צינורות לכל הכיוונים", "dim")}
    ${t(500, 40, "צינור שזורם בו הרבה מתרחב")}
    ${t(540, 505, "צינור ריק מתנוון ונעלם", "dim")}
  </g>

  <!-- היישום: רשת תחבורה במבט מלמעלה -->
  <g class="pic pic-build">
    <path d="M60 260L400 260" fill="none" stroke="#9AA3AE" stroke-width="2.5" stroke-dasharray="6 6"/>
    <path class="flow" d="M170 110L400 260M620 110L400 260M620 410L400 260"/>
    <path class="flow branch" d="M170 410L400 260"/>
    ${node(170,110)}${node(620,110)}${node(620,410)}${node(170,410)}${node(60,260,11)}${node(400,70,11,"#EDEDEA")}${node(400,260,20,"#111")}
    ${t(436, 266, "מרכז", "dim")}
    ${t(20, 232, "שכונת קצה", "dim")}
    ${t(420, 62, "שכונה חדשה", "dim")}

    <!-- 2: השוליים נמחקים -->
    <g data-fail="2">
      <path d="M205 240l40 40M245 240l-40 40" stroke="#C8321E" stroke-width="4"/>
      <circle cx="60" cy="260" r="19" fill="none" stroke="#C8321E" stroke-width="3"/>
      ${t(180, 500, "הקו החלש נמחק: השכונה מנותקת", "bad")}
    </g>
    <g data-part="2">
      <path d="M72 260H380" stroke="#1F7A4D" stroke-width="5"/>
      ${t(180, 500, "קו מינימום מובטח לכל שכונה", "good")}
    </g>

    <!-- 3: רשת שברירית -->
    <g data-fail="3">
      <path d="M490 165l40 40M530 165l-40 40" stroke="#C8321E" stroke-width="4"/>
      <circle cx="620" cy="110" r="22" fill="none" stroke="#C8321E" stroke-width="3"/>
      ${t(180, 500, "תקלה אחת מנתקת יעד שלם", "bad")}
    </g>
    <g data-part="3">
      <path d="M184 110H606M620 124V396M606 410H184M170 396V124" fill="none" stroke="#1F7A4D" stroke-width="4"/>
      ${t(180, 500, "טבעת: לכל יעד שני מסלולים", "good")}
    </g>

    <!-- 4: ביקוש שלא נמדד -->
    <g data-fail="4">
      <g fill="#C8321E">${[[372,52],[386,40],[414,40],[428,52],[400,34]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4"/>`).join("")}</g>
      <circle cx="400" cy="70" r="19" fill="none" stroke="#C8321E" stroke-width="3"/>
      ${t(180, 500, "ביקוש שאין לו קו לא נמדד", "bad")}
    </g>
    <g data-part="4">
      <path d="M400 82V238" stroke="#1F7A4D" stroke-width="4" stroke-dasharray="10 7"/>
      ${t(180, 500, "קו ניסיון: פותחים, מודדים, מחליטים", "good")}
    </g>

    <!-- 5: היזון חוזר -->
    <g data-fail="5">
      <path d="M170 110L400 260" stroke="#C8321E" stroke-width="20" stroke-linecap="round" opacity=".45"/>
      ${t(180, 500, "מה שמתחזק מושך עוד עומס, בלי סוף", "bad")}
    </g>
    <g data-part="5">
      <path d="M302 222L322 191M478 191L498 222M478 329L498 298" stroke="#1F7A4D" stroke-width="6" stroke-linecap="round"/>
      ${t(180, 500, "תקרה לכל ציר: העודף עובר לטבעת", "good")}
    </g>

    <!-- 6: קצב השינוי -->
    <g data-fail="6">
      <path d="M620 410L400 260" stroke="#C8321E" stroke-width="12" stroke-dasharray="3 12" opacity=".8"/>
      ${t(180, 500, "העובש משנה בשעות, מסילה בעשורים", "bad")}
    </g>
    <g data-part="6">
      <path d="M170 410L400 260" stroke="#1F7A4D" stroke-width="10" stroke-dasharray="14 10" opacity=".55"/>
      ${t(180, 500, "קודם תדירות ונתיב צבוע, מסילה בסוף", "good")}
    </g>
  </g>
</svg>`;
}


function mound() {
  const slabs = [150, 246, 342];
  return `
<svg class="scene" viewBox="0 0 800 520" role="img" aria-label="תשריט המנגנון">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EEF3FA"/><stop offset="1" stop-color="#FFFFFF"/></linearGradient>
    <linearGradient id="soil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9D4CA"/><stop offset="1" stop-color="#F3F1EC"/></linearGradient>
    <pattern id="mesh" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 6L6 0" stroke="#1F7A4D" stroke-width="1.4"/></pattern>
  </defs>
  <rect width="800" height="520" fill="url(#sky)"/>

  <!-- הטבע: התל -->
  <g class="pic pic-nature">
    <rect x="0" y="420" width="800" height="100" fill="url(#soil)"/>
    <path d="M0 420H800" stroke="#111" stroke-width="2.5"/>
    <path d="M250 420Q330 300 400 80Q470 300 550 420Z" fill="#E4D9C8" stroke="#111" stroke-width="2.5"/>
    <path d="M400 150V420" stroke="#fff" stroke-width="26" stroke-linecap="round"/>
    <path d="M512 400Q452 300 414 150" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>
    <path d="M288 400Q348 300 386 150" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>
    <ellipse cx="400" cy="436" rx="70" ry="20" fill="#C9B79C" stroke="#111" stroke-width="1.5"/>
    <circle cx="650" cy="110" r="30" fill="#FFE45C" stroke="#111" stroke-width="1.5"/>
    <path d="M620 130L500 300M612 116L470 220" stroke="#E0A800" stroke-width="2" stroke-dasharray="5 5"/>
    <path class="flow" d="M512 400Q452 300 414 150Q400 120 400 170V410"/>
    ${t(570, 250, "קליפה דקה: מתחממת מהר")}
    ${t(60, 330, "ליבה עבה: מתחממת לאט")}
    ${t(250, 480, "בלילה הכיוון מתהפך", "dim")}
  </g>

  <!-- היישום: בניין עם תקרות בטון חשופות -->
  <g class="pic pic-build">
    <rect x="0" y="440" width="800" height="80" fill="url(#soil)"/>
    <path d="M0 440H800" stroke="#111" stroke-width="2.5"/>
    <rect x="200" y="150" width="360" height="290" fill="#fff" stroke="#111" stroke-width="2.5"/>
    ${slabs.map(y => `<rect x="200" y="${y}" width="360" height="16" fill="#CFC9BD" stroke="#111" stroke-width="1.5"/>`).join("")}
    <rect x="560" y="70" width="36" height="370" fill="#F1F1EF" stroke="#111" stroke-width="2"/>
    <path d="M560 400v26M560 304v26M560 208v26" stroke="#F1F1EF" stroke-width="5"/>
    <path d="M200 398v28" stroke="#fff" stroke-width="6"/>
    <circle cx="700" cy="96" r="24" fill="#F4F1E4" stroke="#111" stroke-width="1.5"/>
    <circle cx="710" cy="88" r="20" fill="#EEF3FA"/>

    <g class="wind">
      <path class="w slow" d="M20 300H180"/>
      <path class="w slow" d="M20 372H170"/>
    </g>
    <path class="flow" d="M90 412H578V40"/>
    ${[218, 314].map(y => `<path class="flow branch" d="M230 ${y}H578"/>`).join("")}

    <!-- 2: לילה חם -->
    <g data-fail="2">
      <path class="heat" d="M60 250q8-10 0-20M90 250q8-10 0-20M120 250q8-10 0-20"/>
      ${t(40, 210, "לילה חם ולח", "bad")}
    </g>
    <g data-part="2">
      <circle cx="578" cy="120" r="13" fill="#fff" stroke="#1F7A4D" stroke-width="3"/>
      <path d="M578 109v22M567 120h22" stroke="#1F7A4D" stroke-width="3"/>
      <rect x="440" y="126" width="54" height="24" fill="#fff" stroke="#1F7A4D" stroke-width="3"/>
      ${t(612, 125, "מפוח לילה", "good")}
      ${t(380, 116, "קירור קטן לשיא", "good")}
    </g>

    <!-- 3: הבטון מכוסה -->
    <g data-fail="3">
      ${[184, 280, 376].map(y => `<path d="M204 ${y}H556" stroke="#C8321E" stroke-width="4" stroke-dasharray="14 6"/>`).join("")}
      ${t(240, 404, "תקרה מונמכת מכסה את הבטון", "bad")}
    </g>
    <g data-part="3">
      ${[166, 262, 358].map(y => `<path d="${[240, 290, 340, 390, 440, 490].map(x => `M${x} ${y}v16`).join("")}" stroke="#1F7A4D" stroke-width="4"/>`).join("")}
      ${t(612, 270, "תקרה חשופה, בפלים", "good")}
    </g>

    <!-- 4: חלון פתוח בלילה -->
    <g data-fail="4">
      <path d="M200 290l-22 14v30l22 6" fill="none" stroke="#C8321E" stroke-width="3"/>
      <g class="soot"><circle cx="130" cy="306" r="4"/><circle cx="150" cy="320" r="3"/><circle cx="166" cy="300" r="4"/><circle cx="144" cy="334" r="3"/></g>
      ${t(40, 276, "חלון פתוח בלילה", "bad")}
    </g>
    <g data-part="4">
      <rect x="192" y="394" width="16" height="36" fill="url(#mesh)" stroke="#1F7A4D" stroke-width="2"/>
      ${t(60, 392, "פתח לילה מוגן", "good")}
    </g>

    <!-- 5: קר מדי בבוקר -->
    <g data-fail="5">
      ${[166, 262, 358].map(y => `<g fill="#2F6FDE">${[260, 330, 400, 470].map(x => `<circle cx="${x}" cy="${y + 8}" r="4"/>`).join("")}</g>`).join("")}
      ${t(240, 308, "עיבוי, ובוקר קר מדי", "bad")}
    </g>
    <g data-part="5">
      <path d="M562 200h32" stroke="#1F7A4D" stroke-width="5"/>
      <circle cx="578" cy="200" r="4" fill="#1F7A4D"/>
      <circle cx="520" cy="300" r="7" fill="#fff" stroke="#1F7A4D" stroke-width="3"/>
      ${t(612, 205, "מדף וחיישן", "good")}
    </g>

    <!-- 6: יותר חום מהמתוכנן -->
    <g data-fail="6">
      <path class="heat" d="M280 230q8-10 0-20M330 230q8-10 0-20M380 230q8-10 0-20M280 326q8-10 0-20M330 326q8-10 0-20M380 326q8-10 0-20"/>
      <rect x="664" y="60" width="76" height="72" fill="#F2F5FB"/>
      <circle cx="62" cy="116" r="24" fill="#FFE45C" stroke="#111" stroke-width="1.5"/>
      <path d="M80 130L200 220M70 150L200 300" stroke="#E0A800" stroke-width="3" stroke-dasharray="6 6"/>
      ${t(420, 232, "הבטון מלא בחום", "bad")}
    </g>
    <g data-part="6">
      <path d="M166 186H200M166 282H200M166 378H200" stroke="#1F7A4D" stroke-width="6"/>
      ${t(40, 168, "הצללה חיצונית", "good")}
    </g>

    ${t(90, 468, "אוויר לילה נכנס", "dim")}
    ${t(430, 468, "תקרות בטון חשופות", "dim")}
    ${t(612, 468, "ארובה", "dim")}
  </g>
</svg>`;
}


function swale() {
  const posts = [250, 300, 350, 400, 450, 500, 550, 600, 650];
  const roots = [330, 370, 410, 450, 490, 530];
  return `
<svg class="scene" viewBox="0 0 800 520" role="img" aria-label="תשריט המנגנון">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9EEF4"/><stop offset="1" stop-color="#FFFFFF"/></linearGradient>
    <linearGradient id="soil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9D4CA"/><stop offset="1" stop-color="#F3F1EC"/></linearGradient>
    <pattern id="mesh" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 6L6 0" stroke="#1F7A4D" stroke-width="1.4"/></pattern>
  </defs>
  <rect width="800" height="520" fill="url(#sky)"/>

  <!-- הטבע: סבך השורשים -->
  <g class="pic pic-nature">
    <rect x="0" y="250" width="800" height="200" fill="#D5E7F0"/>
    <path d="M0 440Q300 430 520 380T800 330V520H0Z" fill="url(#soil)" stroke="#111" stroke-width="2.5"/>
    <path d="M20 250q30-34 60 0t60 0t60 0t60 0" fill="none" stroke="#2F6FDE" stroke-width="5"/>
    <path d="M290 250q22-18 44 0t44 0t44 0t44 0" fill="none" stroke="#2F6FDE" stroke-width="4"/>
    <path d="M500 250q20-8 40 0t40 0t40 0t40 0t40 0" fill="none" stroke="#2F6FDE" stroke-width="3"/>
    ${roots.map((x, i) => `<path d="M${x} 150Q${x - 30} 280 ${x - 44} ${420 - i * 9}M${x} 150Q${x + 26} 290 ${x + 30} ${410 - i * 9}M${x} 200V${400 - i * 9}" fill="none" stroke="#5B4A36" stroke-width="5" stroke-linecap="round"/>`).join("")}
    ${[350, 430, 510].map(x => `<circle cx="${x}" cy="120" r="46" fill="#C9DCC6" stroke="#111" stroke-width="1.5"/>`).join("")}
    <g class="soot drop">${[[340, 330], [400, 340], [450, 320], [500, 330], [380, 360]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4"/>`).join("")}</g>
    <path class="flow" d="M20 290H760"/>
    ${t(30, 210, "גל גבוה נכנס")}
    ${t(600, 222, "גל נמוך יוצא")}
    ${t(300, 480, "הסחף שוקע בין השורשים", "dim")}
  </g>

  <!-- היישום: תעלה שקועה בחתך לאורך -->
  <g class="pic pic-build">
    <g class="rain">${[60, 150, 240, 330, 420, 510, 600, 690, 760].map((x, i) => `<path d="M${x} ${10 + (i % 3) * 14}V150"/>`).join("")}</g>
    <path d="M0 240H120V360H700V240H800V520H0Z" fill="url(#soil)"/>
    <rect class="water" x="120" y="270" width="580" height="90" fill="#2F6FDE" opacity=".3"/>
    <path d="M0 240H120V360H700V240H800" fill="none" stroke="#111" stroke-width="2.5"/>
    ${posts.map(x => `<path d="M${x} 300V360" stroke="#111" stroke-width="6" stroke-linecap="round"/>`).join("")}
    ${[325, 525].map(x => `<path d="M${x} 360V190" stroke="#5B4A36" stroke-width="7"/><path d="M${x} 330l-22 30M${x} 330l22 30" stroke="#5B4A36" stroke-width="4" fill="none"/><circle cx="${x}" cy="160" r="38" fill="#DDE3DA" stroke="#111" stroke-width="1.5"/>`).join("")}
    <circle cx="752" cy="410" r="22" fill="#fff" stroke="#111" stroke-width="2.5"/>
    <path d="M700 350L738 394" stroke="#111" stroke-width="7"/><path d="M700 350L738 394" stroke="#fff" stroke-width="3"/>
    <path class="flow" d="M20 232H128V348H700L744 400"/>

    <!-- 2: התעלה מתמלאת -->
    <g data-fail="2">
      <path d="M230 360Q300 318 400 330T660 340V360Z" fill="#7A5A3A"/>
      ${t(330, 290, "סחף ממלא את התעלה", "bad")}
    </g>
    <g data-part="2">
      <path d="M124 360V410H210V360" fill="#EEF3FA" stroke="#1F7A4D" stroke-width="3"/>
      <path d="M130 398H204" stroke="#7A5A3A" stroke-width="10"/>
      ${t(70, 440, "תא שיקוע בכניסה", "good")}
    </g>

    <!-- 3: מים עומדים -->
    <g data-fail="3">
      <path d="M260 352H420M480 352H640" stroke="#2F6FDE" stroke-width="10" opacity=".5"/>
      <g fill="#111">${[[300, 320], [330, 306], [370, 326], [520, 312], [560, 328], [600, 308]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5"/>`).join("")}</g>
      ${t(380, 290, "שלוליות ויתושים", "bad")}
    </g>
    <g data-part="3">
      <path d="M220 378H700" stroke="#1F7A4D" stroke-width="5" stroke-dasharray="10 7"/>
      ${t(380, 408, "ניקוז תחתי: ריקון עד 72 שעות", "good")}
    </g>

    <!-- 4: הסבך נסתם -->
    <g data-fail="4">
      <path d="M236 300l22 14-14 20 18 22H232Z" fill="#444"/><path d="M226 320h44M230 338h36" stroke="#7A5A3A" stroke-width="5"/>
      ${t(150, 200, "פסולת יוצרת סכר", "bad")}
    </g>
    <g data-part="4">
      <rect x="112" y="244" width="16" height="50" fill="url(#mesh)" stroke="#1F7A4D" stroke-width="2"/>
      <path d="M700 268H760V388" fill="none" stroke="#1F7A4D" stroke-width="6"/>
      ${t(20, 290, "מסרק גס", "good")}
      ${t(600, 222, "גלישת חירום", "good")}
    </g>

    <!-- 5: סחיפה -->
    <g data-fail="5">
      ${posts.map(x => `<path d="M${x - 14} 360q14 18 28 0" fill="#fff" stroke="#C8321E" stroke-width="3"/>`).join("")}
      ${t(380, 290, "הקרקעית נחפרת סביב העמודים", "bad")}
    </g>
    <g data-part="5">
      <g fill="#CFCBC2" stroke="#1F7A4D" stroke-width="1.5">${posts.flatMap(x => [x - 12, x, x + 12]).map(x => `<circle cx="${x}" cy="364" r="6"/>`).join("")}</g>
      ${t(380, 440, "ריפוד אבן בקרקעית", "good")}
    </g>

    <!-- 6: קיץ יבש -->
    <g data-fail="6">
      ${[325, 525].map(x => `<circle cx="${x}" cy="160" r="38" fill="#C9A77C" stroke="#C8321E" stroke-width="3"/>`).join("")}
      ${t(370, 120, "העצים מתייבשים", "bad")}
    </g>
    <g data-part="6">
      ${[325, 525].map(x => `<circle cx="${x}" cy="160" r="38" fill="#BFD8BC" stroke="#1F7A4D" stroke-width="3"/>`).join("")}
      ${t(370, 90, "מינים מקומיים של ערוצי נחל", "good")}
    </g>

    ${t(20, 470, "נגר מהרחוב", "dim")}
    ${t(340, 470, "תעלה שקועה עם עמודים ושורשים", "dim")}
    ${t(690, 470, "מוצא", "dim")}
  </g>
</svg>`;
}


function culm() {
  const floors = [120, 200, 280, 360];
  const stories = [[440, 360], [360, 280], [280, 200], [200, 120]];
  const nodesY = [110, 170, 235, 305, 380];
  return `
<svg class="scene" viewBox="0 0 800 520" role="img" aria-label="תשריט המנגנון">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EEF1F5"/><stop offset="1" stop-color="#FFFFFF"/></linearGradient>
    <linearGradient id="soil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9D4CA"/><stop offset="1" stop-color="#F3F1EC"/></linearGradient>
  </defs>
  <rect width="800" height="520" fill="url(#sky)"/>

  <!-- הטבע: הגבעול -->
  <g class="pic pic-nature">
    <rect y="460" width="800" height="60" fill="url(#soil)"/>
    <path d="M0 460H800" stroke="#111" stroke-width="2.5"/>
    <g class="wind"><path class="w fast" d="M20 90H250"/><path class="w fast" d="M20 150H230"/><path class="w slow" d="M20 330H200"/></g>
    <g class="frame">
      <rect x="296" y="50" width="28" height="410" fill="#D7E3C4" stroke="#111" stroke-width="2.5"/>
      ${nodesY.map(y => `<path d="M290 ${y}H330" stroke="#111" stroke-width="5"/>`).join("")}
      <path class="flow" d="M310 456V56"/>
    </g>
    <circle cx="590" cy="250" r="90" fill="#D7E3C4" stroke="#111" stroke-width="2.5"/>
    <circle cx="590" cy="250" r="68" fill="#fff" stroke="#111" stroke-width="1.5"/>
    <g fill="#5B7A3A">${Array.from({ length: 18 }, (_, i) => { const a = i * Math.PI / 9; return `<circle cx="${(590 + 82 * Math.cos(a)).toFixed(1)}" cy="${(250 + 82 * Math.sin(a)).toFixed(1)}" r="3.5"/>`; }).join("")}</g>
    ${t(360, 110, "מחיצה בכל צומת")}
    ${t(520, 130, "החתך: חלול")}
    ${t(500, 380, "הסיבים צפופים בהיקף")}
    ${t(60, 500, "מתכופף וחוזר", "dim")}
  </g>

  <!-- היישום: שלד אלכסוני -->
  <g class="pic pic-build">
    <rect y="440" width="800" height="80" fill="url(#soil)"/>
    <path d="M0 440H800" stroke="#111" stroke-width="2.5"/>
    <g class="quake"><path d="M120 472H680M140 462l-20 10 20 10M660 462l20 10-20 10" fill="none" stroke="#9AA3AE" stroke-width="3"/></g>

    <g class="frame">
      <path d="M280 440V120H520V440" fill="none" stroke="#111" stroke-width="5"/>
      ${floors.slice(1).map(y => `<path d="M280 ${y}H520" stroke="#111" stroke-width="5"/>`).join("")}
      ${stories.map(([b, a]) => `<path d="M280 ${b}L400 ${a}L520 ${b}" fill="none" stroke="#111" stroke-width="3.5"/>`).join("")}
      <path class="flow" d="M400 124L280 200L400 280L280 360L400 440"/>
      <path class="flow" d="M400 124L520 200L400 280L520 360L400 440"/>

      <g data-fail="2"><path d="M280 440Q360 384 400 360" fill="none" stroke="#C8321E" stroke-width="6"/></g>
      <g data-part="2">${stories.map(([b, a]) => `<path d="M340 ${(a + b) / 2}H460" stroke="#1F7A4D" stroke-width="5"/>`).join("")}</g>

      <g data-fail="3">${[360, 280].map(y => `<path d="M388 ${y - 12}l24 24M388 ${y + 12}l24-24" stroke="#C8321E" stroke-width="5"/>`).join("")}</g>
      <g data-part="3">${floors.map(y => `<circle cx="400" cy="${y}" r="9" fill="#1F7A4D"/>`).join("")}${[440, 360, 280, 200].map(y => `<circle cx="280" cy="${y}" r="7" fill="#1F7A4D"/><circle cx="520" cy="${y}" r="7" fill="#1F7A4D"/>`).join("")}</g>

      <g data-fail="4">
        <path d="M300 290l14 18-12 16 14 18-10 14" fill="none" stroke="#C8321E" stroke-width="4"/>
        <path d="M500 210l-14 18 12 16-14 18 10 14" fill="none" stroke="#C8321E" stroke-width="4"/>
      </g>
      <g data-part="4"><path d="M270 440V120M530 440V120" stroke="#1F7A4D" stroke-width="4" stroke-dasharray="4 8"/></g>

      <g data-fail="5"><path class="heat" d="M330 100q10-12 0-24M400 100q10-12 0-24M470 100q10-12 0-24"/></g>
      <g data-part="5">${[[334, 166], [466, 166], [334, 246], [466, 246]].map(([x, y]) => `<rect x="${x - 16}" y="${y - 7}" width="32" height="14" fill="#1F7A4D"/><rect x="${x - 9}" y="${y - 3}" width="18" height="6" fill="#fff"/>`).join("")}</g>

      <g data-fail="6">
        <rect x="372" y="78" width="56" height="34" fill="#C8321E"/>
        <path d="M400 112V150M388 138l12 14 12-14" fill="none" stroke="#C8321E" stroke-width="5"/>
      </g>
      <g data-part="6"><rect x="392" y="120" width="16" height="320" fill="#1F7A4D" opacity=".85"/></g>
    </g>

    <g data-fail="2">${t(20, 400, "האלכסון מתקפל באמצע", "bad")}</g>
    <g data-part="2">${t(570, 400, "קשר באמצע כל אלכסון", "good")}</g>
    <g data-fail="3">${t(20, 320, "הצומת נכשל ראשון", "bad")}</g>
    <g data-part="3">${t(570, 320, "צומת יצוק וחזק", "good")}</g>
    <g data-fail="4">${t(20, 250, "מחיצות וזיגוג נשברים", "bad")}</g>
    <g data-part="4">${t(570, 250, "תפרי תנועה", "good")}</g>
    <g data-fail="5">${t(570, 90, "התנודה גדלה", "bad")}</g>
    <g data-part="5">${t(570, 170, "מעט בולמים למעלה", "good")}</g>
    <g data-fail="6">${t(20, 100, "המשקל מוסיף להטיה", "bad")}</g>
    <g data-part="6">${t(570, 130, "גרעין רציף", "good")}</g>

    ${t(20, 500, "האדמה זזה", "dim")}
    ${t(570, 500, "שלד אלכסוני מסועף", "dim")}
  </g>
</svg>`;
}


function tracker() {
  const units = [220, 400, 580];
  const panel = (x, rot, c = "#111", extra = "") => `<rect x="${x - 55}" y="314" width="110" height="12" fill="${c === "#111" ? "#2B3440" : "none"}" stroke="${c}" stroke-width="2.5" ${extra} transform="rotate(${rot} ${x} 320)"/>`;
  return `
<svg class="scene" viewBox="0 0 800 520" role="img" aria-label="תשריט המנגנון">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EEF1F5"/><stop offset="1" stop-color="#FFFFFF"/></linearGradient>
    <linearGradient id="soil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9D4CA"/><stop offset="1" stop-color="#F3F1EC"/></linearGradient>
  </defs>
  <rect width="800" height="520" fill="url(#sky)"/>

  <!-- הטבע: חמנייה צעירה -->
  <g class="pic pic-nature">
    <rect y="440" width="800" height="80" fill="url(#soil)"/>
    <path d="M0 440H800" stroke="#111" stroke-width="2.5"/>
    <circle cx="110" cy="110" r="30" fill="#FFE45C" stroke="#111" stroke-width="1.5"/>
    <path class="ray vis" d="M140 128L330 214"/>
    <path d="M430 440C430 340 420 280 372 236" fill="none" stroke="#5B7A3A" stroke-width="12" stroke-linecap="round"/>
    <path d="M437 440C437 340 428 276 380 230" fill="none" stroke="#1F7A4D" stroke-width="4" stroke-dasharray="3 7"/>
    <path d="M428 360q-50-30-80-4q40 26 80 4M434 330q50-34 84-10q-40 30-84 10" fill="#8FB26A" stroke="#111" stroke-width="1.5"/>
    <g transform="rotate(-62 352 222)">
      <ellipse cx="352" cy="222" rx="52" ry="16" fill="#FFD23F" stroke="#111" stroke-width="2"/>
      <ellipse cx="352" cy="222" rx="30" ry="8" fill="#6B4A2B"/>
    </g>
    ${t(470, 250, "הצד המוצל מתארך יותר")}
    ${t(170, 290, "הראש פונה לשמש")}
    ${t(470, 400, "שעון פנימי שומר על הקצב", "dim")}
    ${t(20, 500, "בבגרות המעקב נפסק", "dim")}
  </g>

  <!-- היישום: גג עם מערך עוקב -->
  <g class="pic pic-build">
    <rect x="60" y="380" width="680" height="140" fill="#fff" stroke="#111" stroke-width="2.5"/>
    <path d="M60 380V356M740 380V356" stroke="#111" stroke-width="5"/>
    <path d="M52 380H748" stroke="#111" stroke-width="6"/>
    <circle cx="50" cy="240" r="26" fill="#FFE45C" stroke="#111" stroke-width="1.5"/>
    ${units.map(x => `<path class="ray vis" d="M78 250L${x - 16} ${312 - (x - 220) * 0.02}"/>`).join("")}
    ${units.map(x => `<path d="M${x} 380V320" stroke="#111" stroke-width="5"/>${panel(x, -64)}<circle cx="${x}" cy="320" r="6" fill="#fff" stroke="#111" stroke-width="2.5"/>`).join("")}

    <g data-fail="2">
      ${units.slice(1).map(x => `<path d="M${x - 24} 369L${x - 4} 329" stroke="#C8321E" stroke-width="12" stroke-linecap="round"/><path d="M${x - 156} 271L${x - 24} 329" stroke="#C8321E" stroke-width="2.5" stroke-dasharray="7 6"/>`).join("")}
      ${t(440, 70, "הצל נופל על היחידה שמאחור", "bad")}
    </g>
    <g data-part="2">
      ${units.map(x => `<path d="M${x - 46} 352L${x + 46} 288" stroke="#1F7A4D" stroke-width="3" stroke-dasharray="8 6"/>`).join("")}
      ${t(80, 420, "חזרה לאחור בשמש נמוכה", "good")}
    </g>

    <g data-fail="3">
      ${[310, 490].map(x => `<path d="M${x - 50} 394H${x + 50}M${x - 50} 386v16M${x + 50} 386v16" stroke="#C8321E" stroke-width="3"/>`).join("")}
      ${t(440, 70, "חצי גג נשאר ריק", "bad")}
    </g>
    <g data-part="3">
      ${[130, 310, 490, 670].map(x => `<path d="M${x} 380V358" stroke="#1F7A4D" stroke-width="4"/><rect x="${x - 34}" y="352" width="68" height="8" fill="#1F7A4D" transform="rotate(-24 ${x} 356)"/>`).join("")}
      ${t(430, 420, "ציר נמוך, שורות צפופות", "good")}
    </g>

    <g data-fail="4">
      <g fill="#C9CED6" stroke="#8C95A1" stroke-width="1.5"><ellipse cx="58" cy="236" rx="56" ry="26"/><ellipse cx="110" cy="222" rx="44" ry="22"/><ellipse cx="330" cy="130" rx="70" ry="24"/></g>
      <path d="M176 262q44-30 88 0M176 262l4-14M176 262l14 2M264 262l-4-14M264 262l-14 2" fill="none" stroke="#C8321E" stroke-width="3.5"/>
      ${t(440, 70, "אין נקודה בהירה: היחידה נודדת", "bad")}
    </g>
    <g data-part="4">
      <rect x="676" y="340" width="44" height="40" fill="#1F7A4D"/><circle cx="698" cy="360" r="12" fill="#fff"/><path d="M698 360v-8M698 360h6" stroke="#1F7A4D" stroke-width="2.5"/>
      ${t(80, 455, "בקר לפי שעון ומיקום", "good")}
    </g>

    <g data-fail="5">
      <path d="M90 290H170M90 316H170M150 280l20 10-20 10M150 306l20 10-20 10" fill="none" stroke="#C8321E" stroke-width="4"/>
      <path d="M220 380l-10 12h20z" fill="#C8321E"/>
      ${t(440, 70, "הרוח דוחפת את הפאנל הנטוי", "bad")}
    </g>
    <g data-part="5">
      <path d="M92 380V336" stroke="#1F7A4D" stroke-width="4"/><circle cx="92" cy="330" r="7" fill="#1F7A4D"/><path d="M80 330H104" stroke="#1F7A4D" stroke-width="3"/>
      ${units.map(x => `<path d="M${x - 55} 308H${x + 55}" stroke="#1F7A4D" stroke-width="3" stroke-dasharray="2 6"/>`).join("")}
      ${t(430, 455, "מד רוח: היחידות נשכבות", "good")}
    </g>

    <g data-fail="6">
      <path d="M564 304l32 32M596 304l-32 32" stroke="#C8321E" stroke-width="5"/>
      ${t(440, 70, "יחידה תקועה בזווית של בוקר", "bad")}
    </g>
    <g data-part="6">
      ${units.map(x => `<rect x="${x - 9}" y="330" width="18" height="12" fill="#1F7A4D"/>`).join("")}
      ${t(80, 490, "נעילה בזווית הפשרה", "good")}
    </g>

    ${t(20, 60, "שמש נמוכה, בבוקר", "dim")}
    ${t(430, 500, "חתך בגג של בניין בעיר", "dim")}
  </g>
</svg>`;
}


function groove() {
  const notches = Array.from({ length: 19 }, (_, i) => 142 + i * 16);
  return `
<svg class="scene" viewBox="0 0 800 520" role="img" aria-label="תשריט המנגנון">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EEF3FA"/><stop offset="1" stop-color="#FFFFFF"/></linearGradient>
    <linearGradient id="soil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9D4CA"/><stop offset="1" stop-color="#F3F1EC"/></linearGradient>
  </defs>
  <rect width="800" height="520" fill="url(#sky)"/>

  <!-- הטבע: חתך בקליפה -->
  <g class="pic pic-nature">
    <path d="M0 300H100V400H130V300H230V420H265V300H380V390H410V300H520V430H560V300H680V400H710V300H800V520H0Z" fill="#B9A58C" stroke="#111" stroke-width="2.5"/>
    <path class="flow" d="M30 240H770"/>
    ${[[115,392,5],[108,380,4],[247,412,5],[240,398,4],[254,402,3],[395,382,5],[540,422,5],[532,408,4],[548,412,3],[695,392,5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#333"/>`).join("")}
    ${t(40, 200, "הרוח עוברת מעל")}
    ${t(290, 350, "בתוך הסדק: אוויר דומם")}
    ${t(580, 480, "האבק נשאר שנים")}
    ${t(40, 480, "הגשם שוטף חלק אל הקרקע", "dim")}
  </g>

  <!-- היישום: עמוד מחורץ במעבר מקורה -->
  <g class="pic pic-build">
    <rect y="440" width="800" height="80" fill="url(#soil)"/>
    <path d="M0 440H800" stroke="#111" stroke-width="2.5"/>
    <rect x="200" y="120" width="600" height="14" fill="#111"/>
    <rect x="300" y="134" width="50" height="306" fill="#E4E1DA" stroke="#111" stroke-width="2.5"/>
    ${notches.map(y => `<path d="M300 ${y}h8M350 ${y}h-8" stroke="#111" stroke-width="2.5"/>`).join("")}
    <rect x="30" y="412" width="90" height="20" fill="#777"/><circle cx="50" cy="435" r="7" fill="#111"/><circle cx="102" cy="435" r="7" fill="#111"/>
    <g fill="#999">${[[140,400],[160,384],[186,392],[210,372],[236,380],[262,362]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join("")}</g>
    <path class="flow" d="M130 400C200 350 250 330 290 330M360 330H770"/>
    <circle cx="520" cy="296" r="14" fill="#333"/><path d="M520 310V390M520 390l-16 50M520 390l16 50M496 336h48" stroke="#333" stroke-width="6" stroke-linecap="round" fill="none"/>
    <g fill="#333">${[[304,318],[304,350],[346,334],[346,366]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join("")}</g>

    <g data-fail="2">
      <g fill="#C8321E">${[[390,322],[420,338],[450,324],[476,340],[560,326],[600,338],[640,324]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4"/>`).join("")}</g>
      ${t(420, 80, "רוב האבק ממשיך הלאה", "bad")}
    </g>
    <g data-part="2">
      <rect x="292" y="280" width="10" height="130" fill="#1F7A4D"/><rect x="348" y="280" width="10" height="130" fill="#1F7A4D"/>
      <path d="M362 280H600M362 410H600" stroke="#1F7A4D" stroke-width="2.5" stroke-dasharray="8 6"/>
      ${t(420, 80, "חספוס עמוק רק בגובה הנשימה", "good")}
    </g>

    <g data-fail="3">
      <path d="M410 134V440M426 134V440M442 134V440" stroke="#C8321E" stroke-width="6"/>
      <g fill="#C8321E" opacity=".7">${[[470,300],[490,340],[470,380],[560,300],[590,360],[620,320],[650,380],[680,340]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/>`).join("")}</g>
      ${t(420, 80, "המחיצה עוצרת את הרוח", "bad")}
    </g>
    <g data-part="3">
      <path d="M390 200H720M700 188l20 12-20 12" fill="none" stroke="#1F7A4D" stroke-width="4"/>
      ${t(420, 80, "המעבר נשאר פתוח לרוח", "good")}
    </g>

    <g data-fail="4">
      <rect x="290" y="280" width="14" height="130" fill="#C8321E"/><rect x="346" y="280" width="14" height="130" fill="#C8321E"/>
      <g fill="#C8321E">${[[274,300],[268,340],[278,380],[372,296],[380,344],[370,388]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4"/>`).join("")}</g>
      ${t(420, 80, "חריץ מלא: האבק חוזר לאוויר", "bad")}
    </g>
    <g data-part="4">
      <path d="M325 134V150M284 150H366M284 150V168M366 150V168" fill="none" stroke="#1F7A4D" stroke-width="5"/>
      <path d="M284 174V272M366 174V272" stroke="#1F7A4D" stroke-width="3" stroke-dasharray="3 8"/>
      ${t(420, 80, "שטיפה רטובה, בלוח זמנים", "good")}
    </g>

    <g data-fail="5">
      <ellipse cx="350" cy="446" rx="120" ry="7" fill="#C8321E"/>
      ${t(420, 80, "המים נושאים את המזהם למדרכה", "bad")}
    </g>
    <g data-part="5">
      <rect x="262" y="440" width="126" height="10" fill="#1F7A4D"/>
      <path d="M262 446H232" stroke="#1F7A4D" stroke-width="6"/>
      <rect x="150" y="414" width="84" height="44" fill="#E9E2D2" stroke="#1F7A4D" stroke-width="4"/>
      <path d="M176 414q-10-28 6-40M192 414q0-34 16-44M208 414q12-22 4-36" fill="none" stroke="#1F7A4D" stroke-width="4" stroke-linecap="round"/>
      ${t(420, 80, "תעלה לרגלי העמוד, אל ערוגה", "good")}
    </g>

    <g data-fail="6">
      <g fill="#C8321E">${[[166,440],[180,448],[196,438],[212,448],[222,436]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4"/>`).join("")}</g>
      ${t(420, 80, "המזהמים מצטברים באדמה", "bad")}
    </g>
    <g data-part="6">
      <rect x="152" y="416" width="80" height="10" fill="#1F7A4D"/>
      ${t(420, 80, "שכבה עליונה מוחלפת ונבדקת", "good")}
    </g>

    ${t(20, 500, "הרחוב: מקור האבק", "dim")}
    ${t(560, 500, "מעבר מקורה ופתוח", "dim")}
    ${t(560, 250, "גובה הנשימה", "dim")}
  </g>
</svg>`;
}

export const SCENES = { ventilation, paving, damper, glazing, intake, shore, network, mound, swale, culm, tracker, groove };







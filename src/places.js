/* הדמיות במקום. לכל תיק שנפתחה לו הדמיה: אותו מקום לפני ואחרי, מי מחזיק איזה חלק, ודף החלטה.
   המפתח זהה למפתח התיק. הכתובת: #מפתח/place. הציור סכמטי, לא מקום מסוים. */

const person = (x, y, c = "#333") =>
  `<circle cx="${x}" cy="${y - 30}" r="6" fill="${c}"/><path d="M${x} ${y - 24}V${y - 8}M${x} ${y - 8}l-5 8M${x} ${y - 8}l5 8M${x - 7} ${y - 18}h14" stroke="${c}" stroke-width="3" stroke-linecap="round" fill="none"/>`;
const sitter = (x, y, c = "#333") =>
  `<circle cx="${x}" cy="${y - 24}" r="6" fill="${c}"/><path d="M${x} ${y - 18}V${y - 3}H${x - 12}V${y + 10}" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
const tree = x =>
  `<path d="M${x} 250V214" stroke="#5B4A36" stroke-width="4"/><circle cx="${x}" cy="200" r="20" fill="#7FA37A" stroke="#111" stroke-width="1.5"/>`;

const city = `
  <rect x="620" y="96" width="76" height="154" fill="#fff" stroke="#111" stroke-width="2"/>
  <rect x="700" y="136" width="100" height="114" fill="#F4F4F1" stroke="#111" stroke-width="2"/>
  <g fill="#C9D3DE">${[116, 150, 184, 218].flatMap(y => [632, 652, 672].map(x => `<rect x="${x}" y="${y}" width="12" height="18"/>`)).join("")}
  ${[154, 188, 222].flatMap(y => [714, 740, 766].map(x => `<rect x="${x}" y="${y}" width="14" height="16"/>`)).join("")}</g>`;

const frame = (inner, label) => `
<svg viewBox="0 0 800 450" role="img" aria-label="${label}">
  <defs>
    <linearGradient id="psky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9EEF5"/><stop offset="1" stop-color="#FFFFFF"/></linearGradient>
    <linearGradient id="psea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CFE0F0"/><stop offset="1" stop-color="#A9C4DD"/></linearGradient>
    <linearGradient id="pland" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9D4CA"/><stop offset="1" stop-color="#F0EEE8"/></linearGradient>
  </defs>
  <rect width="800" height="450" fill="url(#psky)"/>
  <circle cx="90" cy="70" r="24" fill="#FFE45C" stroke="#111" stroke-width="1.5"/>
  ${inner}
</svg>`;

function promenadeBefore() {
  return frame(`
  <path d="M0 320H500V420H0Z" fill="url(#psea)"/>
  <path d="M0 432L440 408Q485 424 500 420V250H800V450H0Z" fill="url(#pland)" stroke="#111" stroke-width="2.5"/>
  <path d="M500 250V420" stroke="#111" stroke-width="7"/>
  <path d="M20 312q40-22 80 0t80 0t80 0t80 0t80 0t70 0" fill="none" stroke="#2F6FDE" stroke-width="4"/>
  <path d="M492 316Q470 250 430 262M494 306Q486 226 452 222M496 300Q500 214 478 196" fill="none" stroke="#2F6FDE" stroke-width="4" stroke-linecap="round"/>
  <path d="M506 250V226H612M506 238H612M540 250V226M576 250V226M612 250V226" fill="none" stroke="#111" stroke-width="2"/>
  <rect x="526" y="232" width="62" height="14" fill="#8A8F96"/><rect x="538" y="222" width="34" height="12" fill="#A9AEB5"/>
  <circle cx="540" cy="248" r="5" fill="#111"/><circle cx="576" cy="248" r="5" fill="#111"/>
  ${city}
  ${person(604, 250)}
  `, "הטיילת היום: קיר ים אנכי");
}

function promenadeAfter() {
  return frame(`
  <path d="M0 320H480V340H440V370H400V400L0 432Z" fill="url(#psea)"/>
  <path d="M250 418L400 384V400Z" fill="#E6D3A3"/>
  <path d="M0 432L400 400V370H440V340H480V310H520V280H560V250H800V450H0Z" fill="url(#pland)" stroke="#111" stroke-width="2.5"/>
  <path d="M20 314q40-12 80 0t80 0t80 0t80 0t80 0" fill="none" stroke="#2F6FDE" stroke-width="4"/>
  <path d="M420 322q20-8 40 0" fill="none" stroke="#2F6FDE" stroke-width="3"/>
  <g fill="#5E7F5A">${[[400,374],[400,388],[440,344],[440,358],[480,318],[480,330],[408,398],[448,368]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/>`).join("")}</g>
  <rect x="560" y="232" width="8" height="18" fill="#111"/>
  ${sitter(548, 268)}${sitter(510, 298, "#555")}
  ${tree(588)}${tree(606)}
  ${city}
  ${person(580, 250, "#555")}
  `, "הטיילת המוצעת: קצה מדורג וחי");
}

export const PLACES = {
  "oyster-reef": {
    title: "אותה טיילת, שני קצוות",
    lead: "הדמיה סכמטית של מקטע טיילת עירוני, בחתך. גררו את הקו, או לחצו על אחד המצבים.",
    before: {
      label: "היום: קיר ים אנכי",
      svg: promenadeBefore,
      points: ["הגל מוחזר מהקיר במלוא העוצמה.", "החול לרגלי הקיר נגרף.", "הקיר במיטבו ביום המסירה, ומשם רק נשחק."],
    },
    after: {
      label: "מוצע: קצה מדורג וחי",
      svg: promenadeAfter,
      points: ["הגל נשבר בשלבים, מדרגה אחר מדרגה.", "המדרגות העליונות יבשות: ישיבה וגישה למים.", "הבטון מחוספס, והחיים נאחזים בו עם השנים."],
    },
    scales: [
      ["הפרט", "אדריכל נוף ומהנדס חומרים", "חספוס, גומחות ותערובת בטון שמתאימה למינים המקומיים. נבדקים בלוחות ניסוי לפני שיוצקים."],
      ["המקטע", "אדריכל ומהנדס חופים", "מדרגות וקיר נמוך שמחושבים לסערה גם בלי החיים, והפרדה בין מדרגות יבשות לאנשים למדרגות רטובות לים."],
      ["העיר", "מתכנן העיר", "רצועת נסיגה פנויה בתוכנית, מוצא ניקוז שמורחק מהקצה, ומעקב שנתי על הכיסוי החי."],
    ],
    sheet: [
      ["מה זה דורש", ["רוחב: הקצה המדורג ורצועת הנסיגה באים על חשבון חניה או נתיב.", "שנה של לוחות ניסוי במים, לפני הבנייה.", "תקציב שוטף למעקב ולניקוי, לא רק להקמה."]],
      ["מה זה נותן", ["הגנה שמשתפרת עם השנים במקום להישחק.", "ישיבה וגישה למים בימים רגילים.", "בית גידול בקצה העיר."]],
      ["מה נשאר פתוח", ["הקצה עדיין מקבע את קו החוף: בלי להזיז אותו, החול ייעלם.", "אין נתון מאומת על קצב ההתיישבות בחוף הישראלי.", "זיהום וחמצת ים פוגעים בכיסוי החי, בדיוק כשהוא נחוץ."]],
    ],
    first: "לתלות לוחות ניסוי על קיר ים קיים, לשנה אחת, ולצלם אותם כל רבעון. זה זול, זה הפיך, וזה עונה על השאלה הפתוחה הגדולה: מי בכלל יתיישב כאן.",
    note: "ההדמיה סכמטית: היא אינה מקום מסוים, אינה בקנה מידה, ואינה תכנון מאומת. היא נשענת על התיק ועל המקור במהטבע אל הבניין.",
  },
};

/* ============================================================
   月と水飴 — app.js
   ============================================================ */
"use strict";

const D = window.DATA;
const $ = (s, el) => (el || document).querySelector(s);
const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------------- settings ---------------- */
const SET_KEY = "mizuame.settings.v1";
let settings = { zh: true, ruby: true, scale: 1 };
try { Object.assign(settings, JSON.parse(localStorage.getItem(SET_KEY) || "{}")); } catch (e) {}
function saveSettings() { try { localStorage.setItem(SET_KEY, JSON.stringify(settings)); } catch (e) {} }
function applySettings() {
  document.body.classList.toggle("no-zh", !settings.zh);
  document.body.classList.toggle("no-ruby", !settings.ruby);
  document.documentElement.style.setProperty("--lyric-scale", String(settings.scale));
  $$("[data-toggle-zh]").forEach((b) => {
    b.classList.toggle("active", settings.zh);
    const lbl = $(".btn-label", b); if (lbl) lbl.textContent = settings.zh ? "翻译 开" : "翻译 关";
    b.setAttribute("aria-pressed", String(settings.zh));
  });
  $$("[data-toggle-ruby]").forEach((b) => {
    b.classList.toggle("active", settings.ruby);
    b.setAttribute("aria-pressed", String(settings.ruby));
  });
}
function toggleZh() { settings.zh = !settings.zh; saveSettings(); applySettings(); }
function toggleRuby() { settings.ruby = !settings.ruby; saveSettings(); applySettings(); }
function bumpScale(d) { settings.scale = Math.min(1.35, Math.max(0.8, +(settings.scale + d).toFixed(2))); saveSettings(); applySettings(); }

/* ---------------- ruby helpers ---------------- */
function rubySegs(segs) {
  return (segs || []).map((s) => s.r ? `<ruby>${esc(s.t)}<rt>${esc(s.r)}</rt></ruby>` : esc(s.t)).join("");
}
function titleRuby(song) {
  if (song.titleSegs && song.titleSegs.length) return rubySegs(song.titleSegs);
  return esc(song.title);
}

/* ---------------- motifs (SVG album art) ---------------- */
let _uid = 0;
function motif(kind, cls) {
  const u = "g" + (++_uid);
  const wrap = (inner, vb) => `<svg class="${cls || ""}" viewBox="${vb || "0 0 400 250"}" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true">${inner}</svg>`;
  const stars = (n, w, h, seed) => {
    let s = ""; let x = seed || 7;
    for (let i = 0; i < n; i++) { x = (x * 16807) % 2147483647; const px = (x % w); x = (x * 16807) % 2147483647; const py = (x % (h * 0.7)); x = (x * 16807) % 2147483647; const r = 0.6 + (x % 10) / 9; s += `<circle cx="${px}" cy="${py}" r="${r}" fill="#dfe9ff" opacity="${0.25 + (x % 50) / 100}"/>`; }
    return s;
  };
  switch (kind) {
    case "curtain": return wrap(`
      <defs><linearGradient id="${u}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c1030"/><stop offset="1" stop-color="#2c1a44"/></linearGradient>
      <linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0d9a0" stop-opacity=".28"/><stop offset="1" stop-color="#f0d9a0" stop-opacity="0"/></linearGradient></defs>
      <rect width="400" height="250" fill="url(#${u}a)"/>${stars(18, 400, 250, 31)}
      <polygon points="200,0 120,250 280,250" fill="url(#${u}b)"/>
      <path d="M0,0 C60,40 40,140 70,250 L0,250 Z" fill="#3a2050" opacity=".9"/>
      <path d="M0,0 C90,50 70,150 105,250 L70,250 C40,140 60,40 0,0 Z" fill="#4a2a62" opacity=".55"/>
      <path d="M400,0 C340,40 360,140 330,250 L400,250 Z" fill="#3a2050" opacity=".9"/>
      <path d="M400,0 C310,50 330,150 295,250 L330,250 C360,140 340,40 400,0 Z" fill="#4a2a62" opacity=".55"/>
      <line x1="200" y1="150" x2="200" y2="228" stroke="#c9b8e8" stroke-width="2" opacity=".6"/>
      <circle cx="200" cy="144" r="7" fill="#c9b8e8" opacity=".7"/>
      <ellipse cx="200" cy="232" rx="46" ry="6" fill="#f0d9a0" opacity=".14"/>`);
    case "train": return wrap(`
      <defs><linearGradient id="${u}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1626"/><stop offset="1" stop-color="#153448"/></linearGradient></defs>
      <rect width="400" height="250" fill="url(#${u}a)"/>${stars(22, 400, 250, 13)}
      <rect x="70" y="42" width="260" height="150" rx="14" fill="#0b1d30" stroke="#8fd3e8" stroke-opacity=".55" stroke-width="2.5"/>
      <circle cx="262" cy="86" r="24" fill="#f0d9a0" opacity=".9"/>
      <circle cx="254" cy="80" r="22" fill="#0b1d30" opacity=".28"/>
      <path d="M70,160 Q140,128 200,152 T330,146 L330,192 L70,192 Z" fill="#123048"/>
      <path d="M70,172 Q160,150 240,168 T330,164 L330,192 L70,192 Z" fill="#0e2438"/>
      <line x1="120" y1="100" x2="120" y2="160" stroke="#8fd3e8" stroke-opacity=".35" stroke-width="2"/>
      <line x1="104" y1="112" x2="136" y2="112" stroke="#8fd3e8" stroke-opacity=".35" stroke-width="2"/>
      <line x1="30" y1="70" x2="58" y2="70" stroke="#8fd3e8" stroke-opacity=".3" stroke-width="2"/>
      <line x1="20" y1="110" x2="56" y2="110" stroke="#8fd3e8" stroke-opacity=".22" stroke-width="2"/>
      <line x1="344" y1="86" x2="380" y2="86" stroke="#8fd3e8" stroke-opacity=".3" stroke-width="2"/>
      <line x1="348" y1="130" x2="386" y2="130" stroke="#8fd3e8" stroke-opacity=".22" stroke-width="2"/>
      <circle cx="52" cy="196" r="3.4" fill="#f2b8c6" opacity=".8"/><circle cx="352" cy="52" r="2.8" fill="#f2b8c6" opacity=".7"/>
      <circle cx="366" cy="196" r="2.4" fill="#f2b8c6" opacity=".6"/><circle cx="40" cy="40" r="2.2" fill="#f2b8c6" opacity=".55"/>
      <rect x="70" y="204" width="260" height="5" rx="2.5" fill="#8fd3e8" opacity=".18"/>`);
    case "moon": return wrap(`
      <defs><linearGradient id="${u}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#060b22"/><stop offset="1" stop-color="#101d44"/></linearGradient>
      <radialGradient id="${u}m"><stop offset="0" stop-color="#faf0d0"/><stop offset=".75" stop-color="#f0d9a0"/><stop offset="1" stop-color="#e8c880"/></radialGradient>
      <radialGradient id="${u}g"><stop offset="0" stop-color="#f0d9a0" stop-opacity=".3"/><stop offset="1" stop-color="#f0d9a0" stop-opacity="0"/></radialGradient></defs>
      <rect width="400" height="250" fill="url(#${u}a)"/>${stars(30, 400, 250, 5)}
      <circle cx="250" cy="104" r="86" fill="url(#${u}g)"/>
      <circle cx="250" cy="104" r="52" fill="url(#${u}m)"/>
      <circle cx="236" cy="92" r="8" fill="#d8bc78" opacity=".5"/><circle cx="266" cy="118" r="6" fill="#d8bc78" opacity=".45"/><circle cx="256" cy="86" r="4" fill="#d8bc78" opacity=".4"/>
      <path d="M0,214 Q120,190 220,208 T400,200 L400,250 L0,250 Z" fill="#0a1230"/>
      <g fill="#05081c"><circle cx="128" cy="186" r="5.2"/><path d="M128,191 L128,210 M128,197 L120,205 M128,197 L136,204 M128,210 L122,222 M128,210 L135,221" stroke="#05081c" stroke-width="3.4" stroke-linecap="round" fill="none"/></g>
      <path d="M60,222 Q200,206 340,220" stroke="#8fd3e8" stroke-opacity=".2" stroke-width="1.4" fill="none"/>`);
    case "grass": return wrap(`
      <defs><linearGradient id="${u}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#12281a"/><stop offset="1" stop-color="#2a5638"/></linearGradient></defs>
      <rect width="400" height="250" fill="url(#${u}a)"/>
      <circle cx="310" cy="66" r="26" fill="#f0d9a0" opacity=".85"/>
      <circle cx="310" cy="66" r="40" fill="#f0d9a0" opacity=".12"/>
      <g stroke="#3f7a4e" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9">
      <path d="M30,250 Q34,200 22,170"/><path d="M60,250 Q58,196 74,164"/><path d="M96,250 Q104,204 92,176"/>
      <path d="M140,250 Q136,192 152,160"/><path d="M186,250 Q192,206 180,178"/><path d="M230,250 Q226,194 242,166"/>
      <path d="M276,250 Q282,208 270,180"/><path d="M320,250 Q316,196 332,168"/><path d="M362,250 Q368,206 356,178"/></g>
      <g stroke="#5a9a68" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7">
      <path d="M46,250 Q50,214 42,192"/><path d="M118,250 Q114,210 126,188"/><path d="M208,250 Q214,214 204,192"/><path d="M300,250 Q296,212 308,190"/><path d="M386,250 Q390,214 382,194"/></g>
      <circle cx="74" cy="160" r="4" fill="#f2b8c6" opacity=".9"/><circle cx="152" cy="156" r="3.4" fill="#fff" opacity=".8"/><circle cx="242" cy="162" r="3.6" fill="#f2b8c6" opacity=".8"/><circle cx="332" cy="164" r="3" fill="#fff" opacity=".7"/>`);
    case "encore": return wrap(`
      <defs><linearGradient id="${u}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#181206"/><stop offset="1" stop-color="#2c2210"/></linearGradient>
      <linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0d9a0" stop-opacity=".34"/><stop offset="1" stop-color="#f0d9a0" stop-opacity="0"/></linearGradient></defs>
      <rect width="400" height="250" fill="url(#${u}a)"/>
      <polygon points="176,-10 224,-10 300,250 100,250" fill="url(#${u}b)"/>
      <ellipse cx="200" cy="234" rx="80" ry="9" fill="#f0d9a0" opacity=".16"/>
      <line x1="200" y1="120" x2="200" y2="226" stroke="#d8c8a0" stroke-width="2.6" opacity=".75"/>
      <circle cx="200" cy="112" r="10" fill="none" stroke="#d8c8a0" stroke-width="2.6" opacity=".8"/>
      <line x1="182" y1="226" x2="218" y2="226" stroke="#d8c8a0" stroke-width="2.6" opacity=".75"/>
      <circle cx="150" cy="90" r="1.6" fill="#f0d9a0" opacity=".5"/><circle cx="252" cy="70" r="1.4" fill="#f0d9a0" opacity=".45"/><circle cx="230" cy="140" r="1.6" fill="#f0d9a0" opacity=".4"/><circle cx="168" cy="160" r="1.3" fill="#f0d9a0" opacity=".4"/>`);
    case "letter": return wrap(`
      <defs><linearGradient id="${u}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1430"/><stop offset="1" stop-color="#1a2c56"/></linearGradient></defs>
      <rect width="400" height="250" fill="url(#${u}a)"/>${stars(16, 400, 250, 23)}
      <rect x="110" y="86" width="180" height="112" rx="6" fill="#101d40" stroke="#8fd3e8" stroke-opacity=".6" stroke-width="2"/>
      <path d="M110,92 L200,150 L290,92" fill="none" stroke="#8fd3e8" stroke-opacity=".6" stroke-width="2"/>
      <g stroke="#a3acd0" stroke-width="2" stroke-linecap="round" opacity=".5">
      <line x1="140" y1="168" x2="230" y2="168"/><line x1="140" y1="180" x2="252" y2="180"/></g>
      <g stroke="#8fd3e8" stroke-width="1.6" stroke-linecap="round" opacity=".35">
      <line x1="40" y1="60" x2="86" y2="60"/><line x1="52" y1="74" x2="92" y2="74"/>
      <line x1="310" y1="196" x2="360" y2="196"/><line x1="322" y1="210" x2="366" y2="210"/></g>
      <circle cx="330" cy="52" r="14" fill="#f0d9a0" opacity=".75"/>`);
    case "diary": return wrap(`
      <defs><linearGradient id="${u}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#081c24"/><stop offset="1" stop-color="#14404c"/></linearGradient></defs>
      <rect width="400" height="250" fill="url(#${u}a)"/>${stars(14, 400, 250, 41)}
      <path d="M110,90 L196,104 L196,196 L110,182 Z" fill="#0e2a34" stroke="#8fd3e8" stroke-opacity=".55" stroke-width="2"/>
      <path d="M290,90 L204,104 L204,196 L290,182 Z" fill="#0e2a34" stroke="#8fd3e8" stroke-opacity=".55" stroke-width="2"/>
      <g stroke="#a3acd0" stroke-width="1.6" opacity=".45" stroke-linecap="round">
      <line x1="126" y1="116" x2="182" y2="124"/><line x1="126" y1="132" x2="182" y2="140"/><line x1="126" y1="148" x2="170" y2="154"/>
      <line x1="218" y1="124" x2="274" y2="116"/><line x1="218" y1="140" x2="274" y2="132"/></g>
      <line x1="252" y1="60" x2="292" y2="100" stroke="#f0d9a0" stroke-width="3" stroke-linecap="round" opacity=".8"/>
      <path d="M0,214 Q60,206 120,214 T240,214 T360,214 T480,214" fill="none" stroke="#8fd3e8" stroke-opacity=".3" stroke-width="1.6"/>
      <path d="M0,228 Q60,220 120,228 T240,228 T360,228 T480,228" fill="none" stroke="#8fd3e8" stroke-opacity=".2" stroke-width="1.6"/>`);
    case "thief": return wrap(`
      <defs><linearGradient id="${u}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121212"/><stop offset="1" stop-color="#262626"/></linearGradient></defs>
      <rect width="400" height="250" fill="url(#${u}a)"/>
      <rect x="120" y="62" width="130" height="130" rx="4" fill="#1c1c1c" stroke="#888" stroke-width="1.6" transform="rotate(-7 185 127)"/>
      <rect x="160" y="86" width="130" height="130" rx="4" fill="#222" stroke="#aaa" stroke-width="1.6" transform="rotate(5 225 151)"/>
      <circle cx="225" cy="151" r="34" fill="#111" stroke="#666" stroke-width="1.4"/>
      <circle cx="225" cy="151" r="5" fill="#c0392b"/>
      <path d="M292,60 L292,130 M292,60 L316,54 L316,72 L292,78" stroke="#c0392b" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/>
      <circle cx="288" cy="132" r="6" fill="#c0392b" opacity=".9"/>
      <path d="M60,200 Q140,180 200,208 T360,196" stroke="#c0392b" stroke-width="1.4" fill="none" opacity=".5"/>`);
    case "palette": return wrap(`
      <defs><linearGradient id="${u}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141020"/><stop offset="1" stop-color="#261c38"/></linearGradient></defs>
      <rect width="400" height="250" fill="url(#${u}a)"/>
      <path d="M80,180 Q60,110 130,84 Q210,56 280,88 Q340,116 320,168 Q300,210 230,206 Q190,204 170,188 Q140,200 80,180 Z" fill="#1c1630" stroke="#8fd3e8" stroke-opacity=".4" stroke-width="2"/>
      <circle cx="140" cy="120" r="13" fill="#8fd3e8" opacity=".85"/><circle cx="190" cy="100" r="11" fill="#f2b8c6" opacity=".85"/>
      <circle cx="244" cy="112" r="12" fill="#f0d9a0" opacity=".85"/><circle cx="280" cy="150" r="10" fill="#7fc98f" opacity=".8"/>
      <circle cx="186" cy="156" r="14" fill="#0f0c1c"/>
      <path d="M300,60 L356,118" stroke="#d8c8a0" stroke-width="4" stroke-linecap="round" opacity=".8"/>
      <path d="M356,118 L368,132 L352,128 Z" fill="#8fd3e8" opacity=".9"/>
      <path d="M40,210 Q120,196 200,214 T380,206" stroke="#f2b8c6" stroke-width="2" fill="none" opacity=".35"/>`);
    case "lantern": return wrap(`
      <defs><linearGradient id="${u}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#181208"/><stop offset="1" stop-color="#2e2412"/></linearGradient>
      <linearGradient id="${u}b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f0d9a0" stop-opacity=".3"/><stop offset="1" stop-color="#f0d9a0" stop-opacity=".04"/></linearGradient></defs>
      <rect width="400" height="250" fill="url(#${u}a)"/>
      <rect x="42" y="120" width="52" height="40" rx="6" fill="#3a2e18" stroke="#f0d9a0" stroke-opacity=".5" stroke-width="1.6"/>
      <circle cx="94" cy="140" r="8" fill="#f0d9a0" opacity=".85"/>
      <polygon points="100,132 310,66 310,214 100,148" fill="url(#${u}b)"/>
      <rect x="288" y="62" width="92" height="156" rx="4" fill="#12100a" stroke="#f0d9a0" stroke-opacity=".6" stroke-width="2"/>
      <circle cx="352" cy="104" r="16" fill="#f0d9a0" opacity=".8"/>
      <path d="M292,180 Q320,150 344,172 T384,166 L384,214 L292,214 Z" fill="#3a3018" opacity=".9"/>
      <circle cx="180" cy="110" r="1.4" fill="#f0d9a0" opacity=".5"/><circle cx="220" cy="150" r="1.6" fill="#f0d9a0" opacity=".45"/><circle cx="250" cy="100" r="1.2" fill="#f0d9a0" opacity=".5"/>`);
    case "post": return wrap(`
      <defs><linearGradient id="${u}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#101832"/><stop offset=".7" stop-color="#32264a"/><stop offset="1" stop-color="#5a3a50"/></linearGradient></defs>
      <rect width="400" height="250" fill="url(#${u}a)"/>${stars(14, 400, 250, 61)}
      <circle cx="316" cy="196" r="30" fill="#f0d9a0" opacity=".55"/>
      <circle cx="316" cy="196" r="46" fill="#f0d9a0" opacity=".12"/>
      <rect x="120" y="86" width="96" height="76" rx="10" fill="#1c2444" stroke="#8fd3e8" stroke-opacity=".6" stroke-width="2"/>
      <line x1="136" y1="108" x2="200" y2="108" stroke="#8fd3e8" stroke-opacity=".7" stroke-width="3"/>
      <rect x="158" y="162" width="20" height="60" fill="#1c2444" stroke="#8fd3e8" stroke-opacity=".4" stroke-width="1.6"/>
      <rect x="252" y="70" width="34" height="22" rx="3" fill="#e9edf9" opacity=".8" transform="rotate(-12 269 81)"/>
      <rect x="60" y="52" width="28" height="18" rx="3" fill="#e9edf9" opacity=".55" transform="rotate(9 74 61)"/>
      <path d="M0,226 Q100,218 200,226 T400,224 L400,250 L0,250 Z" fill="#0c1026"/>`);
    default: return wrap(`<rect width="400" height="250" fill="#101a42"/>${stars(20, 400, 250, 3)}`);
  }
}

function heroScene() {
  const u = "h" + (++_uid);
  let stars = ""; let x = 99;
  for (let i = 0; i < 70; i++) { x = (x * 16807) % 2147483647; const px = x % 1440; x = (x * 16807) % 2147483647; const py = x % 460; x = (x * 16807) % 2147483647; const r = 0.5 + (x % 12) / 10; const o = 0.2 + (x % 60) / 100; stars += `<circle cx="${px}" cy="${py}" r="${r}" fill="#dfe9ff" opacity="${o}"><animate attributeName="opacity" values="${o};${o * 0.3};${o}" dur="${3 + (i % 5)}s" repeatCount="indefinite"/></circle>`; }
  return `<svg viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="${u}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05081a"/><stop offset=".55" stop-color="#0a102c"/><stop offset="1" stop-color="#14224e"/></linearGradient>
    <radialGradient id="${u}glow"><stop offset="0" stop-color="#f0d9a0" stop-opacity=".34"/><stop offset="1" stop-color="#f0d9a0" stop-opacity="0"/></radialGradient>
    <radialGradient id="${u}moon"><stop offset="0" stop-color="#faf2d8"/><stop offset=".8" stop-color="#f0d9a0"/><stop offset="1" stop-color="#e2c078"/></radialGradient>
    <linearGradient id="${u}water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2c56" stop-opacity=".9"/><stop offset="1" stop-color="#0a102c"/></linearGradient>
  </defs>
  <rect width="1440" height="800" fill="url(#${u}sky)"/>
  ${stars}
  <circle cx="1120" cy="180" r="200" fill="url(#${u}glow)"/>
  <circle cx="1120" cy="180" r="74" fill="url(#${u}moon)"/>
  <circle cx="1098" cy="164" r="12" fill="#d8bc78" opacity=".4"/><circle cx="1142" cy="200" r="8" fill="#d8bc78" opacity=".35"/><circle cx="1128" cy="156" r="5" fill="#d8bc78" opacity=".3"/>
  <g opacity=".5" fill="#8fd3e8">
    <path d="M180,150 Q240,128 320,146 Q400,120 470,148 Q520,140 560,156 L560,170 L180,170 Z" opacity=".14"><animateTransform attributeName="transform" type="translate" values="0,0;40,0;0,0" dur="60s" repeatCount="indefinite"/></path>
    <path d="M880,260 Q960,238 1050,258 Q1120,236 1200,260 L1200,276 L880,276 Z" opacity=".12"><animateTransform attributeName="transform" type="translate" values="0,0;-36,0;0,0" dur="74s" repeatCount="indefinite"/></path>
  </g>
  <path d="M0,560 Q240,520 480,552 T960,548 T1440,540 L1440,800 L0,800 Z" fill="#0a1230"/>
  <path d="M0,600 Q300,572 620,596 T1440,588 L1440,800 L0,800 Z" fill="#070d24"/>
  <g stroke="#0d1838" stroke-width="4" opacity=".9">
    <line x1="240" y1="470" x2="240" y2="600"/><line x1="216" y1="488" x2="264" y2="488"/><line x1="222" y1="506" x2="258" y2="506"/>
    <line x1="760" y1="450" x2="760" y2="592"/><line x1="734" y1="470" x2="786" y2="470"/><line x1="740" y1="490" x2="780" y2="490"/>
    <path d="M240,488 Q500,520 760,470" fill="none" stroke-width="1.6"/><path d="M760,470 Q1050,510 1440,478" fill="none" stroke-width="1.6"/>
  </g>
  <g>
    <rect x="330" y="540" width="420" height="52" rx="10" fill="#0c1634" stroke="#8fd3e8" stroke-opacity=".28" stroke-width="1.6"/>
    <rect x="344" y="552" width="34" height="22" rx="3" fill="#f0d9a0" opacity=".8"><animate attributeName="opacity" values=".8;.55;.8" dur="5s" repeatCount="indefinite"/></rect>
    <rect x="392" y="552" width="34" height="22" rx="3" fill="#f0d9a0" opacity=".7"><animate attributeName="opacity" values=".7;.45;.7" dur="6s" repeatCount="indefinite"/></rect>
    <rect x="440" y="552" width="34" height="22" rx="3" fill="#8fd3e8" opacity=".55"/>
    <rect x="488" y="552" width="34" height="22" rx="3" fill="#f0d9a0" opacity=".75"><animate attributeName="opacity" values=".75;.5;.75" dur="4.4s" repeatCount="indefinite"/></rect>
    <rect x="536" y="552" width="34" height="22" rx="3" fill="#f0d9a0" opacity=".65"/>
    <rect x="584" y="552" width="34" height="22" rx="3" fill="#8fd3e8" opacity=".5"><animate attributeName="opacity" values=".5;.3;.5" dur="7s" repeatCount="indefinite"/></rect>
    <rect x="632" y="552" width="34" height="22" rx="3" fill="#f0d9a0" opacity=".7"/>
    <rect x="680" y="552" width="34" height="22" rx="3" fill="#f0d9a0" opacity=".6"><animate attributeName="opacity" values=".6;.4;.6" dur="5.6s" repeatCount="indefinite"/></rect>
    <line x1="330" y1="596" x2="750" y2="596" stroke="#8fd3e8" stroke-opacity=".2" stroke-width="2"/>
  </g>
  <rect x="0" y="640" width="1440" height="160" fill="url(#${u}water)"/>
  <g stroke="#8fd3e8" stroke-opacity=".14" stroke-width="1.4">
    <line x1="120" y1="668" x2="380" y2="668"/><line x1="900" y1="684" x2="1240" y2="684"/><line x1="420" y1="706" x2="760" y2="706"/><line x1="1040" y1="730" x2="1360" y2="730"/><line x1="180" y1="752" x2="520" y2="752"/>
  </g>
  <ellipse cx="1120" cy="680" rx="90" ry="10" fill="#f0d9a0" opacity=".1"/>
  <ellipse cx="1120" cy="716" rx="130" ry="8" fill="#f0d9a0" opacity=".06"/>
  </svg>`;
}

/* ---------------- starfield ---------------- */
function initStars() {
  const cv = $("#stars"); if (!cv) return;
  const ctx = cv.getContext("2d");
  let stars = [], W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    cv.style.width = W + "px"; cv.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(150, Math.floor(W * H / 11000));
    stars = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, r: 0.4 + Math.random() * 1.1, p: Math.random() * Math.PI * 2, s: 0.4 + Math.random() * 1.2 }));
  }
  let t = 0, running = true;
  function frame() {
    if (!running) return;
    t += 0.016;
    ctx.clearRect(0, 0, W, H);
    for (const st of stars) {
      const a = 0.18 + 0.4 * (0.5 + 0.5 * Math.sin(st.p + t * st.s));
      ctx.globalAlpha = a;
      ctx.fillStyle = "#cfe0ff";
      ctx.beginPath(); ctx.arc(st.x, st.y, st.r, 0, 6.283); ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }
  resize(); frame();
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", () => {
    running = !document.hidden;
    if (running) frame();
  });
}

/* ---------------- search ---------------- */
const IDX = [];
for (const sid in D.songs) {
  const s = D.songs[sid];
  IDX.push({ sid, title: s.title, kana: (s.titleKana || "").toLowerCase(), zh: s.titleZh || "", album: s.albumTitle, albumId: s.album, artist: s.artist, jp: s.lines.map((l) => l.plain || ""), zhl: s.lines.map((l) => l.zh || "") });
}
function hl(text, q) {
  const e = esc(text);
  if (!q) return e;
  const eq = esc(q).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return e.replace(new RegExp(eq, "gi"), (m) => `<mark>${m}</mark>`);
}
function doSearch(q) {
  q = q.trim().toLowerCase();
  if (!q) return { songs: [], albums: [] };
  const albums = D.albums.filter((a) => a.title.toLowerCase().includes(q) || (a.titleZh || "").toLowerCase().includes(q) || a.artist.toLowerCase().includes(q));
  const hits = [];
  for (const e of IDX) {
    let score = 0, line = -1, zhLine = false;
    if (e.title.toLowerCase().includes(q)) score = 100;
    else if (e.kana.includes(q)) score = 90;
    else if (e.zh.toLowerCase().includes(q)) score = 90;
    if (!score) {
      for (let i = 0; i < e.jp.length; i++) {
        if (e.jp[i].toLowerCase().includes(q)) { score = 60; line = i; break; }
        if (e.zhl[i].toLowerCase().includes(q)) { score = 55; line = i; zhLine = true; break; }
      }
    }
    if (score) hits.push({ e, score, line, zhLine });
  }
  hits.sort((a, b) => b.score - a.score);
  return { songs: hits.slice(0, 50), albums };
}
function renderSearchResults(q) {
  const box = $("#search-results");
  const { songs, albums } = doSearch(q);
  if (!q.trim()) { box.innerHTML = `<div class="search-empty">输入歌名、假名、中文译名或任意一句歌词<br>支持日文 / 中文搜索</div>`; return; }
  if (!songs.length && !albums.length) { box.innerHTML = `<div class="search-empty">没有找到「${esc(q)}」相关内容</div>`; return; }
  let html = "";
  if (albums.length) {
    html += `<div class="sr-group"><div class="sr-group-title">专辑</div>` + albums.map((a) => `<a class="sr-item" href="#/album/${a.id}"><span class="sr-title">${hl(a.title, q)}</span><span class="sr-album">${esc(a.titleZh || "")} · ${a.year}</span></a>`).join("") + `</div>`;
  }
  if (songs.length) {
    html += `<div class="sr-group"><div class="sr-group-title">歌曲 · ${songs.length} 首</div>` + songs.map((h) => {
      const s = D.songs[h.e.sid];
      let snip = "";
      if (h.line >= 0) {
        const jp = h.e.jp[h.line], zh = h.e.zhl[h.line];
        snip = `<div class="sr-snippet">${hl(jp, q)}${zh ? `<br><span class="zh">${hl(zh, q)}</span>` : ""}</div>`;
      }
      return `<a class="sr-item" href="#/song/${h.e.sid}${h.line >= 0 ? "?hit=" + h.line : ""}"><span class="sr-title">${titleRuby(s)}</span><span class="sr-album">${esc(h.e.album)}</span>${snip}</a>`;
    }).join("") + `</div>`;
  }
  box.innerHTML = html;
}
function openSearch() {
  $("#search-overlay").classList.add("open");
  const inp = $("#search-input");
  inp.value = ""; renderSearchResults("");
  setTimeout(() => inp.focus(), 30);
}
function closeSearch() { $("#search-overlay").classList.remove("open"); }

/* ---------------- player ---------------- */
function playerHTML(sid) {
  const s = D.songs[sid];
  const b = (D.bili || {})[s.key];
  const kw = encodeURIComponent(s.artist + " " + s.title);
  const links = `<a href="https://search.bilibili.com/all?keyword=${kw}" target="_blank" rel="noopener">B站搜索</a> · <a href="https://www.youtube.com/results?search_query=${kw}" target="_blank" rel="noopener">YouTube</a> · <a href="https://music.163.com/#/search/m/?s=${encodeURIComponent(s.title)}" target="_blank" rel="noopener">网易云</a>`;
  if (b && b.bvid) {
    return `<div class="player-panel" id="player-panel">
      <div class="player-box"><iframe src="https://player.bilibili.com/player.html?bvid=${b.bvid}&autoplay=1&danmaku=0&high_quality=1&as_wide=1" allow="autoplay; fullscreen" allowfullscreen loading="lazy" title="${esc(s.title)} 原曲播放"></iframe></div>
      <div class="player-bar"><span class="src">▶ ${esc(b.videoTitle || s.title)}（bilibili）</span><a href="https://www.bilibili.com/video/${b.bvid}" target="_blank" rel="noopener" style="color:var(--ink-dim)">打开B站↗</a><button onclick="closePlayer()">收起 ✕</button></div>
    </div>`;
  }
  return `<div class="player-panel" id="player-panel"><div class="player-note">这首歌暂时没有内嵌播放源，可以去这里听：${links}<br><span style="opacity:.7">播放源来自哔哩哔哩网友上传，仅供个人试听。</span></div></div>`;
}
function openPlayer(sid) {
  const slot = $("#player-slot");
  if (slot.dataset.sid === sid && $("#player-panel")) { closePlayer(); return; }
  slot.dataset.sid = sid;
  slot.innerHTML = playerHTML(sid);
  const btn = $("#play-btn"); if (btn) btn.classList.add("active");
}
function closePlayer() {
  const slot = $("#player-slot"); if (slot) { slot.innerHTML = ""; slot.dataset.sid = ""; }
  const btn = $("#play-btn"); if (btn) btn.classList.remove("active");
}

/* ---------------- views ---------------- */
function albumById(id) { return D.albums.find((a) => a.id === id); }
function vocalTracks(al) { return al.tracks.filter((t) => !t.instrumental && t.songId); }

function renderHome() {
  const nb = D.albums.filter((a) => a.artist === "n-buna");
  const ys = D.albums.filter((a) => a.artist === "ヨルシカ");
  const songCount = Object.keys(D.songs).length;
  const card = (a) => {
    const vt = vocalTracks(a).length;
    const cover = a.cover
      ? `<span class="album-cover"><img src="${a.cover}" alt="${esc(a.title)}" loading="lazy"></span>`
      : `<span class="album-motif">${motif(a.motif)}</span>`;
    return `<a class="album-card reveal" href="#/album/${a.id}">
      ${cover}
      <span class="album-info">
        <span class="album-kind">${esc(a.kind)} · ${a.year}</span>
        <span class="album-title">${esc(a.title)}</span>
        <span class="album-zh">${esc(a.titleZh || "")}</span>
        <span class="album-meta"><span>${vt} 首歌词</span><span>${esc(a.date)}</span></span>
      </span>
    </a>`;
  };
  $("#app").innerHTML = `
  <div class="hero">
    <div class="hero-scene">${heroScene()}</div>
    <div class="hero-inner">
      <div class="hero-kicker">N-BUNA × YORUSHIKA LYRICS</div>
      <h1 class="hero-title">月と<span class="accent">水飴</span></h1>
      <p class="hero-sub">拿不拿三张术力口专辑 × 夜鹿全部专辑 —— 汉字注音歌词 · 中文翻译 · 按专辑分类 · 全文搜索</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="#albums">浏览专辑 ↓</a>
        <button class="btn" onclick="randomSong()">今晚听一首 ⟳</button>
      </div>
      <div class="hero-stats">
        <span><b>${D.albums.length}</b>张专辑</span>
        <span><b>${songCount}</b>首歌词</span>
        <span><b>${D.meta.lineCount || "—"}</b>行诗句</span>
      </div>
    </div>
    <div class="hero-tagline">最終電車を降りて、月を歩く。</div>
  </div>
  <div class="page">
    <div class="section" id="albums">
      <div class="section-head"><h2 class="section-title">n-buna</h2><span class="section-sub">術力口アルバム · 2014–2016</span></div>
      <p class="section-desc">ナブナ名義のボカロアルバム三部作。夏と電車、月と童話——透明感のあるギターロックの原点。</p>
      <div class="album-grid">${nb.map(card).join("")}</div>
    </div>
    <div class="section">
      <div class="section-head"><h2 class="section-title">ヨルシカ</h2><span class="section-sub">YORUSHIKA · 2017–2026</span></div>
      <p class="section-desc">n-buna と suis によるバンド。夏草の季節から二人称の手紙まで、全てのアルバムを収録。</p>
      <div class="album-grid">${ys.map(card).join("")}</div>
    </div>
  </div>`;
  observeReveals();
}

function renderAlbum(id) {
  const al = albumById(id);
  if (!al) return renderHome();
  const rows = al.tracks.map((t) => {
    if (t.instrumental) {
      return `<div class="track inst"><span class="track-num">${String(t.n).padStart(2, "0")}</span><span class="track-title">${esc(t.title)}<span class="track-note">${esc(t.note || "")}</span></span><span class="track-badge">纯音乐</span></div>`;
    }
    const s = t.songId ? D.songs[t.songId] : null;
    if (!s) return `<div class="track inst"><span class="track-num">${String(t.n).padStart(2, "0")}</span><span class="track-title">${esc(t.title)}</span><span class="track-badge">待补</span></div>`;
    return `<a class="track reveal" href="#/song/${s.id}">
      <span class="track-num">${String(t.n).padStart(2, "0")}</span>
      <span class="track-title">${titleRuby(s)}<span class="track-zh">${esc(s.titleZh || "")}</span>${t.note ? `<span class="track-note">${esc(t.note)}</span>` : ""}</span>
      <span class="track-badge">歌词 →</span>
    </a>`;
  }).join("");
  $("#app").innerHTML = `<div class="page page-narrow">
    <div class="crumb"><a href="#/">首页</a><span>／</span><span>${esc(al.artist)}</span></div>
    <div class="album-banner view-enter">
      ${al.cover ? `<img class="banner-cover" src="${al.cover}" alt="${esc(al.title)}">` : `<div class="banner-cover-fallback">${motif(al.motif)}</div>`}
      <div class="album-banner-info">
        <h1>${esc(al.title)}</h1>
        <div class="zh">${esc(al.titleZh || "")}</div>
        <div class="meta"><span>${esc(al.kind)}</span><span>${esc(al.date)} 发行</span><span>${vocalTracks(al).length} 首歌词 · ${al.tracks.filter((t) => t.instrumental).length} 首纯音乐</span></div>
      </div>
    </div>
    <p class="album-intro">${esc(al.intro)}</p>
    <div class="tracklist">${rows}</div>
  </div>`;
  observeReveals();
}

function renderSong(sid, hit) {
  const s = D.songs[sid];
  if (!s) return renderHome();
  const al = albumById(s.album);
  const vt = vocalTracks(al);
  const idx = vt.findIndex((t) => t.songId === sid);
  const prev = idx > 0 ? D.songs[vt[idx - 1].songId] : null;
  const next = idx >= 0 && idx < vt.length - 1 ? D.songs[vt[idx + 1].songId] : null;
  let stanzas = [], cur = [];
  s.lines.forEach((l, i) => {
    if (!l.plain && !l.segs.length) { if (cur.length) { stanzas.push(cur); cur = []; } }
    else cur.push({ ...l, i });
  });
  if (cur.length) stanzas.push(cur);
  const lyrics = stanzas.map((st) => `<div class="stanza">` + st.map((l) =>
    `<div class="line${hit === l.i ? " hit" : ""}" id="L${l.i}"><div class="line-jp">${rubySegs(l.segs)}</div>${l.zh ? `<div class="line-zh">${esc(l.zh)}</div>` : ""}</div>`
  ).join("") + `</div>`).join("");
  const b = (D.bili || {})[s.key];
  $("#app").innerHTML = `<div class="page page-narrow">
    <div class="crumb"><a href="#/">首页</a><span>／</span><a href="#/album/${al.id}">${esc(al.title)}</a><span>／</span><span>${esc(s.title)}</span></div>
    <div class="song-head view-enter">
      <h1 class="song-title">${titleRuby(s)}</h1>
      <div class="song-zh-title">${esc(s.titleZh || "")}</div>
      <div class="song-meta">
        <span>${esc(s.artist)}</span>
        <a href="#/album/${al.id}">${esc(al.title)}</a>
        <span>Track ${String(s.n).padStart(2, "0")}</span>
        <span>${esc(al.year)}</span>
      </div>
    </div>
    <div class="song-toolbar">
      <button class="tbtn" id="play-btn" onclick="openPlayer('${s.id}')"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>原曲</button>
      <button class="tbtn" data-toggle-zh onclick="toggleZh()"><span class="btn-label">翻译 开</span></button>
      <button class="tbtn" data-toggle-ruby onclick="toggleRuby()">假名</button>
      <span class="toolbar-spacer"></span>
      <span class="font-ctl"><button onclick="bumpScale(-0.08)" aria-label="缩小字号">A−</button><button onclick="bumpScale(0.08)" aria-label="放大字号">A＋</button></span>
    </div>
    <div id="player-slot"></div>
    <div class="lyrics">${lyrics}</div>
    <div class="lyrics-end"><span>— 完 —</span><span>${s.source && s.source.startsWith("official") ? "歌词：ヨルシカ公式サイト" : "歌词：UtaTen"} · 翻译：AI 辅助</span></div>
    <div class="song-nav">
      ${prev ? `<a href="#/song/${prev.id}"><span class="dir">← 上一首</span><span class="nav-title">${esc(prev.title)}</span></a>` : `<span></span>`}
      ${next ? `<a class="next" href="#/song/${next.id}"><span class="dir">下一首 →</span><span class="nav-title">${esc(next.title)}</span></a>` : ""}
    </div>
  </div>`;
  applySettings();
  if (hit != null && hit >= 0) {
    const el = $("#L" + hit);
    if (el) setTimeout(() => el.scrollIntoView({ block: "center", behavior: "smooth" }), 120);
  }
}

function randomSong() {
  const ids = Object.keys(D.songs);
  location.hash = "#/song/" + ids[Math.floor(Math.random() * ids.length)];
}

/* ---------------- router ---------------- */
function route() {
  closePlayer();
  const h = (location.hash || "#/").slice(1);
  const [path, qs] = h.split("?");
  const parts = path.split("/").filter(Boolean);
  const params = new URLSearchParams(qs || "");
  closeSearch();
  if (parts[0] === "album" && parts[1]) renderAlbum(parts[1]);
  else if (parts[0] === "song" && parts[1]) renderSong(parts[1], params.has("hit") ? +params.get("hit") : null);
  else renderHome();
  if (!params.has("hit")) {
    const root = document.documentElement;
    const prev = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    root.style.scrollBehavior = prev;
  }
  updateProgress();
}

/* ---------------- misc UI ---------------- */
function observeReveals() {
  const els = $$(".reveal");
  if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en, i) => { if (en.isIntersecting) { setTimeout(() => en.target.classList.add("in"), Math.min(i * 40, 240)); io.unobserve(en.target); } });
  }, { threshold: 0.08 });
  els.forEach((e) => io.observe(e));
}
function updateProgress() {
  const bar = $("#progress");
  const isSong = (location.hash || "").startsWith("#/song/");
  bar.classList.toggle("on", isSong);
  if (!isSong) { bar.style.width = "0%"; return; }
  const max = document.documentElement.scrollHeight - window.innerHeight;
  bar.style.width = (max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0) + "%";
}
function initUI() {
  $("#btn-search").addEventListener("click", openSearch);
  $("#search-close").addEventListener("click", closeSearch);
  $("#search-overlay").addEventListener("click", (e) => { if (e.target === e.currentTarget) closeSearch(); });
  let deb;
  $("#search-input").addEventListener("input", (e) => { clearTimeout(deb); deb = setTimeout(() => renderSearchResults(e.target.value), 140); });
  $("#search-input").addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeSearch();
    if (e.key === "Enter") { const first = $(".sr-item", $("#search-results")); if (first) { closeSearch(); location.hash = first.getAttribute("href"); } }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); }
    if (e.key === "Escape") closeSearch();
    if ((e.key === "t" || e.key === "T") && !/INPUT|TEXTAREA/.test(document.activeElement.tagName) && (location.hash || "").startsWith("#/song/")) toggleZh();
  });
  window.addEventListener("scroll", () => {
    updateProgress();
    $("#backtop").classList.toggle("show", window.scrollY > 600);
  }, { passive: true });
  $("#backtop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  $("#btn-zh").addEventListener("click", toggleZh);
  window.addEventListener("hashchange", route);
}

/* ---------------- boot ---------------- */
initStars();
initUI();
applySettings();
route();

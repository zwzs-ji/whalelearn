/* =========================================================
 * 鲸学英语 WhaleLearn · 核心：常量、图标、通用组件、弹窗
 * 依赖：data.js / store.js / audio.js
 * ========================================================= */

/* ---------- 索引 ---------- */
const WORD_MAP = new Map();
const LOOKUP = new Map();
WORDS.forEach(function (w) { WORD_MAP.set(w.w.toLowerCase(), w); });
WORDS.forEach(function (w) { LOOKUP.set(w.w.toLowerCase(), w); });
EXTRA_GLOSSARY.forEach(function (pair) {
  const key = String(pair[0]).toLowerCase();
  if (!LOOKUP.has(key)) {
    LOOKUP.set(key, { w: pair[0], p: "", m: pair[1], e: "", t: "", extra: true });
  }
});

/* ---------- 导航 ---------- */
const NAV = [
  { id: "home", label: "首页", short: "首页", icon: "home" },
  { id: "vocab", label: "背单词", short: "单词", icon: "book" },
  { id: "listening", label: "听力训练", short: "听力", icon: "headphones" },
  { id: "reading", label: "阅读精读", short: "阅读", icon: "bookOpen" },
  { id: "writing", label: "写作练习", short: "写作", icon: "pen" },
  { id: "quiz", label: "小测验", short: "测验", icon: "check" },
  { id: "stats", label: "学习统计", short: "统计", icon: "chart" }
];

/* ---------- 成就 ---------- */
const ACHIEVEMENTS = [
  { id: "first", icon: "sparkles", title: "第一只小鲸鱼", desc: "学习第一个单词", test: function (s) { return s.total >= 1; } },
  { id: "words10", icon: "book", title: "小试牛刀", desc: "累计学习 10 个单词", test: function (s) { return s.total >= 10; } },
  { id: "words50", icon: "book", title: "词汇新星", desc: "累计学习 50 个单词", test: function (s) { return s.total >= 50; } },
  { id: "words100", icon: "book", title: "百词斩", desc: "累计学习 100 个单词", test: function (s) { return s.total >= 100; } },
  { id: "master30", icon: "checkCircle", title: "记忆达人", desc: "掌握 30 个单词", test: function (s) { return s.mastered >= 30; } },
  { id: "streak3", icon: "flame", title: "三日之约", desc: "连续学习 3 天", test: function (s) { return s.streak >= 3; } },
  { id: "streak7", icon: "flame", title: "一周坚持", desc: "连续学习 7 天", test: function (s) { return s.streak >= 7; } },
  { id: "listen20", icon: "headphones", title: "顺风耳", desc: "累计完成 20 道听力题", test: function (s) { return s.listenTotal >= 20; } },
  { id: "quizfull", icon: "trophy", title: "满分答卷", desc: "一次测验拿到满分", test: function (s) { return s.quizFull; } },
  { id: "read2", icon: "bookOpen", title: "阅读者", desc: "完成 2 篇精读", test: function (s) { return s.readDone >= 2; } },
  { id: "writer50", icon: "pen", title: "笔下有词", desc: "写作练习写到 50 词", test: function (s) { return s.writingWords >= 50; } },
  { id: "allround", icon: "star", title: "全能选手", desc: "单词、听力、阅读、写作都练过", test: function (s) { return s.total >= 1 && s.listenTotal >= 1 && s.readDone >= 1 && s.writingWords >= 30; } }
];

/* ---------- DOM 引用（app.js 初始化时赋值） ---------- */
let elView = null;
let elModal = null;
let elToasts = null;

/* ---------- UI 状态 ---------- */
const ui = {
  vocabTab: "library",
  vocabLevel: "all",
  vocabStatus: "all",
  vocabQuery: "",
  vocabLimit: 60,
  flash: null,
  flashSetup: { level: "all", count: 10 },
  spell: null,
  spellSetup: { level: "all", count: 10 },
  listen: null,
  listenSetup: { mode: "meaning", level: "all", count: 10 },
  quiz: null,
  quizSetup: { level: "all", count: 10, type: "mixed" },
  read: { id: null, answers: {}, recorded: false, showZh: false },
  writingTab: "prompts",
  modalWord: null
};
let currentRoute = { page: "home", rest: [] };

/* ---------- 小工具 ---------- */
function esc(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
function pad2(n) { return String(n).padStart(2, "0"); }
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function dayOfYear() {
  const d = new Date();
  const start = new Date(d.getFullYear(), 0, 0);
  return Math.floor((d - start) / 86400000);
}
function dateCN(d) {
  d = d || new Date();
  return (d.getMonth() + 1) + "月" + d.getDate() + "日 · 周" + "日一二三四五六"[d.getDay()];
}
function timeCN(ts) {
  const d = new Date(ts);
  return (d.getMonth() + 1) + "-" + pad2(d.getDate()) + " " + pad2(d.getHours()) + ":" + pad2(d.getMinutes());
}
function countWords(text) {
  const m = String(text || "").match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g);
  return m ? m.length : 0;
}
function countSentences(text) {
  const t = String(text || "").trim();
  if (!t) return 0;
  const m = t.match(/[.!?。！？]+/g);
  return Math.max(1, m ? m.length : 1);
}
function posOf(m) {
  const hit = String(m || "").match(/^[a-z.]+/i);
  return hit ? hit[0].toLowerCase() : "";
}

/* ---------- 单词状态 ---------- */
function getRec(word) {
  return Store.state.words[String(word).toLowerCase()] || null;
}
function statusOf(rec) {
  if (!rec || !(rec.correct || rec.wrong)) return "new";
  if ((rec.box || 0) >= 5) return "mastered";
  return "learning";
}
const STATUS_LABEL = { new: "未学", learning: "学习中", mastered: "已掌握" };
function statusPill(rec) {
  const s = statusOf(rec);
  return '<span class="pill status-' + s + '">' + STATUS_LABEL[s] + "</span>";
}
function levelPill(level) {
  const l = level || "CET4";
  return '<span class="pill level-' + String(l).toLowerCase() + '">' + esc(l) + "</span>";
}

/* 词形还原近似：查不到原形时尝试常见后缀 */
function lookupWord(raw) {
  let k = String(raw || "").toLowerCase().replace(/[’]/g, "'");
  k = k.replace(/'s$/, "").replace(/'+$/, "");
  if (LOOKUP.has(k)) return LOOKUP.get(k);
  const cands = [];
  if (k.endsWith("ies")) cands.push(k.slice(0, -3) + "y");
  if (k.endsWith("ied")) cands.push(k.slice(0, -3) + "y");
  if (k.endsWith("es")) cands.push(k.slice(0, -2));
  if (k.endsWith("s")) cands.push(k.slice(0, -1));
  if (k.endsWith("ed")) { cands.push(k.slice(0, -2)); cands.push(k.slice(0, -1)); }
  if (k.endsWith("ing")) { cands.push(k.slice(0, -3)); cands.push(k.slice(0, -3) + "e"); }
  if (k.endsWith("ly")) cands.push(k.slice(0, -2));
  if (k.endsWith("er")) { cands.push(k.slice(0, -2)); cands.push(k.slice(0, -1)); }
  if (k.endsWith("est")) { cands.push(k.slice(0, -3)); cands.push(k.slice(0, -2)); }
  for (let i = 0; i < cands.length; i++) {
    if (LOOKUP.has(cands[i])) return LOOKUP.get(cands[i]);
  }
  if (k.endsWith("ing") || k.endsWith("ed")) {
    const base = k.replace(/(ing|ed)$/, "");
    if (base.length > 2 && base[base.length - 1] === base[base.length - 2]) {
      const b2 = base.slice(0, -1);
      if (LOOKUP.has(b2)) return LOOKUP.get(b2);
    }
  }
  return null;
}

/* 给英文句子里的单词加查词按钮 */
function tokenizeSentence(text) {
  const re = /[A-Za-z][A-Za-z'’-]*/g;
  let out = "";
  let last = 0;
  let m;
  while ((m = re.exec(text))) {
    out += esc(text.slice(last, m.index));
    const entry = lookupWord(m[0]);
    if (entry) {
      out += '<button type="button" class="gloss" data-action="open-word" data-word="' + esc(entry.w) + '">' + esc(m[0]) + "</button>";
    } else {
      out += esc(m[0]);
    }
    last = m.index + m[0].length;
  }
  out += esc(text.slice(last));
  return out;
}

function blankSentence(word) {
  const re = new RegExp(word.w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
  return word.e.replace(re, "＿＿＿＿");
}

/* ---------- 图标 ---------- */
const ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  headphones: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2" y="14" width="5" height="7" rx="2"/><rect x="17" y="14" width="5" height="7" rx="2"/>',
  bookOpen: '<path d="M2 4h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  check: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
  chart: '<path d="M3 3v18h18"/><rect x="7" y="12" width="3" height="6" rx="1"/><rect x="12" y="8" width="3" height="10" rx="1"/><rect x="17" y="5" width="3" height="13" rx="1"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1.51 1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4.1 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  volume: '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 4.9a10 10 0 0 1 0 14.2"/>',
  star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
  bookmark: '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4a2 2 0 0 0 2 4h1M17 6h3a2 2 0 0 1-2 4h-1"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
  upload: '<path d="M12 16V4M7 9l5-5 5 5M4 21h16"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>',
  sparkles: '<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
  lightbulb: '<path d="M9 18h6M10 22h4M12 2a6 6 0 0 0-4 10.5c.8.7 1.2 1.6 1.3 2.5h5.4c.1-.9.5-1.8 1.3-2.5A6 6 0 0 0 12 2z"/>',
  play: '<path d="M7 4v16l13-8z"/>',
  rotate: '<path d="M3 4v6h6"/><path d="M3.5 15a9 9 0 1 0 2.1-9.4L3 10"/>',
  checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8 12 2.7 2.7L16 9"/>',
  arrow: '<path d="M4 12h16M14 6l6 6-6 6"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>'
};
function icon(name, size, cls) {
  return '<svg class="icon ' + (cls || "") + '" width="' + (size || 18) + '" height="' + (size || 18) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || "") + "</svg>";
}

/* ---------- 鲸鱼吉祥物 ---------- */
let whaleSeq = 0;
function whaleSVG(cls) {
  const uid = "wg" + (++whaleSeq);
  return '<svg class="whale ' + (cls || "") + '" viewBox="0 0 240 200" role="img" aria-label="鲸鱼吉祥物">' +
    '<defs><linearGradient id="' + uid + '" x1="0" y1="0" x2="0.4" y2="1">' +
    '<stop offset="0" stop-color="#60a5fa"/><stop offset="0.55" stop-color="#3b82f6"/><stop offset="1" stop-color="#2563eb"/>' +
    "</linearGradient></defs>" +
    '<path d="M186 100c16-16 28-28 44-32-8 16-11 28-8 42-10-8-22-8-34 6z" fill="#3b82f6"/>' +
    '<path d="M186 112c19 12 34 26 42 44-18-6-32-8-46-2z" fill="#2563eb"/>' +
    '<path d="M18 112C18 72 52 44 100 44c50 0 88 26 92 64 4 36-26 64-76 66-52 2-98-24-98-62z" fill="url(#' + uid + ')"/>' +
    '<path d="M22 126c12 32 50 50 90 48 40-2 68-22 79-50-23 16-53 24-83 24-38 0-66-8-86-22z" fill="#dbeafe" opacity=".92"/>' +
    '<path d="M112 132c-14 14-12 30 0 40 6-14 14-22 32-28-12-4-22-8-32-12z" fill="#1d4ed8"/>' +
    '<circle cx="74" cy="96" r="7.5" fill="#0f172a"/><circle cx="76.5" cy="93.5" r="2.6" fill="#fff"/>' +
    '<ellipse cx="48" cy="114" rx="10" ry="6" fill="#fda4af" opacity=".55"/>' +
    '<path d="M46 112c10 11 22 15 36 13" fill="none" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round"/>' +
    '<path d="M112 42c-4-14-10-20-18-26M112 42c2-14 10-20 18-24M112 42c0-14 2-24 6-32" fill="none" stroke="#7dd3fc" stroke-width="5" stroke-linecap="round"/>' +
    '<circle cx="94" cy="14" r="4" fill="#7dd3fc"/><circle cx="131" cy="18" r="3.4" fill="#7dd3fc"/><circle cx="118" cy="8" r="3" fill="#7dd3fc"/>' +
    "</svg>";
}

/* ---------- 通用 HTML 组件 ---------- */
function pageHead(eyebrow, title, sub) {
  return '<header class="page-head">' +
    (eyebrow ? '<div class="eyebrow">' + eyebrow + "</div>" : "") +
    "<h1>" + title + "</h1>" +
    (sub ? '<p class="page-sub">' + sub + "</p>" : "") +
    "</header>";
}
function statCard(label, value, iconName, unit) {
  return '<div class="card stat-card"><div class="stat-icon">' + icon(iconName, 20) + '</div><div class="stat-body"><span class="stat-label">' + label + '</span><strong class="stat-value">' + value + "<small>" + (unit || "") + "</small></strong></div></div>";
}
function ring(percent, opts) {
  opts = opts || {};
  const size = opts.size || 96;
  const stroke = opts.stroke || 9;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const p = Math.max(0, Math.min(100, Number(percent) || 0));
  const off = c * (1 - p / 100);
  return '<div class="ring" style="width:' + size + "px;height:" + size + 'px">' +
    '<svg viewBox="0 0 ' + size + " " + size + '" width="' + size + '" height="' + size + '" aria-hidden="true">' +
    '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="var(--ring-track)" stroke-width="' + stroke + '"/>' +
    '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="' + (opts.color || "var(--primary)") + '" stroke-width="' + stroke + '" stroke-linecap="round" stroke-dasharray="' + c + '" stroke-dashoffset="' + off + '" transform="rotate(-90 ' + size / 2 + " " + size / 2 + ')"/>' +
    "</svg>" +
    '<div class="ring-center">' + (opts.label || "<strong>" + Math.round(p) + "%</strong>") + (opts.sub ? "<span>" + opts.sub + "</span>" : "") + "</div>" +
    "</div>";
}
function segmented(items, active, action) {
  return '<div class="segmented" role="tablist">' + items.map(function (it) {
    return '<button type="button" role="tab" aria-selected="' + (it.id === active) + '" class="' + (it.id === active ? "active" : "") + '" data-action="' + action + '" data-value="' + esc(it.id) + '">' + esc(it.label) + (it.count != null ? ' <span class="seg-count">' + it.count + "</span>" : "") + "</button>";
  }).join("") + "</div>";
}
function chips(items, active, action) {
  return '<div class="chips">' + items.map(function (it) {
    return '<button type="button" class="chip ' + (it.value === active ? "active" : "") + '" data-action="' + action + '" data-value="' + esc(it.value) + '">' + esc(it.label) + (it.count != null ? ' <span class="chip-count">' + it.count + "</span>" : "") + "</button>";
  }).join("") + "</div>";
}
function levelOptions(selected) {
  return [["all", "全部词库"], ["CET4", "四级 CET-4"], ["CET6", "六级 CET-6"]].map(function (o) {
    return '<option value="' + o[0] + '"' + (selected === o[0] ? " selected" : "") + ">" + o[1] + "</option>";
  }).join("");
}
function countOptions(list, selected, unit) {
  return list.map(function (n) {
    return '<option value="' + n + '"' + (Number(selected) === n ? " selected" : "") + ">" + n + " " + (unit || "个") + "</option>";
  }).join("");
}
function levelProgress(level) {
  const list = WORDS.filter(function (w) { return w.level === level; });
  let learned = 0;
  let mastered = 0;
  list.forEach(function (w) {
    const r = getRec(w.w);
    if (r && (r.box || 0) > 0) learned++;
    if (r && (r.box || 0) >= 5) mastered++;
  });
  return { total: list.length, learned: learned, mastered: mastered };
}
function wordRow(w) {
  const rec = getRec(w.w);
  const bookmarked = Store.isBookmarked(w.w.toLowerCase());
  return '<div class="word-row">' +
    '<div class="word-info">' +
    '<div class="word-line"><button type="button" class="word-link" data-action="open-word" data-word="' + esc(w.w) + '">' + esc(w.w) + '</button><span class="phonetic">' + esc(w.p) + "</span>" + levelPill(w.level) + "</div>" +
    '<div class="word-meaning">' + esc(w.m) + "</div>" +
    "</div>" +
    '<div class="word-side">' + statusPill(rec) +
    '<button type="button" class="icon-btn small' + (bookmarked ? " active" : "") + '" data-action="bookmark" data-word="' + esc(w.w) + '" title="' + (bookmarked ? "移出生词本" : "加入生词本") + '">' + icon("bookmark", 16) + "</button>" +
    '<button type="button" class="icon-btn small" data-action="speak" data-text="' + esc(w.w) + '" title="朗读">' + icon("volume", 16) + "</button>" +
    "</div></div>";
}

/* ---------- toast / modal ---------- */
function toast(msg, kind) {
  if (!elToasts) return;
  const node = document.createElement("div");
  node.className = "toast " + (kind || "");
  node.textContent = msg;
  elToasts.appendChild(node);
  setTimeout(function () {
    node.classList.add("out");
    setTimeout(function () { node.remove(); }, 300);
  }, 2400);
}
function openModal(html) {
  if (!elModal) return;
  elModal.className = "modal-overlay show";
  elModal.innerHTML = '<div class="modal-box" role="dialog" aria-modal="true">' + html + "</div>";
  document.body.classList.add("modal-open");
  const first = elModal.querySelector("input, select, textarea, button");
  if (first) { try { first.focus(); } catch (e) { /* ignore */ } }
}
function closeModal() {
  if (!elModal) return;
  elModal.className = "modal-overlay";
  elModal.innerHTML = "";
  document.body.classList.remove("modal-open");
  ui.modalWord = null;
}

/* ---------- 查词弹窗 ---------- */
function openWordModal(wordStr) {
  const key = String(wordStr || "").toLowerCase();
  let entry = WORD_MAP.get(key) || null;
  if (!entry) entry = lookupWord(wordStr);
  if (!entry) { toast("词库里暂时没有这个词"); return; }
  const id = entry.w.toLowerCase();
  const core = WORD_MAP.get(id) || null;
  const rec = getRec(id);
  const bookmarked = Store.isBookmarked(id);
  ui.modalWord = entry.w;
  const html = '<div class="modal-head">' +
    '<div class="word-modal-title"><span class="word-big">' + esc(entry.w) + "</span>" + (entry.p ? '<span class="phonetic">' + esc(entry.p) + "</span>" : "") + "</div>" +
    '<button type="button" class="icon-btn" data-action="modal-close" aria-label="关闭">' + icon("x", 20) + "</button>" +
    "</div>" +
    '<div class="word-modal-tags">' + (core ? levelPill(core.level) : '<span class="pill">拓展词</span>') + statusPill(rec) + "</div>" +
    '<p class="meaning-big">' + esc(entry.m) + "</p>" +
    (entry.e ? '<div class="example-box"><p class="en">' + esc(entry.e) + '</p><p class="zh">' + esc(entry.t) + "</p></div>" : "") +
    '<div class="modal-actions">' +
    '<button type="button" class="btn btn-soft" data-action="speak" data-text="' + esc(entry.w) + '">' + icon("volume", 18) + " 朗读</button>" +
    (core ? '<button type="button" class="btn ' + (bookmarked ? "btn-primary" : "btn-outline") + '" data-action="bookmark" data-word="' + esc(entry.w) + '">' + icon("bookmark", 18) + " " + (bookmarked ? "已收藏" : "加入生词本") + "</button>" : "") +
    "</div>";
  openModal(html);
}

/* ---------- 设置弹窗 ---------- */
function settingsHTML() {
  const s = Store.state.settings;
  const p = Store.state.profile;
  const voices = Audio.getVoices();
  const voiceOpts = ['<option value="">自动选择</option>'].concat(voices.map(function (v) {
    return '<option value="' + esc(v.voiceURI) + '"' + (v.voiceURI === s.voiceURI ? " selected" : "") + ">" + esc(v.name) + " · " + esc(v.lang) + "</option>";
  })).join("");
  return '<div class="modal-head"><div><div class="eyebrow">设置</div><h2>让学习更顺手</h2></div><button type="button" class="icon-btn" data-action="modal-close" aria-label="关闭">' + icon("x", 20) + "</button></div>" +
    '<div class="form-grid">' +
    '<label class="field"><span>怎么称呼你</span><input id="set-name" class="input" type="text" maxlength="16" placeholder="同学" value="' + esc(p.name) + '"></label>' +
    '<label class="field"><span>每日单词目标</span><input id="set-goal" class="input" type="number" min="5" max="100" step="5" value="' + p.dailyGoal + '"></label>' +
    '<label class="field"><span>主题</span><select id="set-theme" class="input"><option value="light"' + (s.theme !== "dark" ? " selected" : "") + '>浅色</option><option value="dark"' + (s.theme === "dark" ? " selected" : "") + ">深色</option></select></label>" +
    '<label class="field"><span>口音</span><select id="set-accent" class="input"><option value="en-US"' + (s.accent !== "en-GB" ? " selected" : "") + '>美式英语</option><option value="en-GB"' + (s.accent === "en-GB" ? " selected" : "") + ">英式英语</option></select></label>" +
    '<label class="field"><span>发音语速 <em id="set-rate-val">' + Number(s.rate).toFixed(2) + '</em></span><input id="set-rate" class="input range" type="range" min="0.6" max="1.3" step="0.05" value="' + s.rate + '"></label>' +
    '<div class="field"><span>发音人</span><span class="inline-control"><select id="set-voice" class="input">' + voiceOpts + '</select><button type="button" class="btn btn-soft btn-sm" data-action="preview-voice">试听</button></span></div>' +
    "</div>" +
    (voices.length ? "" : '<p class="modal-note">' + icon("lightbulb", 16) + " 当前浏览器没有可选发音人，会用系统默认声音朗读。建议用 Edge 或 Chrome 打开。</p>") +
    '<div class="modal-actions"><button type="button" class="btn btn-ghost" data-action="modal-close">取消</button><button type="button" class="btn btn-primary" data-action="save-settings">保存设置</button></div>';
}
function openSettings() {
  Audio.refreshVoices();
  ui.modalWord = null;
  openModal(settingsHTML());
}
function saveSettings() {
  const nameEl = document.getElementById("set-name");
  const goalEl = document.getElementById("set-goal");
  const themeEl = document.getElementById("set-theme");
  const accentEl = document.getElementById("set-accent");
  const voiceEl = document.getElementById("set-voice");
  const rateEl = document.getElementById("set-rate");
  const name = (nameEl ? nameEl.value : "").trim().slice(0, 16);
  let goal = parseInt(goalEl ? goalEl.value : "20", 10);
  if (isNaN(goal)) goal = 20;
  goal = Math.min(100, Math.max(5, goal));
  const theme = themeEl && themeEl.value === "dark" ? "dark" : "light";
  const accent = accentEl && accentEl.value === "en-GB" ? "en-GB" : "en-US";
  const voiceURI = voiceEl ? voiceEl.value : "";
  let rate = parseFloat(rateEl ? rateEl.value : "0.95");
  if (isNaN(rate)) rate = 0.95;
  rate = Math.min(1.3, Math.max(0.6, rate));
  Store.state.profile.name = name;
  Store.state.profile.dailyGoal = goal;
  Store.state.settings.theme = theme;
  Store.state.settings.accent = accent;
  Store.state.settings.voiceURI = voiceURI;
  Store.state.settings.rate = rate;
  Store.save();
  applyTheme();
  closeModal();
  render();
  toast("设置已保存", "success");
}

/* ---------- 主题、导航、侧栏 ---------- */
function applyTheme() {
  const dark = Store.state.settings.theme === "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  document.querySelectorAll(".js-theme-icon").forEach(function (el) {
    el.innerHTML = icon(dark ? "sun" : "moon", 18);
  });
}
function parseRoute() {
  const raw = (location.hash || "#/home").replace(/^#\/?/, "");
  const parts = raw.split("/").filter(Boolean);
  const page = parts[0] || "home";
  if (["home", "vocab", "listening", "reading", "writing", "quiz", "stats"].indexOf(page) < 0) {
    return { page: "home", rest: [] };
  }
  return { page: page, rest: parts.slice(1) };
}
function updateNav(page) {
  document.querySelectorAll(".nav-link").forEach(function (a) {
    const on = a.dataset.nav === page;
    a.classList.toggle("active", on);
    if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
}
function buildChrome() {
  const sideNav = document.getElementById("side-nav");
  if (sideNav) {
    sideNav.innerHTML = NAV.map(function (n) {
      return '<a class="nav-link" data-nav="' + n.id + '" href="#/' + n.id + '">' + icon(n.icon, 18) + '<span>' + n.label + "</span></a>";
    }).join("");
  }
  const mobileNav = document.getElementById("mobile-nav");
  if (mobileNav) {
    mobileNav.innerHTML = NAV.map(function (n) {
      return '<a class="nav-link mobile-link" data-nav="' + n.id + '" href="#/' + n.id + '">' + icon(n.icon, 19) + "<span>" + n.short + "</span></a>";
    }).join("");
  }
  document.querySelectorAll(".js-brand-whale").forEach(function (el) {
    el.innerHTML = whaleSVG("brand-whale");
  });
  const mascot = document.getElementById("side-mascot");
  if (mascot) {
    mascot.innerHTML = '<div class="mascot-whale">' + whaleSVG("side-whale") + '</div><p class="mascot-bubble">每天一点，<br>鲸鱼也能游很远。</p>';
  }
}
function updateSide() {
  const streakEl = document.getElementById("side-streak");
  if (streakEl) streakEl.textContent = Store.streak();
  const bmEl = document.getElementById("side-bookmarks");
  if (bmEl) bmEl.textContent = Store.state.bookmarks.length;
}

/* ---------- 成就同步 ---------- */
function syncAchievements() {
  const s = Store.stats();
  const fresh = [];
  ACHIEVEMENTS.forEach(function (a) {
    if (!Store.state.achievements[a.id] && a.test(s)) {
      Store.state.achievements[a.id] = Date.now();
      fresh.push(a);
    }
  });
  if (fresh.length) {
    Store.save();
    if (fresh.length === 1) toast("解锁成就：" + fresh[0].title, "success");
    else toast("解锁 " + fresh.length + " 个新成就", "success");
  }
}

/* ---------- 数据管理 ---------- */
function resetSessions() {
  ui.flash = null;
  ui.spell = null;
  ui.listen = null;
  ui.quiz = null;
  ui.read = { id: null, answers: {}, recorded: false, showZh: false };
}
function exportData() {
  const blob = new Blob([JSON.stringify(Store.state, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "whalelearn-backup-" + Store.today() + ".json";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  toast("备份已导出", "success");
}
function importFile(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function () {
    try {
      const data = JSON.parse(String(reader.result));
      if (!data || typeof data !== "object" || !data.words || !data.days || !data.settings) throw new Error("bad");
      Store.replace(data);
      resetSessions();
      applyTheme();
      closeModal();
      render();
      toast("数据已导入，继续加油", "success");
    } catch (err) {
      toast("导入失败：这不像鲸学的备份文件", "error");
    }
  };
  reader.onerror = function () { toast("读取文件失败", "error"); };
  reader.readAsText(file);
}
function resetAllData() {
  if (!window.confirm("确定清空全部学习记录吗？单词进度、打卡、成就都会消失，而且无法撤销。")) return;
  Store.reset();
  resetSessions();
  ui.vocabTab = "library";
  ui.vocabLevel = "all";
  ui.vocabStatus = "all";
  ui.vocabQuery = "";
  ui.vocabLimit = 60;
  ui.writingTab = "prompts";
  applyTheme();
  closeModal();
  render();
  toast("已重置，重新开始吧");
}

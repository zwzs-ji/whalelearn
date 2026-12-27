/* =========================================================
 * 鲸学英语 WhaleLearn · 页面与会话逻辑
 * 依赖：data.js / store.js / audio.js / core.js
 * ========================================================= */

/* =========================================================
 * 首页
 * ========================================================= */
function renderHome() {
  const s = Store.stats();
  const day = Store.getDay(Store.today());
  const goal = Store.state.profile.dailyGoal || 20;
  const wordsToday = day.words || 0;
  const progress = Math.min(100, Math.round((wordsToday / goal) * 100));
  const name = Store.state.profile.name ? esc(Store.state.profile.name) : "同学";
  const hour = new Date().getHours();
  const greet = hour < 6 ? "夜深了" : hour < 11 ? "早上好" : hour < 14 ? "中午好" : hour < 18 ? "下午好" : "晚上好";
  const checked = Store.isCheckedInToday();
  const quote = QUOTES[dayOfYear() % QUOTES.length];
  const daily = WORDS[dayOfYear() % WORDS.length];
  const dailyRec = getRec(daily.w);
  const dailyBookmarked = Store.isBookmarked(daily.w.toLowerCase());

  const hero = `<section class="card hero-card">
    <div class="hero-text">
      <div class="eyebrow">${esc(dateCN())}</div>
      <h1>${greet}，${name}。</h1>
      <p class="hero-desc">今天也来学一点英语吧——哪怕只是十个单词，也算向前游了一小段。</p>
      <div class="hero-actions">
        <button type="button" class="btn btn-primary" data-action="checkin"${checked ? " disabled" : ""}>${checked ? icon("check", 16) + " 今日已打卡" : icon("calendar", 16) + " 今日打卡"}</button>
        <a class="btn btn-soft" href="#/vocab">继续背单词 ${icon("arrow", 18)}</a>
      </div>
    </div>
    <div class="hero-side">
      ${whaleSVG("hero-whale")}
      <div class="goal-widget">
        ${ring(progress, { size: 108, stroke: 10, label: `<strong>${wordsToday}</strong><span>词</span>` })}
        <div class="goal-copy">
          <div class="goal-title">今日目标</div>
          <div class="muted small">${progress >= 100 ? "完成啦，很棒" : "还差 " + Math.max(0, goal - wordsToday) + " 个词"}</div>
        </div>
      </div>
    </div>
  </section>`;

  const stats = `<div class="grid grid-4 stat-grid">
    ${statCard("已学单词", s.total, "book", "个")}
    ${statCard("已掌握", s.mastered, "checkCircle", "个")}
    ${statCard("连续学习", s.streak, "flame", "天")}
    ${statCard("判断正确率", s.accuracy, "target", "%")}
  </div>`;

  const isFresh = s.total === 0 && s.checkinTotal === 0 && s.listenTotal === 0 && s.readDone === 0 && s.writingWords === 0;
  const guide = isFresh ? `<section class="card guide-card">
    <div class="guide-copy">
      <div class="eyebrow">新手指引</div>
      <h2>从这里出发</h2>
      <p>三步就能开始：先背 10 个单词热身，再做一组听力，最后挑一篇短文精读。每一步只要几分钟。</p>
    </div>
    <div class="guide-steps">
      <a class="guide-step" href="#/vocab"><span class="guide-num">1</span><span class="guide-step-copy"><strong>背单词</strong><span>卡片学习 · 10 词热身</span></span><span class="guide-go">${icon("arrow", 16)}</span></a>
      <a class="guide-step" href="#/listening"><span class="guide-num">2</span><span class="guide-step-copy"><strong>听力训练</strong><span>听音选义 · 磨磨耳朵</span></span><span class="guide-go">${icon("arrow", 16)}</span></a>
      <a class="guide-step" href="#/reading"><span class="guide-num">3</span><span class="guide-step-copy"><strong>阅读精读</strong><span>任选一篇 · 点词即查</span></span><span class="guide-go">${icon("arrow", 16)}</span></a>
    </div>
  </section>` : "";

  const dailyWord = `<section class="card daily-word-card">
    <div class="card-head">
      <div class="eyebrow">今日单词 · ${esc(daily.level)}</div>
      <div class="btn-row">
        <button type="button" class="icon-btn${dailyBookmarked ? " active" : ""}" data-action="bookmark" data-word="${esc(daily.w)}" title="加入生词本">${icon("bookmark", 18)}</button>
        <button type="button" class="icon-btn" data-action="speak" data-text="${esc(daily.w)}" title="朗读">${icon("volume", 18)}</button>
      </div>
    </div>
    <div class="daily-word">${esc(daily.w)}</div>
    <div class="phonetic">${esc(daily.p)}</div>
    <div class="daily-meaning">${esc(daily.m)}</div>
    <div class="example-box"><p class="en">${esc(daily.e)}</p><p class="zh">${esc(daily.t)}</p></div>
    <div class="daily-foot">${statusPill(dailyRec)}<a class="link" href="#/vocab">去词库看更多 →</a></div>
  </section>`;

  const quoteCard = `<section class="card quote-card">
    <div class="eyebrow">每日一句</div>
    <blockquote>${esc(quote.en)}</blockquote>
    <p class="quote-zh">${esc(quote.zh)}</p>
    <div class="quote-by">— ${esc(quote.by)}</div>
    <button type="button" class="btn btn-ghost btn-sm" data-action="speak" data-text="${esc(quote.en)}">${icon("volume", 16)} 听一听</button>
  </section>`;

  const quick = [
    { href: "#/vocab", icon: "book", title: "背单词", desc: "卡片记忆 + 拼写挑战，每天一组" },
    { href: "#/listening", icon: "headphones", title: "听力训练", desc: "听音选义、单词听写，磨磨耳朵" },
    { href: "#/reading", icon: "bookOpen", title: "阅读精读", desc: "四六级短文，点词即查" },
    { href: "#/writing", icon: "pen", title: "写作练习", desc: "模板、句型、题目，边写边存" }
  ];
  const quickHTML = `<div class="quick-grid">${quick.map(function (q) {
    return `<a class="card quick-card" href="${q.href}"><span class="quick-icon">${icon(q.icon, 22)}</span><span class="quick-copy"><strong>${q.title}</strong><span>${q.desc}</span></span></a>`;
  }).join("")}</div>`;

  const levels = ["CET4", "CET6"].map(function (level) {
    const lp = levelProgress(level);
    const pct = lp.total ? Math.round((lp.learned / lp.total) * 100) : 0;
    return `<div class="level-row">
      <div class="level-row-head">${levelPill(level)}<span class="muted small">已学 ${lp.learned} / ${lp.total} 词 · 掌握 ${lp.mastered}</span></div>
      <div class="bar"><span style="width:${pct}%"></span></div>
    </div>`;
  }).join("");
  const overview = `<section class="card">
    <div class="card-head"><h2>词库进度</h2><a class="link" href="#/stats">学习统计 ${icon("arrow", 14)}</a></div>
    ${levels}
  </section>`;

  return hero + stats + guide + `<div class="grid home-grid">${dailyWord}${quoteCard}</div>` + quickHTML + overview;
}

/* =========================================================
 * 背单词
 * ========================================================= */
function levelCounts() {
  return {
    all: WORDS.length,
    CET4: WORDS.filter(function (w) { return w.level === "CET4"; }).length,
    CET6: WORDS.filter(function (w) { return w.level === "CET6"; }).length
  };
}
function statusCounts(level) {
  const res = { all: 0, "new": 0, learning: 0, mastered: 0, bookmarked: 0, wrong: 0 };
  WORDS.forEach(function (w) {
    if (level !== "all" && w.level !== level) return;
    res.all++;
    res[statusOf(getRec(w.w))]++;
    if (Store.isBookmarked(w.w.toLowerCase())) res.bookmarked++;
    if (Store.state.wrongBook[w.w.toLowerCase()]) res.wrong++;
  });
  return res;
}
function filteredVocab() {
  const q = ui.vocabQuery.trim().toLowerCase();
  return WORDS.filter(function (w) {
    if (ui.vocabLevel !== "all" && w.level !== ui.vocabLevel) return false;
    const cat = statusOf(getRec(w.w));
    if (ui.vocabStatus === "new" && cat !== "new") return false;
    if (ui.vocabStatus === "learning" && cat !== "learning") return false;
    if (ui.vocabStatus === "mastered" && cat !== "mastered") return false;
    if (ui.vocabStatus === "bookmarked" && !Store.isBookmarked(w.w.toLowerCase())) return false;
    if (ui.vocabStatus === "wrong" && !Store.state.wrongBook[w.w.toLowerCase()]) return false;
    if (q && w.w.toLowerCase().indexOf(q) < 0 && w.m.toLowerCase().indexOf(q) < 0 && w.e.toLowerCase().indexOf(q) < 0) return false;
    return true;
  });
}
function vocabListInner(list) {
  list = list || filteredVocab();
  if (!list.length) {
    return '<div class="empty"><div class="empty-icon">' + icon("search", 28) + "</div><p>没有找到匹配的单词，换个关键词或筛选条件试试。</p></div>";
  }
  const shown = list.slice(0, ui.vocabLimit);
  return shown.map(wordRow).join("") + (list.length > shown.length
    ? '<div class="load-more"><button type="button" class="btn btn-soft" data-action="vocab-more">再显示 60 个（还有 ' + (list.length - shown.length) + " 个）</button></div>"
    : "");
}
function vocabCountText(list) {
  list = list || filteredVocab();
  return "显示 " + Math.min(ui.vocabLimit, list.length) + " / " + list.length + " 词";
}
function refreshVocabList() {
  const list = filteredVocab();
  const listEl = document.getElementById("vocab-list");
  const countEl = document.getElementById("vocab-count");
  if (listEl) listEl.innerHTML = vocabListInner(list);
  if (countEl) countEl.textContent = vocabCountText(list);
}

function renderVocab() {
  const lc = levelCounts();
  const tabs = segmented([
    { id: "library", label: "词库", count: lc.all },
    { id: "cards", label: "卡片学习" },
    { id: "spell", label: "拼写挑战" }
  ], ui.vocabTab, "vocab-tab");
  let body;
  if (ui.vocabTab === "cards") body = renderFlashArea();
  else if (ui.vocabTab === "spell") body = renderSpellArea();
  else body = renderVocabLibrary(lc);
  return pageHead("单词", "背单词", "卡片记忆 + 拼写挑战，按四六级词库来。") + tabs + body;
}

function renderVocabLibrary(lc) {
  const sc = statusCounts(ui.vocabLevel);
  const levelChips = chips([
    { value: "all", label: "全部", count: lc.all },
    { value: "CET4", label: "CET-4", count: lc.CET4 },
    { value: "CET6", label: "CET-6", count: lc.CET6 }
  ], ui.vocabLevel, "vocab-level");
  const statusChips = chips([
    { value: "all", label: "全部", count: sc.all },
    { value: "new", label: "未学", count: sc["new"] },
    { value: "learning", label: "学习中", count: sc.learning },
    { value: "mastered", label: "已掌握", count: sc.mastered },
    { value: "bookmarked", label: "生词本", count: sc.bookmarked },
    { value: "wrong", label: "错词本", count: sc.wrong }
  ], ui.vocabStatus, "vocab-status");
  return `<section class="card library-card">
    <div class="filter-row">
      <div class="filter-group"><span class="filter-label">词库</span>${levelChips}</div>
      <div class="filter-group"><span class="filter-label">状态</span>${statusChips}</div>
    </div>
    <div class="search-wrap">${icon("search", 18)}<input id="vocab-search" class="input search-input" type="search" placeholder="搜索单词、释义或例句…" value="${esc(ui.vocabQuery)}" autocomplete="off"></div>
    <div class="list-meta"><span id="vocab-count">${vocabCountText()}</span><span class="muted small">点击单词可查释义和发音</span></div>
    <div id="vocab-list" class="word-list">${vocabListInner()}</div>
  </section>`;
}

/* ---------- 卡片记忆 ---------- */
function pickStudyWords(level, count) {
  const pool = WORDS.filter(function (w) { return level === "all" || w.level === level; });
  let cands = pool.filter(function (w) {
    const r = getRec(w.w);
    return !r || (r.box || 0) < 5;
  });
  if (!cands.length) cands = pool.slice();
  cands.sort(function (a, b) {
    const ra = getRec(a.w);
    const rb = getRec(b.w);
    const la = ra && ra.lastSeen ? ra.lastSeen : 0;
    const lb = rb && rb.lastSeen ? rb.lastSeen : 0;
    if (la !== lb) return la - lb;
    return ((ra && ra.box) || 0) - ((rb && rb.box) || 0);
  });
  const take = shuffle(cands.slice(0, Math.max(1, count)));
  return take.map(function (w) { return w.w.toLowerCase(); });
}
function startFlash(level, count) {
  const ids = pickStudyWords(level, count);
  ui.flash = { ids: ids, index: 0, revealed: false, known: 0, unknown: 0, unknownIds: [], done: false };
  ui.flashSetup = { level: level, count: count };
  render();
}
function flashAdvance(known) {
  const f = ui.flash;
  if (!f || f.done || !f.revealed) return;
  const id = f.ids[f.index];
  Store.recordWord(id, !!known);
  if (known) f.known++;
  else {
    f.unknown++;
    f.unknownIds.push(id);
  }
  f.index++;
  f.revealed = false;
  if (f.index >= f.ids.length) f.done = true;
  render();
}
function renderFlashArea() {
  if (!ui.flash) return flashSetupHTML();
  if (ui.flash.done) return flashSummaryHTML();
  return flashSessionHTML();
}
function flashSetupHTML() {
  const unmastered = WORDS.filter(function (w) {
    const r = getRec(w.w);
    return !r || (r.box || 0) < 5;
  }).length;
  return `<section class="card session-setup">
    <div class="session-icon">${icon("book", 30)}</div>
    <h2>卡片记忆</h2>
    <p class="muted">看单词回忆释义，翻面后选择“认识”或“不认识”。认识一次升一级，连续认识 5 次就掌握；不认识会自动收进生词本。</p>
    <p class="setup-note">现在有 <strong>${unmastered}</strong> 个词还没掌握，没见过的词会优先出现。</p>
    <div class="form-row">
      <label class="field"><span>词库</span><select id="flash-level" class="input">${levelOptions(ui.flashSetup.level)}</select></label>
      <label class="field"><span>数量</span><select id="flash-count" class="input">${countOptions([10, 20, 30, 50], ui.flashSetup.count, "个")}</select></label>
    </div>
    <button type="button" class="btn btn-primary btn-block" data-action="flash-start">开始学习</button>
  </section>`;
}
function flashSessionHTML() {
  const f = ui.flash;
  const word = WORD_MAP.get(f.ids[f.index]);
  const rec = getRec(word.w);
  const pct = Math.round((f.index / f.ids.length) * 100);
  return `<section class="card session-card">
    <div class="session-top">
      <div class="session-meta">卡片记忆 · ${f.index + 1} / ${f.ids.length}</div>
      <button type="button" class="btn btn-ghost btn-sm" data-action="flash-quit">结束本组</button>
    </div>
    <div class="pbar"><span style="width:${pct}%"></span></div>
    <div class="flash-card${f.revealed ? " flipped" : ""}">
      <div class="flash-inner">
        <div class="flash-face flash-front">
          <div class="flash-tags">${levelPill(word.level)} ${statusPill(rec)}</div>
          <div class="flash-word">${esc(word.w)}</div>
          <div class="flash-phonetic">${esc(word.p)}</div>
          <button type="button" class="btn btn-soft btn-sm" data-action="speak" data-text="${esc(word.w)}">${icon("volume", 16)} 朗读</button>
          <div class="flash-hint">先想一想它的意思，再翻面</div>
        </div>
        <div class="flash-face flash-back">
          <div class="flash-word small">${esc(word.w)}</div>
          <div class="flash-meaning">${esc(word.m)}</div>
          <div class="flash-example">${esc(word.e)}</div>
          <div class="flash-example-zh">${esc(word.t)}</div>
          <button type="button" class="btn btn-ghost btn-sm" data-action="speak" data-text="${esc(word.e)}">${icon("volume", 16)} 听例句</button>
        </div>
      </div>
    </div>
    ${f.revealed
      ? `<div class="flash-actions"><button type="button" class="btn btn-outline" data-action="flash-unknown">不认识</button><button type="button" class="btn btn-primary" data-action="flash-know">认识</button></div><div class="shortcut-hint">快捷键：1 认识 · 2 不认识</div>`
      : `<button type="button" class="btn btn-primary btn-block" data-action="flash-reveal">显示释义</button><div class="shortcut-hint">快捷键：空格 / 回车 翻面</div>`}
  </section>`;
}
function flashSummaryHTML() {
  const f = ui.flash;
  const total = f.ids.length;
  const pct = total ? Math.round((f.known / total) * 100) : 0;
  return `<section class="card result-card">
    <div class="result-icon">${icon("trophy", 30)}</div>
    <h2>这一组完成了</h2>
    <div class="result-ring">${ring(pct, { size: 120, stroke: 11, label: `<strong>${f.known}</strong><span>/ ${total} 认识</span>` })}</div>
    <p class="muted">不认识的 ${f.unknown} 个词已经收进生词本，下次会优先再见到它们。</p>
    <div class="btn-row center">
      <button type="button" class="btn btn-primary" data-action="flash-again">再来一组</button>
      <button type="button" class="btn btn-soft" data-action="flash-quit">返回词库</button>
    </div>
  </section>`;
}

/* ---------- 拼写挑战 ---------- */
function startSpell(level, count) {
  const ids = pickStudyWords(level, count);
  ui.spell = { ids: ids, index: 0, typed: "", checked: false, correct: false, right: 0, wrong: 0, done: false };
  ui.spellSetup = { level: level, count: count };
  render();
}
function spellCheck() {
  const sp = ui.spell;
  if (!sp || sp.checked || sp.done) return;
  const input = document.getElementById("spell-input");
  const val = (input ? input.value : sp.typed).trim();
  if (!val) {
    toast("先写下你的答案吧");
    if (input) input.focus();
    return;
  }
  const word = WORD_MAP.get(sp.ids[sp.index]);
  const ok = val.toLowerCase() === word.w.toLowerCase();
  sp.typed = val;
  sp.checked = true;
  sp.correct = ok;
  if (ok) sp.right++;
  else sp.wrong++;
  Store.recordWord(word.w.toLowerCase(), ok);
  render();
}
function spellNext() {
  const sp = ui.spell;
  if (!sp || !sp.checked || sp.done) return;
  sp.index++;
  sp.typed = "";
  sp.checked = false;
  sp.correct = false;
  if (sp.index >= sp.ids.length) sp.done = true;
  render();
}
function renderSpellArea() {
  if (!ui.spell) return spellSetupHTML();
  if (ui.spell.done) return spellSummaryHTML();
  return spellSessionHTML();
}
function spellSetupHTML() {
  return `<section class="card session-setup">
    <div class="session-icon">${icon("pen", 30)}</div>
    <h2>拼写挑战</h2>
    <p class="muted">看中文释义和例句，把英文单词拼出来。想不起来可以看开头提示，但会简单一点哦。</p>
    <div class="form-row">
      <label class="field"><span>词库</span><select id="spell-level" class="input">${levelOptions(ui.spellSetup.level)}</select></label>
      <label class="field"><span>数量</span><select id="spell-count" class="input">${countOptions([10, 20, 30], ui.spellSetup.count, "个")}</select></label>
    </div>
    <button type="button" class="btn btn-primary btn-block" data-action="spell-start">开始拼写</button>
  </section>`;
}
function spellSessionHTML() {
  const sp = ui.spell;
  const word = WORD_MAP.get(sp.ids[sp.index]);
  const rec = getRec(word.w);
  const pct = Math.round((sp.index / sp.ids.length) * 100);
  const ex = blankSentence(word);
  return `<section class="card session-card">
    <div class="session-top">
      <div class="session-meta">拼写挑战 · ${sp.index + 1} / ${sp.ids.length}</div>
      <button type="button" class="btn btn-ghost btn-sm" data-action="spell-quit">结束本组</button>
    </div>
    <div class="pbar"><span style="width:${pct}%"></span></div>
    <div class="spell-card">
      <div class="flash-tags">${levelPill(word.level)} ${statusPill(rec)}</div>
      <div class="spell-meaning">${esc(word.m)}</div>
      <div class="spell-sub">${esc(word.p)} · 共 ${word.w.length} 个字母</div>
      <div class="spell-example">${esc(ex)}</div>
      <div class="spell-example-zh">${esc(word.t)}</div>
      <button type="button" class="btn btn-soft btn-sm" data-action="speak" data-text="${esc(word.w)}">${icon("volume", 16)} 听发音</button>
      ${!sp.checked
        ? `<input id="spell-input" class="input spell-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="输入英文单词…" value="${esc(sp.typed)}" autofocus>
           <div class="spell-hint" id="spell-hint">想不起来？<button type="button" class="link-btn" data-action="spell-hint">看开头提示</button></div>
           <button type="button" class="btn btn-primary btn-block" data-action="spell-check">检查拼写</button>`
        : `<div class="feedback ${sp.correct ? "ok" : "bad"}">${sp.correct ? icon("checkCircle", 18) + " 拼对了！" : icon("x", 18) + " 正确拼写是：<strong>" + esc(word.w) + "</strong>"}</div>
           <div class="example-box"><p class="en">${esc(word.e)}</p><p class="zh">${esc(word.t)}</p></div>
           <button type="button" class="btn btn-primary btn-block" data-action="spell-next">${sp.index + 1 >= sp.ids.length ? "查看结果" : "下一个"}</button>`}
    </div>
  </section>`;
}
function spellSummaryHTML() {
  const sp = ui.spell;
  const total = sp.ids.length;
  const pct = total ? Math.round((sp.right / total) * 100) : 0;
  return `<section class="card result-card">
    <div class="result-icon">${icon("pen", 30)}</div>
    <h2>拼写完成</h2>
    <div class="result-ring">${ring(pct, { size: 120, stroke: 11, label: `<strong>${sp.right}</strong><span>/ ${total} 拼对</span>` })}</div>
    <p class="muted">${pct >= 80 ? "拼得不错，下次可以再加几个词。" : "别急，把错的词抄两遍，再来一组。"}</p>
    <div class="btn-row center">
      <button type="button" class="btn btn-primary" data-action="spell-again">再来一组</button>
      <button type="button" class="btn btn-soft" data-action="spell-quit">返回词库</button>
    </div>
  </section>`;
}

/* =========================================================
 * 听力训练
 * ========================================================= */
function renderListening() {
  const head = pageHead("听力", "听力训练", "听发音选意思，或者直接听写单词。听不清就多放几遍。");
  if (!ui.listen) return head + listenSetupHTML();
  if (ui.listen.done) return head + listenSummaryHTML();
  return head + listenSessionHTML();
}
function listenSetupHTML() {
  const unsupported = !Audio.supported;
  return `<section class="card session-setup">
    <div class="session-icon">${icon("headphones", 30)}</div>
    <h2>练练耳朵</h2>
    <p class="muted">两种模式：听音选义适合热身，单词听写更考验拼写。发音来自浏览器自带的语音合成。</p>
    ${unsupported ? `<div class="notice warn">${icon("lightbulb", 18)} 当前浏览器不支持语音朗读，换用 Edge 或 Chrome 才能做听力训练。</div>` : ""}
    <div class="form-row">
      <label class="field"><span>模式</span><select id="listen-mode" class="input">
        <option value="meaning"${ui.listenSetup.mode === "meaning" ? " selected" : ""}>听音选义</option>
        <option value="dictation"${ui.listenSetup.mode === "dictation" ? " selected" : ""}>单词听写</option>
      </select></label>
      <label class="field"><span>词库</span><select id="listen-level" class="input">${levelOptions(ui.listenSetup.level)}</select></label>
      <label class="field"><span>题数</span><select id="listen-count" class="input">${countOptions([5, 10, 15], ui.listenSetup.count, "题")}</select></label>
    </div>
    <button type="button" class="btn btn-primary btn-block" data-action="listen-start"${unsupported ? " disabled" : ""}>开始听力</button>
  </section>`;
}
function startListening(mode, level, count) {
  const pool = WORDS.filter(function (w) { return level === "all" || w.level === level; });
  const picked = shuffle(pool).slice(0, Math.min(count, pool.length));
  const items = picked.map(function (w) {
    let options = null;
    let answer = null;
    if (mode === "meaning") {
      const others = shuffle(pool.filter(function (x) { return x.w !== w.w; })).slice(0, 3);
      const opts = shuffle([w].concat(others));
      options = opts.map(function (x) { return x.m; });
      answer = opts.findIndex(function (x) { return x.w === w.w; });
    }
    return { word: w, options: options, answer: answer };
  });
  ui.listen = {
    mode: mode, level: level, items: items, index: 0, chosen: null, checked: false,
    typed: "", typedCorrect: false, correctNow: false, correct: 0, answered: 0, wrongIds: [], done: false
  };
  ui.listenSetup = { mode: mode, level: level, count: count };
  render();
  setTimeout(function () { playListen(false); }, 350);
}
function playListen(slow) {
  const l = ui.listen;
  if (!l || l.done) return;
  const word = l.items[l.index].word;
  const baseRate = Store.state.settings.rate || 0.95;
  const ok = Audio.speak(word.w, slow ? { rate: Math.max(0.5, baseRate * 0.7) } : {});
  if (!ok) toast("这个浏览器不支持语音朗读", "error");
}
function answerListening(i) {
  const l = ui.listen;
  if (!l || l.done || l.checked || l.mode !== "meaning") return;
  const item = l.items[l.index];
  if (!item.options || i < 0 || i >= item.options.length) return;
  l.chosen = i;
  l.checked = true;
  l.correctNow = i === item.answer;
  l.answered++;
  if (l.correctNow) l.correct++;
  else l.wrongIds.push(item.word.w.toLowerCase());
  Store.recordListen(l.correctNow);
  Store.recordWord(item.word.w.toLowerCase(), l.correctNow);
  render();
}
function checkDictation() {
  const l = ui.listen;
  if (!l || l.done || l.checked || l.mode !== "dictation") return;
  const input = document.getElementById("listen-input");
  const val = (input ? input.value : l.typed).trim();
  if (!val) {
    toast("先写下听到的单词吧");
    if (input) input.focus();
    return;
  }
  const word = l.items[l.index].word;
  const ok = val.toLowerCase() === word.w.toLowerCase();
  l.typed = val;
  l.checked = true;
  l.correctNow = ok;
  l.answered++;
  if (ok) l.correct++;
  else l.wrongIds.push(word.w.toLowerCase());
  Store.recordListen(ok);
  Store.recordWord(word.w.toLowerCase(), ok);
  render();
}
function nextListening() {
  const l = ui.listen;
  if (!l || !l.checked || l.done) return;
  l.index++;
  l.chosen = null;
  l.checked = false;
  l.typed = "";
  l.correctNow = false;
  if (l.index >= l.items.length) l.done = true;
  render();
  if (!l.done) setTimeout(function () { playListen(false); }, 350);
}
function listenSessionHTML() {
  const l = ui.listen;
  const item = l.items[l.index];
  const word = item.word;
  const pct = Math.round((l.index / l.items.length) * 100);
  const modeLabel = l.mode === "meaning" ? "听音选义" : "单词听写";
  let questionHTML;
  if (l.mode === "meaning") {
    const options = item.options.map(function (text, i) {
      let cls = "option";
      if (l.checked) {
        if (i === item.answer) cls += " correct";
        else if (i === l.chosen) cls += " wrong";
      } else if (i === l.chosen) cls += " selected";
      return `<button type="button" class="${cls}" data-action="listen-answer" data-index="${i}"${l.checked ? " disabled" : ""}><span class="option-key">${String.fromCharCode(65 + i)}</span><span>${esc(text)}</span></button>`;
    }).join("");
    questionHTML = `<div class="options">${options}</div>` + (l.checked
      ? `<div class="feedback ${l.correctNow ? "ok" : "bad"}">${l.correctNow ? icon("checkCircle", 16) + " 答对了" : icon("x", 16) + " 正确答案：" + esc(word.m)}</div>
         <div class="listen-reveal"><div class="listen-reveal-word">${esc(word.w)} <span class="phonetic">${esc(word.p)}</span></div><div class="example-box"><p class="en">${esc(word.e)}</p><p class="zh">${esc(word.t)}</p></div></div>
         <button type="button" class="btn btn-primary btn-block" data-action="listen-next">${l.index + 1 >= l.items.length ? "查看结果" : "下一题"}</button>`
      : `<div class="shortcut-hint">也可以按数字键 1–4 选择</div>`);
  } else {
    questionHTML = !l.checked
      ? `<input id="listen-input" class="input spelling-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="听到什么就写什么…" value="${esc(l.typed)}" autofocus>
         <div class="shortcut-hint" id="listen-hint">共 ${word.w.length} 个字母 · <button type="button" class="link-btn" data-action="listen-hint">看开头提示</button></div>
         <button type="button" class="btn btn-primary btn-block" data-action="listen-check">检查拼写</button>`
      : `<div class="feedback ${l.correctNow ? "ok" : "bad"}">${l.correctNow ? icon("checkCircle", 16) + " 听写正确" : icon("x", 16) + " 正确拼写：" + esc(word.w)}</div>
         <div class="listen-reveal"><div class="listen-reveal-word">${esc(word.w)} <span class="phonetic">${esc(word.p)}</span></div><div class="listen-reveal-meaning">${esc(word.m)}</div><div class="example-box"><p class="en">${esc(word.e)}</p><p class="zh">${esc(word.t)}</p></div></div>
         <button type="button" class="btn btn-primary btn-block" data-action="listen-next">${l.index + 1 >= l.items.length ? "查看结果" : "下一题"}</button>`;
  }
  return `<section class="card session-card">
    <div class="session-top">
      <div class="session-meta">听力训练 · ${l.index + 1} / ${l.items.length}</div>
      <button type="button" class="btn btn-ghost btn-sm" data-action="listen-quit">结束本组</button>
    </div>
    <div class="pbar"><span style="width:${pct}%"></span></div>
    <div class="listen-stage">
      <div class="listen-mode">${modeLabel}</div>
      <div class="listen-prompt">${l.mode === "meaning" ? "听发音，选出正确的释义" : "听发音，写出这个单词"}</div>
      <div class="listen-btns">
        <button type="button" class="play-btn" data-action="listen-play" title="播放发音">${icon("play", 28)}</button>
        <button type="button" class="btn btn-ghost btn-sm" data-action="listen-play-slow">慢速再听</button>
      </div>
      <div class="muted small">听不清可以多点几次</div>
    </div>
    <div class="listen-question">${questionHTML}</div>
  </section>`;
}
function listenSummaryHTML() {
  const l = ui.listen;
  const total = l.items.length;
  const pct = total ? Math.round((l.correct / total) * 100) : 0;
  const wrong = l.wrongIds.map(function (id) { return WORD_MAP.get(id); }).filter(Boolean);
  return `<section class="card result-card">
    <div class="result-icon">${icon("headphones", 30)}</div>
    <h2>听力完成</h2>
    <div class="result-ring">${ring(pct, { size: 120, stroke: 11, label: `<strong>${l.correct}</strong><span>/ ${total} 正确</span>` })}</div>
    <p class="muted">${pct >= 80 ? "耳朵很灵，继续保持。" : "错的地方多听两遍，很快就能跟上。"}</p>
    ${wrong.length ? `<div class="wrong-review"><h3>这些词再听听</h3>${wrong.map(function (w) {
      return `<div class="review-row"><div><strong>${esc(w.w)}</strong><span class="phonetic">${esc(w.p)}</span></div><span class="muted">${esc(w.m)}</span></div>`;
    }).join("")}</div>` : ""}
    <div class="btn-row center">
      <button type="button" class="btn btn-primary" data-action="listen-again">再来一组</button>
      <button type="button" class="btn btn-soft" data-action="listen-quit">返回设置</button>
    </div>
  </section>`;
}

/* =========================================================
 * 阅读精读
 * ========================================================= */
function renderReading() {
  const rest = currentRoute.rest;
  if (rest && rest[0]) return renderReadingDetail(rest[0]);
  const head = pageHead("阅读", "阅读精读", "四六级难度的短文，点句子里的单词就能查释义和发音。");
  const cards = READINGS.map(function (r) {
    const st = Store.state.readings[r.id];
    return `<article class="card reading-card">
      <div class="reading-top">${levelPill(r.level)}${st && st.done ? `<span class="pill status-mastered">已完成 ${st.best}/${st.total}</span>` : `<span class="pill status-new">未读</span>`}</div>
      <h2>${esc(r.title)}</h2>
      <p class="muted">${esc(r.intro)}</p>
      <div class="reading-meta">${icon("clock", 15)} 约 ${r.minutes} 分钟 · ${r.paragraphs.length} 段 · ${r.questions.length} 道题</div>
      <a class="btn btn-soft" href="#/reading/${esc(r.id)}">开始阅读 ${icon("arrow", 16)}</a>
    </article>`;
  }).join("");
  return head + `<div class="reading-grid">${cards}</div>`;
}
function renderReadingDetail(id) {
  const reading = READINGS.find(function (r) { return r.id === id; });
  if (!reading) {
    return pageHead("阅读", "没找到这篇文章", "") + '<a class="btn btn-soft" href="#/reading">返回文章列表</a>';
  }
  if (ui.read.id !== reading.id) {
    ui.read = { id: reading.id, answers: {}, recorded: false, showZh: false };
  }
  const answers = ui.read.answers;
  const total = reading.questions.length;
  const answeredCount = Object.keys(answers).length;
  const score = reading.questions.reduce(function (a, q, i) { return a + (answers[i] === q.answer ? 1 : 0); }, 0);

  const paras = reading.paragraphs.map(function (p) {
    return `<div class="passage-para"><p class="passage-en">${tokenizeSentence(p.en)}</p>${ui.read.showZh ? `<p class="passage-zh">${esc(p.zh)}</p>` : ""}</div>`;
  }).join("");

  const qs = reading.questions.map(function (q, qi) {
    const picked = answers[qi];
    const answered = picked !== undefined;
    const opts = q.options.map(function (opt, oi) {
      let cls = "option";
      if (answered) {
        if (oi === q.answer) cls += " correct";
        else if (oi === picked) cls += " wrong";
      }
      return `<button type="button" class="${cls}" data-action="read-answer" data-q="${qi}" data-o="${oi}"${answered ? " disabled" : ""}><span class="option-key">${String.fromCharCode(65 + oi)}</span><span>${esc(opt)}</span></button>`;
    }).join("");
    return `<div class="question${answered ? " answered" : ""}">
      <div class="question-title"><span class="q-badge">${qi + 1}</span><span>${esc(q.q)}</span></div>
      <div class="options">${opts}</div>
      ${answered ? `<div class="feedback ${picked === q.answer ? "ok" : "bad"}">${picked === q.answer ? icon("checkCircle", 16) + " 答对了" : icon("x", 16) + " 正确答案是 " + String.fromCharCode(65 + q.answer)}</div><p class="explain">${esc(q.explain)}</p>` : ""}
    </div>`;
  }).join("");

  const allDone = answeredCount === total;
  const doneCard = allDone ? `<section class="card result-card">
    <div class="result-icon">${icon("bookOpen", 30)}</div>
    <h2>读完啦</h2>
    <p class="result-big">${score} / ${total} 题正确</p>
    <p class="muted">${score === total ? "全对！这篇短文你已经吃透了。" : "错题的地方再回原文看看，印象会更深。"}</p>
    <div class="btn-row center">
      <button type="button" class="btn btn-soft" data-action="read-retry">重新做一遍</button>
      <a class="btn btn-primary" href="#/reading">回到文章列表</a>
    </div>
  </section>` : "";

  return `<div class="reading-back"><a class="link" href="#/reading">← 返回文章列表</a></div>
    <header class="page-head">
      <div class="eyebrow">${esc(reading.level)} · 精读</div>
      <h1>${esc(reading.title)}</h1>
      <p class="page-sub">${esc(reading.intro)}</p>
    </header>
    <div class="reading-toolbar">
      <span class="muted small">已答 ${answeredCount} / ${total} 题</span>
      <button type="button" class="btn btn-soft btn-sm" data-action="read-zh">${ui.read.showZh ? "隐藏中文" : "显示中文"}</button>
    </div>
    <article class="card passage-card">${paras}</article>
    <section class="card questions-card">
      <div class="card-head"><h2>阅读理解</h2><span class="muted small">点击选项作答</span></div>
      ${qs}
    </section>
    ${doneCard}`;
}
function answerReading(qi, oi) {
  const reading = READINGS.find(function (r) { return r.id === ui.read.id; });
  if (!reading) return;
  if (ui.read.answers[qi] !== undefined) return;
  const q = reading.questions[qi];
  if (!q || oi < 0 || oi >= q.options.length) return;
  ui.read.answers[qi] = oi;
  if (Object.keys(ui.read.answers).length === reading.questions.length && !ui.read.recorded) {
    const score = reading.questions.reduce(function (a, qq, i) { return a + (ui.read.answers[i] === qq.answer ? 1 : 0); }, 0);
    Store.recordReading(reading.id, score, reading.questions.length);
    ui.read.recorded = true;
  }
  render();
}

/* =========================================================
 * 小测验
 * ========================================================= */
function renderQuiz() {
  const head = pageHead("测验", "小测验", "英译汉、汉译英、选词填空混着来，看看记住了多少。");
  if (!ui.quiz) return head + quizSetupHTML();
  if (ui.quiz.done) return head + quizSummaryHTML();
  return head + quizSessionHTML();
}
function quizSetupHTML() {
  return `<section class="card session-setup">
    <div class="session-icon">${icon("check", 30)}</div>
    <h2>来一组小测</h2>
    <p class="muted">题面随机出现，做完会记录成绩。答错的词会自动进生词本，之后可以重点复习。</p>
    <div class="form-row">
      <label class="field"><span>词库</span><select id="quiz-level" class="input">${levelOptions(ui.quizSetup.level)}</select></label>
      <label class="field"><span>题数</span><select id="quiz-count" class="input">${countOptions([5, 10, 15, 20], ui.quizSetup.count, "题")}</select></label>
      <label class="field"><span>题型</span><select id="quiz-type" class="input">
        <option value="mixed"${ui.quizSetup.type === "mixed" ? " selected" : ""}>混合题型</option>
        <option value="en2cn"${ui.quizSetup.type === "en2cn" ? " selected" : ""}>英译汉</option>
        <option value="cn2en"${ui.quizSetup.type === "cn2en" ? " selected" : ""}>汉译英</option>
        <option value="cloze"${ui.quizSetup.type === "cloze" ? " selected" : ""}>选词填空</option>
      </select></label>
    </div>
    <button type="button" class="btn btn-primary btn-block" data-action="quiz-start">开始测验</button>
  </section>`;
}
function buildQuiz(level, count, type) {
  const pool = WORDS.filter(function (w) { return level === "all" || w.level === level; });
  const picked = shuffle(pool).slice(0, Math.min(count, pool.length));
  return picked.map(function (w) {
    let qtype = type === "mixed" ? pick(["en2cn", "cn2en", "cloze"]) : type;
    const re = new RegExp(w.w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    if (qtype === "cloze" && !re.test(w.e)) qtype = "en2cn";
    const others = pool.filter(function (x) { return x.w !== w.w; });
    const near = others.filter(function (x) { return posOf(x.m) === posOf(w.m); });
    const distPool = near.length >= 3 ? near : others;
    const distractors = shuffle(distPool).slice(0, 3);
    const opts = shuffle([w].concat(distractors));
    const answer = opts.findIndex(function (x) { return x.w === w.w; });
    let prompt;
    let sub;
    let kindLabel;
    if (qtype === "en2cn") {
      prompt = w.w;
      sub = w.p;
      kindLabel = "英译汉";
    } else if (qtype === "cn2en") {
      prompt = w.m;
      sub = "选出对应的英文单词";
      kindLabel = "汉译英";
    } else {
      prompt = w.e.replace(re, "＿＿＿＿");
      sub = "选出最合适的词填空";
      kindLabel = "选词填空";
    }
    return {
      word: w,
      type: qtype,
      kindLabel: kindLabel,
      prompt: prompt,
      sub: sub,
      options: opts.map(function (x) { return qtype === "en2cn" ? x.m : x.w; }),
      answer: answer
    };
  });
}
function startQuiz(level, count, type) {
  const questions = buildQuiz(level, count, type);
  ui.quiz = { level: level, count: count, type: type, questions: questions, index: 0, chosen: null, score: 0, wrongIds: [], done: false };
  ui.quizSetup = { level: level, count: count, type: type };
  render();
}
function answerQuiz(i) {
  const qz = ui.quiz;
  if (!qz || qz.done || qz.chosen !== null) return;
  const q = qz.questions[qz.index];
  if (i < 0 || i >= q.options.length) return;
  qz.chosen = i;
  const ok = i === q.answer;
  if (ok) qz.score++;
  else qz.wrongIds.push(q.word.w.toLowerCase());
  Store.recordWord(q.word.w.toLowerCase(), ok);
  render();
}
function nextQuiz() {
  const qz = ui.quiz;
  if (!qz || qz.chosen === null || qz.done) return;
  qz.index++;
  qz.chosen = null;
  if (qz.index >= qz.questions.length) {
    qz.done = true;
    Store.recordQuiz(qz.score, qz.questions.length, qz.level);
  }
  render();
}
function quizSessionHTML() {
  const qz = ui.quiz;
  const q = qz.questions[qz.index];
  const word = q.word;
  const answered = qz.chosen !== null;
  const pct = Math.round((qz.index / qz.questions.length) * 100);
  let promptHTML;
  if (q.type === "en2cn") {
    promptHTML = `<div class="quiz-prompt word">${esc(q.prompt)}</div><div class="quiz-sub">${esc(q.sub)}</div><button type="button" class="btn btn-soft btn-sm" data-action="speak" data-text="${esc(word.w)}">${icon("volume", 16)} 听发音</button>`;
  } else if (q.type === "cn2en") {
    promptHTML = `<div class="quiz-prompt meaning">${esc(q.prompt)}</div><div class="quiz-sub">${esc(q.sub)}</div>`;
  } else {
    promptHTML = `<div class="quiz-prompt sentence">${esc(q.prompt)}</div><div class="quiz-sub">${esc(q.sub)}</div>`;
  }
  const options = q.options.map(function (text, i) {
    let cls = "option";
    if (answered) {
      if (i === q.answer) cls += " correct";
      else if (i === qz.chosen) cls += " wrong";
    }
    return `<button type="button" class="${cls}" data-action="quiz-answer" data-index="${i}"${answered ? " disabled" : ""}><span class="option-key">${String.fromCharCode(65 + i)}</span><span>${esc(text)}</span></button>`;
  }).join("");
  return `<section class="card session-card">
    <div class="session-top">
      <div class="session-meta">小测验 · ${qz.index + 1} / ${qz.questions.length} · ${q.kindLabel}</div>
      <button type="button" class="btn btn-ghost btn-sm" data-action="quiz-quit">结束本组</button>
    </div>
    <div class="pbar"><span style="width:${pct}%"></span></div>
    <div class="quiz-card">
      ${promptHTML}
      <div class="options">${options}</div>
      ${answered
        ? `<div class="feedback ${qz.chosen === q.answer ? "ok" : "bad"}">${qz.chosen === q.answer ? icon("checkCircle", 16) + " 答对了" : icon("x", 16) + " 正确答案：" + esc(q.options[q.answer])}</div>
           <div class="example-box"><p class="en">${esc(word.e)}</p><p class="zh">${esc(word.t)}</p></div>
           <button type="button" class="btn btn-primary btn-block" data-action="quiz-next">${qz.index + 1 >= qz.questions.length ? "查看结果" : "下一题"}</button>`
        : `<div class="shortcut-hint">也可以按数字键 1–4 选择</div>`}
    </div>
  </section>`;
}
function quizSummaryHTML() {
  const qz = ui.quiz;
  const total = qz.questions.length;
  const pct = total ? Math.round((qz.score / total) * 100) : 0;
  const wrong = qz.wrongIds.map(function (id) { return WORD_MAP.get(id); }).filter(Boolean);
  return `<section class="card result-card">
    <div class="result-icon">${icon("trophy", 30)}</div>
    <h2>测验完成</h2>
    <div class="result-ring">${ring(pct, { size: 120, stroke: 11, label: `<strong>${qz.score}</strong><span>/ ${total} 正确</span>` })}</div>
    <p class="muted">${pct >= 90 ? "几乎全对，状态很好！" : pct >= 70 ? "还不错，错题再看一眼就更稳了。" : "别灰心，把错词过一遍再测一次。"}</p>
    ${wrong.length ? `<div class="wrong-review"><h3>错题回顾</h3>${wrong.map(function (w) {
      return `<div class="review-row"><div><strong>${esc(w.w)}</strong><span class="phonetic">${esc(w.p)}</span></div><span class="muted">${esc(w.m)}</span></div>`;
    }).join("")}</div>` : ""}
    <div class="btn-row center">
      <button type="button" class="btn btn-primary" data-action="quiz-again">再来一组</button>
      <button type="button" class="btn btn-soft" data-action="quiz-quit">返回设置</button>
    </div>
  </section>`;
}

/* =========================================================
 * 写作练习
 * ========================================================= */
function writingReferenceHTML() {
  if (ui.writingTab === "templates") {
    return WRITING.templates.map(function (t, i) {
      return `<details class="template"${i === 0 ? " open" : ""}>
        <summary><span class="template-title">${esc(t.title)}</span><span class="pill soft">${esc(t.fit)}</span></summary>
        <div class="template-body">
          <p class="muted small">${esc(t.tag)}</p>
          <ol class="template-steps">${t.steps.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("")}</ol>
          ${t.paragraphs.map(function (p) {
            return `<div class="template-para"><div class="template-label">${esc(p.label)}</div>${p.lines.map(function (line) { return '<p class="template-line">' + esc(line) + "</p>"; }).join("")}</div>`;
          }).join("")}
        </div>
      </details>`;
    }).join("");
  }
  if (ui.writingTab === "patterns") {
    return WRITING.patterns.map(function (g) {
      return `<div class="pattern-group"><h3>${esc(g.group)}</h3>${g.items.map(function (it) {
        return `<div class="pattern-item"><p class="pattern-en">${esc(it[0])}</p><p class="pattern-zh">${esc(it[1])}</p></div>`;
      }).join("")}</div>`;
    }).join("");
  }
  return WRITING.prompts.map(function (p) {
    return `<article class="prompt-card">
      <div class="prompt-head"><h3>${esc(p.title)}</h3>${levelPill(p.level)}</div>
      <p class="prompt-cn">${esc(p.cn)}</p>
      <ul class="prompt-points">${p.points.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("")}</ul>
      <div class="prompt-words">${p.words.map(function (w) { return '<span class="chip-word">' + esc(w) + "</span>"; }).join("")}</div>
      <button type="button" class="btn btn-soft btn-sm" data-action="writing-topic" data-id="${esc(p.id)}">写这个题目</button>
    </article>`;
  }).join("");
}
function renderWriting() {
  const state = Store.state.writing;
  const text = state.text || "";
  const words = countWords(text);
  const sentences = countSentences(text);
  const topicTitle = state.topicTitle || "";
  const head = pageHead("写作", "写作练习", "从四六级常考话题里挑一个，或者随便写。草稿会自动存在浏览器里。");
  const editor = `<section class="card writing-editor">
    <div class="card-head">
      <div><div class="eyebrow">${topicTitle ? "当前题目" : "自由写作"}</div><h2>${esc(topicTitle || "写点什么")}</h2></div>
      <span class="pill soft" id="writing-pill">${words} 词</span>
    </div>
    <p class="muted small">${topicTitle ? "按题目要求写，写完可以对照右边的模板检查结构。" : "从右边“题目”里挑一个开始，也可以先随便写几句找找语感。"}</p>
    <textarea id="writing-editor" class="input textarea" spellcheck="false" placeholder="Start writing here...">${esc(text)}</textarea>
    <div class="writing-foot">
      <span class="muted small" id="writing-count">${words} 词 · ${sentences} 句${state.savedAt ? " · 已自动保存" : ""}</span>
      <div class="btn-row">
        <button type="button" class="btn btn-soft btn-sm" data-action="writing-copy">${icon("copy", 16)} 复制</button>
        <button type="button" class="btn btn-ghost btn-sm" data-action="writing-clear">清空</button>
      </div>
    </div>
  </section>`;
  const tabs = segmented([{ id: "prompts", label: "题目" }, { id: "templates", label: "模板" }, { id: "patterns", label: "句型" }], ui.writingTab, "writing-tab");
  const reference = `<section class="card writing-reference">${tabs}<div class="reference-body">${writingReferenceHTML()}</div></section>`;
  return head + `<div class="writing-layout">${editor}${reference}</div>`;
}

/* =========================================================
 * 学习统计
 * ========================================================= */
function renderStats() {
  const s = Store.stats();
  const head = pageHead("统计", "学习统计", "数据都只存在这台设备的浏览器里，慢慢攒，会很有成就感。");
  const cards = `<div class="grid grid-4 stat-grid">
    ${statCard("累计单词", s.total, "book", "词")}
    ${statCard("已掌握", s.mastered, "checkCircle", "词")}
    ${statCard("连续学习", s.streak, "flame", "天")}
    ${statCard("判断正确率", s.accuracy, "target", "%")}
  </div>`;

  const today = Store.today();
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = Store.addDays(today, -i);
    const data = Store.state.days[d] || {};
    const dt = new Date(d + "T00:00:00");
    days.push({
      date: d,
      label: "日一二三四五六"[dt.getDay()],
      words: data.words || 0,
      listen: data.listen || 0,
      quiz: data.quiz || 0,
      read: data.read || 0,
      writing: data.writing || 0
    });
  }
  const max = Math.max.apply(null, [1].concat(days.map(function (d) { return d.words; })));
  const bars = days.map(function (d) {
    const h = d.words ? Math.max(8, Math.round((d.words / max) * 100)) : 3;
    return `<div class="bar-col" title="${d.date} 学习 ${d.words} 词"><span class="bar-num">${d.words || ""}</span><div class="bar-track"><span class="bar-fill${d.words ? "" : " empty"}" style="height:${h}%"></span></div><span class="bar-label">${d.label}</span></div>`;
  }).join("");
  const wt = days.reduce(function (a, d) { a.words += d.words; a.listen += d.listen; a.quiz += d.quiz; a.read += d.read; return a; }, { words: 0, listen: 0, quiz: 0, read: 0 });
  const weekCard = `<section class="card">
    <div class="card-head"><h2>最近 7 天</h2><span class="muted small">每日学习单词数</span></div>
    <div class="bar-chart">${bars}</div>
    <div class="week-summary">
      <div><strong>${wt.words}</strong><span>个词</span></div>
      <div><strong>${wt.listen}</strong><span>道听力</span></div>
      <div><strong>${wt.quiz}</strong><span>次测验</span></div>
      <div><strong>${wt.read}</strong><span>篇阅读</span></div>
    </div>
  </section>`;

  const history = Store.state.quizHistory.slice(-8).reverse();
  const historyCard = `<section class="card">
    <div class="card-head"><h2>测验记录</h2><span class="muted small">共 ${s.quizCount} 次 · 最高 ${s.quizBest}%</span></div>
    ${history.length ? `<div class="history-list">${history.map(function (h) {
      const pct = h.total ? Math.round((h.score / h.total) * 100) : 0;
      return `<div class="history-row"><div><strong>${h.score} / ${h.total}</strong><span class="muted small"> · ${h.level === "all" ? "全部词库" : esc(h.level)} · ${timeCN(h.at)}</span></div><span class="pill ${pct >= 80 ? "status-mastered" : pct >= 60 ? "status-learning" : "status-new"}">${pct}%</span></div>`;
    }).join("")}</div>` : `<div class="empty small-empty"><p class="muted">还没有测验记录，去做一组试试。</p></div>`}
  </section>`;

  const rwCard = `<section class="card">
    <div class="card-head"><h2>阅读与写作</h2></div>
    <div class="summary-rows">
      <div class="summary-row"><span>完成精读</span><strong>${s.readDone} 篇</strong></div>
      <div class="summary-row"><span>当前写作文稿</span><strong>${s.writingWords} 词</strong></div>
      <div class="summary-row"><span>生词本</span><strong>${s.bookmarks} 词</strong></div>
      <div class="summary-row"><span>错词本</span><strong>${s.wrongCount} 词</strong></div>
      <div class="summary-row"><span>听力正确</span><strong>${s.listenCorrect} / ${s.listenTotal}</strong></div>
    </div>
  </section>`;

  const unlocked = Object.keys(Store.state.achievements).length;
  const achv = `<section class="card">
    <div class="card-head"><h2>成就</h2><span class="muted small">${unlocked} / ${ACHIEVEMENTS.length}</span></div>
    <div class="achv-grid">${ACHIEVEMENTS.map(function (a) {
      const at = Store.state.achievements[a.id];
      return `<div class="achv${at ? "" : " locked"}"><div class="achv-icon">${icon(a.icon, 20)}</div><div><strong>${a.title}</strong><span>${a.desc}</span>${at ? `<small>${timeCN(at)} 解锁</small>` : ""}</div></div>`;
    }).join("")}</div>
  </section>`;

  const dataCard = `<section class="card data-card">
    <div class="card-head"><h2>数据管理</h2></div>
    <p class="muted small">所有记录只保存在这台设备的浏览器里。换设备或清理浏览器前，记得先导出一份备份。</p>
    <div class="btn-row">
      <button type="button" class="btn btn-soft" data-action="export">${icon("download", 16)} 导出备份</button>
      <button type="button" class="btn btn-soft" data-action="import">${icon("upload", 16)} 导入备份</button>
      <button type="button" class="btn btn-danger-soft" data-action="reset">${icon("trash", 16)} 清空数据</button>
    </div>
    <input type="file" id="import-file" accept="application/json,.json" hidden>
  </section>`;

  return head + cards + weekCard + `<div class="grid grid-2">${historyCard}${rwCard}</div>` + achv + dataCard;
}

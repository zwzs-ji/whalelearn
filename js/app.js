/* =========================================================
 * 鲸学英语 WhaleLearn · 应用入口：渲染、事件、快捷键
 * 依赖：data.js / store.js / audio.js / core.js / pages.js
 * ========================================================= */

let writingTimer = null;

function render() {
  if (!elView) return;
  syncAchievements();
  const route = parseRoute();
  currentRoute = route;
  const page = route.page;
  const titles = {
    home: "今日学习",
    vocab: "背单词",
    listening: "听力训练",
    reading: "阅读精读",
    writing: "写作练习",
    quiz: "小测验",
    stats: "学习统计"
  };
  document.title = (titles[page] || "今日学习") + " · 鲸学英语";
  updateNav(page);
  const renderers = {
    home: renderHome,
    vocab: renderVocab,
    listening: renderListening,
    reading: renderReading,
    writing: renderWriting,
    quiz: renderQuiz,
    stats: renderStats
  };
  elView.innerHTML = (renderers[page] || renderHome)();
  updateSide();
}

function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text);
  }
  return new Promise(function (resolve, reject) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      if (ok) resolve(); else reject(new Error("copy failed"));
    } catch (err) {
      reject(err);
    }
  });
}

function readSelect(id, fallback) {
  const el = document.getElementById(id);
  return el ? el.value : fallback;
}

const actions = {
  "speak": function (el) {
    Audio.speak(el.dataset.text || "");
  },
  "open-word": function (el) {
    openWordModal(el.dataset.word);
  },
  "bookmark": function (el) {
    const word = el.dataset.word;
    if (!word) return;
    const on = Store.toggleBookmark(word.toLowerCase());
    toast(on ? "已加入生词本" : "已移出生词本", "success");
    if (ui.modalWord) openWordModal(ui.modalWord);
    else render();
  },
  "open-settings": function () {
    openSettings();
  },
  "theme-toggle": function () {
    Store.state.settings.theme = Store.state.settings.theme === "dark" ? "light" : "dark";
    Store.save();
    applyTheme();
  },
  "modal-close": function () {
    closeModal();
  },
  "save-settings": function () {
    saveSettings();
  },
  "preview-voice": function () {
    const ok = Audio.speak("Hello! Welcome to WhaleLearn.", {
      lang: readSelect("set-accent", Store.state.settings.accent),
      voiceURI: readSelect("set-voice", ""),
      rate: parseFloat(readSelect("set-rate", "0.95")) || 0.95
    });
    if (!ok) toast("这个浏览器不支持语音朗读", "error");
  },
  "checkin": function () {
    if (Store.isCheckedInToday()) {
      toast("今天已经打过卡啦");
      return;
    }
    Store.checkin();
    toast("打卡成功，今天也算努力过了", "success");
    render();
  },

  /* ---------- 背单词 ---------- */
  "vocab-tab": function (el) {
    ui.vocabTab = el.dataset.value;
    render();
  },
  "vocab-level": function (el) {
    ui.vocabLevel = el.dataset.value;
    ui.vocabLimit = 60;
    render();
  },
  "vocab-status": function (el) {
    ui.vocabStatus = el.dataset.value;
    ui.vocabLimit = 60;
    render();
  },
  "vocab-more": function () {
    ui.vocabLimit += 60;
    refreshVocabList();
  },

  "flash-start": function () {
    startFlash(readSelect("flash-level", "all"), parseInt(readSelect("flash-count", "10"), 10) || 10);
  },
  "flash-quit": function () {
    ui.flash = null;
    render();
  },
  "flash-reveal": function () {
    if (ui.flash && !ui.flash.done) {
      ui.flash.revealed = true;
      render();
    }
  },
  "flash-know": function () {
    flashAdvance(true);
  },
  "flash-unknown": function () {
    flashAdvance(false);
  },
  "flash-again": function () {
    startFlash(ui.flashSetup.level, ui.flashSetup.count);
  },

  "spell-start": function () {
    startSpell(readSelect("spell-level", "all"), parseInt(readSelect("spell-count", "10"), 10) || 10);
  },
  "spell-quit": function () {
    ui.spell = null;
    render();
  },
  "spell-hint": function () {
    const sp = ui.spell;
    if (!sp || sp.checked || sp.done) return;
    const word = WORD_MAP.get(sp.ids[sp.index]);
    const hint = document.getElementById("spell-hint");
    if (hint) hint.innerHTML = "提示：以 <strong>" + esc(word.w.slice(0, 2)) + "…</strong> 开头";
  },
  "spell-check": function () {
    spellCheck();
  },
  "spell-next": function () {
    spellNext();
  },
  "spell-again": function () {
    startSpell(ui.spellSetup.level, ui.spellSetup.count);
  },

  /* ---------- 听力 ---------- */
  "listen-start": function () {
    if (!Audio.supported) {
      toast("当前浏览器不支持语音朗读", "error");
      return;
    }
    startListening(readSelect("listen-mode", "meaning"), readSelect("listen-level", "all"), parseInt(readSelect("listen-count", "10"), 10) || 10);
  },
  "listen-again": function () {
    startListening(ui.listenSetup.mode, ui.listenSetup.level, ui.listenSetup.count);
  },
  "listen-quit": function () {
    ui.listen = null;
    Audio.stop();
    render();
  },
  "listen-play": function () {
    playListen(false);
  },
  "listen-play-slow": function () {
    playListen(true);
  },
  "listen-answer": function (el) {
    answerListening(parseInt(el.dataset.index, 10));
  },
  "listen-hint": function () {
    const l = ui.listen;
    if (!l || l.checked || l.done) return;
    const word = l.items[l.index].word;
    const hint = document.getElementById("listen-hint");
    if (hint) hint.innerHTML = "提示：以 <strong>" + esc(word.w.slice(0, 2)) + "…</strong> 开头（共 " + word.w.length + " 个字母）";
  },
  "listen-check": function () {
    checkDictation();
  },
  "listen-next": function () {
    nextListening();
  },

  /* ---------- 阅读 ---------- */
  "read-answer": function (el) {
    answerReading(parseInt(el.dataset.q, 10), parseInt(el.dataset.o, 10));
  },
  "read-zh": function () {
    ui.read.showZh = !ui.read.showZh;
    render();
  },
  "read-retry": function () {
    if (ui.read) {
      ui.read.answers = {};
      ui.read.recorded = false;
    }
    render();
  },

  /* ---------- 测验 ---------- */
  "quiz-start": function () {
    startQuiz(readSelect("quiz-level", "all"), parseInt(readSelect("quiz-count", "10"), 10) || 10, readSelect("quiz-type", "mixed"));
  },
  "quiz-again": function () {
    startQuiz(ui.quizSetup.level, ui.quizSetup.count, ui.quizSetup.type);
  },
  "quiz-quit": function () {
    ui.quiz = null;
    render();
  },
  "quiz-answer": function (el) {
    answerQuiz(parseInt(el.dataset.index, 10));
  },
  "quiz-next": function () {
    nextQuiz();
  },

  /* ---------- 写作 ---------- */
  "writing-tab": function (el) {
    ui.writingTab = el.dataset.value;
    render();
  },
  "writing-topic": function (el) {
    const p = WRITING.prompts.find(function (x) { return x.id === el.dataset.id; });
    if (!p) return;
    Store.state.writing.topicId = p.id;
    Store.state.writing.topicTitle = p.title;
    Store.save();
    render();
    const ta = document.getElementById("writing-editor");
    if (ta) ta.focus();
    toast("题目已切换，草稿保留");
  },
  "writing-clear": function () {
    if (!Store.state.writing.text) {
      toast("现在还没有内容");
      return;
    }
    if (!window.confirm("确定清空当前草稿吗？这一步无法撤销。")) return;
    Store.state.writing.text = "";
    Store.recordWriting(0);
    render();
    toast("草稿已清空");
  },
  "writing-copy": function () {
    const text = Store.state.writing.text || "";
    if (!text.trim()) {
      toast("还没有可以复制的内容");
      return;
    }
    copyText(text).then(function () {
      toast("已复制到剪贴板", "success");
    }).catch(function () {
      toast("复制失败，可以手动选中复制", "error");
    });
  },

  /* ---------- 数据 ---------- */
  "export": function () {
    exportData();
  },
  "import": function () {
    const input = document.getElementById("import-file");
    if (input) input.click();
  },
  "reset": function () {
    resetAllData();
  }
};

function handleClick(e) {
  const target = e.target;
  if (!target || !target.closest) return;
  const actionEl = target.closest("[data-action]");
  if (actionEl) {
    const fn = actions[actionEl.dataset.action];
    if (fn) {
      e.preventDefault();
      fn(actionEl, e);
    }
    return;
  }
  if (target === elModal) closeModal();
}

function handleInput(e) {
  const t = e.target;
  if (!t || !t.id) return;
  if (t.id === "vocab-search") {
    ui.vocabQuery = t.value;
    ui.vocabLimit = 60;
    refreshVocabList();
    return;
  }
  if (t.id === "writing-editor") {
    Store.state.writing.text = t.value;
    const words = countWords(t.value);
    const sentences = countSentences(t.value);
    const pill = document.getElementById("writing-pill");
    if (pill) pill.textContent = words + " 词";
    const count = document.getElementById("writing-count");
    if (count) count.textContent = words + " 词 · " + sentences + " 句 · 正在保存…";
    if (writingTimer) clearTimeout(writingTimer);
    writingTimer = setTimeout(function () {
      const currentText = Store.state.writing.text || "";
      Store.recordWriting(countWords(currentText));
      syncAchievements();
      const countEl = document.getElementById("writing-count");
      if (countEl) countEl.textContent = countWords(currentText) + " 词 · " + countSentences(currentText) + " 句 · 已自动保存";
    }, 400);
    return;
  }
  if (t.id === "spell-input" && ui.spell) {
    ui.spell.typed = t.value;
    return;
  }
  if (t.id === "listen-input" && ui.listen) {
    ui.listen.typed = t.value;
    return;
  }
  if (t.id === "set-rate") {
    const label = document.getElementById("set-rate-val");
    if (label) label.textContent = Number(t.value).toFixed(2);
  }
}

function handleChange(e) {
  const t = e.target;
  if (t && t.id === "import-file") {
    const file = t.files && t.files[0];
    if (file) importFile(file);
    t.value = "";
  }
}

function handleKeydown(e) {
  if (e.key === "Escape" && elModal && elModal.classList.contains("show")) {
    closeModal();
    return;
  }
  if (elModal && elModal.classList.contains("show")) return;

  const t = e.target;
  if (t && t.id === "spell-input" && e.key === "Enter") {
    e.preventDefault();
    spellCheck();
    return;
  }
  if (t && t.id === "listen-input" && e.key === "Enter") {
    e.preventDefault();
    checkDictation();
    return;
  }
  if (t && t.closest && t.closest("input, textarea, select, button, a, [contenteditable]")) return;

  const page = currentRoute.page;
  if (page === "vocab" && ui.vocabTab === "cards" && ui.flash && !ui.flash.done) {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      if (!ui.flash.revealed) {
        ui.flash.revealed = true;
        render();
      }
    } else if (e.key === "1" && ui.flash.revealed) {
      e.preventDefault();
      flashAdvance(true);
    } else if (e.key === "2" && ui.flash.revealed) {
      e.preventDefault();
      flashAdvance(false);
    }
    return;
  }
  if (page === "listening" && ui.listen && !ui.listen.done) {
    if (!ui.listen.checked) {
      const n = parseInt(e.key, 10);
      if (n >= 1 && n <= 4) {
        e.preventDefault();
        if (ui.listen.mode === "meaning") answerListening(n - 1);
        else if (n === 1) checkDictation();
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      nextListening();
    }
    return;
  }
  if (page === "quiz" && ui.quiz && !ui.quiz.done) {
    if (ui.quiz.chosen === null) {
      const n = parseInt(e.key, 10);
      if (n >= 1 && n <= 4) {
        e.preventDefault();
        answerQuiz(n - 1);
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      nextQuiz();
    }
    return;
  }
  if (page === "vocab" && ui.vocabTab === "spell" && ui.spell && !ui.spell.done && ui.spell.checked) {
    if (e.key === "Enter") {
      e.preventDefault();
      spellNext();
    }
  }
}

function init() {
  elView = document.getElementById("view");
  elModal = document.getElementById("modal");
  elToasts = document.getElementById("toasts");
  applyTheme();
  buildChrome();
  document.addEventListener("click", handleClick);
  document.addEventListener("input", handleInput);
  document.addEventListener("change", handleChange);
  document.addEventListener("keydown", handleKeydown);
  window.addEventListener("hashchange", function () {
    if (elModal && elModal.classList.contains("show")) closeModal();
    render();
    window.scrollTo(0, 0);
  });
  render();
  if ("serviceWorker" in navigator && (location.protocol === "http:" || location.protocol === "https:")) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./sw.js").catch(function () { /* 忽略注册失败 */ });
    });
  }
}

document.addEventListener("DOMContentLoaded", init);

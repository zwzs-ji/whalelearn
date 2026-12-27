/* =========================================================
 * 鲸学英语 WhaleLearn · 本地学习记录
 * 所有数据只存在当前浏览器的 localStorage 中，不上传任何服务器。
 * ========================================================= */

const Store = (function () {
  const KEY = "whalelearn_v1";

  function defaults() {
    return {
      version: 1,
      profile: { name: "", dailyGoal: 20 },
      settings: { theme: "light", accent: "en-US", voiceURI: "", rate: 0.95 },
      words: {},          // wordId -> { box, correct, wrong, lastSeen, lastDay, learnedAt }
      days: {},           // "YYYY-MM-DD" -> { words, correct, wrong, listen, listenCorrect, quiz, quizCorrect, quizTotal, read, writing }
      checkins: [],       // ["YYYY-MM-DD"]
      bookmarks: [],      // [wordId]
      wrongBook: {},      // wordId -> { count, lastAt }
      quizHistory: [],    // [{ score, total, level, at }]
      readings: {},       // passageId -> { done, best, total, last, at }
      writing: { topicId: "", topicTitle: "", text: "", words: 0, savedAt: 0 },
      achievements: {},   // id -> timestamp
      meta: { createdAt: Date.now() }
    };
  }

  function normalize(raw) {
    const base = defaults();
    if (!raw || typeof raw !== "object") return base;
    const s = Object.assign(base, raw);
    s.profile = Object.assign(defaults().profile, raw.profile || {});
    s.settings = Object.assign(defaults().settings, raw.settings || {});
    ["words", "days", "wrongBook", "readings", "achievements"].forEach(function (k) {
      if (!s[k] || typeof s[k] !== "object" || Array.isArray(s[k])) s[k] = {};
    });
    ["checkins", "bookmarks", "quizHistory"].forEach(function (k) {
      if (!Array.isArray(s[k])) s[k] = [];
    });
    if (!s.writing || typeof s.writing !== "object") s.writing = defaults().writing;
    s.writing = Object.assign(defaults().writing, s.writing);
    if (!s.meta || typeof s.meta !== "object") s.meta = { createdAt: Date.now() };
    return s;
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return defaults();
      return normalize(JSON.parse(raw));
    } catch (e) {
      return defaults();
    }
  }

  let state = load();

  function save() {
    try {
      state.meta = state.meta || {};
      state.meta.lastSaved = Date.now();
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) { /* 隐私模式或存储已满时静默忽略 */ }
  }

  function pad(n) { return String(n).padStart(2, "0"); }
  function iso(d) {
    d = d || new Date();
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }
  function today() { return iso(new Date()); }
  function addDays(dateStr, n) {
    const parts = dateStr.split("-").map(Number);
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    d.setDate(d.getDate() + n);
    return iso(d);
  }

  function emptyDay() {
    return { words: 0, correct: 0, wrong: 0, listen: 0, listenCorrect: 0, quiz: 0, quizCorrect: 0, quizTotal: 0, read: 0, writing: 0 };
  }
  function getDay(dateStr) {
    dateStr = dateStr || today();
    if (!state.days[dateStr]) state.days[dateStr] = emptyDay();
    return state.days[dateStr];
  }
  function hasActivity(d) {
    return !!d && ((d.words || 0) > 0 || (d.listen || 0) > 0 || (d.quiz || 0) > 0 || (d.read || 0) > 0 || (d.writing || 0) > 0 || (d.correct || 0) + (d.wrong || 0) > 0);
  }

  function ensureWord(id) {
    let rec = state.words[id];
    if (!rec) {
      rec = { box: 0, correct: 0, wrong: 0, lastSeen: 0, lastDay: "", learnedAt: 0 };
      state.words[id] = rec;
    }
    return rec;
  }

  function isBookmarked(id) {
    return state.bookmarks.indexOf(id) !== -1;
  }
  function addBookmark(id) {
    if (!isBookmarked(id)) {
      state.bookmarks.push(id);
      return true;
    }
    return false;
  }
  function toggleBookmark(id) {
    const i = state.bookmarks.indexOf(id);
    if (i >= 0) {
      state.bookmarks.splice(i, 1);
      save();
      return false;
    }
    state.bookmarks.push(id);
    save();
    return true;
  }

  /**
   * 记录一次单词判断。
   * known=true：卡片翻面后点“认识”；known=false：点“不认识”或测验/听写答错。
   * 盒子等级 0~5，5 视为已掌握。
   */
  function recordWord(id, known) {
    const rec = ensureWord(id);
    const day = getDay(today());
    if (known) {
      rec.box = Math.min(5, (rec.box || 0) + 1);
      rec.correct = (rec.correct || 0) + 1;
      day.correct = (day.correct || 0) + 1;
    } else {
      rec.box = Math.max(0, (rec.box || 0) - 1);
      rec.wrong = (rec.wrong || 0) + 1;
      day.wrong = (day.wrong || 0) + 1;
      const wb = state.wrongBook[id] || { count: 0, lastAt: 0 };
      wb.count += 1;
      wb.lastAt = Date.now();
      state.wrongBook[id] = wb;
      addBookmark(id);
    }
    if (rec.lastDay !== today()) {
      rec.lastDay = today();
      day.words = (day.words || 0) + 1;
    }
    rec.lastSeen = Date.now();
    if (!rec.learnedAt) rec.learnedAt = Date.now();
    save();
    return rec;
  }

  function recordListen(correct) {
    const day = getDay(today());
    day.listen = (day.listen || 0) + 1;
    if (correct) day.listenCorrect = (day.listenCorrect || 0) + 1;
    save();
  }

  function recordQuiz(score, total, level) {
    const day = getDay(today());
    day.quiz = (day.quiz || 0) + 1;
    day.quizTotal = (day.quizTotal || 0) + total;
    day.quizCorrect = (day.quizCorrect || 0) + score;
    state.quizHistory.push({ score: score, total: total, level: level || "all", at: Date.now() });
    if (state.quizHistory.length > 30) state.quizHistory = state.quizHistory.slice(-30);
    save();
  }

  function recordReading(id, score, total) {
    const day = getDay(today());
    const old = state.readings[id] || { done: false, best: 0, total: total, last: 0, at: 0 };
    const alreadyToday = !!old.at && iso(new Date(old.at)) === today();
    if (!alreadyToday) day.read = (day.read || 0) + 1;
    state.readings[id] = {
      done: true,
      best: Math.max(old.best || 0, score),
      total: total,
      last: score,
      at: Date.now()
    };
    save();
  }

  function recordWriting(words) {
    state.writing.words = words;
    state.writing.savedAt = Date.now();
    if (words >= 30) {
      const day = getDay(today());
      day.writing = 1;
    }
    save();
  }

  function checkin() {
    const t = today();
    if (state.checkins.indexOf(t) === -1) {
      state.checkins.push(t);
      save();
      return true;
    }
    return false;
  }
  function isCheckedInToday() {
    return state.checkins.indexOf(today()) !== -1;
  }

  function streak() {
    const active = {};
    Object.keys(state.days).forEach(function (d) {
      if (hasActivity(state.days[d])) active[d] = true;
    });
    state.checkins.forEach(function (d) { active[d] = true; });
    let cur = today();
    if (!active[cur]) cur = addDays(cur, -1);
    let n = 0;
    while (active[cur]) {
      n += 1;
      cur = addDays(cur, -1);
    }
    return n;
  }

  function sumDays(field) {
    return Object.keys(state.days).reduce(function (a, k) { return a + (state.days[k][field] || 0); }, 0);
  }

  function stats() {
    const recs = Object.keys(state.words).map(function (k) { return state.words[k]; });
    const total = recs.length;
    const mastered = recs.filter(function (r) { return (r.box || 0) >= 5; }).length;
    let correct = 0, wrong = 0;
    recs.forEach(function (r) { correct += r.correct || 0; wrong += r.wrong || 0; });
    const attempts = correct + wrong;
    return {
      total: total,
      mastered: mastered,
      learning: total - mastered,
      correct: correct,
      wrong: wrong,
      accuracy: attempts ? Math.round((correct / attempts) * 100) : 0,
      streak: streak(),
      checkinTotal: state.checkins.length,
      listenTotal: sumDays("listen"),
      listenCorrect: sumDays("listenCorrect"),
      quizCount: state.quizHistory.length,
      quizFull: state.quizHistory.some(function (q) { return q.score === q.total && q.total > 0; }),
      quizBest: state.quizHistory.reduce(function (a, q) { return Math.max(a, q.total ? Math.round((q.score / q.total) * 100) : 0); }, 0),
      readDone: Object.keys(state.readings).filter(function (k) { return state.readings[k].done; }).length,
      writingWords: (state.writing && state.writing.words) || 0,
      bookmarks: state.bookmarks.length,
      wrongCount: Object.keys(state.wrongBook).length
    };
  }

  function replace(newState) {
    state = normalize(newState);
    save();
  }

  function reset() {
    state = defaults();
    save();
  }

  return {
    get state() { return state; },
    save: save,
    today: today,
    iso: iso,
    addDays: addDays,
    getDay: getDay,
    hasActivity: hasActivity,
    ensureWord: ensureWord,
    isBookmarked: isBookmarked,
    addBookmark: addBookmark,
    toggleBookmark: toggleBookmark,
    recordWord: recordWord,
    recordListen: recordListen,
    recordQuiz: recordQuiz,
    recordReading: recordReading,
    recordWriting: recordWriting,
    checkin: checkin,
    isCheckedInToday: isCheckedInToday,
    streak: streak,
    stats: stats,
    replace: replace,
    reset: reset,
    defaultState: defaults
  };
})();

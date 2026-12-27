/* =========================================================
 * 鲸学英语 WhaleLearn · 浏览器语音朗读
 * 使用 Web Speech API，离线可用性取决于系统已安装的语音。
 * ========================================================= */

const Audio = (function () {
  const synth = (typeof window !== "undefined" && window.speechSynthesis) || null;
  const supported = !!synth && typeof SpeechSynthesisUtterance !== "undefined";
  let voices = [];

  function refreshVoices() {
    if (!supported) return;
    try {
      const all = synth.getVoices() || [];
      voices = all.filter(function (v) { return /^en([-_]|$)/i.test(v.lang || ""); });
    } catch (e) {
      voices = [];
    }
  }

  function pickVoice(accent, voiceURI) {
    if (voiceURI) {
      const byUri = voices.find(function (v) { return v.voiceURI === voiceURI; });
      if (byUri) return byUri;
    }
    const exact = voices.find(function (v) { return v.lang && v.lang.replace("_", "-").toLowerCase() === accent.toLowerCase(); });
    if (exact) return exact;
    const prefix = accent.slice(0, 2).toLowerCase();
    return voices.find(function (v) { return v.lang && v.lang.toLowerCase().indexOf(prefix) === 0; }) || voices[0] || null;
  }

  function speak(text, opts) {
    if (!supported || !text) return false;
    opts = opts || {};
    try {
      synth.cancel();
      const u = new SpeechSynthesisUtterance(String(text));
      const settings = (typeof Store !== "undefined" && Store.state && Store.state.settings) || {};
      const accent = opts.lang || settings.accent || "en-US";
      u.lang = accent;
      u.rate = opts.rate || settings.rate || 0.95;
      u.pitch = 1;
      const v = pickVoice(accent, opts.voiceURI != null ? opts.voiceURI : settings.voiceURI);
      if (v) {
        u.voice = v;
        u.lang = v.lang;
      }
      synth.speak(u);
      return true;
    } catch (e) {
      return false;
    }
  }

  function stop() {
    if (supported) {
      try { synth.cancel(); } catch (e) { /* ignore */ }
    }
  }

  if (supported) {
    refreshVoices();
    if (typeof synth.addEventListener === "function") {
      synth.addEventListener("voiceschanged", refreshVoices);
    } else {
      synth.onvoiceschanged = refreshVoices;
    }
    /* 某些浏览器需要延迟一下才能拿到声音列表 */
    setTimeout(refreshVoices, 300);
  }

  return {
    get supported() { return supported; },
    speak: speak,
    stop: stop,
    refreshVoices: refreshVoices,
    getVoices: function () { return voices.slice(); }
  };
})();

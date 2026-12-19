/* Milo và Cola — giọng đọc (speech.js)
 * Giọng đọc là điểm yếu lớn nhất của mọi app kiểu này, vì app không mang theo
 * giọng nào cả: nó mượn giọng của máy. Việc file này làm được là chọn giọng
 * tiếng Anh tốt nhất máy có, chờ danh sách giọng tải xong thay vì đọc bằng
 * giọng mặc định, cho phụ huynh nghe thử và đổi, và nói thẳng khi máy không
 * có giọng tiếng Anh thay vì im lặng khó hiểu.
 */
(function (root) {
  'use strict';

  var listeners = [];
  var voices = [];
  var ready = false;
  var chosen = null;
  var settings = { voiceURI: null, rate: 0.85 };

  function synth() { return (typeof window !== 'undefined' && window.speechSynthesis) || null; }

  // Chấm điểm giọng: ưu tiên giọng tự nhiên, giữ một giọng Anh nhất quán.
  // en-US và en-GB đều tốt; điều không tốt là đổi giọng giữa các từ.
  function scoreVoice(v) {
    var name = String(v.name || '').toLowerCase();
    var lang = String(v.lang || '').toLowerCase().replace('_', '-');
    if (lang.indexOf('en') !== 0) return -1000;
    var s = 0;
    if (lang === 'en-us') s += 30; else if (lang === 'en-gb') s += 28;
    else if (lang.indexOf('en-') === 0) s += 12; else s += 6;
    if (/natural|neural|premium|enhanced|wavenet|studio/.test(name)) s += 40;
    if (/google/.test(name)) s += 22;
    if (/samantha|ava|allison|susan|serena|daniel|karen|moira|tessa|fiona|veena/.test(name)) s += 18;
    if (/aria|jenny|guy|michelle|ana|christopher|eric|sonia|ryan|libby/.test(name)) s += 20;
    if (/zira|david|hazel|george|mark/.test(name)) s += 6;
    if (/espeak|festival|flite|pico|robot|compact|eloquence|novelty|whisper|bad news|cellos|organ|trinoids|zarvox|boing|bubbles|jester|superstar|wobble/.test(name)) s -= 60;
    if (v.localService) s += 4;          // giọng trên máy thì offline vẫn đọc được
    if (v.default) s += 2;
    return s;
  }

  function englishVoices() {
    return voices.filter(function (v) { return scoreVoice(v) > -1000; })
      .sort(function (a, b) { return scoreVoice(b) - scoreVoice(a); });
  }
  function pick() {
    var en = englishVoices();
    if (!en.length) { chosen = null; return null; }
    if (settings.voiceURI) {
      var wanted = en.filter(function (v) { return v.voiceURI === settings.voiceURI; })[0];
      if (wanted) { chosen = wanted; return chosen; }
    }
    chosen = en[0];
    return chosen;
  }
  function refresh() {
    var s = synth();
    voices = s ? (s.getVoices() || []) : [];
    if (voices.length) ready = true;
    pick();
    listeners.forEach(function (fn) { try { fn(status()); } catch (e) { /* người nghe lỗi không được làm hỏng giọng đọc */ } });
  }
  function init(opts) {
    if (opts) { settings.voiceURI = opts.voiceURI || null; if (opts.rate) settings.rate = opts.rate; }
    var s = synth();
    if (!s) { ready = true; return status(); }
    refresh();
    if (s.addEventListener) s.addEventListener('voiceschanged', refresh);
    else s.onvoiceschanged = refresh;
    // Một số trình duyệt không bắn voiceschanged mà chỉ lặng lẽ có giọng sau
    // vài trăm mili giây. Hỏi lại mấy lần rồi thôi.
    [150, 500, 1200, 2500].forEach(function (ms) {
      setTimeout(function () { if (!voices.length) refresh(); else ready = true; }, ms);
    });
    setTimeout(function () { ready = true; refresh(); }, 3000);
    return status();
  }
  function status() {
    return {
      supported: !!synth(),
      ready: ready,
      hasEnglish: !!chosen,
      voice: chosen ? { name: chosen.name, lang: chosen.lang, voiceURI: chosen.voiceURI, local: !!chosen.localService } : null,
      voices: englishVoices().map(function (v) {
        return { name: v.name, lang: v.lang, voiceURI: v.voiceURI, local: !!v.localService };
      }),
      totalVoices: voices.length,
      rate: settings.rate
    };
  }
  function onChange(fn) { listeners.push(fn); }
  function configure(opts) {
    if (opts.voiceURI !== undefined) settings.voiceURI = opts.voiceURI;
    if (opts.rate) settings.rate = Math.min(1.05, Math.max(0.6, opts.rate));
    pick();
    return status();
  }

  /* Đọc một đoạn. `slow` cho từ đơn: một từ đứng một mình cần chậm hơn câu,
   * vì bé không có ngữ cảnh nào để bám vào. Trả về Promise giải quyết khi đọc
   * xong (hoặc khi hết giờ chờ, vì có trình duyệt không bao giờ bắn onend). */
  function speak(text, opts) {
    opts = opts || {};
    var s = synth();
    if (!s || !chosen || !text) return Promise.resolve(false);
    if (opts.interrupt !== false) s.cancel();
    return new Promise(function (resolve) {
      var done = false;
      function finish(ok) { if (!done) { done = true; resolve(ok); } }
      var u = new SpeechSynthesisUtterance(String(text));
      u.voice = chosen;
      u.lang = chosen.lang || 'en-US';
      u.rate = Math.min(1.1, Math.max(0.5, (opts.rate || settings.rate) * (opts.slow ? 0.88 : 1)));
      u.pitch = 1.02;
      u.volume = 1;
      u.onend = function () { finish(true); };
      u.onerror = function () { finish(false); };
      // Chrome đôi khi đứng im với câu dài; truyện được cắt theo câu ở nơi gọi.
      setTimeout(function () { finish(true); }, Math.max(2500, String(text).length * 160));
      try { s.speak(u); } catch (e) { finish(false); }
    });
  }
  function speakSentences(text, opts) {
    var parts = String(text || '').match(/[^.!?]+[.!?]*/g) || [];
    var chain = Promise.resolve(true);
    var cancelled = { value: false };
    parts.map(function (p) { return p.trim(); }).filter(Boolean).forEach(function (p, i) {
      chain = chain.then(function () {
        if (cancelled.value) return false;
        return speak(p, Object.assign({}, opts, { interrupt: i === 0 }));
      });
    });
    chain.cancel = function () { cancelled.value = true; stop(); };
    return chain;
  }
  function stop() { var s = synth(); if (s) s.cancel(); }
  function testVoice(voiceURI) {
    var s = synth();
    if (!s) return Promise.resolve(false);
    var v = englishVoices().filter(function (x) { return x.voiceURI === voiceURI; })[0] || chosen;
    if (!v) return Promise.resolve(false);
    var before = chosen; chosen = v;
    return speak('Hello! Find the book. Book.', { slow: false }).then(function (ok) { chosen = before || v; return ok; });
  }

  // Hướng dẫn cài giọng tiếng Anh, viết cho phụ huynh chứ không cho bé.
  function installHelp() {
    var ua = (typeof navigator !== 'undefined' && navigator.userAgent) || '';
    if (/iPad|iPhone|iPod/.test(ua)) return 'Trên iPhone/iPad: Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → Tiếng Anh, rồi tải một giọng (giọng có chữ "Nâng cao" hoặc "Premium" nghe tự nhiên nhất). Tải xong, đóng và mở lại app.';
    if (/Android/.test(ua)) return 'Trên Android: Cài đặt → Quản lý chung (hoặc Hệ thống) → Ngôn ngữ và nhập liệu → Chuyển văn bản thành giọng nói → Dịch vụ giọng nói của Google → Cài đặt dữ liệu giọng nói → English (United States). Nên tải cả gói dùng ngoại tuyến để không có mạng app vẫn đọc được.';
    if (/Macintosh/.test(ua)) return 'Trên Mac: Cài đặt hệ thống → Trợ năng → Nội dung được đọc → Giọng nói hệ thống → Quản lý giọng nói, rồi tải một giọng tiếng Anh nâng cao như Samantha hoặc Ava.';
    if (/Windows/.test(ua)) return 'Trên Windows: Settings → Time & language → Speech → Manage voices → Add voices, chọn English (United States). Giọng có chữ "Natural" nghe hay hơn hẳn giọng thường.';
    return 'Máy này chưa có giọng tiếng Anh. Hãy vào cài đặt hệ thống, mục giọng nói hoặc chuyển văn bản thành giọng nói, và tải English (United States) hoặc English (United Kingdom), rồi mở lại app.';
  }

  root.KidsSpeech = {
    init: init, status: status, onChange: onChange, configure: configure,
    speak: speak, speakSentences: speakSentences, stop: stop, testVoice: testVoice,
    installHelp: installHelp, _scoreVoice: scoreVoice
  };
})(typeof self !== 'undefined' ? self : this);

/* Milo và Cola — lõi học tập (core.js)
 * Chạy được cả trong trình duyệt (window.KidsCore) lẫn Node (module.exports)
 * để kiểm thử lịch ôn, bậc thang nghe và buổi học mà không cần giao diện.
 *
 * Ba nguyên tắc xuyên suốt file này:
 *  1. Lịch ôn phục vụ trí nhớ của trẻ, không phục vụ điểm số. Một lần đúng
 *     chưa đủ để giãn lịch; từ phải được nhớ lại đúng ngay lần đầu trong
 *     những ngày khác nhau thì khoảng ôn mới dài ra.
 *  2. Sai không bao giờ bị trừ gì cả. Hệ quả duy nhất của một lần sai là từ đó
 *     được gặp lại sớm hơn và nghe ở bậc dễ hơn nếu bé chật vật thật sự.
 *  3. Chơi tự do và thử thách tốc độ không ghi vào lịch ôn như một lần kiểm
 *     tra thật, trừ khi nơi gọi cố ý truyền { counts: true }.
 */
(function (root, factory) {
  'use strict';
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.KidsCore = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var VERSION = 1;
  // Khoảng ôn (ngày). Cố ý đơn giản hơn SM-2 rất nhiều: trẻ con học theo buổi
  // ngắn cùng bố mẹ, có ngày nghỉ, có ngày mệt — một thang cố định, dễ giải
  // thích và khó hỏng tốt hơn một công thức tinh vi mà không ai kiểm chứng được.
  var INTERVALS = [1, 2, 4, 7, 14, 30, 60];
  // Bé nhỏ gặp lại dày hơn hẳn: trí nhớ bốn tuổi không giữ một từ qua một
  // tháng không gặp, và ít từ cùng lúc thì mỗi từ được gặp tử tế hơn.
  var INTERVALS_LITTLE = [1, 2, 3, 5, 7, 14, 21];
  var TEST_TYPES = ['listen', 'picture', 'spell', 'phonics'];
  var ALL_TYPES = ['intro', 'listen', 'picture', 'spell', 'phonics', 'speak', 'memory', 'move'];

  // Hai bé là Siro và Bul; Milo và Cola là hai chú gấu bạn đồng hành, mỗi bé
  // một bạn. Milo lớn và điềm đạm hơn nên đi với Siro, Cola nhỏ, tròn và
  // nghịch hơn nên đi với Bul. Tuổi sửa được trong phần phụ huynh, và sửa
  // tuổi là cả app đổi theo ngay, vì trẻ lớn nhanh hơn phần mềm.
  var KIDS = [
    { id: 'siro', name: 'Siro', short: 'Siro', bear: 'Milo', mascot: 'milo', color: '#0e7c7b', defaultAge: 7 },
    { id: 'bul', name: 'Bul', short: 'Bul', bear: 'Cola', mascot: 'cola', color: '#e2672a', defaultAge: 4 }
  ];

  /* Vận động: bé bốn tuổi học bằng cả người, không chỉ bằng tai. Những lượt
   * này không kiểm tra gì cả, chúng cho bé đứng dậy, bắt chước âm thanh và
   * gắn một từ tiếng Anh với một hành động thật. */
  var MOVES = [
    { id: 'jump', en: 'Jump!', vi: 'Nhảy lên nào!', emoji: '🦘', count: 3 },
    { id: 'clap', en: 'Clap!', vi: 'Vỗ tay nào!', emoji: '👏', count: 4 },
    { id: 'stomp', en: 'Stomp!', vi: 'Dậm chân nào!', emoji: '🦶', count: 3 },
    { id: 'spin', en: 'Spin!', vi: 'Xoay một vòng!', emoji: '🌀', count: 1 },
    { id: 'wave', en: 'Wave hello!', vi: 'Vẫy tay chào!', emoji: '👋', count: 2 },
    { id: 'nod', en: 'Nod your head!', vi: 'Gật đầu nào!', emoji: '🐻', count: 3 },
    { id: 'stretch', en: 'Stretch up tall!', vi: 'Vươn thật cao!', emoji: '🌳', count: 1 },
    { id: 'roar', en: 'Roar like a bear!', vi: 'Gầm như gấu nào!', emoji: '🐻‍❄️', count: 1 },
    { id: 'tiptoe', en: 'Walk on your tiptoes!', vi: 'Đi nhón chân nào!', emoji: '🐾', count: 1 },
    { id: 'hug', en: 'Hug yourself!', vi: 'Ôm mình một cái!', emoji: '🤗', count: 1 }
  ];

  /* ---------- bốn tuổi và bảy tuổi là hai app khác nhau ----------
   * Mọi khác biệt đi qua đúng một hàm này, để không có chuyện màn hình này
   * nhớ bé còn nhỏ mà màn hình kia thì quên.
   */
  function kidConfig(profile) {
    var set = (profile && profile.settings) || {};
    var age = Math.min(10, Math.max(3, Number(set.age) || 7));
    var little = age <= 5;
    var shift = set.difficulty === 'harder' ? 1 : set.difficulty === 'easier' ? -1 : 0;
    if (little) return {
      age: age, little: true, mode: 'little',
      intervals: INTERVALS_LITTLE,
      maxDifficulty: Math.max(1, 1 + shift),       // từ mức 1 là đủ cho bé nhỏ; từ trừu tượng để sau
      maxListenLevel: shift > 0 ? 3 : 2,           // câu đố để dành cho bé lớn
      startOptions: 2, maxOptions: 3,
      types: ['listen'],                            // chưa đọc chữ: không đánh vần, không chọn chữ
      canRead: false, clock: false, scores: false, speedGame: false,
      memoryPairs: 3, memoryText: false, moves: 2, speakItems: 1,
      shapes: { 5: { maxReviews: 4, maxNew: 2 }, 8: { maxReviews: 6, maxNew: 2 }, 10: { maxReviews: 8, maxNew: 3 } }
    };
    return {
      age: age, little: false, mode: 'big',
      intervals: INTERVALS,
      maxDifficulty: Math.max(2, 3 + shift),
      maxListenLevel: 3,
      startOptions: 3, maxOptions: 4,
      types: ['listen', 'picture', 'spell', 'phonics'],
      canRead: true, clock: false, scores: true, speedGame: true,
      memoryPairs: 4, memoryText: true, moves: 1, speakItems: 2,
      shapes: { 5: { maxReviews: 7, maxNew: 3 }, 8: { maxReviews: 11, maxNew: 4 }, 10: { maxReviews: 14, maxNew: 5 } }
    };
  }
  // Nội dung có hợp tuổi không. Ưu tiên nhãn minAge của dữ liệu nếu có, sau đó
  // mới tới difficulty.
  function fitsAge(word, cfg, topic) {
    if (!word) return false;
    // Dữ liệu đánh dấu chủ đề chỉ cho bé lớn (Thời gian) thay vì gắn tuổi cho
    // từng từ: một nguồn sự thật thì không lệch nhau được.
    if (cfg.little && topic && topic.olderOnly) return false;
    if (word.minAge !== undefined && word.minAge !== null) return Number(word.minAge) <= cfg.age;
    return (Number(word.difficulty) || 1) <= cfg.maxDifficulty;
  }

  /* ---------- ngày tháng (theo ngày lịch địa phương, không theo UTC) ---------- */
  function dayKey(date) {
    var d = date instanceof Date ? date : new Date();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var dd = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + dd;
  }
  function addDays(day, n) {
    var p = day.split('-').map(Number);
    var d = new Date(p[0], p[1] - 1, p[2] + n);
    return dayKey(d);
  }
  function daysBetween(a, b) { // b - a, theo ngày
    var pa = a.split('-').map(Number), pb = b.split('-').map(Number);
    return Math.round((Date.UTC(pb[0], pb[1] - 1, pb[2]) - Date.UTC(pa[0], pa[1] - 1, pa[2])) / 86400000);
  }
  function isDay(s) { return typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s); }

  /* ---------- trạng thái ---------- */
  function newWordState(day) {
    return {
      introduced: day || null,
      seen: 0,            // mọi lần gặp, kể cả xem thẻ và nghe truyện
      tests: 0,           // lần được kiểm tra thật (có chọn đáp án)
      firstTry: 0,        // đúng ngay lần đầu, không gợi ý
      corrected: 0,       // sai rồi tự sửa được
      missed: 0,          // phải xem đáp án
      hints: 0,           // lần mở gợi ý (không phạt, chỉ ghi nhận)
      step: 0,            // vị trí trong INTERVALS
      due: day || null,   // ngày ôn tới
      lastDay: null,
      lastType: null,
      typeCounts: {},
      confusions: {},     // wordId -> số lần chọn nhầm sang từ đó
      growthStreak: 0,    // số ngày đúng ngay lần đầu liên tiếp, tính để giãn lịch
      lastCreditDay: null,
      lastStruggleDay: null,
      level: 1,           // bậc nghe hiện tại: 1 từ đơn, 2 câu ngắn, 3 câu đố
      levelStreak: 0,     // số ngày nghe đúng ngay lần đầu liên tiếp ở bậc này
      levelStruggle: 0,   // số lần chật vật liên tiếp ở bậc này
      lastLevelCreditDay: null
    };
  }

  function newProfile(kid) {
    return {
      id: kid.id, name: kid.name,
      words: {},
      stars: 0,
      reviewStars: 0,     // sao kiếm được nhờ ôn lại từ cũ, tách khỏi tổng sao
      stickers: [],       // {id, day, reason}
      streak: { count: 0, lastDay: null, best: 0 },
      sessions: [],       // {day, seconds, items, reviews, newWords, firstTry, corrected, completed}
      freeSeconds: 0,
      settings: {
        age: kid.defaultAge || 7,
        difficulty: 'auto',      // 'auto' | 'easier' | 'harder'
        sessionMinutes: (kid.defaultAge || 7) <= 5 ? 5 : 8,
        listening: 'auto',       // 'auto' | 1 | 2 | 3
        weeklyGoal: 4,           // chỉ bé lớn nhìn thấy mục tiêu tuần
        sound: true,
        motion: true
      }
    };
  }

  function newState() {
    var profiles = {};
    KIDS.forEach(function (k) { profiles[k.id] = newProfile(k); });
    return {
      version: VERSION,
      profiles: profiles,
      device: { voiceURI: null, rate: 0.85, lastKid: null }
    };
  }

  // Sửa chữa nhẹ nhàng dữ liệu đọc từ localStorage hoặc file nhập vào: thiếu
  // trường thì bù mặc định, không bao giờ ném lỗi làm app trắng màn hình.
  function normalizeState(raw) {
    var base = newState();
    if (!raw || typeof raw !== 'object') return base;
    if (raw.device && typeof raw.device === 'object') {
      base.device.voiceURI = typeof raw.device.voiceURI === 'string' ? raw.device.voiceURI : null;
      var r = Number(raw.device.rate);
      base.device.rate = isFinite(r) ? Math.min(1.05, Math.max(0.6, r)) : 0.85;
      base.device.lastKid = base.profiles[raw.device.lastKid] ? raw.device.lastKid : null;
    }
    KIDS.forEach(function (k) {
      var src = raw.profiles && raw.profiles[k.id];
      if (!src || typeof src !== 'object') return;
      var p = base.profiles[k.id];
      ['stars', 'reviewStars', 'freeSeconds'].forEach(function (f) {
        var n = Number(src[f]); if (isFinite(n) && n >= 0) p[f] = n;
      });
      if (Array.isArray(src.stickers)) p.stickers = src.stickers.filter(function (s) { return s && s.id; });
      if (Array.isArray(src.sessions)) p.sessions = src.sessions.filter(function (s) { return s && isDay(s.day); }).slice(-400);
      if (src.streak && typeof src.streak === 'object') {
        p.streak.count = Math.max(0, Number(src.streak.count) || 0);
        p.streak.best = Math.max(p.streak.count, Number(src.streak.best) || 0);
        p.streak.lastDay = isDay(src.streak.lastDay) ? src.streak.lastDay : null;
      }
      if (src.settings && typeof src.settings === 'object') {
        var s = src.settings;
        if ([5, 8, 10].indexOf(s.sessionMinutes) >= 0) p.settings.sessionMinutes = s.sessionMinutes;
        var age = Number(s.age); if (isFinite(age) && age >= 3 && age <= 10) p.settings.age = Math.round(age);
        if (['auto', 'easier', 'harder'].indexOf(s.difficulty) >= 0) p.settings.difficulty = s.difficulty;
        var wg = Number(s.weeklyGoal); if (isFinite(wg) && wg >= 1 && wg <= 7) p.settings.weeklyGoal = Math.round(wg);
        if (s.listening === 'auto' || [1, 2, 3].indexOf(s.listening) >= 0) p.settings.listening = s.listening;
        p.settings.sound = s.sound !== false;
        p.settings.motion = s.motion !== false;
      }
      if (src.words && typeof src.words === 'object') {
        Object.keys(src.words).forEach(function (id) {
          var w = src.words[id];
          if (!w || typeof w !== 'object') return;
          var fresh = newWordState(isDay(w.introduced) ? w.introduced : null);
          Object.keys(fresh).forEach(function (f) {
            if (w[f] === undefined || w[f] === null) return;
            if (typeof fresh[f] === 'number') { var n = Number(w[f]); if (isFinite(n) && n >= 0) fresh[f] = n; }
            else if (typeof fresh[f] === 'object' && typeof w[f] === 'object') fresh[f] = w[f];
            else fresh[f] = w[f];
          });
          fresh.step = Math.min(INTERVALS.length - 1, Math.max(0, Math.round(fresh.step)));
          fresh.level = Math.min(3, Math.max(1, Math.round(fresh.level)));
          if (!isDay(fresh.due)) fresh.due = fresh.introduced;
          p.words[id] = fresh;
        });
      }
    });
    return base;
  }

  /* ---------- truy cập dữ liệu ---------- */
  function indexData(data) {
    var words = [], byId = {}, topicOf = {};
    (data && data.topics || []).forEach(function (t) {
      (t.words || []).forEach(function (w) {
        if (!w || !w.id || byId[w.id]) return;
        words.push(w); byId[w.id] = w; topicOf[w.id] = t;
      });
    });
    return { topics: (data && data.topics) || [], words: words, byId: byId, topicOf: topicOf };
  }
  function display(w) { return (w && (w.display || w.en)) || ''; }
  function sayText(w) { return (w && (w.say || w.display || w.en)) || ''; }
  function letters(w) { return display(w).toLowerCase().replace(/[^a-z]/g, ''); }

  function wordState(profile, id, day) {
    if (!profile.words[id]) profile.words[id] = newWordState(day || null);
    return profile.words[id];
  }
  function intervalOf(ws, profile) {
    var list = profile ? kidConfig(profile).intervals : INTERVALS;
    return list[Math.min(list.length - 1, Math.max(0, ws.step))];
  }
  function isSure(ws) { return !!ws && ws.step >= 3 && ws.firstTry >= 3; }        // khoảng ôn đã tới 7 ngày trở lên
  function isLearning(ws) { return !!ws && !!ws.introduced && !isSure(ws); }

  /* ---------- bậc thang nghe ----------
   * Bậc 1: chỉ một từ, đọc chậm, 2–3 hình khác hẳn nhau.
   * Bậc 2: câu ngắn kiểu "Find the book.", hình cùng chủ đề.
   * Bậc 3: câu đố của app cũ, hình gần nhau và hay nhầm với nhau.
   * Lên bậc cần nghe đúng ngay lần đầu trong hai ngày khác nhau. Xuống bậc khi
   * bé phải xem đáp án, hoặc sai-rồi-sửa hai lần liên tiếp. Một lần lỡ tay
   * không làm bé tụt bậc, và nghe lại bao nhiêu lần cũng không tính là gì cả.
   */
  function listeningLevel(profile, ws) {
    var cfg = kidConfig(profile);
    var forced = profile.settings && profile.settings.listening;
    // Phụ huynh luôn ghi đè được, kể cả khi app nghĩ khác.
    if (forced === 1 || forced === 2 || forced === 3) return forced;
    return Math.min(cfg.maxListenLevel, ws ? Math.min(3, Math.max(1, ws.level)) : 1);
  }
  function listeningPrompt(word, level) {
    if (level === 3 && word.riddle) return { text: word.riddle, kind: 'riddle' };
    if (level === 2 && word.find) return { text: word.find, kind: 'find' };
    if (level === 3 && word.find) return { text: word.find, kind: 'find' };
    return { text: sayText(word), kind: 'word' };
  }

  /* ---------- ghi kết quả một lần gặp từ ----------
   * outcome: 'first' | 'corrected' | 'missed' | 'exposure'
   * hintUsed: bé đã mở gợi ý trong lần này (chỉ đổi cách tính lịch, không phạt)
   * counts:  false cho thử thách tốc độ và chơi tự do không kiểm tra
   */
  function record(profile, wordId, opts) {
    opts = opts || {};
    var day = opts.day || dayKey();
    var type = opts.type || 'listen';
    var outcome = opts.outcome || 'exposure';
    var ws = wordState(profile, wordId, day);
    if (!ws.introduced) { ws.introduced = day; if (!ws.due) ws.due = day; }
    ws.seen += 1;
    ws.lastDay = day;
    ws.lastType = type;
    ws.typeCounts[type] = (ws.typeCounts[type] || 0) + 1;
    (opts.confusedWith || []).forEach(function (id) {
      if (id && id !== wordId) ws.confusions[id] = (ws.confusions[id] || 0) + 1;
    });
    if (opts.hintUsed) ws.hints += 1;

    if (outcome === 'exposure' || opts.counts === false) return ws;
    ws.tests += 1;

    // Đúng ngay lần đầu nhưng đã mở gợi ý thì chưa phải tự nhớ. App vẫn khen
    // như thường; chỉ lịch ôn là không giãn ra.
    var selfRemembered = outcome === 'first' && !opts.hintUsed;

    if (outcome === 'first') ws.firstTry += 1;
    else if (outcome === 'corrected') ws.corrected += 1;
    else if (outcome === 'missed') ws.missed += 1;

    /* Lịch ôn */
    if (selfRemembered) {
      // Chỉ một lần được tính công trong một ngày, và ngày nào bé đã chật vật
      // với từ này thì lần đúng sau đó trong cùng buổi không xoá được điều ấy.
      // Nhờ vậy việc lặp lại trong buổi giúp bé nhớ, chứ không thổi phồng lịch.
      if (ws.lastCreditDay !== day && ws.lastStruggleDay !== day) {
        ws.lastCreditDay = day;
        ws.growthStreak += 1;
        if (ws.growthStreak >= 2) {
          ws.step = Math.min(INTERVALS.length - 1, ws.step + 1);
          ws.growthStreak = 0;
        }
        ws.due = addDays(day, intervalOf(ws, profile));
      }
    } else if (outcome === 'first') {           // đúng nhưng có gợi ý
      ws.growthStreak = 0;
      ws.lastStruggleDay = day;
      ws.step = Math.max(0, ws.step - 1);
      ws.due = addDays(day, 1);
    } else if (outcome === 'corrected') {
      ws.growthStreak = 0;
      ws.lastStruggleDay = day;
      ws.step = Math.max(0, ws.step - 1);
      ws.due = addDays(day, 1);
    } else {                                      // missed: phải xem đáp án
      ws.growthStreak = 0;
      ws.lastStruggleDay = day;
      ws.step = Math.max(0, ws.step - 2);
      ws.due = addDays(day, 1);
    }

    /* Bậc nghe — chỉ bài nghe mới đổi bậc nghe */
    if (type === 'listen') {
      if (selfRemembered) {
        ws.levelStruggle = 0;
        if (ws.lastLevelCreditDay !== day && ws.lastStruggleDay !== day) {
          ws.lastLevelCreditDay = day;
          ws.levelStreak += 1;
          if (ws.levelStreak >= 2 && ws.level < 3) { ws.level += 1; ws.levelStreak = 0; }
          else if (ws.level >= 3) ws.levelStreak = 0;
        }
      } else if (outcome === 'first') {         // cần gợi ý: đứng yên, không tụt
        ws.levelStreak = 0;
      } else if (outcome === 'corrected') {
        ws.levelStreak = 0;
        ws.levelStruggle += 1;
        if (ws.levelStruggle >= 2) { ws.level = Math.max(1, ws.level - 1); ws.levelStruggle = 0; }
      } else {                                    // không tìm ra: xuống bậc ngay cho đỡ nản
        ws.levelStreak = 0; ws.levelStruggle = 0;
        ws.level = Math.max(1, ws.level - 1);
      }
    }
    return ws;
  }

  /* ---------- chọn hình nhiễu ----------
   * Emoji của các lựa chọn không bao giờ trùng nhau, kể cả khi dữ liệu có hai
   * từ dùng chung một emoji. Bậc 1 lấy hình ở chủ đề khác hẳn; bậc 3 cố tình
   * lấy hình gần nhau, gồm cả từ bé từng chọn nhầm.
   */
  function shuffle(arr, rng) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor((rng || Math.random)() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function emojiKey(e) { return String(e || '').replace(/[\uFE0F\u200D]/g, ''); }

  function pickOptions(idx, word, opts) {
    opts = opts || {};
    var rng = opts.rng || Math.random;
    var level = opts.level || 1;
    var ws = opts.ws || null;
    var topic = idx.topicOf[word.id];
    var cfg = opts.cfg || null;
    var total = opts.total;
    if (!total) {
      if (cfg && cfg.little) {
        // Bé nhỏ bắt đầu với hai hình khác hẳn nhau, quen rồi mới lên ba.
        total = (opts.brandNew || !ws || ws.tests < 2) ? cfg.startOptions : cfg.maxOptions;
      } else {
        total = level === 1 ? 3 : 4;
        if (opts.brandNew && level === 1) total = 3;
      }
    }
    if (cfg) total = Math.min(total, cfg.maxOptions);
    var need = Math.max(1, total - 1);

    var usedEmoji = {}, usedText = {};
    usedEmoji[emojiKey(word.emoji)] = true;
    usedText[display(word).toLowerCase()] = true;
    function ok(w) {
      return w.id !== word.id && !usedEmoji[emojiKey(w.emoji)] &&
        !usedText[display(w).toLowerCase()] && !!w.emoji;
    }
    function take(pool, out) {
      for (var i = 0; i < pool.length && out.length < need; i++) {
        if (!ok(pool[i])) continue;
        out.push(pool[i]);
        usedEmoji[emojiKey(pool[i].emoji)] = true;
        usedText[display(pool[i]).toLowerCase()] = true;
      }
      return out;
    }

    var poolOk = function (w) { return !cfg || fitsAge(w, cfg, idx.topicOf[w.id]); };
    var sameTopic = (topic ? topic.words : []).filter(function (w) { return w.id !== word.id && poolOk(w); });
    var otherTopics = idx.words.filter(function (w) { return (!topic || idx.topicOf[w.id] !== topic) && poolOk(w); });
    if (sameTopic.length + otherTopics.length < need) {   // dữ liệu mỏng thì thà lấy thêm còn hơn thiếu hình
      sameTopic = (topic ? topic.words : []).filter(function (w) { return w.id !== word.id; });
      otherTopics = idx.words.filter(function (w) { return !topic || idx.topicOf[w.id] !== topic; });
    }
    var chosen = [];

    if (level === 1) {
      // Khác hẳn nhau: chủ đề khác, và nếu được thì âm đầu cũng khác để bé
      // chỉ cần nhận ra âm thanh của từ chứ chưa cần phân biệt chi tiết.
      var init = word.phonics && word.phonics.initial;
      var far = shuffle(otherTopics.filter(function (w) {
        return !init || !(w.phonics && w.phonics.initial === init);
      }), rng);
      take(far, chosen);
      if (chosen.length < need) take(shuffle(otherTopics, rng), chosen);
      if (chosen.length < need) take(shuffle(sameTopic, rng), chosen);
    } else if (level === 2) {
      take(shuffle(sameTopic, rng), chosen);
      if (chosen.length < need) take(shuffle(otherTopics, rng), chosen);
    } else {
      var conf = (ws && ws.confusions) || {};
      var scored = sameTopic.map(function (w) {
        var s = 0;
        if (conf[w.id]) s += 10 + conf[w.id];                       // từng nhầm thật
        if (word.phonics && w.phonics && word.phonics.initial === w.phonics.initial) s += 4;
        if (Math.abs(letters(w).length - letters(word).length) <= 1) s += 2;
        if (w.difficulty === word.difficulty) s += 1;
        return { w: w, s: s + rng() * 2 };
      }).sort(function (a, b) { return b.s - a.s; }).map(function (x) { return x.w; });
      take(scored, chosen);
      if (chosen.length < need) take(shuffle(otherTopics, rng), chosen);
    }
    return shuffle([word].concat(chosen), rng);
  }

  /* ---------- chọn dạng bài ----------
   * Một từ không gặp mãi một dạng. Bộ chọn ưu tiên dạng bé ít gặp nhất với từ
   * này, tránh dạng vừa làm, và bỏ bài nghe/nói khi máy không có giọng Anh.
   */
  function eligibleTypes(word, ws, opts) {
    opts = opts || {};
    var cfg = opts.cfg || null;
    var allowed = cfg ? cfg.types : TEST_TYPES;
    var types = [];
    if (opts.hasVoice !== false && allowed.indexOf('listen') >= 0) types.push('listen');
    if (allowed.indexOf('picture') >= 0) types.push('picture');
    if (allowed.indexOf('spell') >= 0 && letters(word).length >= 3) types.push('spell');
    if (allowed.indexOf('phonics') >= 0 && word.phonics && word.phonics.initial && (ws ? ws.tests : 0) >= 2) types.push('phonics');
    // Máy không có giọng đọc mà bé lại chưa đọc chữ: bài "nhìn hình, chạm hình
    // giống nghĩa" không tồn tại, nên app dùng thẻ giới thiệu lại và thẻ nhớ.
    if (!types.length) types.push(cfg && cfg.little ? 'intro' : 'picture');
    return types;
  }
  function chooseType(word, ws, opts) {
    opts = opts || {};
    var rng = opts.rng || Math.random;
    var types = eligibleTypes(word, ws, opts);
    if (!ws || ws.tests === 0) return types.indexOf('listen') >= 0 ? 'listen' : types[0];
    var avoid = opts.avoid || ws.lastType;
    var scored = types.map(function (t) {
      var s = (ws.typeCounts[t] || 0) * 2 + rng();
      if (t === avoid) s += 6;                 // vừa làm dạng này xong
      if (t === 'listen') s -= 1.2;            // nghe vẫn là đường chính
      if (t === 'phonics') s += 1.5;           // âm vị chỉ là món phụ nhẹ
      return { t: t, s: s };
    }).sort(function (a, b) { return a.s - b.s; });
    return scored[0].t;
  }

  /* ---------- buổi học hôm nay ---------- */
  function dueWords(idx, profile, day, cfg) {
    cfg = cfg || kidConfig(profile);
    return idx.words.filter(function (w) {
      var ws = profile.words[w.id];
      return ws && ws.introduced && ws.tests > 0 && ws.due && daysBetween(ws.due, day) >= 0 && fitsAge(w, cfg, idx.topicOf[w.id]);
    }).sort(function (a, b) {
      var wa = profile.words[a.id], wb = profile.words[b.id];
      var over = daysBetween(wb.due, day) - daysBetween(wa.due, day);
      if (over) return over;                    // quá hạn lâu nhất trước
      return wa.step - wb.step;                 // rồi tới từ còn mong manh nhất
    });
  }
  function newWords(idx, profile, limit, cfg) {
    cfg = cfg || kidConfig(profile);
    // Từ mới đi theo một chủ đề cho có mạch, không nhảy lung tung: chủ đề đầu
    // tiên còn từ chưa học hợp tuổi, từ dễ trước. Phần ôn mới là phần trộn.
    var out = [];
    for (var i = 0; i < idx.topics.length && out.length < limit; i++) {
      var fresh = (idx.topics[i].words || []).filter(function (w) {
        var ws = profile.words[w.id];
        // Chạm vào một thẻ hình hay một từ trong truyện không phải là đã học
        // từ đó. Từ chỉ rời kho từ mới khi bé đã thật sự được kiểm tra, nếu
        // không nó sẽ kẹt ở giữa: không còn mới mà cũng không bao giờ đến hạn.
        return (!ws || !ws.tests) && fitsAge(w, cfg, idx.topicOf[w.id]);
      }).sort(function (a, b) { return (a.difficulty || 1) - (b.difficulty || 1); });
      for (var j = 0; j < fresh.length && out.length < limit; j++) out.push(fresh[j]);
      if (fresh.length > out.length) break;     // chủ đề này còn từ: ở lại đây
      if (fresh.length && out.length >= limit) break;
    }
    return out;
  }
  // Trộn chủ đề cho phần ôn: tránh hai từ cùng chủ đề đứng cạnh nhau nếu được.
  function interleaveTopics(idx, words, rng) {
    var pool = shuffle(words, rng), out = [];
    while (pool.length) {
      var lastTopic = out.length ? idx.topicOf[out[out.length - 1].id] : null;
      var pick = 0;
      for (var i = 0; i < pool.length; i++) {
        if (idx.topicOf[pool[i].id] !== lastTopic) { pick = i; break; }
      }
      out.push(pool.splice(pick, 1)[0]);
    }
    return out;
  }

  function buildSession(data, profile, opts) {
    opts = opts || {};
    var idx = opts.idx || indexData(data);
    var day = opts.day || dayKey();
    var rng = opts.rng || Math.random;
    var hasVoice = opts.hasVoice !== false;
    var cfg = kidConfig(profile);
    var shape = cfg.shapes[profile.settings.sessionMinutes] || cfg.shapes[cfg.little ? 5 : 8];

    var due = dueWords(idx, profile, day, cfg);
    var reviews = due.slice(0, shape.maxReviews);
    // Ngày nào nhiều từ đến hạn thì học ít từ mới thôi. Thêm từ mới trong lúc
    // đống cũ đang lung lay chỉ làm cả hai cùng rơi. Buổi đầu tiên chưa có gì
    // để ôn thì bé nhỏ cũng chỉ gặp ba từ mới là đủ.
    var newLimit = !reviews.length ? (cfg.little ? 3 : shape.maxNew)
      : reviews.length >= shape.maxReviews ? 1
      : reviews.length >= shape.maxReviews * 0.66 ? Math.max(1, shape.maxNew - 1)
      : shape.maxNew;
    var fresh = newWords(idx, profile, newLimit, cfg);
    if (!fresh.length && cfg.little && cfg.maxDifficulty < 2) {
      // Bé đã gặp hết từ mức 1: lúc ấy mới mở mức 2, không phải trước.
      fresh = newWords(idx, profile, newLimit, Object.assign({}, cfg, { maxDifficulty: 2 }));
    }
    if (!reviews.length && !fresh.length) {
      reviews = idx.words.filter(function (w) {
        var ws = profile.words[w.id];
        return ws && ws.introduced && ws.tests > 0 && fitsAge(w, cfg, idx.topicOf[w.id]);
      }).sort(function (a, b) {
        return String(profile.words[a.id].due).localeCompare(String(profile.words[b.id].due));
      }).slice(0, shape.maxReviews);
    }
    reviews = interleaveTopics(idx, reviews, rng);

    var items = [];
    var reviewItems = reviews.map(function (w) {
      var ws = profile.words[w.id];
      return { type: chooseType(w, ws, { rng: rng, hasVoice: hasVoice, cfg: cfg }), wordId: w.id, isNew: false };
    });
    // Mở đầu bằng vài từ ôn cho bé vào guồng bằng cảm giác "con biết cái này".
    items = items.concat(reviewItems.splice(0, Math.min(cfg.little ? 2 : 3, reviewItems.length)));

    // Từ mới: giới thiệu trước, kiểm tra sau vài câu — không hỏi ngay lập tức,
    // vì hỏi ngay chỉ đo trí nhớ vài giây chứ không đo việc nhớ được từ.
    var pendingChecks = [];
    fresh.forEach(function (w, i) {
      items.push({ type: 'intro', wordId: w.id, isNew: true });
      pendingChecks.push({
        type: hasVoice ? 'listen' : (cfg.little ? 'intro' : 'picture'),
        wordId: w.id, isNew: true, brandNew: true
      });
      if (reviewItems.length) items.push(reviewItems.shift());
      if (i === 1 && reviewItems.length && !cfg.little) items.push(reviewItems.shift());
    });
    items = items.concat(reviewItems);
    pendingChecks.forEach(function (c, i) {
      var introAt = items.findIndex(function (x) { return x.type === 'intro' && x.wordId === c.wordId; });
      var at = Math.min(items.length, introAt + 3);
      items.splice(at, 0, c);
    });

    // Nói theo: ưu tiên từ mới rồi tới từ ít được nói nhất.
    if (hasVoice && items.length) {
      var speakPool = fresh.concat(reviews.slice().sort(function (a, b) {
        return (profile.words[a.id].typeCounts.speak || 0) - (profile.words[b.id].typeCounts.speak || 0);
      }));
      var spoken = {};
      speakPool.slice(0, cfg.speakItems).forEach(function (w, i) {
        if (spoken[w.id]) return; spoken[w.id] = true;
        var at = Math.min(items.length, Math.floor(items.length * (i ? 0.8 : 0.5)) + 1);
        items.splice(at, 0, { type: 'speak', wordId: w.id, isNew: fresh.indexOf(w) >= 0 });
      });
    }

    // Vận động chen giữa buổi. Với bé bốn tuổi đây không phải phần thưởng cuối
    // buổi mà là một phần của việc học, nên nó nằm ở giữa chứ không nằm ở cuối.
    if (hasVoice) {
      shuffle(MOVES, rng).slice(0, cfg.moves).forEach(function (m, i) {
        var at = Math.min(items.length, Math.max(2, Math.floor(items.length * (cfg.moves > 1 ? (i ? 0.75 : 0.35) : 0.55))));
        items.splice(at, 0, { type: 'move', moveId: m.id });
      });
    }

    // Một vòng thẻ nhớ ngắn gần cuối, dùng chính các từ của buổi này.
    var memoryWords = [], seenEmoji = {};
    reviews.concat(fresh).forEach(function (w) {
      if (memoryWords.length >= cfg.memoryPairs || seenEmoji[emojiKey(w.emoji)]) return;
      seenEmoji[emojiKey(w.emoji)] = true; memoryWords.push(w.id);
    });
    if (memoryWords.length >= 3) {
      items.splice(Math.max(0, items.length - 1), 0, { type: 'memory', wordIds: memoryWords });
    }

    return {
      day: day, items: items, mode: cfg.mode,
      reviewCount: reviews.length, newCount: fresh.length, dueTotal: due.length,
      estimatedMinutes: profile.settings.sessionMinutes
    };
  }

  // Từ sai quay lại trong chính buổi, cách vài câu. Tối đa hai lần quay lại
  // cho một từ để buổi học vẫn có điểm kết thúc rõ ràng.
  function requeue(queue, index, item, counts) {
    var id = item.wordId;
    if (!id || ['intro','memory','speak','move'].indexOf(item.type) >= 0) return queue;
    counts = counts || {};
    if ((counts[id] || 0) >= 2) return queue;
    counts[id] = (counts[id] || 0) + 1;
    var again = { type: item.type, wordId: id, isNew: item.isNew, repeat: true, brandNew: false };
    var at = Math.min(queue.length, index + 4);
    queue.splice(at, 0, again);
    return queue;
  }

  /* ---------- thưởng và chuỗi ngày ----------
   * Sao gắn với việc ôn lại nhiều hơn việc học mới: ôn một từ cũ khó và đáng
   * giá hơn gặp một từ mới, mà trẻ thì hay bị kéo về phía cái mới. Chuỗi ngày
   * không bao giờ bị dùng để trách — nghỉ một ngày thì chuỗi bắt đầu lại lặng lẽ.
   */
  var STICKERS = [
    { id: 'sprout', emoji: '🌱', name: 'Mầm xanh' }, { id: 'bee', emoji: '🐝', name: 'Bạn ong' },
    { id: 'snail', emoji: '🐌', name: 'Ốc sên bền bỉ' }, { id: 'butterfly', emoji: '🦋', name: 'Bướm nhỏ' },
    { id: 'turtle', emoji: '🐢', name: 'Rùa chăm' }, { id: 'owl', emoji: '🦉', name: 'Cú lắng nghe' },
    { id: 'sun', emoji: '🌞', name: 'Mặt trời sáng' }, { id: 'rainbow', emoji: '🌈', name: 'Cầu vồng' },
    { id: 'tree', emoji: '🌳', name: 'Cây lớn' }, { id: 'star', emoji: '⭐', name: 'Ngôi sao nhớ dai' },
    { id: 'rocket', emoji: '🚀', name: 'Tên lửa' }, { id: 'whale', emoji: '🐳', name: 'Cá voi hiền' }
  ];
  function finishSession(profile, summary, opts) {
    opts = opts || {};
    var day = opts.day || dayKey();
    var reviewStars = Math.floor((summary.reviewsDone || 0) / 2);   // cứ hai từ ôn lại là một sao
    var stars = 2 + reviewStars + (summary.newDone ? 1 : 0);        // xong buổi + ôn + có từ mới
    profile.stars += stars;
    profile.reviewStars += reviewStars;

    var st = profile.streak;
    if (st.lastDay !== day) {
      st.count = (st.lastDay && daysBetween(st.lastDay, day) === 1) ? st.count + 1 : 1;
      st.lastDay = day;
      st.best = Math.max(st.best, st.count);
    }
    var sticker = null;
    if (summary.completed !== false) {
      var owned = {};
      profile.stickers.forEach(function (s) { owned[s.id] = true; });
      var pool = STICKERS.filter(function (s) { return !owned[s.id]; });
      var pickFrom = pool.length ? pool : STICKERS;
      // Buổi nào ôn nhiều thì nhận hình dán "nhớ dai" trước.
      sticker = (summary.reviewsDone || 0) >= 6 && pickFrom.some(function (s) { return s.id === 'owl' || s.id === 'star'; })
        ? pickFrom.filter(function (s) { return s.id === 'owl' || s.id === 'star'; })[0]
        : pickFrom[profile.sessions.length % pickFrom.length];
      profile.stickers.push({ id: sticker.id, day: day, reason: (summary.reviewsDone || 0) >= 6 ? 'review' : 'session' });
    }
    profile.sessions.push({
      day: day, seconds: Math.round(summary.seconds || 0), items: summary.items || 0,
      reviews: summary.reviewsDone || 0, newWords: summary.newDone || 0,
      firstTry: summary.firstTry || 0, corrected: summary.corrected || 0,
      completed: summary.completed !== false
    });
    return { stars: stars, reviewStars: reviewStars, sticker: sticker, streak: st.count };
  }
  function daysThisWeek(profile, day) {
    day = day || dayKey();
    var set = {};
    profile.sessions.forEach(function (s) {
      var d = daysBetween(s.day, day);
      if (d >= 0 && d < 7) set[s.day] = true;
    });
    return Object.keys(set).length;
  }
  function learnedToday(profile, day) {
    day = day || dayKey();
    return profile.sessions.some(function (s) { return s.day === day && s.completed; });
  }

  /* ---------- tổng kết cho phụ huynh (tính từ dữ liệu thật) ---------- */
  function parentSummary(data, profile, opts) {
    opts = opts || {};
    var idx = opts.idx || indexData(data);
    var day = opts.day || dayKey();
    var sure = [], learning = [], fading = [], confusions = [];
    idx.words.forEach(function (w) {
      var ws = profile.words[w.id];
      if (!ws || !ws.introduced) return;
      var row = { word: w, ws: ws, topic: idx.topicOf[w.id] };
      if (isSure(ws)) sure.push(row); else if (ws.tests > 0) learning.push(row);
      if (ws.tests > 0 && ws.due && daysBetween(day, ws.due) <= 3) fading.push(row);
      Object.keys(ws.confusions || {}).forEach(function (id) {
        if (idx.byId[id]) confusions.push({ word: w, withWord: idx.byId[id], count: ws.confusions[id] });
      });
    });
    fading.sort(function (a, b) { return String(a.ws.due).localeCompare(String(b.ws.due)); });
    confusions.sort(function (a, b) { return b.count - a.count; });
    var last7 = profile.sessions.filter(function (s) { var d = daysBetween(s.day, day); return d >= 0 && d < 7; });
    var seconds = function (list) { return list.reduce(function (a, s) { return a + (s.seconds || 0); }, 0); };
    var levels = { 1: 0, 2: 0, 3: 0 };
    sure.concat(learning).forEach(function (r) { levels[r.ws.level] += 1; });

    // Nhận xét viết từ chính những con số ở trên. Không có dữ liệu thì nói
    // thẳng là chưa có dữ liệu, thay vì bịa lời khuyên nghe cho hay.
    var notes = [];
    var cfg = kidConfig(profile);
    var total = sure.length + learning.length;
    if (!total) {
      notes.push(profile.name + ' chưa học buổi nào nên chưa có gì để tổng kết. Sau vài buổi, phần này sẽ chỉ ra từ nào đã chắc, từ nào sắp quên và bé hay nhầm những từ nào với nhau.');
    } else {
      notes.push(profile.name + ' đã gặp ' + total + ' từ. Trong đó ' + sure.length + ' từ đã chắc — nghĩa là bé nhớ đúng ngay lần đầu trong nhiều ngày khác nhau, nên lịch ôn của chúng đã giãn ra ít nhất một tuần.');
      if (cfg.little) notes.push('Bé đang ở chế độ ' + cfg.age + ' tuổi: buổi ngắn khoảng năm phút, nghe một từ hoặc một câu ngắn với hai tới ba hình, không đánh vần, không đồng hồ và không điểm số. Chữ tiếng Anh vẫn xuất hiện sau khi bé chọn đúng, nhưng bé không cần đọc được nó để chơi.');
      else if (levels[3]) notes.push(levels[3] + ' từ đang nghe ở bậc câu đố, ' + levels[2] + ' từ ở bậc câu ngắn và ' + levels[1] + ' từ vẫn nghe một từ đơn. Bậc nghe đi theo từng từ chứ không theo bé, nên một bé nghe câu đố với từ cũ mà vẫn nghe từ đơn với từ mới là bình thường.');
      else if (levels[2]) notes.push(levels[2] + ' từ đã lên bậc câu ngắn. Phần còn lại vẫn chỉ nghe một từ, đúng như thiết kế: bé cần nhận ra âm thanh của từ trước khi phải tách nó ra khỏi một câu.');
      else notes.push('Mọi từ vẫn đang ở bậc nghe một từ đơn. Đó là chỗ nên bắt đầu; từ nào bé nghe đúng ngay lần đầu trong hai ngày khác nhau sẽ tự lên bậc câu ngắn.');
      var overdue = fading.filter(function (r) { return daysBetween(r.ws.due, day) > 0; }).length;
      if (overdue >= 8) notes.push('Có ' + overdue + ' từ đã quá hạn ôn. Không cần học bù một lúc — buổi học sẽ tự lấy những từ quá hạn lâu nhất trước và giảm từ mới xuống, nên cứ học đều vài ngày là đống này tan dần.');
      else if (fading.length) notes.push(fading.length + ' từ đến hạn trong ba ngày tới; buổi học hôm nay đã tính chúng rồi.');
      if (confusions.length) {
        var c = confusions[0];
        notes.push('Cặp hay nhầm nhất là "' + display(c.word) + '" và "' + display(c.withWord) + '" (' + c.count + ' lần). Nghe hai từ này cạnh nhau ngoài đời, chậm và rõ, thường gỡ được nhanh hơn là luyện thêm trong app.');
      }
      var hinted = sure.concat(learning).reduce(function (a, r) { return a + r.ws.hints; }, 0);
      if (hinted) notes.push('Bé đã mở gợi ý ' + hinted + ' lần. Gợi ý không bị trừ gì cả; app chỉ coi lần đó là chưa tự nhớ và đưa từ quay lại sớm hơn.');
    }
    if (profile.sessions.length) {
      notes.push('Bảy ngày qua bé học ' + daysThisWeek(profile, day) + ' ngày, tổng khoảng ' +
        Math.max(1, Math.round(seconds(last7) / 60)) + ' phút trong các buổi học. Đều đặn vài phút mỗi ngày tốt hơn một buổi dài cuối tuần, vì trí nhớ cần những lần gặp cách nhau ra.');
    }
    return {
      sure: sure, learning: learning, fading: fading, confusions: confusions.slice(0, 12),
      levels: levels, totalWords: idx.words.length,
      minutesLast7: Math.round(seconds(last7) / 60),
      minutesTotal: Math.round((seconds(profile.sessions) + (profile.freeSeconds || 0)) / 60),
      sessionsCount: profile.sessions.length, daysThisWeek: daysThisWeek(profile, day),
      notes: notes
    };
  }

  /* ---------- xuất / nhập ---------- */
  function exportState(state) {
    return JSON.stringify({
      app: 'milo-va-cola', version: VERSION, exportedAt: new Date().toISOString(),
      profiles: state.profiles, device: { rate: state.device.rate, lastKid: state.device.lastKid }
    }, null, 2);
  }
  function importState(text) {
    var raw;
    try { raw = JSON.parse(text); } catch (e) { throw new Error('File này không phải JSON đọc được.'); }
    if (!raw || typeof raw !== 'object' || !raw.profiles) throw new Error('File này không có dữ liệu tiến độ của Milo và Cola.');
    if (raw.app && raw.app !== 'milo-va-cola') throw new Error('File này là của một app khác (' + raw.app + ').');
    var known = KIDS.some(function (k) { return raw.profiles[k.id]; });
    if (!known) throw new Error('File này không có hồ sơ của Siro hay Bul.');
    return normalizeState(raw);
  }
  function resetProfile(state, kidId) {
    var kid = KIDS.filter(function (k) { return k.id === kidId; })[0];
    if (!kid) throw new Error('Không biết hồ sơ ' + kidId);
    state.profiles[kidId] = newProfile(kid);
    return state;
  }

  /* ---------- đánh vần nhẹ ---------- */
  // Từ ngắn: ghép chữ cái. Từ dài: điền chữ còn thiếu, vì bắt trẻ xếp mười
  // chữ cái là bài kiểm tra sự kiên nhẫn chứ không phải kiểm tra từ vựng.
  function spellingTask(word, rng) {
    rng = rng || Math.random;
    var w = letters(word);
    if (w.length <= 6) {
      var tiles = shuffle(w.split(''), rng);
      if (tiles.join('') === w && w.length > 2) tiles.push(tiles.shift());
      return { kind: 'build', answer: w, tiles: tiles };
    }
    var positions = [];
    for (var i = 1; i < w.length - 1; i++) positions.push(i);
    var pos = positions[Math.floor(rng() * positions.length)] || 1;
    var alphabet = 'abcdefghijklmnopqrstuvwxyz'.split('').filter(function (c) { return c !== w[pos]; });
    var choices = shuffle([w[pos]].concat(shuffle(alphabet, rng).slice(0, 2)), rng);
    return { kind: 'missing', answer: w, position: pos, choices: choices };
  }
  function phonicsChoices(word, idx, rng) {
    rng = rng || Math.random;
    var init = String((word.phonics && word.phonics.initial) || letters(word)[0] || '').toLowerCase();
    var pool = [];
    idx.words.forEach(function (w) {
      var i = String((w.phonics && w.phonics.initial) || '').toLowerCase();
      if (i && i !== init && pool.indexOf(i) < 0) pool.push(i);
    });
    return { answer: init, choices: shuffle([init].concat(shuffle(pool, rng).slice(0, 2)), rng) };
  }

  return {
    VERSION: VERSION, INTERVALS: INTERVALS, KIDS: KIDS, STICKERS: STICKERS,
    TEST_TYPES: TEST_TYPES, ALL_TYPES: ALL_TYPES, MOVES: MOVES, INTERVALS_LITTLE: INTERVALS_LITTLE,
    kidConfig: kidConfig, fitsAge: fitsAge,
    dayKey: dayKey, addDays: addDays, daysBetween: daysBetween,
    newState: newState, newProfile: newProfile, newWordState: newWordState, normalizeState: normalizeState,
    indexData: indexData, display: display, sayText: sayText, letters: letters,
    wordState: wordState, intervalOf: intervalOf, isSure: isSure, isLearning: isLearning,
    listeningLevel: listeningLevel, listeningPrompt: listeningPrompt, record: record,
    shuffle: shuffle, pickOptions: pickOptions, chooseType: chooseType, eligibleTypes: eligibleTypes,
    dueWords: dueWords, newWords: newWords, buildSession: buildSession, requeue: requeue,
    finishSession: finishSession, daysThisWeek: daysThisWeek, learnedToday: learnedToday,
    parentSummary: parentSummary, exportState: exportState, importState: importState,
    resetProfile: resetProfile, spellingTask: spellingTask, phonicsChoices: phonicsChoices
  };
});

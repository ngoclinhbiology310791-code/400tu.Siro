/* Milo và Cola — giao diện.
 * Siro (7 tuổi) học cùng gấu Milo, Bul (4 tuổi) học cùng gấu Cola. Mọi khác
 * biệt theo tuổi đi qua KidsCore.kidConfig(), nên màn hình nào cũng nhớ bé
 * bao nhiêu tuổi.
 */
(function () {
  'use strict';
  var C = window.KidsCore, S = window.KidsSpeech, B = window.KidsBears;
  var DATA = window.KIDS_DATA;
  var idx = C.indexData(DATA);
  var app = document.getElementById('app');
  var KEY = 'milo-va-cola-v1';

  var state;
  try { state = C.normalizeState(JSON.parse(localStorage.getItem(KEY) || 'null')); }
  catch (e) { state = C.newState(); }
  var kidId = null;
  var run = null;          // buổi học hoặc ván chơi đang chạy
  var cleanup = null;

  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* máy đầy bộ nhớ: buổi học vẫn tiếp tục */ } }
  function kid() { return C.KIDS.filter(function (k) { return k.id === kidId; })[0]; }
  function profile() { return state.profiles[kidId]; }
  function cfg() { return C.kidConfig(profile()); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function el(html) { var d = document.createElement('div'); d.innerHTML = html; return d.firstElementChild; }
  function today() { return C.dayKey(); }
  function hasVoice() { return S.status().hasEnglish; }
  // Emoji có thể là hai hình ghép (🪑📚) — chúng cần cỡ nhỏ hơn để vừa nút.
  function emojiCount(e) {
    try { return Array.from(new Intl.Segmenter('vi', { granularity: 'grapheme' }).segment(String(e))).length; }
    catch (err) { return String(e).replace(/[\uFE0F\u200D]/g, '').length > 2 ? 2 : 1; }
  }
  function em(e, cls) {
    var n = emojiCount(e);
    return '<span class="' + (cls || 'em') + '" aria-hidden="true"' + (n > 1 ? ' style="font-size:.72em;letter-spacing:-.08em"' : '') + '>' + esc(e) + '</span>';
  }
  function toast(msg) {
    var t = el('<div class="toast" role="status"></div>'); t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 3400);
  }
  function applyKidTheme() {
    var k = kid();
    document.documentElement.style.setProperty('--kid', k ? k.color : '#0e7c7b');
    document.documentElement.style.setProperty('--kid-soft', k && k.id === 'bul' ? '#fde4d3' : '#d9efec');
    var motion = !k || profile().settings.motion;
    document.body.classList.toggle('no-motion', !motion);
  }
  function screen(html) {
    if (cleanup) { try { cleanup(); } catch (e) { /* dọn dẹp không được chặn màn hình mới */ } cleanup = null; }
    S.stop();
    app.innerHTML = html;
    window.scrollTo(0, 0);
    applyKidTheme();
    return app;
  }
  function on(sel, fn) { var n = app.querySelector(sel); if (n) n.addEventListener('click', fn); return n; }
  function onAll(sel, fn) { app.querySelectorAll(sel).forEach(function (n) { n.addEventListener('click', function () { fn(n); }); }); }

  /* ---------- âm thanh hiệu ứng: chuông gỗ nhẹ, không có tiếng còi ---------- */
  var audioCtx = null;
  function tones(notes, gap) {
    if (!kidId || !profile().settings.sound) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      notes.forEach(function (f, i) {
        var t = audioCtx.currentTime + i * (gap || 0.09);
        var o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.type = 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.16, t + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
        o.connect(g).connect(audioCtx.destination); o.start(t); o.stop(t + 0.6);
      });
    } catch (e) { /* không có âm thanh hiệu ứng cũng không sao */ }
  }
  var sfx = {
    right: function () { tones([523.25, 659.25, 783.99]); },
    soft: function () { tones([392, 349.23], 0.13); },       // sai: hai nốt trầm, không phải còi
    tap: function () { tones([659.25]); },
    fanfare: function () { tones([523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5], 0.11); }
  };

  /* ---------- confetti tự vẽ, không CDN ---------- */
  function confetti(amount) {
    if (kidId && !profile().settings.motion) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var canvas = document.getElementById('confetti');
    var ctx = canvas.getContext('2d');
    canvas.width = innerWidth; canvas.height = innerHeight;
    var colors = ['#0e7c7b', '#e2672a', '#f4b942', '#4f9d5d', '#7a5ea8', '#e8907a'];
    var parts = [];
    for (var i = 0; i < (amount || 90); i++) {
      parts.push({
        x: innerWidth / 2 + (Math.random() - .5) * innerWidth * .7, y: -20 - Math.random() * innerHeight * .3,
        w: 7 + Math.random() * 8, h: 5 + Math.random() * 7, vy: 2 + Math.random() * 3.4,
        vx: (Math.random() - .5) * 2.4, rot: Math.random() * Math.PI, vr: (Math.random() - .5) * .25,
        c: colors[i % colors.length], round: Math.random() < .35
      });
    }
    var start = performance.now();
    (function frame(now) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      parts.forEach(function (p) {
        p.y += p.vy; p.x += p.vx + Math.sin((now - start) / 400 + p.rot) * .8; p.rot += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.c;
        if (p.round) { ctx.beginPath(); ctx.arc(0, 0, p.w / 2, 0, 7); ctx.fill(); }
        else ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (now - start < 2600) requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    })(start);
  }

  /* ---------- lời khen ---------- */
  var PRAISE = ['Đúng rồi!', 'Giỏi quá!', 'Chính xác luôn!', 'Tai nghe siêu thật!', 'Đúng phóc!', 'Hay quá đi!'];
  var PRAISE_FIXED = ['Con tự sửa được rồi — thế mới giỏi!', 'Nghe lại là ra ngay. Tốt lắm!', 'Sai một chút rồi đúng luôn, giỏi thật!'];
  var praiseAt = 0;
  function praise(corrected) {
    var list = corrected ? PRAISE_FIXED : PRAISE;
    var p = list[praiseAt++ % list.length];
    if (praiseAt % 4 === 0 && kid()) p = p.replace(/!$/, '') + ', ' + kid().name + '!';
    return p;
  }

  /* ================= chọn bé ================= */
  function renderProfiles() {
    kidId = null; run = null;
    var st = S.status();
    screen(
      '<div class="topbar"><div class="brand"><img src="icons/icon-192.png" alt="">Milo và Cola</div></div>' +
      '<div class="hero"><h1>Ai học nào?</h1><p>Chạm vào bạn gấu của con nhé</p></div>' +
      '<div class="kidgrid">' + C.KIDS.map(function (k) {
        var p = state.profiles[k.id], c = C.kidConfig(p);
        var done = C.learnedToday(p, today());
        return '<button class="kidcard" data-kid="' + k.id + '" aria-label="' + k.name + ' học cùng gấu ' + k.bear + '">' +
          '<span class="face" style="background:' + (k.id === 'bul' ? '#fde4d3' : '#d9efec') + '">' + B.bear(k.mascot, 'wave') + '</span>' +
          '<span class="name">' + k.name + '</span>' +
          '<span class="meta">cùng gấu ' + k.bear + (c.little ? '' : ' · ' + c.age + ' tuổi') + '</span>' +
          (done ? '<span class="done">🌿 Hôm nay học rồi</span>' : '<span class="meta">' + (p.stickers.length ? '⭐'.repeat(Math.min(5, p.stickers.length)) : '👂') + '</span>') +
          '</button>';
      }).join('') + '</div>' +
      (st.ready && !st.hasEnglish
        ? '<div class="voice-note"><b>🔇 Máy này chưa có giọng đọc tiếng Anh</b>Các bài nghe cần giọng đọc của máy. Bố mẹ vào phần Phụ huynh để xem cách cài nhé — trong lúc chờ, con vẫn xem thẻ hình, truyện và thẻ nhớ được.</div>'
        : '') +
      '<button class="parentlink" id="parent-btn">⚙️ Phần của bố mẹ</button>'
    );
    onAll('[data-kid]', function (n) {
      kidId = n.dataset.kid; state.device.lastKid = kidId; save(); sfx.tap(); renderHome();
    });
    parentGateButton(app.querySelector('#parent-btn'));
  }

  /* ================= nhà của bé ================= */
  function topicProgress(t) {
    var words = t.words.filter(function (w) { return C.fitsAge(w, cfg(), t); });
    var sure = words.filter(function (w) { return C.isSure(profile().words[w.id]); }).length;
    var met = words.filter(function (w) { var ws = profile().words[w.id]; return ws && ws.introduced; }).length;
    return { words: words, sure: sure, met: met };
  }
  function visibleTopics() {
    var c = cfg();
    return idx.topics.filter(function (t) {
      if (c.little && t.olderOnly) return false;
      return t.words.some(function (w) { return C.fitsAge(w, c, t); });
    });
  }
  function renderHome() {
    run = null;
    var k = kid(), p = profile(), c = cfg();
    var plan = C.buildSession(DATA, p, { idx: idx, day: today(), hasVoice: hasVoice() });
    var done = C.learnedToday(p, today());
    var summary = C.parentSummary(DATA, p, { idx: idx, day: today() });
    var weekDays = C.daysThisWeek(p, today());

    var todayLine = c.little
      ? (done ? 'Chơi thêm một chút nữa nhé' : 'Nghe, chọn hình và nhảy nhót')
      : (plan.reviewCount
          ? plan.reviewCount + ' từ cần tưới nước' + (plan.newCount ? ' · ' + plan.newCount + ' từ mới' : '') + ' · khoảng ' + plan.estimatedMinutes + ' phút'
          : plan.newCount + ' từ mới · khoảng ' + plan.estimatedMinutes + ' phút');

    screen(
      '<div class="topbar"><button class="iconbtn" id="switch" aria-label="Đổi bạn học">🐻</button>' +
      '<div class="spacer"></div>' +
      '<button class="iconbtn small" id="parent-btn" aria-label="Phần của bố mẹ">⚙️</button></div>' +

      '<div class="greeting"><div class="face">' + B.bear(k.mascot, done ? 'cheer' : 'wave') + '</div>' +
      '<div><h1>' + (done ? 'Giỏi lắm, ' + k.name + '!' : 'Chào ' + k.name + '!') + '</h1>' +
      '<p>' + k.bear + (c.little ? ' đang chờ con đấy 🐾' : ' đã chuẩn bị buổi học hôm nay cho con') + '</p></div></div>' +

      '<button class="today" id="start">' +
        '<span class="big" aria-hidden="true">' + (c.little ? '👂' : '🌱') + '</span>' +
        '<span class="words"><h2>' + (c.little ? 'Học với ' + k.bear + '!' : (done ? 'Học thêm một buổi nữa' : 'Buổi học hôm nay')) + '</h2><p>' + todayLine + '</p></span>' +
        '<span class="go">' + (c.little ? '▶ Bắt đầu' : 'Bắt đầu →') + '</span></button>' +

      (hasVoice() ? '' : '<div class="voice-note"><b>🔇 Chưa có giọng đọc tiếng Anh</b>Buổi học hôm nay sẽ bỏ qua bài nghe. Bố mẹ xem cách cài giọng trong phần Phụ huynh nhé.</div>') +

      (c.little
        ? (p.stickers.length ? '<div class="section"><h2>🌈 Hình dán của ' + k.name + '</h2></div>' + stickerRow(p, true) : '')
        : '<div class="stats">' +
            '<div class="stat"><div class="n">🌳 ' + summary.sure.length + '</div><div class="l">từ đã chắc</div></div>' +
            '<div class="stat"><div class="n">⭐ ' + p.stars + '</div><div class="l">sao (' + p.reviewStars + ' nhờ ôn lại)</div></div>' +
            '<div class="stat"><div class="n">📅 ' + weekDays + '/' + p.settings.weeklyGoal + '</div><div class="l">ngày học tuần này</div></div>' +
          '</div>' +
          '<div class="bar" style="width:100%;height:14px" role="img" aria-label="Mục tiêu tuần: đã học ' + weekDays + ' trên ' + p.settings.weeklyGoal + ' ngày">' +
            '<i style="width:' + Math.min(100, weekDays / p.settings.weeklyGoal * 100) + '%"></i></div>' +
          (weekDays >= p.settings.weeklyGoal ? '<p class="note" style="text-align:left;margin:8px 0 0">🎉 Đạt mục tiêu tuần này rồi. Học thêm là thưởng, không phải nghĩa vụ.</p>' : '')
      ) +

      '<div class="section"><h2>' + (c.little ? '🖼️ Chơi tự do' : 'Chơi tự do theo chủ đề') + '</h2>' +
      (c.little ? '' : '<p>Buổi học ở trên mới là đường chính</p>') + '</div>' +
      '<div class="topicgrid">' + visibleTopics().map(function (t) {
        var tp = topicProgress(t);
        return '<button class="topiccard" data-topic="' + t.id + '">' +
          '<span class="ic" aria-hidden="true"' + (c.little ? ' style="font-size:62px"' : '') + '>' + t.icon + '</span>' +
          '<span class="t">' + esc(t.title) + '</span>' +
          (c.little ? (tp.met ? '<span class="p">' + '🌱'.repeat(Math.min(5, Math.ceil(tp.met / 3))) + '</span>' : '')
            : '<span class="p">' + tp.met + '/' + tp.words.length + ' từ' + (tp.sure ? ' · 🌳 ' + tp.sure : '') + '</span>' +
              '<span class="bar"><i style="width:' + (tp.words.length ? tp.met / tp.words.length * 100 : 0) + '%"></i></span>') +
          '</button>';
      }).join('') + '</div>' +

      (c.little ? '' : '<div class="section"><h2>Bộ sưu tập hình dán</h2><p>' + p.stickers.length + ' hình đã nhận</p></div>' + stickerRow(p, false)) +
      '<p class="note" style="margin-top:26px">Milo và Cola chạy không cần mạng, không quảng cáo và không gửi dữ liệu đi đâu.</p>'
    );
    on('#switch', renderProfiles);
    parentGateButton(app.querySelector('#parent-btn'));
    on('#start', function () { startSession(); });
    onAll('[data-topic]', function (n) { sfx.tap(); renderTopic(n.dataset.topic, 'words'); });
  }
  function stickerRow(p, little) {
    var counts = {};
    p.stickers.forEach(function (s) { counts[s.id] = (counts[s.id] || 0) + 1; });
    var list = little ? C.STICKERS.filter(function (s) { return counts[s.id]; }) : C.STICKERS;
    return '<div class="stickers">' + list.map(function (s) {
      return '<div class="sticker' + (counts[s.id] ? '' : ' locked') + '" title="' + esc(s.name) + '" aria-label="' + esc(s.name) + (counts[s.id] ? ', đã có ' + counts[s.id] : ', chưa có') + '">' +
        s.emoji + (counts[s.id] > 1 ? '<span class="c">×' + counts[s.id] + '</span>' : '') + '</div>';
    }).join('') + '</div>';
  }

  /* ================= bộ chạy buổi học ================= */
  function startSession() {
    var plan = C.buildSession(DATA, profile(), { idx: idx, day: today(), hasVoice: hasVoice() });
    // Câu chào ngắn trong chính cú chạm này cũng là cách mở khóa giọng đọc
    // trên iPad/iPhone, nơi trình duyệt chỉ cho đọc sau một thao tác của người dùng.
    if (hasVoice()) S.speak(cfg().little ? 'Hi ' + kid().name + '!' : "Let's learn, " + kid().name + '!');
    run = {
      mode: 'session', queue: plan.items, i: 0, plan: plan, startedAt: Date.now(),
      requeues: {}, results: [], wordsSeen: {}
    };
    setTimeout(renderItem, hasVoice() ? 650 : 0);
  }
  function startFree(items, opts) {
    opts = opts || {};
    run = {
      mode: opts.mode || 'free', queue: items, i: 0, startedAt: Date.now(),
      requeues: {}, results: [], wordsSeen: {}, back: opts.back, title: opts.title
    };
    renderItem();
  }
  function sessionBar() {
    var done = run.i, total = run.queue.length;
    return '<div class="sessionbar"><button class="iconbtn" id="quit" aria-label="Dừng và về nhà">🏠</button>' +
      '<div class="path" role="progressbar" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + done + '" aria-label="Tiến độ buổi học">' +
      '<i style="width:' + (total ? done / total * 100 : 0) + '%"></i></div>' +
      '<span class="flag" aria-hidden="true">' + (run.mode === 'speed' ? '⚡' : '🌳') + '</span></div>' +
      (run.mode === 'speed' ? '<div class="speedclock" id="clock">0:00</div>' : '');
  }
  function wireQuit() {
    on('#quit', function () {
      var back = run && run.back;
      // Bỏ dở buổi học thì những từ đã học vẫn được tính; chỉ là không có
      // màn hình ăn mừng. Trẻ dừng giữa chừng không phải là thất bại.
      if (run && run.mode === 'session' && run.results.length) finishSession(true);
      else if (back) { run = null; back(); }
      else renderHome();
    });
    if (run.mode === 'speed') {
      var clock = app.querySelector('#clock'), started = run.startedAt;
      var timer = setInterval(function () {
        if (!document.body.contains(clock)) { clearInterval(timer); return; }
        var s = Math.floor((Date.now() - started) / 1000);
        clock.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
      }, 250);
      cleanup = function () { clearInterval(timer); };
    }
  }
  function next() {
    run.i += 1;
    if (run.i >= run.queue.length) return renderFinish();
    renderItem();
  }
  function renderItem() {
    var item = run.queue[run.i];
    if (item.wordId) run.wordsSeen[item.wordId] = true;
    (item.wordIds || []).forEach(function (id) { run.wordsSeen[id] = true; });
    ({ intro: itemIntro, listen: itemListen, picture: itemPicture, spell: itemSpell,
       phonics: itemPhonics, speak: itemSpeak, memory: itemMemory, move: itemMove }[item.type] || itemIntro)(item);
    wireQuit();
  }
  // Ghi một lần kiểm tra, rồi cho từ sai quay lại sau vài câu trong chính buổi.
  function commit(item, type, outcome, extra) {
    extra = extra || {};
    var counts = run.mode !== 'speed';
    C.record(profile(), item.wordId, {
      day: today(), type: type, outcome: outcome, hintUsed: extra.hintUsed,
      confusedWith: extra.confusedWith || [], counts: counts
    });
    run.results.push({ wordId: item.wordId, type: type, outcome: outcome, isNew: item.isNew, repeat: !!item.repeat, hintUsed: !!extra.hintUsed });
    if (counts && (outcome === 'corrected' || outcome === 'missed')) C.requeue(run.queue, run.i, item, run.requeues);
    save();
  }
  function aftermathHTML(word, outcome) {
    var c = cfg(), ex = (word.examples || [])[0];
    if (c.little) {
      return '<div class="aftermath" style="text-align:center"><div style="width:110px;margin:-6px auto 0">' + B.bear(kid().mascot, 'praise') + '</div><div class="praise">' + praise(outcome === 'corrected') + ' 🎉</div>' +
        '<div class="wordline" style="justify-content:center">' + em(word.emoji) +
        '<span class="en">' + esc(C.display(word)) + '</span>' +
        '<button class="saybtn" id="say-word" aria-label="Nghe lại từ này">🔊</button></div>' +
        '<div class="vi">' + esc(word.vi) + '</div></div>';
    }
    return '<div class="aftermath"><div class="praise-row"><div class="bear" aria-hidden="true">' + B.bear(kid().mascot, outcome === 'missed' ? 'listen' : 'praise') + '</div>' +
      '<div class="praise">' + (outcome === 'missed' ? 'Đây rồi — nhớ nhé, lát nữa từ này sẽ quay lại.' : praise(outcome === 'corrected')) + '</div></div>' +
      '<div class="wordline"><span style="font-size:46px">' + em(word.emoji, '') + '</span>' +
      '<span class="en">' + esc(C.display(word)) + '</span><span class="vi">' + esc(word.vi) + '</span>' +
      '<button class="saybtn" id="say-word" aria-label="Nghe lại từ ' + esc(C.display(word)) + '">🔊</button></div>' +
      (word.phonics && word.phonics.chunks ? '<div class="chunks" style="justify-content:flex-start">' +
        word.phonics.chunks.map(function (ch) { return '<button class="chunk" data-chunk="' + esc(ch) + '">' + esc(ch) + '</button>'; }).join('') + '</div>' : '') +
      (ex ? '<button class="example" id="say-example"><span style="font-size:26px">🔊</span><span><span class="en2">' + esc(ex.en) + '</span><br><span class="vi2">' + esc(ex.vi) + '</span></span></button>' : '') +
      '</div>';
  }
  function wireAftermath(word) {
    on('#say-word', function () { S.speak(C.sayText(word), { slow: true }); });
    on('#say-example', function () { S.speak(word.examples[0].en); });
    onAll('[data-chunk]', function (n) { S.speak(n.dataset.chunk, { slow: true }); });
  }
  function nextButton(label) {
    return '<button class="primary" id="next">' + (label || (cfg().little ? 'Tiếp ➜' : 'Câu tiếp theo →')) + '</button>';
  }

  /* ---------- giới thiệu từ mới ---------- */
  function itemIntro(item) {
    var w = idx.byId[item.wordId], c = cfg(), k = kid();
    C.record(profile(), w.id, { day: today(), type: 'intro', outcome: 'exposure' }); save();
    screen(sessionBar() + '<div class="stage">' +
      '<div class="prompt"><span class="kind">' + (c.little ? '🌱 Từ mới!' : '🌱 Từ mới') + '</span></div>' +
      '<div class="bigcard">' + em(w.emoji) +
        '<div class="en">' + esc(C.display(w)) + '</div><div class="vi">' + esc(w.vi) + '</div>' +
        (!c.little && w.phonics && w.phonics.chunks ? '<div class="chunks">' +
          w.phonics.chunks.map(function (ch) { return '<button class="chunk" data-chunk="' + esc(ch) + '">' + esc(ch) + '</button>'; }).join('') + '</div>' : '') +
        (!c.little && w.examples && w.examples[0] ? '<button class="example" id="say-example"><span style="font-size:26px">🔊</span><span><span class="en2">' + esc(w.examples[0].en) + '</span><br><span class="vi2">' + esc(w.examples[0].vi) + '</span></span></button>' : '') +
      '</div>' +
      (hasVoice() ? '<div class="listenrow"><button class="bigear" id="hear" aria-label="Nghe ' + k.bear + ' đọc từ này">🔊</button>' +
        '<span class="again">' + (c.little ? 'Chạm để nghe ' + k.bear + ' đọc' : 'Nghe bao nhiêu lần cũng được') + '</span></div>' : '') +
      '<div style="margin-top:auto">' + nextButton(c.little ? 'Con nhớ rồi ➜' : 'Con nhớ rồi →') + '</div></div>');
    var hear = app.querySelector('#hear');
    function play() { if (hear) hear.classList.add('playing'); S.speak(C.sayText(w), { slow: true }).then(function () { if (hear) hear.classList.remove('playing'); }); }
    if (hear) { hear.addEventListener('click', play); setTimeout(play, 250); }
    on('#say-example', function () { S.speak(w.examples[0].en); });
    onAll('[data-chunk]', function (n) { S.speak(n.dataset.chunk, { slow: true }); });
    on('#next', next);
  }

  /* ---------- NGHE CHỌN HÌNH: trái tim của app ----------
   * Mặc định chỉ đọc đúng từ cần chọn, chậm và rõ. Chữ tiếng Anh của các lựa
   * chọn không có mặt trong DOM trước khi bé chọn — không phải ẩn bằng CSS.
   * Nhãn cho trình đọc màn hình dùng nghĩa tiếng Việt, vì đó đúng là thứ bức
   * hình nói với một bé nhìn được; thứ được giữ lại là chữ tiếng Anh.
   */
  function itemListen(item) {
    var w = idx.byId[item.wordId], c = cfg(), k = kid(), p = profile();
    var ws = p.words[w.id];
    var level = run.mode === 'speed' ? 1 : C.listeningLevel(p, ws);
    if (item.brandNew) level = 1;
    var prompt = C.listeningPrompt(w, level);
    var options = C.pickOptions(idx, w, { level: level, ws: ws, cfg: c, brandNew: item.brandNew });
    var attempts = 0, hintUsed = false, hintStage = 0, confused = [], settled = false;

    var hints = [];
    if (!c.little) {
      if (level === 3 && w.riddleVi) hints.push('💡 ' + w.riddleVi);
      else if (ws && ws.step >= 3 && w.phonics) hints.push('💡 Bắt đầu bằng chữ ' + w.phonics.initial.toUpperCase() + ' · ' + idx.topicOf[w.id].title);
      hints.push('💡 ' + w.vi);
    }
    var kindLabel = c.little ? '👂' : level === 1 ? '👂 Nghe một từ' : level === 2 ? '👂 Nghe câu ngắn' : '🧩 Câu đố của ' + k.bear;

    screen(sessionBar() + '<div class="stage">' +
      '<div class="prompt"><span class="kind">' + kindLabel + '</span>' +
      '<h2>' + (c.little ? 'Nghe nào, ' + k.name + '!' : level === 3 ? 'Nghe câu đố rồi chọn hình nhé' : 'Nghe rồi chọn hình nhé') + '</h2></div>' +
      '<div class="listenrow"><div style="display:flex;align-items:center;gap:6px">' +
      '<div style="width:' + (c.little ? 128 : 108) + 'px;flex:0 0 auto" aria-hidden="true">' + B.bear(k.mascot, 'listen') + '</div>' +
      '<button class="bigear" id="hear" aria-label="Nghe lại">' + (c.little ? '👂' : '🔊') + '</button></div>' +
      '<span class="again">' + (c.little ? 'Chạm vào tai để nghe lại' : 'Nghe lại thoải mái — không tính là sai đâu') + '</span></div>' +
      '<div id="hint-slot"></div>' +
      '<div class="options n' + options.length + '" id="options">' + options.map(function (o, i) {
        return '<button class="option" data-i="' + i + '" aria-label="Hình ' + (i + 1) + ': ' + esc(o.vi) + '">' + em(o.emoji) + '</button>';
      }).join('') + '</div>' +
      '<div class="nudge" id="nudge" role="status"></div><div id="after"></div>' +
      '<div class="helpbar" id="helpbar">' +
        (hints.length ? '<button class="ghostbtn' + (ws && ws.step >= 3 ? ' quiet' : '') + '" id="hint">💡 Gợi ý</button>' : '') +
        '<span id="giveup-slot"></span></div></div>');

    var hear = app.querySelector('#hear');
    function play() {
      hear.classList.add('playing');
      return S.speak(prompt.text, { slow: prompt.kind === 'word' }).then(function () { hear.classList.remove('playing'); });
    }
    hear.addEventListener('click', play);          // nghe lại: không đếm, không trừ gì cả
    setTimeout(play, 300);

    on('#hint', function () {
      hintUsed = true;
      app.querySelector('#hint-slot').innerHTML = '<div class="hintbox">' + esc(hints[Math.min(hintStage, hints.length - 1)]) + '</div>';
      hintStage += 1;
      if (hintStage >= hints.length) app.querySelector('#hint').style.display = 'none';
    });

    function settle(outcome, btn) {
      if (settled) return; settled = true;
      commit(item, 'listen', outcome, { hintUsed: hintUsed, confusedWith: confused });
      app.querySelector('#helpbar').innerHTML = '';
      app.querySelector('#nudge').textContent = '';
      if (run.mode === 'speed') { sfx.right(); setTimeout(next, 420); return; }
      if (outcome !== 'missed') sfx.right();
      if (c.little && outcome === 'first') confetti(36);
      S.speak(C.sayText(w), { slow: true });
      app.querySelector('#after').innerHTML = aftermathHTML(w, outcome) + nextButton();
      wireAftermath(w); on('#next', next);
      var nb = app.querySelector('#next'); if (nb) nb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    app.querySelectorAll('.option').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (settled || btn.classList.contains('dim')) return;
        var chosenWord = options[Number(btn.dataset.i)];
        if (chosenWord.id === w.id) {
          btn.classList.add('right');
          app.querySelectorAll('.option').forEach(function (b) { if (b !== btn) b.classList.add('dim'); });
          settle(attempts ? 'corrected' : 'first', btn);
        } else {
          // Sai: không còi, không đỏ, không mất điểm. Hình sai mờ đi, từ được
          // đọc lại, và bé chọn tiếp ngay trên cùng màn hình.
          attempts += 1; confused.push(chosenWord.id);
          btn.classList.add('dim');
          if (c.little) btn.style.opacity = '.4';
          sfx.soft();
          app.querySelector('#nudge').textContent = c.little
            ? '🐾 Gần rồi! Nghe lại nào'
            : attempts === 1 ? 'Gần rồi! Nghe lại một lần nữa nhé.' : 'Không sao đâu, ' + k.bear + ' đọc lại chậm hơn nhé.';
          setTimeout(function () { S.speak(prompt.text, { slow: true, rate: state.device.rate * 0.9 }); }, 420);
          if (!c.little && run.mode !== 'speed') {
            app.querySelector('#giveup-slot').innerHTML = '<button class="ghostbtn quiet" id="giveup">Con chưa biết, xem đáp án</button>';
            on('#giveup', function () {
              app.querySelectorAll('.option').forEach(function (b) {
                if (options[Number(b.dataset.i)].id === w.id) { b.classList.remove('dim'); b.classList.add('reveal'); }
                else b.classList.add('dim');
              });
              settle('missed');
            });
          }
        }
      });
    });
  }

  /* ---------- nhìn hình, chọn chữ (bé đã đọc) ---------- */
  function itemPicture(item) {
    var w = idx.byId[item.wordId], p = profile(), ws = p.words[w.id];
    var options = C.pickOptions(idx, w, { level: 2, ws: ws, cfg: cfg(), total: 4 });
    var attempts = 0, hintUsed = false, confused = [], settled = false;
    screen(sessionBar() + '<div class="stage">' +
      '<div class="prompt"><span class="kind">🖼️ Nhìn hình, chọn chữ</span><h2>Hình này là từ nào?</h2></div>' +
      '<div class="bigcard" style="padding:18px">' + em(w.emoji) + '</div><div id="hint-slot"></div>' +
      '<div class="options n4">' + options.map(function (o, i) {
        return '<button class="option" data-i="' + i + '" style="min-height:96px"><span class="wd">' + esc(C.display(o)) + '</span></button>';
      }).join('') + '</div><div class="nudge" id="nudge" role="status"></div><div id="after"></div>' +
      '<div class="helpbar" id="helpbar"><button class="ghostbtn" id="hint">💡 Gợi ý nghĩa</button><span id="giveup-slot"></span></div></div>');
    on('#hint', function () {
      hintUsed = true;
      app.querySelector('#hint-slot').innerHTML = '<div class="hintbox">💡 ' + esc(w.vi) + '</div>';
      app.querySelector('#hint').style.display = 'none';
    });
    function settle(outcome) {
      if (settled) return; settled = true;
      commit(item, 'picture', outcome, { hintUsed: hintUsed, confusedWith: confused });
      app.querySelector('#helpbar').innerHTML = ''; app.querySelector('#nudge').textContent = '';
      if (outcome !== 'missed') sfx.right();
      S.speak(C.sayText(w), { slow: true });
      app.querySelector('#after').innerHTML = aftermathHTML(w, outcome) + nextButton();
      wireAftermath(w); on('#next', next);
    }
    app.querySelectorAll('.option').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (settled || btn.classList.contains('dim')) return;
        var o = options[Number(btn.dataset.i)];
        if (o.id === w.id) { btn.classList.add('right'); settle(attempts ? 'corrected' : 'first'); }
        else {
          attempts += 1; confused.push(o.id); btn.classList.add('dim'); sfx.soft();
          app.querySelector('#nudge').textContent = 'Chưa phải từ đó. Nhìn hình kỹ hơn một chút nhé.';
          app.querySelector('#giveup-slot').innerHTML = '<button class="ghostbtn quiet" id="giveup">Xem đáp án</button>';
          on('#giveup', function () {
            app.querySelectorAll('.option').forEach(function (b) { if (options[Number(b.dataset.i)].id === w.id) b.classList.add('reveal'); });
            settle('missed');
          });
        }
      });
    });
  }

  /* ---------- đánh vần nhẹ (chỉ bé lớn) ---------- */
  function itemSpell(item) {
    var w = idx.byId[item.wordId], task = C.spellingTask(w);
    var attempts = 0, hintUsed = false, settled = false;
    var slots = task.answer.split('').map(function (ch, i) {
      if (task.kind === 'missing') return i === task.position ? '' : ch;
      return '';
    });
    screen(sessionBar() + '<div class="stage">' +
      '<div class="prompt"><span class="kind">🔤 ' + (task.kind === 'build' ? 'Ghép chữ cái' : 'Chữ nào còn thiếu?') + '</span>' +
      '<h2>' + (task.kind === 'build' ? 'Xếp các chữ thành từ này nhé' : 'Điền chữ còn thiếu nhé') + '</h2></div>' +
      '<div class="bigcard" style="padding:14px"><div style="font-size:84px;line-height:1.1">' + em(w.emoji, '') + '</div>' +
      (hasVoice() ? '<button class="saybtn" id="hear" style="margin:6px auto 0" aria-label="Nghe từ này">🔊</button>' : '') + '</div>' +
      '<div id="hint-slot"></div><div class="slots" id="slots"></div>' +
      '<div class="tiles" id="tiles"></div><div class="nudge" id="nudge" role="status"></div><div id="after"></div>' +
      '<div class="helpbar" id="helpbar"><button class="ghostbtn" id="hint">💡 Gợi ý nghĩa</button>' +
      (task.kind === 'build' ? '<button class="ghostbtn quiet" id="undo">↩︎ Bỏ chữ cuối</button>' : '') + '</div></div>');
    on('#hear', function () { S.speak(C.sayText(w), { slow: true }); });
    if (hasVoice()) setTimeout(function () { S.speak(C.sayText(w), { slow: true }); }, 300);
    on('#hint', function () {
      hintUsed = true;
      app.querySelector('#hint-slot').innerHTML = '<div class="hintbox">💡 ' + esc(w.vi) + '</div>';
      app.querySelector('#hint').style.display = 'none';
    });

    var tiles = (task.kind === 'build' ? task.tiles : task.choices).map(function (ch, i) { return { ch: ch, id: i, used: false }; });
    var placed = [];   // id của thẻ chữ theo thứ tự bé chạm
    function draw() {
      app.querySelector('#slots').innerHTML = slots.map(function (ch, i) {
        var blank = task.kind === 'missing' && i === task.position && !ch;
        return '<div class="slot' + (ch ? ' filled' : blank ? ' blank' : '') + '">' + esc(ch || '') + '</div>';
      }).join('');
      app.querySelector('#tiles').innerHTML = tiles.map(function (t) {
        return '<button class="tile' + (t.used ? ' used' : '') + '" data-id="' + t.id + '" aria-label="Chữ ' + t.ch + '">' + t.ch + '</button>';
      }).join('');
      app.querySelectorAll('.tile').forEach(function (b) {
        b.addEventListener('click', function () { tap(Number(b.dataset.id)); });
      });
    }
    function settle(outcome) {
      if (settled) return; settled = true;
      commit(item, 'spell', outcome, { hintUsed: hintUsed });
      app.querySelector('#helpbar').innerHTML = ''; app.querySelector('#nudge').textContent = '';
      sfx.right(); S.speak(C.sayText(w), { slow: true });
      app.querySelector('#after').innerHTML = aftermathHTML(w, outcome) + nextButton();
      wireAftermath(w); on('#next', next);
    }
    function tap(id) {
      if (settled) return;
      var t = tiles[id]; if (t.used) return;
      sfx.tap();
      if (task.kind === 'missing') {
        if (t.ch === task.answer[task.position]) { slots[task.position] = t.ch; draw(); settle(attempts ? 'corrected' : 'first'); }
        else {
          attempts += 1; t.used = true; sfx.soft(); draw();
          app.querySelector('#nudge').textContent = 'Chữ đó chưa đúng chỗ này. Nghe lại từ xem sao?';
        }
        return;
      }
      var at = slots.indexOf(''); if (at < 0) return;
      slots[at] = t.ch; t.used = true; placed.push(id); draw();
      if (slots.indexOf('') >= 0) return;
      if (slots.join('') === task.answer) { settle(attempts ? 'corrected' : 'first'); return; }
      // Sai thì giữ nguyên những chữ đã đúng chỗ và trả phần còn lại về khay.
      // Xóa sạch cả từ là bắt bé làm lại việc bé vừa làm đúng.
      attempts += 1; sfx.soft();
      slots = slots.map(function (ch, i) { return ch === task.answer[i] ? ch : ''; });
      var keep = slots.filter(Boolean);
      tiles.forEach(function (x) { x.used = false; });
      keep.forEach(function (ch) {
        var found = tiles.filter(function (x) { return !x.used && x.ch === ch; })[0];
        if (found) found.used = true;
      });
      placed = tiles.filter(function (x) { return x.used; }).map(function (x) { return x.id; });
      draw();
      app.querySelector('#nudge').textContent = keep.length
        ? 'Đúng ' + keep.length + ' chữ rồi, app giữ nguyên chúng cho con đấy.'
        : 'Chưa thành từ rồi. Nghe lại rồi xếp chậm thôi nhé.';
      setTimeout(function () { S.speak(C.sayText(w), { slow: true }); }, 400);
    }
    on('#undo', function () {
      var filled = slots.map(function (ch, i) { return ch ? i : -1; }).filter(function (i) { return i >= 0; });
      if (!filled.length || settled) return;
      var at = filled[filled.length - 1], ch = slots[at];
      slots[at] = '';
      var t = tiles.filter(function (x) { return x.used && x.ch === ch; }).pop();
      if (t) t.used = false;
      draw();
    });
    draw();
  }

  /* ---------- âm đầu (chỉ bé lớn, mức nhẹ) ---------- */
  function itemPhonics(item) {
    var w = idx.byId[item.wordId], task = C.phonicsChoices(w, idx);
    var attempts = 0, settled = false;
    screen(sessionBar() + '<div class="stage">' +
      '<div class="prompt"><span class="kind">🎵 Âm đầu</span><h2>Từ này bắt đầu bằng chữ nào?</h2></div>' +
      '<div class="bigcard" style="padding:14px"><div style="font-size:88px;line-height:1.1">' + em(w.emoji, '') + '</div>' +
      '<button class="saybtn" id="hear" style="margin:6px auto 0" aria-label="Nghe từ này">🔊</button></div>' +
      '<div class="tiles" id="tiles">' + task.choices.map(function (ch) {
        return '<button class="tile" data-ch="' + esc(ch) + '" style="min-width:88px;height:92px;font-size:44px">' + esc(ch) + '</button>';
      }).join('') + '</div><div class="nudge" id="nudge" role="status"></div><div id="after"></div></div>');
    function play() { S.speak(C.sayText(w), { slow: true }); }
    on('#hear', play); setTimeout(play, 300);
    app.querySelectorAll('.tile').forEach(function (b) {
      b.addEventListener('click', function () {
        if (settled || b.classList.contains('dim')) return;
        if (b.dataset.ch === task.answer) {
          settled = true; b.style.borderColor = 'var(--leaf)'; b.style.background = 'var(--leaf-soft)';
          commit(item, 'phonics', attempts ? 'corrected' : 'first', {});
          sfx.right();
          app.querySelector('#after').innerHTML = aftermathHTML(w, attempts ? 'corrected' : 'first') + nextButton();
          wireAftermath(w); on('#next', next);
        } else {
          attempts += 1; b.classList.add('dim'); sfx.soft();
          app.querySelector('#nudge').textContent = 'Nghe âm đầu tiên thôi nhé — app đọc lại này.';
          setTimeout(play, 420);
        }
      });
    });
  }

  /* ---------- nói theo ----------
   * App ghi âm để bé nghe lại giọng mình cạnh giọng mẫu, và cố ý không chấm
   * điểm. Nhận dạng giọng nói chấm sai trẻ em thường xuyên — giọng cao, nói
   * ngọng, phòng ồn — và một điểm số thấp sai sẽ dạy bé rằng mình nói dở.
   * Bản ghi chỉ nằm trong bộ nhớ của phiên này, không lưu và không gửi đi đâu.
   */
  function itemSpeak(item) {
    var w = idx.byId[item.wordId], c = cfg(), k = kid();
    var recorder = null, stream = null, url = null, chunks = [];
    var canRecord = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
    screen(sessionBar() + '<div class="stage">' +
      '<div class="prompt"><span class="kind">🗣️ ' + (c.little ? 'Nói như ' + k.bear + ' nào!' : 'Nghe rồi nói theo') + '</span>' +
      '<h2>' + (c.little ? 'Con nói to lên nhé!' : 'Nghe ' + k.bear + ' đọc, rồi con nói theo') + '</h2></div>' +
      '<div class="bigcard">' + em(w.emoji) + '<div class="en">' + esc(C.display(w)) + '</div>' +
      '<div class="vi">' + esc(w.vi) + '</div></div>' +
      '<div class="microw"><button class="micbtn" id="model" style="background:var(--kid)">🔊 ' + k.bear + ' đọc</button>' +
      (canRecord ? '<button class="micbtn" id="rec">🎤 Con nói</button>' : '') + '</div>' +
      '<div id="compare"></div><div class="nudge" id="nudge" role="status"></div>' +
      (c.little ? '' : '<p class="note">App không chấm điểm giọng nói đâu. Con nghe lại giọng mình cạnh giọng ' + k.bear + ' là đủ, và bản ghi không rời khỏi máy này.</p>') +
      '<div style="margin-top:auto"><button class="primary" id="done">' + (c.little ? 'Con nói rồi! ➜' : 'Con nói rồi →') + '</button></div></div>');
    function model() { S.speak(C.sayText(w), { slow: true }); }
    on('#model', model); setTimeout(model, 350);
    cleanup = function () {
      if (stream) stream.getTracks().forEach(function (t) { t.stop(); });
      if (url) URL.revokeObjectURL(url);
    };
    var recBtn = app.querySelector('#rec');
    if (recBtn) recBtn.addEventListener('click', function () {
      if (recorder && recorder.state === 'recording') { recorder.stop(); return; }
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (s) {
        stream = s; chunks = [];
        recorder = new MediaRecorder(s);
        recorder.ondataavailable = function (e) { if (e.data.size) chunks.push(e.data); };
        recorder.onstop = function () {
          stream.getTracks().forEach(function (t) { t.stop(); }); stream = null;
          recBtn.classList.remove('rec'); recBtn.innerHTML = '🎤 Nói lại';
          if (url) URL.revokeObjectURL(url);
          url = URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType || 'audio/webm' }));
          app.querySelector('#compare').innerHTML =
            '<div class="voicecmp"><button id="cmp-model"><span class="ic">🐻</span>Giọng ' + k.bear + '</button>' +
            '<button id="cmp-me"><span class="ic">🎧</span>Giọng của ' + k.name + '</button></div>';
          on('#cmp-model', model);
          on('#cmp-me', function () { new Audio(url).play().catch(function () { /* máy không phát được định dạng này */ }); });
          app.querySelector('#nudge').textContent = 'Nghe thử cả hai giọng xem có giống nhau không nhé!';
          sfx.right();
        };
        recorder.start();
        recBtn.classList.add('rec'); recBtn.innerHTML = '⏹ Xong';
        app.querySelector('#nudge').textContent = 'Đang nghe con đây… nói xong thì chạm Xong.';
        setTimeout(function () { if (recorder && recorder.state === 'recording') recorder.stop(); }, 6000);
      }).catch(function () {
        // Bị từ chối micro là chuyện thường. Bài nói vẫn chơi được trọn vẹn.
        recBtn.remove();
        app.querySelector('#nudge').textContent = 'Máy chưa cho dùng micro, không sao cả — con cứ nói to lên cho ' + k.bear + ' nghe nhé!';
      });
    });
    on('#done', function () {
      C.record(profile(), w.id, { day: today(), type: 'speak', outcome: 'exposure' }); save();
      run.results.push({ wordId: w.id, type: 'speak', outcome: 'exposure', isNew: item.isNew });
      sfx.right(); next();
    });
  }

  /* ---------- vận động ---------- */
  function itemMove(item) {
    var m = C.MOVES.filter(function (x) { return x.id === item.moveId; })[0] || C.MOVES[0];
    var c = cfg(), k = kid();
    screen(sessionBar() + '<div class="stage">' +
      '<div class="prompt"><span class="kind">🐾 Đứng dậy nào!</span></div>' +
      '<div style="text-align:center;margin-top:10px"><div style="width:170px;margin:0 auto">' + B.bear(k.mascot, 'cheer') + '</div>' +
      '<div style="font-size:96px;line-height:1.1">' + m.emoji + '</div>' +
      '<div style="font-size:' + (c.little ? 40 : 46) + 'px;font-weight:900;letter-spacing:-.02em">' + esc(m.en) + '</div>' +
      '<div style="color:var(--ink-soft);font-weight:800;font-size:20px">' + esc(m.vi) + (m.count > 1 ? ' ' + m.count + ' lần nhé!' : '') + '</div></div>' +
      '<div class="listenrow"><button class="bigear" id="hear" aria-label="Nghe lại lệnh này">🔊</button></div>' +
      '<div style="margin-top:auto"><button class="primary alt" id="done">Xong rồi! 🎉</button></div></div>');
    function play() {
      var counts = ['One!', 'Two!', 'Three!', 'Four!'].slice(0, m.count > 1 ? m.count : 0);
      S.speakSentences(m.en + ' ' + counts.join(' '), {});
    }
    on('#hear', play); setTimeout(play, 300);
    on('#done', function () { sfx.right(); if (c.little) confetti(30); next(); });
  }

  /* ---------- thẻ nhớ ----------
   * Bé nhỏ ghép hình với hình; bé lớn ghép hình với chữ. Thẻ nhớ không đổi
   * lịch ôn, vì thắng bằng cách loại trừ không có nghĩa là nhớ được từ.
   */
  function itemMemory(item) {
    var c = cfg();
    var words = item.wordIds.map(function (id) { return idx.byId[id]; }).filter(Boolean);
    var cards = C.shuffle(words.flatMap(function (w) {
      return c.little
        ? [{ w: w, face: 'emoji' }, { w: w, face: 'emoji' }]
        : [{ w: w, face: 'emoji' }, { w: w, face: 'word' }];
    }));
    var open = [], matched = 0, busy = false;
    screen(sessionBar() + '<div class="stage">' +
      '<div class="prompt"><span class="kind">🧠 Thẻ nhớ</span><h2>' +
      (c.little ? 'Tìm hai hình giống nhau nhé!' : 'Ghép hình với chữ của nó') + '</h2></div>' +
      '<div class="memory" style="grid-template-columns:repeat(' + (c.little ? 3 : 4) + ',1fr)">' +
      cards.map(function (card, i) {
        return '<button class="mcard" data-i="' + i + '" aria-label="Thẻ úp ' + (i + 1) + '">🐾</button>';
      }).join('') + '</div>' +
      '<div class="nudge" id="nudge" role="status"></div><div id="after" style="margin-top:auto"></div></div>');

    function faceHTML(card) {
      return card.face === 'emoji' ? em(card.w.emoji) : '<span class="wd">' + esc(C.display(card.w)) + '</span>';
    }
    app.querySelectorAll('.mcard').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var i = Number(btn.dataset.i), card = cards[i];
        if (busy || btn.classList.contains('open') || btn.classList.contains('done')) return;
        btn.classList.add('open'); btn.innerHTML = faceHTML(card);
        btn.setAttribute('aria-label', card.face === 'emoji' ? 'Hình: ' + card.w.vi : C.display(card.w));
        sfx.tap();
        if (card.face === 'emoji' && hasVoice()) S.speak(C.sayText(card.w), { slow: true });
        open.push({ i: i, btn: btn, card: card });
        if (open.length < 2) return;
        busy = true;
        var a = open[0], b = open[1];
        if (a.card.w.id === b.card.w.id) {
          setTimeout(function () {
            [a, b].forEach(function (x) { x.btn.classList.remove('open'); x.btn.classList.add('done'); });
            sfx.right(); S.speak(C.sayText(a.card.w), { slow: true });
            app.querySelector('#nudge').textContent = '🎉 ' + C.display(a.card.w) + ' — ' + a.card.w.vi;
            matched += 1; open = []; busy = false;
            if (matched >= words.length) {
              words.forEach(function (w) { C.record(profile(), w.id, { day: today(), type: 'memory', outcome: 'exposure' }); });
              save(); confetti(50);
              app.querySelector('#after').innerHTML = nextButton(c.little ? 'Giỏi quá! ➜' : 'Xong thẻ nhớ →');
              on('#next', next);
            }
          }, 350);
        } else {
          setTimeout(function () {
            [a, b].forEach(function (x) {
              x.btn.classList.remove('open'); x.btn.innerHTML = '🐾';
              x.btn.setAttribute('aria-label', 'Thẻ úp ' + (x.i + 1));
            });
            open = []; busy = false;
          }, c.little ? 1150 : 900);
        }
      });
    });
  }

  /* ---------- xong buổi ---------- */
  function finishSession(early) {
    var p = profile();
    var tests = run.results.filter(function (r) { return r.outcome !== 'exposure' && !r.repeat; });
    var summary = {
      seconds: (Date.now() - run.startedAt) / 1000, items: run.i,
      reviewsDone: tests.filter(function (r) { return !r.isNew; }).length,
      newDone: tests.filter(function (r) { return r.isNew; }).length,
      firstTry: tests.filter(function (r) { return r.outcome === 'first'; }).length,
      corrected: tests.filter(function (r) { return r.outcome === 'corrected'; }).length,
      completed: !early
    };
    var reward = C.finishSession(p, summary, { day: today() });
    save();
    return { summary: summary, reward: reward };
  }
  function renderFinish() {
    var k = kid(), c = cfg(), p = profile();
    if (run.mode === 'speed') {
      var secs = Math.round((Date.now() - run.startedAt) / 1000);
      var back = run.back;
      screen('<div class="finish"><div class="face">' + B.bear(k.mascot, 'cheer') + '</div>' +
        '<h1>⚡ ' + Math.floor(secs / 60) + ':' + String(secs % 60).padStart(2, '0') + '</h1>' +
        '<p class="sub">Con vừa nghe ' + run.results.length + ' từ. Thử thách tốc độ chỉ để vui thôi, nó không tính vào lịch ôn.</p>' +
        '<button class="primary" id="again">Chơi lại</button><button class="primary ghost" id="back">Về chủ đề</button></div>');
      var items = run.queue.map(function (i) { return { type: 'listen', wordId: i.wordId }; });
      on('#again', function () { startFree(C.shuffle(items), { mode: 'speed', back: back }); });
      on('#back', function () { run = null; back ? back() : renderHome(); });
      sfx.fanfare(); return;
    }
    if (run.mode === 'free') {
      p.freeSeconds += Math.round((Date.now() - run.startedAt) / 1000); save();
      var backFn = run.back;
      screen('<div class="finish"><div class="face">' + B.bear(k.mascot, 'cheer') + '</div>' +
        '<h1>' + (c.little ? 'Giỏi quá, ' + k.name + '!' : 'Xong rồi, ' + k.name + '!') + '</h1>' +
        '<p class="sub">' + (c.little ? k.bear + ' vui lắm 🐾' : 'Những từ con vừa chơi sẽ được xếp vào lịch ôn, nên buổi học ngày mai biết từ nào cần gặp lại.') + '</p>' +
        wordChips() + '<button class="primary" id="back">' + (c.little ? 'Chơi tiếp ➜' : 'Về chủ đề') + '</button></div>');
      confetti(60); sfx.fanfare();
      on('#back', function () { run = null; backFn ? backFn() : renderHome(); });
      wireChips(); return;
    }
    var out = finishSession(false), s = out.summary, r = out.reward;
    var weekDays = C.daysThisWeek(p, today());
    screen('<div class="finish"><div class="garden">' + B.garden(k.mascot, s.reviewsDone, s.newDone) + '</div>' +
      '<h1>' + (c.little ? 'Xong rồi! 🎉' : 'Buổi học xong, ' + k.name + '!') + '</h1>' +
      '<p class="sub">' + (c.little
        ? k.bear + ' và ' + k.name + ' vừa chăm sóc khu vườn từ vựng 🌿'
        : 'Khu vườn từ của con hôm nay được chăm sóc tử tế.') + '</p>' +
      '<div class="harvest">' +
        '<div class="h"><div class="ic">💧🌳</div><div class="n">' + s.reviewsDone + '</div><div class="l">' + (c.little ? 'cây được tưới' : 'từ cũ được tưới nước') + '</div></div>' +
        '<div class="h"><div class="ic">🌱</div><div class="n">' + s.newDone + '</div><div class="l">' + (c.little ? 'hạt mới' : 'từ mới gieo hôm nay') + '</div></div>' +
      '</div>' +
      (r.sticker ? '<div class="newsticker"><div class="em">' + r.sticker.emoji + '</div>' +
        '<div class="t">Hình dán mới: ' + esc(r.sticker.name) + '</div>' +
        '<div class="s">' + (s.reviewsDone >= 6 ? 'Vì hôm nay con ôn lại rất nhiều từ cũ — đó mới là phần khó.' : c.little ? 'Dán vào bộ sưu tập của con nhé!' : 'Cho một buổi học trọn vẹn, từ đầu tới cuối.') + '</div></div>' : '') +
      '<p class="sub" style="margin-top:18px">' + (c.little
        ? '⭐'.repeat(Math.min(10, r.stars))
        : '⭐ +' + r.stars + ' sao' + (r.reviewStars ? ' (' + r.reviewStars + ' sao nhờ ôn lại)' : '') +
          ' · Tuần này con học ' + weekDays + '/' + p.settings.weeklyGoal + ' ngày' +
          (r.streak > 1 ? ' · 🌱 ' + r.streak + ' ngày liên tiếp' : '')) + '</p>' +
      wordChips() +
      '<button class="primary" id="home">' + (c.little ? 'Về nhà 🏠' : 'Về nhà') + '</button>' +
      (c.little ? '' : '<p class="note">Ngày mai ' + k.bear + ' sẽ đưa lại đúng những từ sắp quên, không phải tất cả. Nghỉ ngơi cũng là một phần của việc nhớ.</p>') +
      '</div>');
    confetti(130); sfx.fanfare();
    if (hasVoice()) setTimeout(function () { S.speak(c.little ? 'Well done, ' + k.name + '!' : 'Great work today, ' + k.name + '!'); }, 500);
    on('#home', renderHome); wireChips();
  }
  function wordChips() {
    var c = cfg();
    var words = Object.keys(run.wordsSeen).map(function (id) { return idx.byId[id]; }).filter(Boolean).slice(0, 14);
    if (!words.length) return '';
    return '<div class="wordchips">' + words.map(function (w) {
      return '<button class="chip" data-word="' + w.id + '"><span style="font-size:24px">' + em(w.emoji, '') + '</span>' +
        (c.little ? '' : esc(C.display(w))) + '</button>';
    }).join('') + '</div>';
  }
  function wireChips() {
    onAll('[data-word]', function (n) { S.speak(C.sayText(idx.byId[n.dataset.word]), { slow: true }); });
  }

  /* ================= chủ đề, chơi tự do ================= */
  function renderTopic(topicId, tab) {
    run = null;
    var t = idx.topics.filter(function (x) { return x.id === topicId; })[0];
    var c = cfg(), k = kid(), p = profile();
    var words = t.words.filter(function (w) { return C.fitsAge(w, c, t); });
    var tabs = c.little
      ? [['words', '🖼️ Hình'], ['listen', '👂 Nghe'], ['memory', '🧠 Thẻ nhớ'], ['story', '📖 Truyện'], ['patterns', '🗣️ Câu']]
      : [['words', '📖 Từ vựng'], ['listen', '👂 Nghe chọn'], ['picture', '🖼️ Chọn chữ'], ['spell', '🔤 Đánh vần'],
         ['memory', '🧠 Thẻ nhớ'], ['patterns', '🗣️ Mẫu câu'], ['story', '📚 Truyện'], ['speed', '⚡ Tốc độ']];
    var back = function () { renderTopic(topicId, 'words'); };

    function game(type, n, mode) {
      var pool = C.shuffle(words.filter(function (w) {
        var ws = p.words[w.id];
        return type === 'listen' || (ws && ws.introduced) || words.length <= n;
      }));
      if (pool.length < 3) pool = C.shuffle(words);
      var chosen = pool.slice(0, n);
      var items = [];
      chosen.forEach(function (w) {
        var ws = p.words[w.id];
        if (!ws || !ws.introduced) items.push({ type: 'intro', wordId: w.id, isNew: true });
        items.push({ type: type, wordId: w.id, isNew: !ws || !ws.introduced, brandNew: !ws || !ws.introduced });
      });
      startFree(items, { mode: mode || 'free', back: back });
    }
    if (tab === 'listen') {
      if (!hasVoice()) return noVoiceScreen(t, back);
      return game('listen', c.little ? 6 : 8);
    }
    if (tab === 'picture') return game('picture', 8);
    if (tab === 'spell') return game('spell', 6);
    if (tab === 'speed') {
      if (!hasVoice()) return noVoiceScreen(t, back);
      // Tốc độ chỉ hợp với từ đã quen. Chủ đề chưa đủ từ quen thì lấy từ quen
      // ở mọi chủ đề, chứ không bắt bé chạy đua với từ chưa từng gặp.
      var known = words.filter(function (w) { var ws = p.words[w.id]; return ws && ws.tests; });
      if (known.length < 4) known = idx.words.filter(function (w) { var ws = p.words[w.id]; return ws && ws.tests; });
      var pool = C.shuffle(known.length >= 4 ? known : words).slice(0, 8);
      return startFree(pool.map(function (w) { return { type: 'listen', wordId: w.id }; }), { mode: 'speed', back: back });
    }
    if (tab === 'memory') {
      var seen = {}, pick = [];
      C.shuffle(words).forEach(function (w) { if (pick.length < c.memoryPairs + 2 && !seen[w.emoji]) { seen[w.emoji] = 1; pick.push(w.id); } });
      return startFree([{ type: 'memory', wordIds: pick.slice(0, c.little ? 4 : 6) }], { back: back });
    }

    var body = '';
    if (tab === 'words') {
      body = '<div class="wordgrid">' + words.map(function (w) {
        var ws = p.words[w.id];
        var plant = !ws || !ws.introduced ? '' : C.isSure(ws) ? '🌳' : ws.tests ? '🌿' : '🌱';
        return '<button class="wordcard" data-word="' + w.id + '" aria-label="' + esc(w.vi) + '">' +
          (plant ? '<span class="lvl" aria-hidden="true">' + plant + '</span>' : '') +
          '<span style="' + (c.little ? 'font-size:76px' : 'font-size:60px') + ';line-height:1.12;display:block">' + em(w.emoji, '') + '</span>' +
          '<span class="en">' + esc(C.display(w)) + '</span><br><span class="vi">' + esc(w.vi) + '</span></button>';
      }).join('') + '</div>' +
      '<p class="note">' + (c.little ? 'Chạm vào hình để nghe ' + k.bear + ' đọc nhé 👂' : '🌱 mới gặp · 🌿 đang nhớ · 🌳 đã chắc. Chạm vào thẻ để nghe và xem thêm.') + '</p>';
    } else if (tab === 'patterns') {
      var patterns = (t.patterns || []).filter(function (x) { return !c.little || (x.level || 1) <= 1; });
      body = patterns.map(function (pat) {
        return '<div class="pattern">' + (c.little ? '' : '<h3>' + esc(pat.title) + '</h3>') +
          (pat.examples || []).map(function (ex) {
            return '<button class="example" data-say="' + esc(ex.en) + '"><span style="font-size:' + (c.little ? 52 : 34) + 'px">' + em(ex.emoji || '🗣️', '') + '</span>' +
              '<span><span class="en2" style="' + (c.little ? 'font-size:24px' : '') + '">' + esc(ex.en) + '</span><br><span class="vi2">' + esc(ex.vi) + '</span></span>' +
              '<span style="margin-left:auto;font-size:28px">🔊</span></button>';
          }).join('') + '</div>';
      }).join('') || '<p class="note">Chủ đề này chưa có mẫu câu hợp tuổi.</p>';
    } else if (tab === 'story') {
      body = storiesHTML(t, c, k);
    }

    screen('<div class="topbar"><button class="iconbtn" id="home" aria-label="Về nhà">🏠</button>' +
      '<div style="flex:1"><h1 style="font-size:26px;font-weight:900">' + t.icon + ' ' + esc(t.title) + '</h1></div>' +
      '<div style="width:64px">' + B.bear(k.mascot, 'happy') + '</div></div>' +
      '<div class="tabs" role="tablist">' + tabs.map(function (x) {
        return '<button class="tab' + (x[0] === tab ? ' on' : '') + '" data-tab="' + x[0] + '" role="tab" aria-selected="' + (x[0] === tab) + '">' + x[1] + '</button>';
      }).join('') + '</div>' + body);
    on('#home', renderHome);
    onAll('[data-tab]', function (n) { sfx.tap(); renderTopic(topicId, n.dataset.tab); });
    onAll('[data-say]', function (n) { S.speak(n.dataset.say); });
    onAll('.wordcard', function (n) {
      var w = idx.byId[n.dataset.word];
      S.speak(C.sayText(w), { slow: true });
      C.record(profile(), w.id, { day: today(), type: 'intro', outcome: 'exposure' }); save();
      if (!c.little) wordSheet(w);
      else { n.style.transform = 'scale(1.06)'; setTimeout(function () { n.style.transform = ''; }, 260); }
    });
    wireStories(t);
  }
  function noVoiceScreen(t, back) {
    var k = kid();
    screen('<div class="finish"><div style="width:150px;margin:0 auto">' + B.bear(k.mascot, 'listen') + '</div>' +
      '<h1 style="font-size:30px">Máy chưa có giọng tiếng Anh 🔇</h1>' +
      '<p class="sub">Bài nghe cần giọng đọc của máy, mà máy này chưa cài giọng nào cả. ' + esc(S.installHelp()) + '</p>' +
      '<button class="primary" id="back">Chơi phần khác trước</button></div>');
    on('#back', back);
  }
  function wordSheet(w) {
    var ws = profile().words[w.id];
    var scrim = el('<div class="scrim"><div class="sheet" role="dialog" aria-label="Từ ' + esc(C.display(w)) + '">' +
      '<div style="text-align:center"><div style="font-size:96px;line-height:1.1">' + em(w.emoji, '') + '</div>' +
      '<h2 style="font-size:40px">' + esc(C.display(w)) + '</h2><p style="color:var(--ink-soft);font-weight:800;margin:4px 0">' + esc(w.vi) +
      (ws && ws.tests ? ' · ' + (C.isSure(ws) ? '🌳 đã chắc' : '🌿 đang nhớ') + ' · nghe bậc ' + ws.level : '') + '</p></div>' +
      '<div class="listenrow"><button class="bigear" id="ws-hear" style="width:96px;height:96px;font-size:44px" aria-label="Nghe từ này">🔊</button></div>' +
      (w.phonics && w.phonics.chunks ? '<div class="chunks">' + w.phonics.chunks.map(function (ch) {
        return '<button class="chunk" data-chunk="' + esc(ch) + '">' + esc(ch) + '</button>'; }).join('') + '</div>' : '') +
      (w.examples || []).map(function (ex) {
        return '<button class="example" data-say="' + esc(ex.en) + '"><span style="font-size:24px">🔊</span><span><span class="en2">' + esc(ex.en) + '</span><br><span class="vi2">' + esc(ex.vi) + '</span></span></button>';
      }).join('') +
      '<button class="primary ghost" id="ws-close" style="min-height:64px">Đóng</button></div></div>');
    document.body.appendChild(scrim);
    scrim.querySelector('#ws-hear').addEventListener('click', function () { S.speak(C.sayText(w), { slow: true }); });
    scrim.querySelectorAll('[data-say]').forEach(function (n) { n.addEventListener('click', function () { S.speak(n.dataset.say); }); });
    scrim.querySelectorAll('[data-chunk]').forEach(function (n) { n.addEventListener('click', function () { S.speak(n.dataset.chunk, { slow: true }); }); });
    scrim.querySelector('#ws-close').addEventListener('click', function () { scrim.remove(); });
    scrim.addEventListener('click', function (e) { if (e.target === scrim) scrim.remove(); });
  }

  /* Truyện: từ đích của chủ đề chạm được để nghe lại. Bé nhỏ chỉ thấy truyện
   * mức 1, chữ to và hình lớn; bé lớn có thể giấu bản dịch để tự đoán. */
  function storyHTML(t, story, i, c, k) {
    var words = t.words.slice().sort(function (a, b) { return b.en.length - a.en.length; });
    var text = ' ' + story.en + ' ';
    var marks = [];
    words.forEach(function (w) {
      var re = new RegExp('\\b(' + w.en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(s|es)?\\b', 'gi');
      var m;
      while ((m = re.exec(text))) {
        if (marks.some(function (x) { return m.index < x.end && m.index + m[0].length > x.start; })) continue;
        marks.push({ start: m.index, end: m.index + m[0].length, w: w, text: m[0] });
      }
    });
    marks.sort(function (a, b) { return a.start - b.start; });
    var html = '', at = 0;
    marks.forEach(function (m) {
      html += esc(text.slice(at, m.start)) +
        '<button class="tw" data-story-word="' + m.w.id + '">' + esc(m.text) + '</button>';
      at = m.end;
    });
    html += esc(text.slice(at));
    var seen = {}, cast = [];
    marks.forEach(function (m) { if (!seen[m.w.id]) { seen[m.w.id] = 1; cast.push(m.w); } });
    return '<div class="story" data-story="' + i + '">' +
      '<div style="font-size:' + (c.little ? 56 : 40) + 'px;text-align:center;line-height:1.2">' +
        cast.slice(0, 6).map(function (w) { return em(w.emoji, ''); }).join(' ') + '</div>' +
      '<div class="storybar"><button class="btn solid" data-play="' + i + '" style="min-height:68px;font-size:19px;border-radius:999px">▶ ' + k.bear + ' kể chuyện</button>' +
      '<button class="btn" data-stop="1" style="min-height:68px;border-radius:999px">⏹</button>' +
      (c.little ? '' : '<button class="btn" data-vi="' + i + '" style="min-height:68px;border-radius:999px">👁️ Bản dịch</button>') + '</div>' +
      '<div class="en" style="' + (c.little ? 'font-size:26px;line-height:1.9' : '') + '">' + html.trim() + '</div>' +
      '<div class="vi" data-vi-box="' + i + '"' + (c.little ? '' : ' hidden') + '>' + esc(story.vi) + '</div>' +
      '<div class="nudge" data-word-note="' + i + '"></div></div>';
  }
  function storiesHTML(t, c, k) {
    var stories = (t.stories || []).map(function (s, i) { return { s: s, i: i }; })
      .filter(function (x) { return !c.little || (x.s.level || 1) <= 1; });
    if (!stories.length) return '<p class="note">Chủ đề này chưa có truyện hợp tuổi của con. Chọn chủ đề khác nhé!</p>';
    return '<p class="note" style="text-align:left;margin:0 0 12px">' +
      (c.little ? 'Bố mẹ đọc cùng con, hoặc chạm ▶ để ' + k.bear + ' kể. Chạm vào từ màu vàng để nghe riêng từ đó.'
        : 'Chạm vào từ được tô vàng để nghe riêng từ đó. Bản dịch đang giấu — con thử đoán trước đã nhé.') + '</p>' +
      stories.map(function (x) { return storyHTML(t, x.s, x.i, c, k); }).join('');
  }
  function wireStories(t) {
    var playing = null;
    onAll('[data-play]', function (n) {
      if (!hasVoice()) { toast('Máy chưa có giọng tiếng Anh — bố mẹ đọc cho con nghe nhé!'); return; }
      var story = t.stories[Number(n.dataset.play)];
      if (playing && playing.cancel) playing.cancel();
      playing = S.speakSentences(story.en, {});
    });
    onAll('[data-stop]', function () { if (playing && playing.cancel) playing.cancel(); S.stop(); });
    onAll('[data-vi]', function (n) {
      var box = app.querySelector('[data-vi-box="' + n.dataset.vi + '"]');
      if (box) box.hidden = !box.hidden;
    });
    onAll('[data-story-word]', function (n) {
      var w = idx.byId[n.dataset.storyWord];
      S.speak(C.sayText(w), { slow: true });
      var story = n.closest('.story');
      var note = story && story.querySelector('[data-word-note]');
      if (note) note.innerHTML = '<span style="font-size:30px">' + em(w.emoji, '') + '</span> ' + esc(C.display(w)) + ' — ' + esc(w.vi);
      C.record(profile(), w.id, { day: today(), type: 'intro', outcome: 'exposure' }); save();
    });
  }

  /* ================= phần của bố mẹ ================= */
  function parentGateButton(btn) {
    if (!btn) return;
    var held = null, opened = false;
    function start(e) {
      opened = false;
      held = setTimeout(function () { opened = true; askMath(); }, 900);
    }
    function cancel() { clearTimeout(held); }
    btn.addEventListener('pointerdown', start);
    btn.addEventListener('pointerup', cancel);
    btn.addEventListener('pointerleave', cancel);
    btn.addEventListener('click', function () {
      if (!opened) toast('Bố mẹ giữ nút này một giây nhé.');
    });
    btn.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.shiftKey) askMath(); });
  }
  function askMath() {
    var a = 6 + Math.floor(Math.random() * 7), b = 5 + Math.floor(Math.random() * 8);
    var scrim = el('<div class="scrim"><div class="sheet" role="dialog" aria-label="Cổng dành cho bố mẹ">' +
      '<h2>Phần của bố mẹ</h2><p style="color:var(--ink-soft);font-weight:700">Một phép tính nhỏ để chắc chắn người lớn đang cầm máy.</p>' +
      '<div class="math">' + a + ' + ' + b + ' = ?</div>' +
      '<input type="number" id="gate-answer" inputmode="numeric" autocomplete="off" aria-label="Kết quả">' +
      '<div class="row" style="margin-top:14px"><button class="btn solid" id="gate-ok">Vào</button>' +
      '<button class="btn" id="gate-cancel">Thôi</button></div></div></div>');
    document.body.appendChild(scrim);
    var input = scrim.querySelector('#gate-answer'); input.focus();
    function check() {
      if (Number(input.value) === a + b) { scrim.remove(); renderParent(kidId || state.device.lastKid || 'siro'); }
      else { input.value = ''; input.placeholder = 'Chưa đúng, thử lại nhé'; }
    }
    scrim.querySelector('#gate-ok').addEventListener('click', check);
    scrim.querySelector('#gate-cancel').addEventListener('click', function () { scrim.remove(); });
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); });
  }

  function renderParent(selected) {
    var p = state.profiles[selected];
    var k = C.KIDS.filter(function (x) { return x.id === selected; })[0];
    var c = C.kidConfig(p);
    var sum = C.parentSummary(DATA, p, { idx: idx, day: today() });
    var voice = S.status();
    var set = p.settings;
    kidId = selected;

    function seg(name, options, value) {
      return '<div class="seg" data-seg="' + name + '">' + options.map(function (o) {
        return '<button data-value="' + o[0] + '"' + (String(value) === String(o[0]) ? ' class="on"' : '') + '>' + o[1] + '</button>';
      }).join('') + '</div>';
    }
    function wordRows(rows, extra) {
      if (!rows.length) return '<p>Chưa có từ nào ở đây.</p>';
      return '<div class="scroll"><table><thead><tr><th>Từ</th><th>Chủ đề</th><th>Bậc nghe</th><th>Ôn lại</th></tr></thead><tbody>' +
        rows.slice(0, 60).map(function (r) {
          var when = C.daysBetween(today(), r.ws.due);
          return '<tr><td><span style="font-size:22px">' + em(r.word.emoji, '') + '</span> <b>' + esc(C.display(r.word)) + '</b><br><span style="color:var(--ink-soft)">' + esc(r.word.vi) + '</span></td>' +
            '<td>' + esc(r.topic.title) + '</td>' +
            '<td><span class="pill' + (r.ws.level === 3 ? ' plum' : r.ws.level === 2 ? ' sun' : '') + '">' +
              (r.ws.level === 1 ? 'một từ' : r.ws.level === 2 ? 'câu ngắn' : 'câu đố') + '</span></td>' +
            '<td>' + (when < 0 ? 'quá hạn ' + (-when) + ' ngày' : when === 0 ? 'hôm nay' : 'sau ' + when + ' ngày') +
            '<br><span style="color:var(--ink-soft);font-size:13px">khoảng ôn ' + C.intervalOf(r.ws, p) + ' ngày</span></td></tr>';
        }).join('') + '</tbody></table></div>' + (rows.length > 60 ? '<p>…và ' + (rows.length - 60) + ' từ nữa.</p>' : '');
    }

    screen('<div class="parent">' +
      '<div class="topbar"><button class="iconbtn" id="back" aria-label="Về phần của bé">🐻</button>' +
      '<h1 style="flex:1">Phần của bố mẹ</h1></div>' +
      '<div class="seg" id="kid-seg">' + C.KIDS.map(function (x) {
        return '<button data-kid="' + x.id + '"' + (x.id === selected ? ' class="on"' : '') + '>' + x.name + ' · ' +
          state.profiles[x.id].settings.age + ' tuổi · gấu ' + x.bear + '</button>';
      }).join('') + '</div>' +

      '<div class="panel"><h2>Tổng kết về ' + k.name + '</h2>' +
      '<p style="font-size:14px">Phần này tính trực tiếp từ những gì ' + k.name + ' đã làm trong app. Nó không phải AI và không đoán mò: chưa có dữ liệu thì nó nói là chưa có.</p>' +
      sum.notes.map(function (n) { return '<p class="note2">' + esc(n) + '</p>'; }).join('') +
      '<div class="kpis">' +
        '<div class="kpi"><div class="n">🌳 ' + sum.sure.length + '</div><div class="l">từ đã chắc</div></div>' +
        '<div class="kpi"><div class="n">🌿 ' + sum.learning.length + '</div><div class="l">đang nhớ</div></div>' +
        '<div class="kpi"><div class="n">' + sum.fading.length + '</div><div class="l">đến hạn trong 3 ngày</div></div>' +
        '<div class="kpi"><div class="n">' + sum.sessionsCount + '</div><div class="l">buổi đã học</div></div>' +
        '<div class="kpi"><div class="n">' + sum.minutesLast7 + '′</div><div class="l">7 ngày qua</div></div>' +
        '<div class="kpi"><div class="n">' + sum.minutesTotal + '′</div><div class="l">tổng thời gian</div></div>' +
      '</div></div>' +

      '<div class="panel"><h2>Tuổi và độ khó</h2>' +
      '<p>Đổi tuổi là cả app đổi theo ngay: độ dài buổi, số hình, dạng bài, nội dung và lịch ôn. Bé từ 6 tuổi trở lên sẽ thấy đánh vần, câu đố và mục tiêu tuần.</p>' +
      '<div class="field"><label>Tuổi của ' + k.name + '</label>' + seg('age', [3, 4, 5, 6, 7, 8, 9].map(function (a) { return [a, a + ' tuổi']; }), set.age) +
      '<div class="hint">Hiện tại: ' + (c.little
        ? 'chế độ bé nhỏ — buổi khoảng 5 phút, nghe một từ hoặc câu ngắn với 2–3 hình, không đánh vần, không đồng hồ, không điểm số, chỉ từ mức 1 và lịch ôn dày (' + c.intervals.join(' · ') + ' ngày).'
        : 'chế độ bé lớn — đánh vần, ghép vần, câu đố đầy đủ, tới 4 lựa chọn, mục tiêu tuần và lịch ôn giãn dần (' + c.intervals.join(' · ') + ' ngày).') + '</div></div>' +
      '<div class="field"><label>Độ khó nội dung</label>' +
      seg('difficulty', [['easier', 'Dễ hơn'], ['auto', 'Theo tuổi'], ['harder', 'Thử thách hơn']], set.difficulty) +
      '<div class="hint">App tự nâng bậc nghe của từng từ khi bé làm tốt; nút này chỉ đổi kho từ bé được gặp.</div></div>' +
      '<div class="field"><label>Bậc nghe</label>' +
      seg('listening', [['auto', 'Tự động (nên dùng)'], [1, 'Luôn một từ'], [2, 'Luôn câu ngắn'], [3, 'Luôn câu đố']], set.listening) +
      '<div class="hint">Tự động nghĩa là mỗi từ có bậc riêng: từ cũ nghe câu đố trong khi từ mới vẫn chỉ nghe một từ. Ép cố định chỉ nên dùng khi bố mẹ muốn thử.</div></div>' +
      '<div class="field"><label>Độ dài buổi học</label>' +
      seg('sessionMinutes', [[5, 'Khoảng 5 phút'], [8, 'Khoảng 8 phút'], [10, 'Khoảng 10 phút']], set.sessionMinutes) + '</div>' +
      (c.little ? '' : '<div class="field"><label>Mục tiêu tuần</label>' +
        seg('weeklyGoal', [[3, '3 ngày'], [4, '4 ngày'], [5, '5 ngày'], [6, '6 ngày']], set.weeklyGoal) +
        '<div class="hint">Mục tiêu tính theo số ngày chứ không theo số phút, vì đều đặn mới là thứ làm trí nhớ bền.</div></div>') +
      '<div class="field"><label>Âm thanh và chuyển động</label><div class="row">' +
      '<button class="btn" id="toggle-sound">' + (set.sound ? '🔔 Tiếng chuông: bật' : '🔕 Tiếng chuông: tắt') + '</button>' +
      '<button class="btn" id="toggle-motion">' + (set.motion ? '🎉 Chuyển động: bật' : '🎉 Chuyển động: tắt') + '</button></div>' +
      '<div class="hint">App cũng tự tắt chuyển động nếu máy đang bật chế độ giảm chuyển động.</div></div></div>' +

      '<div class="panel"><h2>Giọng đọc tiếng Anh</h2>' +
      (voice.hasEnglish
        ? '<p>Đang dùng <b>' + esc(voice.voice.name) + '</b> (' + esc(voice.voice.lang) + (voice.voice.local ? ', có sẵn trên máy nên offline vẫn đọc được' : ', giọng này có thể cần mạng') + '). App mượn giọng của máy chứ không mang theo giọng riêng, nên đây là cài đặt đáng thử nhất.</p>' +
          '<div class="field"><label>Chọn giọng</label><select id="voice-select">' +
          voice.voices.map(function (v) {
            return '<option value="' + esc(v.voiceURI) + '"' + (voice.voice.voiceURI === v.voiceURI ? ' selected' : '') + '>' +
              esc(v.name) + ' — ' + esc(v.lang) + (v.local ? ' · trên máy' : '') + '</option>';
          }).join('') + '</select></div>' +
          '<div class="field"><label>Tốc độ đọc: <span id="rate-label">' + Math.round(state.device.rate * 100) + '%</span></label>' +
          '<input type="range" id="rate" min="0.6" max="1.05" step="0.05" value="' + state.device.rate + '">' +
          '<div class="hint">Một từ đứng một mình luôn được đọc chậm hơn câu một chút, vì bé không có ngữ cảnh để bám vào.</div></div>' +
          '<div class="row"><button class="btn solid" id="voice-test">🔊 Nghe thử giọng này</button>' +
          '<button class="btn" id="voice-auto">Để app tự chọn</button></div>'
        : '<p class="note2"><b>Máy này chưa có giọng tiếng Anh nào.</b> ' + esc(S.installHelp()) + '</p>' +
          '<p>Trong lúc chờ, phần của bé vẫn chơi được thẻ hình, truyện, thẻ nhớ và các bài không cần nghe; buổi học sẽ tự bỏ qua bài nghe thay vì im lặng khó hiểu.</p>') +
      '</div>' +

      '<div class="panel"><h2>Từ của ' + k.name + '</h2>' +
      '<h3>🌳 Đã chắc (' + sum.sure.length + ')</h3>' + wordRows(sum.sure) +
      '<h3>💧 Sắp quên, đến hạn trong ba ngày tới (' + sum.fading.length + ')</h3>' + wordRows(sum.fading) +
      '<h3>Hay nhầm với từ nào</h3>' +
      (sum.confusions.length
        ? '<table><thead><tr><th>Nghe từ</th><th>Nhưng chọn</th><th>Số lần</th></tr></thead><tbody>' +
          sum.confusions.map(function (x) {
            return '<tr><td>' + em(x.word.emoji, '') + ' <b>' + esc(C.display(x.word)) + '</b> (' + esc(x.word.vi) + ')</td>' +
              '<td>' + em(x.withWord.emoji, '') + ' <b>' + esc(C.display(x.withWord)) + '</b> (' + esc(x.withWord.vi) + ')</td><td>' + x.count + '</td></tr>';
          }).join('') + '</tbody></table><p>Nghe hai từ trong một cặp cạnh nhau ngoài đời, chậm và rõ, thường gỡ được nhanh hơn luyện thêm trong app.</p>'
        : '<p>Chưa có cặp nào bị nhầm.</p>') + '</div>' +

      '<div class="panel"><h2>Tiến độ và dữ liệu</h2>' +
      '<p>Tiến độ chỉ nằm trên máy này. Xuất ra file JSON để chuyển sang máy khác hoặc giữ một bản sao; nhập lại sẽ thay thế toàn bộ tiến độ hiện có của cả hai bé.</p>' +
      '<div class="row"><button class="btn solid" id="export">⬇︎ Xuất tiến độ</button>' +
      '<label class="btn" for="import-file">⬆︎ Nhập tiến độ</label>' +
      '<input type="file" id="import-file" accept="application/json,.json" class="sr-only"></div>' +
      '<div id="import-msg"></div>' +
      '<h3>Đặt lại</h3><p>Xóa tiến độ của riêng ' + k.name + '; bé kia không bị ảnh hưởng.</p>' +
      '<div id="reset-slot"><button class="btn danger" id="reset">Đặt lại hồ sơ của ' + k.name + '</button></div></div>' +

      '<div class="panel"><h2>Những điều app cố ý không làm</h2>' +
      '<p class="note2"><b>Không chấm điểm giọng nói.</b> Nhận dạng giọng nói chấm sai trẻ em rất thường xuyên, và một điểm thấp sai sẽ dạy bé rằng mình nói dở. Bé ghi âm và nghe lại giọng mình cạnh giọng mẫu; bản ghi không rời khỏi máy.</p>' +
      '<p class="note2"><b>Không đồng hồ, không xếp hạng, không so hai anh em với nhau.</b> Thử thách tốc độ là một trò riêng mà ' + (c.little ? 'bé lớn' : k.name) + ' tự chọn, đồng hồ đếm lên chứ không đếm ngược, và kết quả của nó không đi vào lịch ôn.</p>' +
      '<p class="note2"><b>Không quảng cáo, không theo dõi, không liên kết ra ngoài</b> trong phần của trẻ, và không cần mạng sau lần mở đầu tiên.</p>' +
      '<p>Kho nội dung: ' + idx.topics.length + ' chủ đề, ' + idx.words.length + ' từ, ' +
      idx.topics.reduce(function (a, t) { return a + (t.stories || []).length; }, 0) + ' truyện.</p></div>' +
      '</div>');

    on('#back', function () { renderHome(); });
    onAll('#kid-seg [data-kid]', function (n) { renderParent(n.dataset.kid); });
    app.querySelectorAll('[data-seg]').forEach(function (group) {
      group.querySelectorAll('button').forEach(function (b) {
        b.addEventListener('click', function () {
          var name = group.dataset.seg, value = b.dataset.value;
          if (name === 'age' || name === 'sessionMinutes' || name === 'weeklyGoal') value = Number(value);
          if (name === 'listening' && value !== 'auto') value = Number(value);
          var before = C.kidConfig(p).little;
          set[name] = value;
          if (name === 'age' && C.kidConfig(p).little !== before) {
            set.sessionMinutes = C.kidConfig(p).little ? 5 : 8;
            toast(k.name + ' chuyển sang ' + (C.kidConfig(p).little ? 'chế độ bé nhỏ' : 'chế độ bé lớn') + '.');
          }
          save(); renderParent(selected);
        });
      });
    });
    on('#toggle-sound', function () { set.sound = !set.sound; save(); renderParent(selected); });
    on('#toggle-motion', function () { set.motion = !set.motion; save(); renderParent(selected); });
    var voiceSelect = app.querySelector('#voice-select');
    if (voiceSelect) voiceSelect.addEventListener('change', function () {
      state.device.voiceURI = voiceSelect.value; S.configure({ voiceURI: voiceSelect.value }); save();
      S.testVoice(voiceSelect.value);
    });
    var rate = app.querySelector('#rate');
    if (rate) rate.addEventListener('input', function () {
      state.device.rate = Number(rate.value); S.configure({ rate: Number(rate.value) });
      app.querySelector('#rate-label').textContent = Math.round(rate.value * 100) + '%'; save();
    });
    on('#voice-test', function () { S.testVoice(voiceSelect ? voiceSelect.value : null); });
    on('#voice-auto', function () { state.device.voiceURI = null; S.configure({ voiceURI: null }); save(); renderParent(selected); });

    on('#export', function () {
      var blob = new Blob([C.exportState(state)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'milo-va-cola-tien-do-' + today() + '.json';
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    });
    var importFile = app.querySelector('#import-file');
    importFile.addEventListener('change', function () {
      var file = importFile.files[0]; if (!file) return;
      file.text().then(function (text) {
        var incoming;
        try { incoming = C.importState(text); }
        catch (e) { app.querySelector('#import-msg').innerHTML = '<p class="note2">⚠️ ' + esc(e.message) + ' Tiến độ hiện có không bị đụng tới.</p>'; return; }
        var counts = C.KIDS.map(function (x) {
          return x.name + ': ' + Object.keys(incoming.profiles[x.id].words).length + ' từ, ' + incoming.profiles[x.id].sessions.length + ' buổi';
        }).join(' · ');
        app.querySelector('#import-msg').innerHTML =
          '<p class="note2">File có ' + esc(counts) + '. Nhập sẽ <b>thay thế toàn bộ</b> tiến độ trên máy này.</p>' +
          '<div class="row"><button class="btn solid" id="import-yes">Đúng, thay thế</button><button class="btn" id="import-no">Thôi</button></div>';
        on('#import-yes', function () { state = incoming; save(); toast('Đã nhập tiến độ.'); renderParent(selected); });
        on('#import-no', function () { app.querySelector('#import-msg').innerHTML = ''; });
      });
    });
    on('#reset', function () {
      app.querySelector('#reset-slot').innerHTML =
        '<p class="note2">Xóa hết từ đã học, sao và hình dán của ' + k.name + '? Việc này không hoàn lại được.</p>' +
        '<div class="row"><button class="btn danger" id="reset-yes">Xóa tiến độ của ' + k.name + '</button>' +
        '<button class="btn" id="reset-no">Giữ lại</button></div>';
      on('#reset-yes', function () { C.resetProfile(state, selected); save(); renderParent(selected); });
      on('#reset-no', function () { renderParent(selected); });
    });
  }

  /* ---------- khởi động ---------- */
  S.init({ voiceURI: state.device.voiceURI, rate: state.device.rate });
  renderProfiles();
  // Danh sách giọng thường tới muộn; khi nó tới mà bé còn ở màn hình chọn
  // bạn học, vẽ lại để lời nhắc về giọng đọc không nói sai.
  var voiceWasKnown = S.status().hasEnglish;
  S.onChange(function (st) {
    if (st.hasEnglish !== voiceWasKnown) {
      voiceWasKnown = st.hasEnglish;
      if (!kidId) renderProfiles();
    }
  });
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () { /* offline là phần thưởng, không phải điều kiện */ }); });
  }
  window.__miloCola = { state: function () { return state; }, core: C, data: DATA, idx: idx, save: save, renderHome: renderHome, renderParent: renderParent, setKid: function (id) { kidId = id; } };
})();

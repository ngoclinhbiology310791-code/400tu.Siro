/* Kiểm thử trình duyệt thật của Milo và Cola.
 *
 *   npm i puppeteer-core
 *   CHROME_PATH=/đường/dẫn/chrome node tests/browser.test.js [thư-mục-ảnh]
 *
 * Bộ này chơi trọn một buổi học bằng cách chạm thật vào màn hình, ở khổ điện
 * thoại và máy tính bảng, rồi chụp lại để người xem được. Giọng đọc được thay
 * bằng một giọng giả ghi lại mọi câu app định đọc — nhờ vậy kiểm tra được
 * "app có đọc đúng một từ không" mà không cần nghe, nhưng nó không chứng minh
 * được giọng thật trên máy của bé nghe có hay không. Việc đó vẫn cần tai người.
 */
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const C = require('../js/core.js');
const DATA = require('../js/data.js');
const idx = C.indexData(DATA);
const ROOT = path.join(__dirname, '..');
const SHOTS = process.argv[2] || '/tmp/milo-cola-shots';
fs.mkdirSync(SHOTS, { recursive: true });

let pass = 0, fail = 0; const failures = [];
function ok(name, cond, extra) {
  if (cond) pass += 1;
  else { fail += 1; failures.push(name + (extra !== undefined ? '  →  ' + JSON.stringify(extra).slice(0, 300) : '')); }
}

/* Máy chủ tĩnh phục vụ app dưới đường dẫn con, đúng như GitHub Pages. */
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.md': 'text/markdown' };
const server = http.createServer((req, res) => {
  let url = decodeURIComponent(req.url.split('?')[0]);
  if (!url.startsWith('/milo-va-cola/')) { res.writeHead(404); return res.end('ngoài app'); }
  url = url.slice('/milo-va-cola/'.length) || 'index.html';
  const file = path.join(ROOT, url);
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end('không có'); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
  res.end(fs.readFileSync(file));
});

/* Một tháng học giả lập để màn hình có dữ liệu thật mà hiện. */
function seededState() {
  let seed = 11;
  const rng = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  const st = C.newState();
  [['siro', 24], ['bul', 14]].forEach(([id, days]) => {
    const p = st.profiles[id];
    for (let d = 0; d < days; d += 1) {
      const day = C.addDays(C.dayKey(), d - days - 1);
      const plan = C.buildSession(DATA, p, { idx, day, rng });
      let reviews = 0, fresh = 0;
      plan.items.forEach((item) => {
        if (item.type === 'move') return;
        if (item.type === 'memory') return item.wordIds.forEach((w) => C.record(p, w, { day, type: 'memory', outcome: 'exposure' }));
        if (item.type === 'intro' || item.type === 'speak') return C.record(p, item.wordId, { day, type: item.type, outcome: 'exposure' });
        const wrong = (d + item.wordId.length) % 5 === 0;
        C.record(p, item.wordId, {
          day, type: item.type, outcome: wrong ? 'corrected' : 'first',
          confusedWith: wrong ? [idx.topicOf[item.wordId].words.find((w) => w.id !== item.wordId).id] : []
        });
        if (item.isNew) fresh += 1; else reviews += 1;
      });
      C.finishSession(p, { seconds: id === 'bul' ? 300 : 480, items: plan.items.length, reviewsDone: reviews, newDone: fresh }, { day });
    }
  });
  return st;
}

const FAKE_VOICE = `
  window.__spoken = [];
  let __seed = 12345;
  Math.random = () => { __seed = (__seed * 1103515245 + 12345) % 2147483648; return __seed / 2147483648; };
  const voices = [
    { name: 'Microsoft Aria Online (Natural) - English (United States)', lang: 'en-US', voiceURI: 'aria', localService: false, default: false },
    { name: 'Samantha', lang: 'en-US', voiceURI: 'samantha', localService: true, default: true },
    { name: 'Daniel', lang: 'en-GB', voiceURI: 'daniel', localService: true, default: false },
    { name: 'Linh', lang: 'vi-VN', voiceURI: 'linh', localService: true, default: false }
  ];
  window.SpeechSynthesisUtterance = function (text) { this.text = text; };
  Object.defineProperty(window, 'speechSynthesis', { value: {
    getVoices: () => voices,
    addEventListener: () => {},
    cancel: () => {},
    speak: (u) => { window.__spoken.push({ text: u.text, rate: u.rate, voice: u.voice && u.voice.name });
      setTimeout(() => u.onend && u.onend(), 30); }
  }});
`;

(async () => {
  const puppeteer = require(process.env.PUPPETEER || 'puppeteer-core');
  await new Promise((r) => server.listen(0, r));
  const base = 'http://127.0.0.1:' + server.address().port + '/milo-va-cola/';
  const browser = await puppeteer.launch({
    executablePath: process.env.CHROME_PATH,
    args: ['--no-sandbox', '--disable-gpu', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream']
  });
  const state = seededState();
  const errors = [];

  async function newPage(viewport, voice) {
    const page = await browser.newPage();
    await page.setViewport(viewport);
    page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
    page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
    page.on('requestfailed', (r) => { if (!/favicon/.test(r.url())) errors.push('requestfailed: ' + r.url()); });
    page.on('response', (r) => { if (r.status() >= 400) errors.push('HTTP ' + r.status() + ' ' + r.url()); });
    if (voice === 'none') await page.evaluateOnNewDocument(`
      window.__spoken = [];
      window.SpeechSynthesisUtterance = function (t) { this.text = t; };
      Object.defineProperty(window, 'speechSynthesis', { value: {
        getVoices: () => [{ name: 'Linh', lang: 'vi-VN', voiceURI: 'linh', localService: true }],
        addEventListener: () => {}, cancel: () => {}, speak: () => {} }});
    `);
    else if (voice !== false) await page.evaluateOnNewDocument(FAKE_VOICE);
    await page.goto(base, { waitUntil: 'networkidle0' });
    await page.evaluate((s) => localStorage.setItem('milo-va-cola-v1', s), JSON.stringify(state));
    await page.reload({ waitUntil: 'networkidle0' });
    return page;
  }
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  async function shot(page, name) {
    await sleep(350);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    ok('không tràn ngang: ' + name, overflow <= 1, overflow);
    await page.screenshot({ path: path.join(SHOTS, name + '.png') });
  }
  async function spoken(page) { return page.evaluate(() => window.__spoken || []); }
  function wordFromSpeech(text) {
    return idx.words.find((w) => w.say === text || w.find === text || w.riddle === text);
  }

  /* Chơi một lượt bất kỳ trên màn hình, trả về loại lượt đã chơi. */
  async function playOne(page, opts) {
    opts = opts || {};
    await sleep(520);
    const info = await page.evaluate(() => ({
      kind: (document.querySelector('.kind') || {}).textContent || '',
      hasOptions: !!document.querySelector('.option'),
      optionText: [...document.querySelectorAll('.option')].map((b) => b.textContent.trim()),
      hasTiles: !!document.querySelector('.tile'),
      hasMemory: !!document.querySelector('.mcard'),
      hasNext: !!document.querySelector('#next'),
      hasDone: !!document.querySelector('#done'),
      finish: !!document.querySelector('.finish'),
      emoji: (document.querySelector('.bigcard') || {}).textContent || ''
    }));
    if (info.finish) return 'finish';
    if (info.hasMemory) { await solveMemory(page); return 'memory'; }

    const said = await spoken(page);
    const last = said[said.length - 1] || {};

    if (/Nghe|Câu đố|👂/.test(info.kind) && info.hasOptions && !/Nhìn hình/.test(info.kind)) {
      const target = wordFromSpeech(last.text);
      if (!target) throw new Error('Không biết app vừa đọc gì: ' + JSON.stringify(last));
      const labels = await page.evaluate(() => [...document.querySelectorAll('.option')].map((b) => b.getAttribute('aria-label')));
      const correct = labels.findIndex((l) => l.endsWith(': ' + target.vi));
      if (opts.onListen) await opts.onListen(target, last, labels, correct);
      if (opts.wrongFirst) {
        const wrong = labels.findIndex((l, i) => i !== correct);
        await page.evaluate((i) => document.querySelectorAll('.option')[i].click(), wrong);
        await sleep(700);
        const after = await page.evaluate(() => ({
          dim: document.querySelectorAll('.option.dim').length,
          nudge: document.querySelector('#nudge').textContent,
          stillHere: !!document.querySelector('#options'),
          red: [...document.querySelectorAll('.option')].some((b) => /244, 67|255, 0, 0|red/.test(getComputedStyle(b).borderColor))
        }));
        ok('sai thì hình mờ đi và bé ở lại cùng màn hình', after.dim === 1 && after.stillHere, after);
        ok('sai không có màu đỏ', !after.red, after);
        const replayed = (await spoken(page)).slice(-1)[0];
        ok('sai thì app đọc lại đúng câu đó', replayed.text === last.text, replayed);
        if (opts.shotWrong) await shot(page, opts.shotWrong);
      }
      await page.evaluate((i) => document.querySelectorAll('.option')[i].click(), correct);
      await sleep(300);
      if (opts.shotRight) await shot(page, opts.shotRight);
      await page.evaluate(() => { const n = document.querySelector('#next'); if (n) n.click(); });
      return 'listen';
    }
    if (/Nhìn hình/.test(info.kind)) {
      const emoji = await page.evaluate(() => document.querySelector('.bigcard').textContent.trim());
      const target = idx.words.find((w) => w.emoji === emoji);
      await page.evaluate((d) => [...document.querySelectorAll('.option')].find((b) => b.textContent.trim() === d).click(), C.display(target));
      await sleep(250);
      await page.evaluate(() => document.querySelector('#next').click());
      return 'picture';
    }
    if (/Âm đầu/.test(info.kind)) {
      const target = wordFromSpeech(last.text);
      await page.evaluate((ch) => [...document.querySelectorAll('.tile')].find((b) => b.dataset.ch === ch).click(), target.phonics.initial.toLowerCase());
      await sleep(250);
      await page.evaluate(() => document.querySelector('#next').click());
      return 'phonics';
    }
    if (/Ghép chữ|Chữ nào/.test(info.kind)) {
      const target = wordFromSpeech(last.text);
      const answer = C.letters(target);
      const slots = await page.evaluate(() => [...document.querySelectorAll('.slot')].map((s) => s.textContent));
      if (opts.shotSpell) await shot(page, opts.shotSpell);
      for (let i = 0; i < answer.length; i += 1) {
        if (slots[i]) continue;
        await page.evaluate((ch) => {
          const t = [...document.querySelectorAll('.tile')].find((b) => b.textContent === ch && !b.classList.contains('used') && !b.classList.contains('dim'));
          if (t) t.click();
        }, answer[i]);
        await sleep(90);
      }
      await sleep(250);
      await page.evaluate(() => { const n = document.querySelector('#next'); if (n) n.click(); });
      return 'spell';
    }
    if (info.hasDone) { await page.evaluate(() => document.querySelector('#done').click()); return /Đứng dậy/.test(info.kind) ? 'move' : 'speak'; }
    if (info.hasNext) { await page.evaluate(() => document.querySelector('#next').click()); return 'intro'; }
    throw new Error('Màn hình lạ: ' + JSON.stringify(info));
  }

  async function solveMemory(page) {
    const known = new Map();   // vị trí -> id của từ
    for (let guard = 0; guard < 60; guard += 1) {
      const done = await page.evaluate(() => !!document.querySelector('#next'));
      if (done) break;
      const closed = await page.evaluate(() => [...document.querySelectorAll('.mcard')]
        .map((b, i) => (b.classList.contains('done') ? -1 : i)).filter((i) => i >= 0));
      if (!closed.length) break;
      let pair = null;
      const byWord = {};
      closed.forEach((i) => { if (known.has(i)) (byWord[known.get(i)] = byWord[known.get(i)] || []).push(i); });
      Object.values(byWord).forEach((v) => { if (v.length === 2) pair = v; });
      const picks = pair || [closed.find((i) => !known.has(i)) ?? closed[0]];
      for (const i of picks) {
        await page.evaluate((x) => document.querySelectorAll('.mcard')[x].click(), i);
        await sleep(180);
        const face = await page.evaluate((x) => document.querySelectorAll('.mcard')[x].textContent.trim(), i);
        const w = idx.words.find((y) => y.emoji === face || C.display(y) === face);
        if (w) known.set(i, w.id);
      }
      if (!pair) {
        const first = picks[0];
        const mate = closed.find((i) => i !== first && known.get(i) === known.get(first));
        const second = mate ?? closed.find((i) => i !== first && !known.has(i)) ?? closed.find((i) => i !== first);
        await page.evaluate((x) => document.querySelectorAll('.mcard')[x].click(), second);
        await sleep(180);
        const face = await page.evaluate((x) => document.querySelectorAll('.mcard')[x].textContent.trim(), second);
        const w = idx.words.find((y) => y.emoji === face || C.display(y) === face);
        if (w) known.set(second, w.id);
      }
      await sleep(1250);
    }
    await page.evaluate(() => { const n = document.querySelector('#next'); if (n) n.click(); });
  }

  async function playSession(page, label, hooks) {
    const seen = [];
    let listens = 0;
    for (let step = 0; step < 45; step += 1) {
      const kind = await page.evaluate(() => (document.querySelector('.kind') || {}).textContent || '');
      const isListen = /Nghe|Câu đố|👂/.test(kind) && !/Nhìn hình/.test(kind);
      const opts = {};
      if (isListen && listens === 0) { opts.wrongFirst = true; opts.shotWrong = label + '-sai-roi-sua'; opts.shotRight = label + '-dung'; }
      if (isListen) listens += 1;
      if (/Ghép chữ|Chữ nào/.test(kind) && hooks.spellShot) { opts.shotSpell = hooks.spellShot; hooks.spellShot = null; }
      if (/Đứng dậy/.test(kind) && hooks.moveShot) { await shot(page, hooks.moveShot); hooks.moveShot = null; }
      if (/Thẻ nhớ/.test(kind) && hooks.memoryShot) { await shot(page, hooks.memoryShot); hooks.memoryShot = null; }
      if (/nói theo|Nói như/.test(kind) && hooks.speakShot) { await shot(page, hooks.speakShot); hooks.speakShot = null; }
      const type = await playOne(page, opts);
      if (type === 'finish') break;
      seen.push(type);
    }
    return seen;
  }

  /* ================= điện thoại ================= */
  const phone = await newPage({ width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  await shot(phone, '01-chon-ban-gau');
  ok('màn hình chọn có cả hai bé và hai chú gấu',
    /Siro/.test(await phone.evaluate(() => document.body.textContent)) &&
    /Bul/.test(await phone.evaluate(() => document.body.textContent)));
  const cardSize = await phone.evaluate(() => { const r = document.querySelector('.kidcard').getBoundingClientRect(); return [r.width, r.height]; });
  ok('thẻ chọn bé to cho ngón tay trẻ', cardSize[1] > 180, cardSize);

  /* Bul trước, vì đó là hồ sơ dễ làm sai nhất */
  await phone.evaluate(() => document.querySelector('[data-kid="bul"]').click());
  await shot(phone, '02-bul-trang-chu');
  const bulHome = await phone.evaluate(() => document.body.textContent);
  ok('trang của Bul không có điểm số hay mục tiêu tuần', !/mục tiêu|từ đã chắc|\/\d+ ngày/.test(bulHome), bulHome.slice(0, 200));
  ok('trang của Bul không có chủ đề Thời gian', !/Thời gian/.test(bulHome));
  await phone.evaluate(() => document.querySelector('#start').click());
  await sleep(900);
  await shot(phone, '03-bul-luot-dau');
  const bulSeen = await playSession(phone, '04-bul', { moveShot: '05-bul-van-dong', memoryShot: '06-bul-the-nho', speakShot: '07-bul-noi-theo' });
  await shot(phone, '08-bul-xong-buoi');
  ok('buổi của Bul chơi trọn vẹn được', bulSeen.length >= 8, bulSeen);
  ok('buổi của Bul không có đánh vần hay chọn chữ', !bulSeen.includes('spell') && !bulSeen.includes('picture'), bulSeen);
  ok('buổi của Bul có vận động', bulSeen.includes('move'), bulSeen);
  ok('màn hình xong buổi có hình dán', /Hình dán mới/.test(await phone.evaluate(() => document.body.textContent)));
  await phone.evaluate(() => document.querySelector('#home').click());

  /* Siro */
  await phone.evaluate(() => document.querySelector('#switch').click());
  await phone.evaluate(() => document.querySelector('[data-kid="siro"]').click());
  await shot(phone, '09-siro-trang-chu');
  const siroHome = await phone.evaluate(() => document.body.textContent);
  ok('trang của Siro có mục tiêu tuần và bộ sưu tập', /ngày học tuần này/.test(siroHome) && /hình dán/i.test(siroHome));
  ok('Siro thấy chủ đề Thời gian', /Thời gian/.test(siroHome));
  await phone.evaluate(() => document.querySelector('#start').click());
  await sleep(900);
  const siroSeen = await playSession(phone, '10-siro', { spellShot: '11-siro-danh-van', memoryShot: '12-siro-the-nho', speakShot: '13-siro-noi-theo' });
  await shot(phone, '14-siro-xong-buoi');
  ok('buổi của Siro dài hơn buổi của Bul', siroSeen.length > bulSeen.length, [siroSeen.length, bulSeen.length, siroSeen]);
  ok('buổi của Siro có bài đọc chữ', siroSeen.some((t) => ['spell', 'picture', 'phonics'].includes(t)), siroSeen);
  await phone.evaluate(() => document.querySelector('#home').click());

  /* Bậc 1 và bậc 3, ép cố định để xem cho rõ */
  for (const [level, name, expect] of [[1, '15-nghe-bac-1-mot-tu', 'word'], [3, '16-nghe-bac-3-cau-do', 'riddle']]) {
    await phone.evaluate((l) => {
      const a = window.__miloCola; a.state().profiles.siro.settings.listening = l; a.save(); a.renderHome();
    }, level);
    await phone.evaluate(() => document.querySelector('[data-topic="school"]').click());
    await sleep(200);
    await phone.evaluate(() => document.querySelector('[data-tab="listen"]').click());
    await sleep(800);
    // Bỏ qua các thẻ giới thiệu nếu có
    for (let i = 0; i < 6; i += 1) {
      const isIntro = await phone.evaluate(() => /Từ mới/.test((document.querySelector('.kind') || {}).textContent || ''));
      if (!isIntro) break;
      await phone.evaluate(() => document.querySelector('#next').click());
      await sleep(700);
    }
    const said = (await spoken(phone)).slice(-1)[0];
    const target = wordFromSpeech(said.text);
    ok('bậc ' + level + ' đọc đúng thứ phải đọc', !!target && (expect === 'word' ? said.text === target.say : said.text === target.riddle), said);
    const dom = await phone.evaluate(() => ({
      options: [...document.querySelectorAll('.option')].map((b) => ({ text: b.textContent.trim(), label: b.getAttribute('aria-label'), h: b.getBoundingClientRect().height })),
      ear: document.querySelector('.bigear').getBoundingClientRect().width,
      html: document.getElementById('app').innerHTML,
      clock: !!document.querySelector('.timer, .speedclock, #clock')
    }));
    ok('bậc ' + level + ': không có đồng hồ', !dom.clock);
    ok('bậc ' + level + ': nút nghe lại thật lớn', dom.ear >= 100, dom.ear);
    ok('bậc ' + level + ': hình đủ to để chạm', dom.options.every((o) => o.h >= 100), dom.options.map((o) => o.h));
    ok('bậc ' + level + ': lựa chọn chỉ là hình, không có chữ', dom.options.every((o) => !/[A-Za-zÀ-ỹ]/.test(o.text)), dom.options);
    const answerRe = new RegExp('\\b' + target.en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i');
    ok('bậc ' + level + ': chữ đáp án không có trong DOM', !answerRe.test(dom.html.replace(/aria-label="[^"]*"/g, '')), target.en);
    ok('bậc ' + level + ': chữ đáp án không lọt vào aria-label',
      dom.options.every((o) => !answerRe.test(o.label)), dom.options.map((o) => o.label));
    ok('bậc ' + level + ': trình đọc màn hình vẫn biết hình là gì (nghĩa tiếng Việt)',
      dom.options.every((o) => /Hình \d+: .+/.test(o.label)), dom.options.map((o) => o.label));
    if (level === 3) ok('câu đố không hiện chữ trên màn hình', !dom.html.includes(target.riddle));
    // Nghe lại nhiều lần không bị tính là gì
    const before = await phone.evaluate(() => JSON.stringify(window.__miloCola.state().profiles.siro.words));
    for (let i = 0; i < 4; i += 1) { await phone.evaluate(() => document.querySelector('#hear').click()); await sleep(120); }
    ok('nghe lại bốn lần không đổi tiến độ chút nào',
      before === await phone.evaluate(() => JSON.stringify(window.__miloCola.state().profiles.siro.words)));
    await shot(phone, name);
    await phone.evaluate(() => document.querySelector('#quit').click());
    await sleep(300);
    await phone.evaluate(() => { const h = document.querySelector('#home'); if (h) h.click(); });
    await sleep(200);
  }
  await phone.evaluate(() => { const a = window.__miloCola; a.state().profiles.siro.settings.listening = 'auto'; a.save(); a.renderHome(); });

  /* Truyện có từ chạm được */
  await phone.evaluate(() => document.querySelector('[data-topic="wild-animals"]').click());
  await sleep(200);
  await phone.evaluate(() => document.querySelector('[data-tab="story"]').click());
  await sleep(300);
  await shot(phone, '17-truyen-siro');
  const storyWords = await phone.evaluate(() => document.querySelectorAll('.tw').length);
  ok('truyện có từ đích chạm được', storyWords >= 4, storyWords);
  await phone.evaluate(() => document.querySelector('.tw').click());
  await sleep(200);
  ok('chạm từ trong truyện thì nghe riêng từ đó', !!(await spoken(phone)).slice(-1)[0].text);
  ok('bản dịch giấu sẵn với bé lớn', await phone.evaluate(() => document.querySelector('[data-vi-box]').hidden));

  /* Thử thách tốc độ không ghi lịch */
  await phone.evaluate(() => document.querySelector('[data-tab="speed"]').click());
  await sleep(800);
  const scheduleBefore = await phone.evaluate(() => JSON.stringify(Object.fromEntries(
    Object.entries(window.__miloCola.state().profiles.siro.words).map(([k, v]) => [k, [v.due, v.step, v.tests, v.level]]))));
  await shot(phone, '18-thu-thach-toc-do');
  for (let i = 0; i < 10; i += 1) {
    const done = await phone.evaluate(() => !!document.querySelector('.finish'));
    if (done) break;
    const said = (await spoken(phone)).slice(-1)[0];
    const target = wordFromSpeech(said.text);
    if (!target) break;
    const labels = await phone.evaluate(() => [...document.querySelectorAll('.option')].map((b) => b.getAttribute('aria-label')));
    await phone.evaluate((x) => document.querySelectorAll('.option')[x].click(), labels.findIndex((l) => l.endsWith(': ' + target.vi)));
    await sleep(900);
  }
  const scheduleAfter = await phone.evaluate(() => JSON.stringify(Object.fromEntries(
    Object.entries(window.__miloCola.state().profiles.siro.words).map(([k, v]) => [k, [v.due, v.step, v.tests, v.level]]))));
  const schedDiff = Object.keys(JSON.parse(scheduleAfter)).filter((k) =>
    JSON.stringify(JSON.parse(scheduleAfter)[k]) !== JSON.stringify(JSON.parse(scheduleBefore)[k]))
    .map((k) => [k, JSON.parse(scheduleBefore)[k], JSON.parse(scheduleAfter)[k]]);
  ok('thử thách tốc độ không đụng vào lịch ôn', scheduleBefore === scheduleAfter, schedDiff);
  await phone.evaluate(() => { const b = document.querySelector('#back'); if (b) b.click(); });
  await sleep(300);
  await phone.evaluate(() => { const h = document.querySelector('#home'); if (h) h.click(); });

  /* Cổng bố mẹ: giữ nút rồi phép tính */
  await phone.evaluate(() => document.querySelector('#parent-btn').click());
  await sleep(200);
  ok('chạm thường không mở được phần bố mẹ', !(await phone.evaluate(() => !!document.querySelector('.sheet'))));
  await phone.evaluate(() => document.querySelector('#parent-btn').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })));
  await sleep(1150);
  const math = await phone.evaluate(() => (document.querySelector('.math') || {}).textContent || '');
  ok('giữ nút thì hiện phép tính', /\d+ \+ \d+/.test(math), math);
  const [a, b] = math.match(/(\d+) \+ (\d+)/).slice(1).map(Number);
  await phone.evaluate((v) => { document.querySelector('#gate-answer').value = v; document.querySelector('#gate-ok').click(); }, a + b);
  await sleep(400);
  await shot(phone, '19-phu-huynh-tong-ket');
  const parentText = await phone.evaluate(() => document.body.textContent);
  ok('tổng kết gọi đúng tên là tổng kết, không phải AI', /Tổng kết về/.test(parentText) && !/AI tư vấn|AI Bố Mẹ/.test(parentText));
  ok('phụ huynh thấy từ sắp quên và cặp hay nhầm', /Sắp quên/.test(parentText) && /Hay nhầm/.test(parentText));
  ok('phụ huynh chọn được giọng và tốc độ', await phone.evaluate(() => !!document.querySelector('#voice-select') && !!document.querySelector('#rate')));
  const voiceOptions = await phone.evaluate(() => [...document.querySelectorAll('#voice-select option')].map((o) => o.textContent));
  ok('chỉ liệt kê giọng tiếng Anh', voiceOptions.length === 3 && !voiceOptions.some((v) => /vi-VN/.test(v)), voiceOptions);
  ok('app tự chọn giọng tự nhiên nhất trước', /Natural/.test(voiceOptions[0]), voiceOptions);

  /* Đổi tuổi của Bul ngay trong phụ huynh */
  await phone.evaluate(() => document.querySelector('#kid-seg [data-kid="bul"]').click());
  await sleep(300);
  await shot(phone, '20-phu-huynh-bul');
  const beforeAge = await phone.evaluate(() => {
    const a = window.__miloCola;
    return a.core.buildSession(a.data, a.state().profiles.bul, { idx: a.idx, hasVoice: true }).items.map((i) => i.type);
  });
  await phone.evaluate(() => document.querySelector('[data-seg="age"] [data-value="7"]').click());
  await sleep(400);
  const afterAge = await phone.evaluate(() => {
    const a = window.__miloCola;
    return { age: a.state().profiles.bul.settings.age,
      items: a.core.buildSession(a.data, a.state().profiles.bul, { idx: a.idx, hasVoice: true }).items.map((i) => i.type),
      text: document.body.textContent.slice(0, 400) };
  });
  ok('đổi tuổi trong phụ huynh thì buổi học đổi theo ngay',
    afterAge.age === 7 && afterAge.items.length > beforeAge.length &&
    afterAge.items.some((t) => ['spell', 'picture', 'phonics'].includes(t)),
    { beforeAge, after: afterAge.items });
  await phone.evaluate(() => document.querySelector('[data-seg="age"] [data-value="4"]').click());
  await sleep(300);
  ok('đổi lại 4 tuổi thì về chế độ bé nhỏ',
    await phone.evaluate(() => window.__miloCola.core.kidConfig(window.__miloCola.state().profiles.bul).little));

  /* ================= máy tính bảng ================= */
  const tablet = await newPage({ width: 834, height: 1112, isMobile: true, hasTouch: true, deviceScaleFactor: 1.5 });
  await tablet.evaluate(() => document.querySelector('[data-kid="siro"]').click());
  await shot(tablet, '21-may-tinh-bang-siro');
  await tablet.evaluate(() => document.querySelector('#start').click());
  await sleep(1000);
  await shot(tablet, '22-may-tinh-bang-buoi-hoc');
  const tabletSeen = await playSession(tablet, '23-tablet', {});
  await shot(tablet, '24-may-tinh-bang-xong-buoi');
  ok('buổi học trọn vẹn trên máy tính bảng', tabletSeen.length >= 10, tabletSeen);

  /* ================= máy không có giọng tiếng Anh ================= */
  const silent = await newPage({ width: 390, height: 844, isMobile: true, hasTouch: true }, 'none');
  await sleep(3400);   // app chờ danh sách giọng rồi mới kết luận
  await shot(silent, '25-may-chua-co-giong');
  const silentText = await silent.evaluate(() => document.body.textContent);
  ok('máy không có giọng thì app nói rõ thay vì im lặng', /chưa có giọng/.test(silentText), silentText.slice(0, 300));
  await silent.evaluate(() => document.querySelector('[data-kid="siro"]').click());
  await silent.evaluate(() => document.querySelector('#start').click());
  await sleep(700);
  ok('không có giọng thì buổi học vẫn chạy được', await silent.evaluate(() => !!document.querySelector('.stage')));

  /* ================= offline ================= */
  const offline = await newPage({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await offline.evaluate(() => navigator.serviceWorker.ready.then(() => true));
  await sleep(800);
  const cached = await offline.evaluate(async () => {
    const keys = await caches.keys();
    const c = await caches.open(keys[0]);
    return { keys, files: (await c.keys()).length };
  });
  ok('service worker đã đệm toàn bộ app', cached.files >= 12, cached);
  await offline.setOfflineMode(true);
  await offline.reload({ waitUntil: 'domcontentloaded' });
  await sleep(600);
  ok('tắt mạng mở lại vẫn vào được app', /Ai học nào/.test(await offline.evaluate(() => document.body.textContent)));
  await offline.evaluate(() => document.querySelector('[data-kid="bul"]').click());
  await offline.evaluate(() => document.querySelector('#start').click());
  await sleep(1000);
  await shot(offline, '26-offline-bul-hoc');
  ok('offline vẫn học được một buổi', await offline.evaluate(() => !!document.querySelector('.stage')));
  await offline.setOfflineMode(false);

  /* Không yêu cầu mạng nào ra ngoài, không alert */
  const external = errors.filter((e) => /https?:\/\/(?!127\.0\.0\.1)/.test(e));
  ok('không có yêu cầu mạng ra ngoài', external.length === 0, external);
  ok('không có lỗi trang hay 404', errors.length === 0, errors.slice(0, 6));

  await browser.close();
  server.close();
  console.log('\n' + pass + '/' + (pass + fail) + ' kiểm thử trình duyệt đạt');
  console.log('Ảnh chụp ở ' + SHOTS);
  if (failures.length) { console.log('\nCHƯA ĐẠT:'); failures.forEach((f) => console.log('  ✗ ' + f)); process.exit(1); }
})().catch((e) => { console.error('\nHỎNG:', e); server.close(); process.exit(1); });

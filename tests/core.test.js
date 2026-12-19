/* Kiểm thử lõi của Milo và Cola — chạy: node tests/core.test.js
 * Dùng dữ liệu thật trong js/data.js, không dùng dữ liệu giả, vì một buổi học
 * chỉ đúng trên giấy thì không đáng gì cả.
 */
'use strict';
const C = require('../js/core.js');
const DATA = require('../js/data.js');
const idx = C.indexData(DATA);

let pass = 0, fail = 0;
const failures = [];
function ok(name, cond, extra) {
  if (cond) { pass += 1; }
  else { fail += 1; failures.push(name + (extra !== undefined ? '  →  ' + JSON.stringify(extra) : '')); }
}
function eq(name, a, b) { ok(name, JSON.stringify(a) === JSON.stringify(b), { got: a, want: b }); }
let seed = 42;
function rng() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }
function freshState() { return C.newState(); }
function learn(profile, wordId, day, outcome, opts) {
  return C.record(profile, wordId, Object.assign({ day, type: 'listen', outcome }, opts || {}));
}
// Cho một hồ sơ học thật nhiều buổi liên tiếp, bé trả lời theo một kịch bản.
function simulate(profile, days, answer) {
  const sessions = [];
  for (let d = 0; d < days; d += 1) {
    const day = C.addDays('2026-12-19', d);
    const plan = C.buildSession(DATA, profile, { idx, day, rng });
    sessions.push({ day, plan });
    let reviews = 0, fresh = 0;
    plan.items.forEach((item) => {
      if (item.type === 'move') return;
      if (item.type === 'memory') {
        item.wordIds.forEach((id) => C.record(profile, id, { day, type: 'memory', outcome: 'exposure' }));
        return;
      }
      if (item.type === 'intro' || item.type === 'speak') {
        C.record(profile, item.wordId, { day, type: item.type, outcome: 'exposure' });
        return;
      }
      const outcome = answer(item, d, profile.words[item.wordId]);
      C.record(profile, item.wordId, { day, type: item.type, outcome: outcome.outcome || outcome, hintUsed: outcome.hintUsed });
      if (item.isNew) fresh += 1; else reviews += 1;
    });
    C.finishSession(profile, { seconds: 420, items: plan.items.length, reviewsDone: reviews, newDone: fresh, firstTry: 0, corrected: 0 }, { day });
  }
  return sessions;
}

/* ---------- dữ liệu thật ---------- */
ok('21 chủ đề', idx.topics.length === 21, idx.topics.length);
ok('đúng 400 từ riêng biệt', idx.words.length === 400, idx.words.length);
ok('emoji không trùng trên toàn bộ dữ liệu', new Set(idx.words.map((w) => w.emoji)).size === idx.words.length);
ok('mọi từ có find/riddle/examples', idx.words.every((w) => w.find && w.riddle && w.examples.length));
ok('160 từ mức 1, 166 mức 2, 74 mức 3', [1,2,3].map((n) => idx.words.filter((w) => w.difficulty === n).length).join('/') === '160/166/74');
ok('Bul gặp được 158 từ mức 1 ngoài chủ đề Thời gian', idx.words.filter((w) => w.difficulty === 1 && !idx.topicOf[w.id].olderOnly).length === 158);
ok('chỉ Thời gian là chủ đề bé lớn', idx.topics.filter((t) => t.olderOnly).map((t) => t.id).join() === 'time');

/* ---------- hai hồ sơ, đúng người ---------- */
{
  const st = freshState();
  eq('Siro 7 tuổi, gấu Milo', [C.KIDS[0].name, st.profiles.siro.settings.age, C.KIDS[0].bear], ['Siro', 7, 'Milo']);
  eq('Bul 4 tuổi, gấu Cola', [C.KIDS[1].name, st.profiles.bul.settings.age, C.KIDS[1].bear], ['Bul', 4, 'Cola']);
  ok('Milo lớn hơn Cola (Siro học với Milo)', st.profiles.siro.settings.age > st.profiles.bul.settings.age);

  learn(st.profiles.siro, 'school-book', '2026-12-19', 'first');
  C.finishSession(st.profiles.siro, { seconds: 400, items: 12, reviewsDone: 6, newDone: 3 }, { day: '2026-12-19' });
  ok('tiến độ của Siro không lẫn sang Bul', !st.profiles.bul.words['school-book']);
  ok('sao, hình dán, chuỗi ngày tách riêng',
    st.profiles.bul.stars === 0 && st.profiles.bul.stickers.length === 0 && st.profiles.bul.streak.count === 0);
  ok('Siro có sao nhờ ôn lại', st.profiles.siro.reviewStars === 3, st.profiles.siro.reviewStars);
  C.resetProfile(st, 'siro');
  ok('đặt lại Siro không đụng Bul', Object.keys(st.profiles.siro.words).length === 0 && st.profiles.bul.settings.age === 4);
  ok('đặt lại vẫn giữ đúng tuổi mặc định', st.profiles.siro.settings.age === 7);
}

/* ---------- lịch ôn ---------- */
{
  const p = freshState().profiles.siro;
  let ws = learn(p, 'school-book', '2026-12-19', 'first');
  eq('đúng lần đầu: mai gặp lại', ws.due, '2026-12-20');
  ok('một lần đúng chưa giãn lịch', ws.step === 0);
  ws = learn(p, 'school-book', '2026-12-19', 'first');
  ok('đúng thêm trong cùng ngày không thổi phồng lịch', ws.step === 0 && ws.due === '2026-12-20', ws);
  ws = learn(p, 'school-book', '2026-12-20', 'first');
  ok('hai ngày khác nhau đúng ngay lần đầu mới giãn', ws.step === 1 && ws.due === '2026-12-22', ws);
  ws = learn(p, 'school-book', '2026-12-22', 'first');
  ok('khoảng 2 ngày được lặp lại trước khi giãn tiếp', ws.step === 1 && ws.due === '2026-12-24');
  ws = learn(p, 'school-book', '2026-12-24', 'first');
  ok('rồi mới lên 4 ngày', ws.step === 2 && ws.due === '2026-12-28', ws);

  // Sai rồi tự sửa
  ws = learn(p, 'school-book', '2026-12-28', 'corrected', { confusedWith: ['school-notebook'] });
  ok('sai rồi sửa: mai gặp lại, khoảng ôn lùi một nấc', ws.due === '2026-12-29' && ws.step === 1, ws);
  ok('nhớ từ hay nhầm', ws.confusions['school-notebook'] === 1);
  ws = learn(p, 'school-book', '2026-12-28', 'first');
  ok('đúng lại trong chính buổi đó không xoá được lần chật vật', ws.due === '2026-12-29' && ws.step === 1, ws);

  // Gợi ý
  const p2 = freshState().profiles.siro;
  learn(p2, 'school-pen', '2026-12-19', 'first');
  let w2 = learn(p2, 'school-pen', '2026-12-20', 'first', { hintUsed: true });
  ok('mở gợi ý không bị phạt nhưng lịch không giãn', w2.step === 0 && w2.due === '2026-12-21' && w2.hints === 1 && w2.firstTry === 2, w2);

  // Phải xem đáp án
  const p3 = freshState().profiles.siro;
  ['2026-12-19', '2026-12-20', '2026-12-22', '2026-12-24'].forEach((d) => learn(p3, 'school-pen', d, 'first'));
  let w3 = learn(p3, 'school-pen', '2026-12-28', 'missed');
  ok('phải xem đáp án: lùi hai nấc, mai gặp lại', w3.step === 0 && w3.due === '2026-12-29', w3);

  // Bé nhỏ gặp lại dày hơn
  const little = freshState().profiles.bul;
  ['2026-12-19', '2026-12-20', '2026-12-22', '2026-12-24', '2026-12-27', '2026-12-30', '2027-01-04', '2027-01-09']
    .forEach((d) => learn(little, 'school-book', d, 'first'));
  const lw = little.words['school-book'];
  ok('lịch của Bul dày hơn của Siro ở mọi nấc',
    C.INTERVALS_LITTLE.every((v, i) => v <= C.INTERVALS[i]) && C.INTERVALS_LITTLE[6] < C.INTERVALS[6]);
  ok('từ chắc nhất của Bul cũng chỉ giãn tới 21 ngày', C.intervalOf({ step: 99 }, little) === 21);
  ok('Bul đã có từ chắc', C.isSure(lw), lw);

  // Thử thách tốc độ và thẻ nhớ không ghi lịch
  const p4 = freshState().profiles.siro;
  learn(p4, 'school-book', '2026-12-19', 'first');
  const before = JSON.stringify([p4.words['school-book'].due, p4.words['school-book'].step, p4.words['school-book'].tests]);
  C.record(p4, 'school-book', { day: '2026-12-20', type: 'listen', outcome: 'first', counts: false });
  C.record(p4, 'school-book', { day: '2026-12-20', type: 'memory', outcome: 'exposure' });
  C.record(p4, 'school-book', { day: '2026-12-20', type: 'speak', outcome: 'exposure' });
  eq('tốc độ, thẻ nhớ và nói theo không đổi lịch ôn',
    JSON.stringify([p4.words['school-book'].due, p4.words['school-book'].step, p4.words['school-book'].tests]), before);
}

/* ---------- bậc thang nghe ---------- */
{
  const p = freshState().profiles.siro;
  const w = idx.byId['school-book'];
  eq('bậc 1 chỉ đọc đúng từ', C.listeningPrompt(w, 1), { text: 'book', kind: 'word' });
  eq('bậc 2 đọc câu ngắn', C.listeningPrompt(w, 2).text, w.find);
  eq('bậc 3 mới là câu đố', C.listeningPrompt(w, 3).text, w.riddle);
  ok('câu đố không chứa đáp án (trừ orange đã biết)',
    idx.words.filter((x) => new RegExp('\\b' + x.en + '\\b', 'i').test(x.riddle)).length <= 1);

  let ws = learn(p, w.id, '2026-12-19', 'first');
  ok('một ngày đúng chưa lên bậc', ws.level === 1);
  ws = learn(p, w.id, '2026-12-19', 'first');
  ok('đúng nhiều lần trong một ngày cũng chưa lên', ws.level === 1);
  ws = learn(p, w.id, '2026-12-20', 'first');
  ok('hai ngày đúng ngay lần đầu thì lên câu ngắn', ws.level === 2, ws);
  ws = learn(p, w.id, '2026-12-22', 'corrected');
  ok('một lần lỡ tay không tụt bậc', ws.level === 2);
  ws = learn(p, w.id, '2026-12-23', 'corrected');
  ok('chật vật hai lần liên tiếp thì xuống bậc', ws.level === 1, ws);
  ['2026-12-24', '2026-12-25', '2026-12-27', '2026-12-29'].forEach((d) => learn(p, w.id, d, 'first'));
  ok('lên được tới câu đố', p.words[w.id].level === 3, p.words[w.id]);
  ws = learn(p, w.id, '2027-01-05', 'missed');
  ok('không tìm ra đáp án thì xuống bậc ngay cho đỡ nản', ws.level === 2);

  const p2 = freshState().profiles.siro;
  learn(p2, w.id, '2026-12-19', 'first', { hintUsed: true });
  learn(p2, w.id, '2026-12-20', 'first', { hintUsed: true });
  ok('đúng nhờ gợi ý thì đứng yên, không lên không xuống', p2.words[w.id].level === 1);

  p.settings.listening = 1;
  ok('phụ huynh ép được bậc cố định', C.listeningLevel(p, p.words[w.id]) === 1);
  p.settings.listening = 3;
  ok('kể cả ép lên câu đố', C.listeningLevel(p, p.words[w.id]) === 3);

  // Bài không phải nghe thì không đổi bậc nghe
  const p3 = freshState().profiles.siro;
  C.record(p3, w.id, { day: '2026-12-19', type: 'spell', outcome: 'first' });
  C.record(p3, w.id, { day: '2026-12-20', type: 'spell', outcome: 'first' });
  ok('đánh vần giỏi không có nghĩa là nghe câu đố được', p3.words[w.id].level === 1);

  // Bul không lên câu đố trong chế độ tự động
  const bul = freshState().profiles.bul;
  ['2026-12-19', '2026-12-20', '2026-12-22', '2026-12-24', '2026-12-27'].forEach((d) => learn(bul, w.id, d, 'first'));
  ok('Bul dừng ở câu ngắn', C.listeningLevel(bul, bul.words[w.id]) === 2, bul.words[w.id].level);
  bul.settings.listening = 3;
  ok('nhưng bố mẹ vẫn ghi đè được cho Bul', C.listeningLevel(bul, bul.words[w.id]) === 3);
}

/* ---------- hình nhiễu ---------- */
{
  const st = freshState();
  let bad = 0, checked = 0;
  idx.words.forEach((w) => {
    [1, 2, 3].forEach((level) => {
      const opts = C.pickOptions(idx, w, { level, rng, cfg: C.kidConfig(st.profiles.siro) });
      checked += 1;
      if (new Set(opts.map((o) => o.emoji)).size !== opts.length) bad += 1;
      if (!opts.some((o) => o.id === w.id)) bad += 1;
      if (new Set(opts.map((o) => o.id)).size !== opts.length) bad += 1;
    });
  });
  ok('mọi từ ở mọi bậc đều có hình không trùng nhau', bad === 0, { bad, checked });

  const cBul = C.kidConfig(st.profiles.bul), cSiro = C.kidConfig(st.profiles.siro);
  const w = idx.byId['school-book'];
  eq('Bul bắt đầu với hai hình', C.pickOptions(idx, w, { level: 1, cfg: cBul, brandNew: true, rng }).length, 2);
  eq('Bul tối đa ba hình', C.pickOptions(idx, w, { level: 2, cfg: cBul, ws: { tests: 9, confusions: {} }, rng }).length, 3);
  eq('Siro bậc 1 có ba hình', C.pickOptions(idx, w, { level: 1, cfg: cSiro, rng }).length, 3);
  eq('Siro bậc 3 có bốn hình', C.pickOptions(idx, w, { level: 3, cfg: cSiro, ws: { tests: 9, confusions: {} }, rng }).length, 4);

  const far = C.pickOptions(idx, w, { level: 1, cfg: cSiro, rng }).filter((o) => o.id !== w.id);
  ok('bậc 1 lấy hình ở chủ đề khác hẳn', far.every((o) => idx.topicOf[o.id].id !== 'school'), far.map((o) => o.id));
  const near = C.pickOptions(idx, w, { level: 2, cfg: cSiro, rng }).filter((o) => o.id !== w.id);
  ok('bậc 2 lấy hình cùng chủ đề', near.every((o) => idx.topicOf[o.id].id === 'school'), near.map((o) => o.id));
  const tricky = C.pickOptions(idx, w, { level: 3, cfg: cSiro, ws: { tests: 5, confusions: { 'school-notebook': 4 } }, rng });
  ok('bậc 3 cố tình đưa lại từ bé hay nhầm', tricky.some((o) => o.id === 'school-notebook'), tricky.map((o) => o.id));
  ok('hình nhiễu của Bul cũng hợp tuổi',
    idx.words.filter((x) => x.difficulty === 1).every((x) =>
      C.pickOptions(idx, x, { level: 1, cfg: cBul, rng }).every((o) => o.difficulty === 1)));
}

/* ---------- buổi học của hai bé thật sự khác nhau ---------- */
{
  seed = 7;
  const st = freshState();
  const bulSessions = simulate(st.profiles.bul, 30, (item, d) => (d + item.wordId.length) % 4 === 0 ? 'corrected' : 'first');
  seed = 7;
  const siroSessions = simulate(st.profiles.siro, 30, (item, d) => (d + item.wordId.length) % 4 === 0 ? 'corrected' : 'first');
  const types = (list) => new Set(list.flatMap((s) => s.plan.items.map((i) => i.type)));
  const bulTypes = types(bulSessions), siroTypes = types(siroSessions);

  ok('buổi của Bul không có đánh vần', !bulTypes.has('spell'), [...bulTypes]);
  ok('buổi của Bul không có chọn chữ hay âm vị', !bulTypes.has('picture') && !bulTypes.has('phonics'), [...bulTypes]);
  ok('buổi của Bul có vận động, nghe, nói theo, thẻ nhớ',
    ['move', 'listen', 'speak', 'memory', 'intro'].every((t) => bulTypes.has(t)), [...bulTypes]);
  ok('buổi của Siro có đánh vần và chọn chữ', siroTypes.has('spell') && siroTypes.has('picture'), [...siroTypes]);
  ok('Bul không có thử thách tốc độ, Siro thì có',
    C.kidConfig(st.profiles.bul).speedGame === false && C.kidConfig(st.profiles.siro).speedGame === true);
  ok('không bé nào có đồng hồ trong buổi học',
    C.kidConfig(st.profiles.bul).clock === false && C.kidConfig(st.profiles.siro).clock === false);

  const bulLens = bulSessions.map((s) => s.plan.items.length);
  const siroLens = siroSessions.map((s) => s.plan.items.length);
  ok('buổi của Bul khoảng mười tới mười hai lượt', bulLens.every((n) => n >= 8 && n <= 12), bulLens);
  ok('buổi của Siro dài hơn hẳn', Math.max(...siroLens) > Math.max(...bulLens) + 3, { bulLens, siroLens });
  ok('Bul gặp rất ít từ mới mỗi buổi', bulSessions.every((s) => s.plan.newCount <= 3), bulSessions.map((s) => s.plan.newCount));

  const bulWords = bulSessions.flatMap((s) => s.plan.items.map((i) => i.wordId).filter(Boolean));
  ok('nội dung khó không lọt vào buổi của Bul',
    bulWords.every((id) => idx.byId[id].difficulty === 1),
    bulWords.filter((id) => idx.byId[id].difficulty !== 1).slice(0, 5));
  ok('chủ đề Thời gian không xuất hiện với Bul', bulWords.every((id) => idx.topicOf[id].id !== 'time'));
  ok('Siro đi xa hơn Bul sau cùng một tháng',
    Object.keys(st.profiles.siro.words).length > Object.keys(st.profiles.bul.words).length,
    [Object.keys(st.profiles.siro.words).length, Object.keys(st.profiles.bul.words).length]);
  ok('cả hai đều có từ chắc sau một tháng học đều',
    C.parentSummary(DATA, st.profiles.bul, { idx, day: '2027-01-18' }).sure.length > 0 &&
    C.parentSummary(DATA, st.profiles.siro, { idx, day: '2027-01-18' }).sure.length > 0);

  // Ôn trộn chủ đề, từ mới đi theo một chủ đề
  const late = siroSessions[25].plan;
  const reviewTopics = late.items.filter((i) => i.wordId && !i.isNew && i.type !== 'speak').map((i) => idx.topicOf[i.wordId].id);
  ok('phần ôn trộn nhiều chủ đề', new Set(reviewTopics).size >= 2, reviewTopics);
  ok('không hai từ ôn cùng chủ đề đứng cạnh nhau một cách thừa thãi',
    reviewTopics.filter((t, i) => i && t === reviewTopics[i - 1]).length <= 2, reviewTopics);

  // Từ mới được giới thiệu trước, kiểm tra sau vài câu
  const first = siroSessions[0].plan.items;
  ok('từ mới không bị hỏi ngay lập tức', first.every((item, i) => {
    if (item.type !== 'intro') return true;
    const check = first.findIndex((x, j) => j > i && x.wordId === item.wordId && x.type !== 'intro' && x.type !== 'speak' && x.type !== 'memory');
    return check === -1 || check - i >= 2;
  }), first.map((i) => i.type + ':' + i.wordId));

  // Một từ không gặp mãi một dạng
  const busy = Object.values(st.profiles.siro.words).filter((ws) => ws.tests >= 6);
  ok('từ học lâu đã gặp nhiều dạng bài',
    busy.length > 0 && busy.every((ws) => Object.keys(ws.typeCounts).length >= 3),
    busy.slice(0, 3).map((ws) => ws.typeCounts));

  // Nhiều từ đến hạn thì ít từ mới
  const p = freshState().profiles.siro;
  idx.words.slice(0, 40).forEach((w) => learn(p, w.id, '2026-12-01', 'first'));
  const crowded = C.buildSession(DATA, p, { idx, day: '2026-12-19', rng });
  ok('đống từ cũ đang lung lay thì chỉ thêm một từ mới', crowded.newCount === 1 && crowded.reviewCount >= 10, crowded);

  // Máy không có giọng đọc
  const silent = C.buildSession(DATA, freshState().profiles.siro, { idx, day: '2026-12-19', rng, hasVoice: false });
  ok('không có giọng đọc thì buổi bỏ bài nghe và nói',
    silent.items.every((i) => i.type !== 'listen' && i.type !== 'speak' && i.type !== 'move'), silent.items.map((i) => i.type));
  const silentBul = C.buildSession(DATA, freshState().profiles.bul, { idx, day: '2026-12-19', rng, hasVoice: false });
  ok('Bul không có giọng đọc vẫn có thẻ hình và thẻ nhớ để chơi', silentBul.items.length >= 5, silentBul.items.map((i) => i.type));
}

/* ---------- từ sai quay lại trong chính buổi ---------- */
{
  const queue = ['a', 'b', 'c', 'd', 'e', 'f'].map((id) => ({ type: 'listen', wordId: id }));
  const counts = {};
  C.requeue(queue, 0, queue[0], counts);
  eq('từ sai quay lại sau vài câu', queue.map((i) => i.wordId), ['a', 'b', 'c', 'd', 'a', 'e', 'f']);
  ok('lần quay lại được đánh dấu', queue[4].repeat === true);
  C.requeue(queue, 4, queue[4], counts);
  C.requeue(queue, 4, queue[4], counts);
  ok('tối đa hai lần quay lại để buổi học vẫn kết thúc được', queue.filter((i) => i.wordId === 'a').length === 3, queue.map((i) => i.wordId));
  const q2 = [{ type: 'memory', wordIds: ['a'] }];
  C.requeue(q2, 0, q2[0], {});
  ok('thẻ nhớ không quay lại', q2.length === 1);
}

/* ---------- đổi tuổi trong phụ huynh thì app đổi theo ---------- */
{
  const st = freshState();
  const bul = st.profiles.bul;
  simulate(bul, 12, () => 'first');
  const before = C.buildSession(DATA, bul, { idx, day: '2027-01-05', rng });
  ok('trước khi đổi tuổi: không đánh vần', before.items.every((i) => i.type !== 'spell'));
  bul.settings.age = 7; bul.settings.sessionMinutes = 8;
  const after = C.buildSession(DATA, bul, { idx, day: '2027-01-05', rng });
  ok('sau khi lên 7 tuổi: buổi dài hơn và có bài đọc chữ',
    after.items.length > before.items.length &&
    after.items.some((i) => ['spell', 'picture', 'phonics'].includes(i.type)),
    { before: before.items.map((i) => i.type), after: after.items.map((i) => i.type) });
  ok('lịch ôn cũng giãn ra theo tuổi', C.kidConfig(bul).intervals[6] === 60);
  ok('tiến độ cũ không mất khi đổi tuổi', Object.keys(bul.words).length > 10);
  bul.settings.age = 4; bul.settings.difficulty = 'harder';
  ok('bố mẹ nâng độ khó cho bé nhỏ được', C.kidConfig(bul).maxDifficulty === 2);
}

/* ---------- xuất nhập, tổng kết trung thực ---------- */
{
  const st = freshState();
  simulate(st.profiles.siro, 6, (i, d) => (d % 3 === 0 ? 'corrected' : 'first'));
  simulate(st.profiles.bul, 4, () => 'first');
  const text = C.exportState(st);
  const back = C.importState(text);
  eq('xuất rồi nhập lại giữ nguyên tiến độ',
    [Object.keys(back.profiles.siro.words).length, back.profiles.siro.stars, back.profiles.bul.settings.age, back.profiles.siro.sessions.length],
    [Object.keys(st.profiles.siro.words).length, st.profiles.siro.stars, 4, st.profiles.siro.sessions.length]);
  ok('file xuất không chứa giọng của máy cũ', !/voiceURI/.test(text));
  ['không phải json', '{"app":"khac","profiles":{}}', '{"profiles":{}}', '[]'].forEach((bad, i) => {
    let threw = false;
    try { C.importState(bad); } catch (e) { threw = /./.test(e.message); }
    ok('file nhập hỏng bị từ chối tử tế #' + i, threw);
  });
  ok('dữ liệu hỏng trong localStorage không làm trắng màn hình',
    C.normalizeState({ profiles: { siro: { words: { x: { step: 99, level: -3, due: 'hôm qua' } }, settings: { age: 400 } } } }).profiles.siro.words.x.step === 6);

  const empty = C.parentSummary(DATA, freshState().profiles.bul, { idx, day: '2026-12-19' });
  ok('chưa có dữ liệu thì tổng kết nói thẳng là chưa có', /chưa học buổi nào/.test(empty.notes[0]), empty.notes);
  const sum = C.parentSummary(DATA, st.profiles.siro, { idx, day: '2026-12-25' });
  ok('tổng kết nhắc đúng tên và con số thật', sum.notes[0].includes('Siro') && /\d+ từ/.test(sum.notes[0]), sum.notes);
  ok('tổng kết không tự nhận là AI', !/\bAI\b/.test(sum.notes.join(' ')));
}

/* ---------- đánh vần và âm vị ---------- */
{
  ok('từ ngắn thì ghép chữ cái', C.spellingTask(idx.byId['school-book'], rng).kind === 'build');
  const long = idx.words.filter((w) => C.letters(w).length > 6)[0];
  const task = C.spellingTask(long, rng);
  ok('từ dài thì điền chữ còn thiếu', task.kind === 'missing' && task.choices.includes(task.answer[task.position]), task);
  ok('mọi từ đều dựng được bài đánh vần', idx.words.every((w) => {
    const t = C.spellingTask(w, rng);
    return t.kind === 'build' ? t.tiles.slice().sort().join('') === t.answer.split('').sort().join('') : t.choices.length === 3;
  }));
  ok('thẻ chữ không xếp sẵn đáp án', idx.words.filter((w) => C.letters(w).length <= 6 && C.letters(w).length > 2)
    .every((w) => { const t = C.spellingTask(w, () => 0.999); return t.tiles.join('') !== t.answer || new Set(t.answer).size === 1; }));
  ok('âm đầu luôn có đáp án trong lựa chọn', idx.words.every((w) => {
    const t = C.phonicsChoices(w, idx, rng); return t.choices.includes(t.answer) && t.choices.length === 3;
  }));
}

/* ---------- chuỗi ngày không trách móc ---------- */
{
  const p = freshState().profiles.siro;
  ['2026-12-19', '2026-12-20', '2026-12-21'].forEach((day) => C.finishSession(p, { seconds: 300, reviewsDone: 4, newDone: 2 }, { day }));
  eq('ba ngày liên tiếp', p.streak.count, 3);
  C.finishSession(p, { seconds: 300, reviewsDone: 4, newDone: 2 }, { day: '2026-12-21' });
  eq('học hai buổi một ngày không nhân đôi chuỗi', p.streak.count, 3);
  C.finishSession(p, { seconds: 300, reviewsDone: 4, newDone: 2 }, { day: '2026-12-26' });
  eq('nghỉ mấy ngày thì chuỗi bắt đầu lại lặng lẽ', [p.streak.count, p.streak.best], [1, 3]);
  ok('tuần này học mấy ngày tính đúng', C.daysThisWeek(p, '2026-12-26') === 3);
  const reviewHeavy = freshState().profiles.siro;
  const r = C.finishSession(reviewHeavy, { seconds: 300, reviewsDone: 10, newDone: 0 }, { day: '2026-12-19' });
  const newOnly = C.finishSession(freshState().profiles.siro, { seconds: 300, reviewsDone: 0, newDone: 5 }, { day: '2026-12-19' });
  ok('ôn lại được thưởng nhiều hơn học mới', r.stars > newOnly.stars, [r.stars, newOnly.stars]);
}

{
  // Chạm thẻ hình không được làm một từ kẹt giữa "mới" và "đến hạn"
  const p = freshState().profiles.siro;
  C.record(p, 'school-book', { day: '2026-12-19', type: 'intro', outcome: 'exposure' });
  C.record(p, 'school-pen', { day: '2026-12-19', type: 'listen', outcome: 'first', counts: false });
  const plan = C.buildSession(DATA, p, { idx, day: '2026-12-20', rng });
  ok('từ mới chỉ xem qua vẫn được dạy tử tế', plan.items.some((i) => i.wordId === 'school-book' && i.type === 'intro'), plan.items);
  ok('từ gặp trong thử thách tốc độ không bị kẹt', C.newWords(idx, p, 10, C.kidConfig(p)).length > 0);
}

console.log('\n' + pass + '/' + (pass + fail) + ' kiểm thử đạt');
if (failures.length) { console.log('\nCHƯA ĐẠT:'); failures.forEach((f) => console.log('  ✗ ' + f)); process.exit(1); }
console.log('Lõi ổn: lịch ôn, bậc thang nghe, hai hồ sơ, hai độ tuổi, buổi học và xuất nhập.');

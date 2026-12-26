/* 南大词汇 · 考试引擎：模拟考试 / A级专项 / B级专项 / 批改与回顾 */
(function () {
'use strict';
const LETTERS = 'ABCDEFGHIJKLMNOPQRST';
let session = null;   // {mode, pid, bIds, ansA, ansB, instant, submitted, remaining, timerId, selChip, armedBlank, startTs}
let pbInstant = true;

function clearTimer() { if (session && session.timerId) { clearInterval(session.timerId); session.timerId = null; } }

/* ---------- 组卷 ---------- */
function pickBQuestions(n) {
  const seen = id => Store.data.stats[(BQ.find(q => q.id === id) || {}).w];
  const wrongIds = Store.data.wrong.filter(x => x.t === 'B').map(x => x.id);
  const pool = BQ.slice();
  const priority = U.shuffle(pool.filter(q => wrongIds.includes(q.id)))
    .concat(U.shuffle(pool.filter(q => !wrongIds.includes(q.id) && !seen(q.id))))
    .concat(U.shuffle(pool.filter(q => !wrongIds.includes(q.id) && seen(q.id))));
  const out = []; const used = {};
  for (const q of priority) { if (!used[q.id]) { used[q.id] = 1; out.push(q.id); if (out.length >= n) break; } }
  return out;
}
function pickPassage() {
  const best = Store.data.best;
  const sorted = PASSAGES.slice().sort((a, b) => ((best[a.id] || {}).score || 0) - ((best[b.id] || {}).score || 0));
  const weak = sorted.slice(0, 3);
  return weak[Math.floor(Math.random() * weak.length)].id;
}

/* ---------- 入口 ---------- */
const EXAM = {
  pause() { clearTimer(); },
  render(view, arg, app) {
    clearTimer();
    if (view === 'exam') {
      if (session && session.mode === 'exam' && !session.submitted) return renderSession(app);
      return renderExamIntro(app);
    }
    if (view === 'pa') {
      if (session && session.mode === 'pa' && !session.submitted && arg === 'resume') return renderSession(app);
      return renderPaPicker(app);
    }
    if (view === 'pb') {
      if (session && session.mode === 'pb' && !session.submitted && arg === 'resume') return renderSession(app);
      return renderPbPicker(app);
    }
  },
  startExam() {
    clearTimer();
    session = { mode: 'exam', pid: pickPassage(), bIds: pickBQuestions(12), ansA: {}, ansB: {}, instant: false, submitted: false, remaining: 1800, timerId: null, selChip: null, armedBlank: null, startTs: Date.now() };
    Router.current = 'exam';
    U.$$('#navLinks a').forEach(a => a.classList.toggle('active', a.dataset.nav === 'exam'));
    renderSession(U.$('#app')); window.scrollTo({ top: 0 });
    U.toast('模拟考试开始 · 30 分钟限时', 'info');
  },
  startPa(pid) {
    clearTimer();
    session = { mode: 'pa', pid, bIds: [], ansA: {}, ansB: {}, instant: false, submitted: false, remaining: 0, timerId: null, selChip: null, armedBlank: null, startTs: Date.now() };
    Router.current = 'pa';
    U.$$('#navLinks a').forEach(a => a.classList.toggle('active', a.dataset.nav === 'pa'));
    renderSession(U.$('#app')); window.scrollTo({ top: 0 });
  },
  startPb(ids, instant) {
    clearTimer();
    session = { mode: 'pb', pid: null, bIds: ids, ansA: {}, ansB: {}, instant, submitted: false, remaining: 0, timerId: null, selChip: null, armedBlank: null, startTs: Date.now() };
    Router.current = 'pb';
    U.$$('#navLinks a').forEach(a => a.classList.toggle('active', a.dataset.nav === 'pb'));
    renderSession(U.$('#app')); window.scrollTo({ top: 0 });
  }
};
window.EXAM = EXAM;

/* ---------- 模考引导页 ---------- */
function renderExamIntro(app) {
  app.innerHTML = '<div class="view"><h2 class="section-title">全真模拟考试</h2>' +
    '<p class="section-sub">完全按照期末 Part IV Vocabulary 结构组卷，限时 30 分钟，交卷后逐题批改。</p>' +
    '<div class="card panel" style="max-width:640px"><h3>📋 本卷结构</h3>' +
    '<div class="history-item"><span class="tag tag-a">Section A</span><div class="history-meta"><b>A级词 · 选词填空</b>15 空 · 20 词词库 · 每词限用一次</div><span class="history-score" style="font-size:17px">15分</span></div>' +
    '<div class="history-item"><span class="tag tag-b">Section B</span><div class="history-meta"><b>B级词 · 单项选择</b>12 句 · 四选一</div><span class="history-score" style="font-size:17px">12分</span></div>' +
    '<div class="history-item"><span class="tag tag-info">限时</span><div class="history-meta"><b>30:00</b>倒计时结束自动交卷</div><span class="history-score" style="font-size:17px">27分</span></div>' +
    '<div class="exam-actions"><button class="btn btn-primary" id="examGo">▶ 开始考试</button>' +
    '<span class="exam-note">语篇优先抽取你尚未练熟的；选择题优先抽取未测与错题。</span></div></div></div>';
  U.$('#examGo').onclick = () => EXAM.startExam();
}

/* ---------- A级专项选择 ---------- */
function renderPaPicker(app) {
  const best = Store.data.best;
  app.innerHTML = '<div class="view"><h2 class="section-title">A级专项 · 选词填空</h2>' +
    '<p class="section-sub">7 篇语篇（1 篇官方样卷 + 6 篇原创仿真），每篇 15 空。不限时，提交后逐空批改。</p>' +
    '<div class="pick-grid stagger">' + PASSAGES.map(p => {
      const b = best[p.id];
      return '<div class="card pick-card" data-pid="' + p.id + '"><span class="tag ' + (p.tag === '官方样卷' ? 'tag-b' : 'tag-a') + '">' + p.tag + '</span>' +
        (b ? '<span class="pick-best">最佳 ' + b.score + '/15</span>' : '') +
        '<h3>' + U.esc(p.title) + '</h3><div class="pick-zh">' + U.esc(p.zh) + '</div>' +
        '<p>15 空 · 20 词词库 · ' + (b ? '已练 ' + b.n + ' 次' : '未练习') + '</p></div>';
    }).join('') + '</div></div>';
  U.$$('.pick-card', app).forEach(c => c.onclick = () => { SND.pick(); EXAM.startPa(c.dataset.pid); });
}

/* ---------- B级专项选择 ---------- */
function renderPbPicker(app) {
  const sets = [];
  for (let i = 0; i < 10; i++) sets.push({ name: '第 ' + (i + 1) + ' 组', ids: BQ.slice(i * 12, i * 12 + 12).map(q => q.id) });
  const wrongB = Store.data.wrong.filter(x => x.t === 'B').map(x => x.id);
  app.innerHTML = '<div class="view"><h2 class="section-title">B级专项 · 单项选择</h2>' +
    '<p class="section-sub">120 题题库，覆盖 120 个 B 级核心词。练习模式即时批改，测试模式整组提交。</p>' +
    '<div class="card mode-bar"><span class="mode-label">批改方式</span>' +
    '<label class="toggle"><input type="checkbox" id="pbInstant"' + (pbInstant ? ' checked' : '') + '><span class="tk"></span>即时批改（答一题批一题）</label>' +
    '<span class="exam-note" style="margin-left:auto">关闭后为整组测试模式</span></div>' +
    '<div class="pick-grid stagger">' + sets.map((s, i) => {
      const done = s.ids.filter(id => { const q = BQ.find(x => x.id === id); return Store.data.stats[q.w]; }).length;
      return '<div class="card pick-card" data-set="' + i + '"><span class="tag tag-b">12 题</span>' +
        (done === 12 ? '<span class="pick-best">已测完</span>' : '') +
        '<h3>' + s.name + '</h3><div class="pick-zh">题号 ' + (i * 12 + 1) + '–' + (i * 12 + 12) + '</div>' +
        '<p>已测 ' + done + ' / 12 词</p></div>';
    }).join('') +
    '<div class="card pick-card" data-set="rand"><span class="tag tag-a">随机</span><h3>随机组卷</h3><div class="pick-zh">优先未测词</div><p>从 120 题中智能抽取 12 题</p></div>' +
    (wrongB.length ? '<div class="card pick-card" data-set="wrong"><span class="tag tag-bad">错题</span><h3>错题重练</h3><div class="pick-zh">' + wrongB.length + ' 道 B 级错题</div><p>答对自动移出错题本</p></div>' : '') +
    '</div></div>';
  U.$('#pbInstant').onchange = e => { pbInstant = e.target.checked; };
  U.$$('.pick-card', app).forEach(c => c.onclick = () => {
    SND.pick();
    const v = c.dataset.set;
    let ids;
    if (v === 'rand') ids = pickBQuestions(12);
    else if (v === 'wrong') ids = U.shuffle(wrongB).slice(0, 12);
    else ids = sets[+v].ids;
    EXAM.startPb(ids, pbInstant);
  });
}

/* ---------- 作答页 ---------- */
function renderSession(app) {
  const p = session.pid ? PASSAGES.find(x => x.id === session.pid) : null;
  const isExam = session.mode === 'exam';
  const showA = !!p; const showB = session.bIds.length > 0;
  const modeTag = isExam ? '<span class="tag tag-info">模拟考试</span>' : (session.mode === 'pa' ? '<span class="tag tag-a">A级专项</span>' : '<span class="tag tag-b">B级专项' + (session.instant ? ' · 即时批改' : ' · 测试') + '</span>');
  let html = '<div class="view"><div class="exam-top">' +
    '<button class="back-link" id="exBack" style="margin:0">‹ 退出</button>' +
    '<h2 class="exam-title">' + (isExam ? 'Part IV Vocabulary' : (p ? U.esc(p.title) : 'B级词单项选择')) + '</h2>' + modeTag +
    (isExam ? '<div class="timer" id="timerBox"><span class="timer-ico">⏱</span><span id="timerVal">' + U.fmtTime(session.remaining) + '</span></div>' : '') +
    '</div>';

  html += '<div class="card answer-sheet" id="sheet"><span class="sheet-label">答题卡</span>';
  if (showA) for (let n = 1; n <= 15; n++) html += '<button class="sheet-dot" data-sheet="A' + n + '">' + n + '</button>';
  if (showA && showB) html += '<span class="sheet-sep"></span>';
  if (showB) session.bIds.forEach((id, i) => html += '<button class="sheet-dot sheet-b" data-sheet="B' + i + '">' + (showA ? 16 + i : i + 1) + '</button>');
  html += '</div>';

  if (showA) {
    html += '<div class="exam-layout"><div class="card passage-card"><div class="passage-head"><h2>' + U.esc(p.title) + '</h2><span class="tag ' + (p.tag === '官方样卷' ? 'tag-b' : 'tag-a') + '">' + p.tag + '</span></div>' +
      '<div class="passage-zh">' + U.esc(p.zh) + ' · 从词库中选择恰当的词填入空白，每词限用一次。</div><div class="passage-body">';
    p.paras.forEach(para => {
      let out = U.esc(para);
      for (let n = 1; n <= 15; n++) out = out.split('{' + n + '}').join('<span class="blank" data-blank="' + n + '" id="blank-' + n + '"><span class="blank-n">(' + n + ')</span><span class="blank-w">______</span></span>');
      html += '<p>' + out + '</p>';
    });
    html += '</div></div><div class="card bank-panel"><div class="bank-title">Word Bank 词库<span class="tag tag-a">A–T</span></div>' +
      '<div class="bank-hint">先点选词，再点空白处填入；点击已填的空可取回。也可先点空再选词。</div><div class="bank-grid">';
    p.bank.forEach(b => html += '<button class="bank-chip" data-chip="' + b.l + '"><span class="chip-l">' + b.l + '</span><span class="chip-w">' + U.esc(b.w) + '</span></button>');
    html += '</div><div class="bank-progress" id="bankProg"></div></div></div>';
  }

  if (showB) {
    html += '<div class="b-section"><div class="b-section-head"><h2>Section B · 单项选择</h2><span class="tag tag-b">12 题 · 四选一</span></div>';
    session.bIds.forEach((id, i) => {
      const q = BQ.find(x => x.id === id);
      html += '<div class="card bq-card" id="bq-' + i + '" data-bqi="' + i + '"><div class="bq-stem"><span class="bq-num">' + (showA ? 16 + i : i + 1) + '.</span>' + U.esc(q.s) + '</div><div class="bq-opts">' +
        q.o.map((o, oi) => '<button class="bq-opt" data-oi="' + oi + '"><span class="opt-l">' + 'ABCD'[oi] + '</span><span>' + U.esc(o) + '</span></button>').join('') +
        '</div><div class="bq-feedback"></div></div>';
    });
    html += '</div>';
  }

  html += '<div class="exam-actions">';
  if (!session.instant) html += '<button class="btn btn-primary" id="exSubmit">交卷批改</button>';
  else html += '<button class="btn btn-primary" id="exSubmit" disabled>作答完成后查看小结</button>';
  html += '<span class="exam-note" id="exNote"></span></div></div>';
  app.innerHTML = html;

  wireSession(app, p, showA, showB);
  if (isExam) startTimer();
  if (showA) refreshBlanks();
  if (showB) session.bIds.forEach((id, i) => {
    const my = session.ansB[id];
    if (my !== undefined) { const o = U.$('#bq-' + i + ' .bq-opt[data-oi="' + my + '"]'); if (o) o.classList.add('picked'); }
  });
  refreshSheet(); refreshBank(); refreshNote();
}

function wireSession(app, p, showA, showB) {
  U.$('#exBack').onclick = async () => {
    if (session.mode === 'exam' && !session.submitted) {
      const ok = await U.modal('退出考试？', '作答进度会保留，回到「模拟考试」可继续；倒计时暂停。', '退出');
      if (!ok) return;
    }
    clearTimer();
    Router.go(session.mode === 'exam' ? 'home' : (session.mode === 'pa' ? 'pa' : 'pb'));
  };
  if (showA) {
    U.$$('.bank-chip', app).forEach(ch => ch.onclick = () => {
      if (session.submitted) return;
      const l = ch.dataset.chip;
      const assigned = Object.keys(session.ansA).find(n => session.ansA[n] === l);
      if (assigned) { const el = U.$('#blank-' + assigned); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
      if (session.armedBlank != null) { placeBlank(session.armedBlank, l); session.armedBlank = null; }
      else { session.selChip = session.selChip === l ? null : l; SND.pick(); }
      refreshBank(); refreshBlanks();
    });
    U.$$('.blank', app).forEach(bl => bl.onclick = () => {
      if (session.submitted) return;
      const n = +bl.dataset.blank;
      if (session.selChip) { placeBlank(n, session.selChip); session.selChip = null; }
      else if (session.ansA[n]) { delete session.ansA[n]; SND.pick(); }
      else { session.armedBlank = session.armedBlank === n ? null : n; SND.pick(); }
      refreshBank(); refreshBlanks(); refreshSheet(); refreshNote();
    });
  }
  if (showB) {
    U.$$('.bq-card', app).forEach(card => {
      const i = +card.dataset.bqi, id = session.bIds[i], q = BQ.find(x => x.id === id);
      U.$$('.bq-opt', card).forEach(btn => btn.onclick = () => {
        if (session.submitted || card.dataset.locked) return;
        const oi = +btn.dataset.oi;
        if (session.instant) {
          card.dataset.locked = '1';
          const ok = oi === q.a;
          U.$$('.bq-opt', card).forEach((b, bi) => { b.classList.add('locked'); if (bi === q.a) b.classList.add('opt-correct'); else if (bi === oi && !ok) b.classList.add('opt-wrong'); });
          session.ansB[id] = oi;
          gradeB(q, ok);
          card.classList.add(ok ? 'bq-flash-ok' : 'bq-flash-bad');
          const fb = U.$('.bq-feedback', card);
          fb.innerHTML = '<div class="bq-verdict ' + (ok ? 'v-ok' : 'v-bad') + '">' + (ok ? '✓ 回答正确' : '✗ 回答错误 · 正确答案 ' + 'ABCD'[q.a] + ') ' + U.esc(q.o[q.a])) + '</div><div class="bq-exp"><b>' + U.esc(q.w) + '</b> · ' + U.esc(q.x) + '</div>';
          ok ? SND.ok() : SND.bad();
          refreshSheet(); refreshNote();
          if (Object.keys(session.ansB).length === session.bIds.length) finishInstant();
        } else {
          session.ansB[id] = oi; SND.pick();
          U.$$('.bq-opt', card).forEach((b, bi) => b.classList.toggle('picked', bi === oi));
          refreshSheet(); refreshNote();
        }
      });
    });
  }
  U.$$('.sheet-dot', app).forEach(d => d.onclick = () => {
    const k = d.dataset.sheet;
    const el = k[0] === 'A' ? U.$('#blank-' + k.slice(1)) : U.$('#bq-' + k.slice(1));
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  const sub = U.$('#exSubmit');
  if (sub) sub.onclick = async () => {
    const total = (showA ? 15 : 0) + session.bIds.length;
    const answered = Object.keys(session.ansA).length + Object.keys(session.ansB).length;
    if (answered < total) {
      const ok = await U.modal('还有 ' + (total - answered) + ' 题未作答', '未作答的题目将计为错误。确定交卷吗？', '交卷');
      if (!ok) return;
    }
    submit();
  };
}

function placeBlank(n, l) {
  const prev = Object.keys(session.ansA).find(k => session.ansA[k] === l);
  if (prev) delete session.ansA[prev];
  session.ansA[n] = l; SND.pick();
  refreshSheet(); refreshNote();
}
function refreshBlanks() {
  const p = PASSAGES.find(x => x.id === session.pid); if (!p) return;
  U.$$('.blank').forEach(bl => {
    const n = +bl.dataset.blank; const l = session.ansA[n];
    bl.classList.toggle('filled', !!l);
    bl.classList.toggle('armed', session.armedBlank === n);
    const w = U.$('.blank-w', bl);
    if (l) { const bi = p.bank.find(b => b.l === l); w.textContent = bi.w; }
    else w.textContent = '______';
  });
}
function refreshBank() {
  const p = session.pid ? PASSAGES.find(x => x.id === session.pid) : null; if (!p) return;
  const used = {}; Object.keys(session.ansA).forEach(n => used[session.ansA[n]] = n);
  U.$$('.bank-chip').forEach(ch => {
    const l = ch.dataset.chip;
    ch.classList.toggle('used', !!used[l]);
    ch.classList.toggle('selected', session.selChip === l);
  });
  const prog = U.$('#bankProg'); if (prog) prog.textContent = '已填 ' + Object.keys(session.ansA).length + ' / 15 空';
}
function refreshSheet() {
  U.$$('.sheet-dot').forEach(d => {
    const k = d.dataset.sheet;
    if (k[0] === 'A') d.classList.toggle('filled', !!session.ansA[+k.slice(1)]);
    else d.classList.toggle('filled', session.ansB[session.bIds[+k.slice(1)]] !== undefined);
  });
}
function refreshNote() {
  const note = U.$('#exNote'); if (!note) return;
  const total = (session.pid ? 15 : 0) + session.bIds.length;
  const answered = Object.keys(session.ansA).length + Object.keys(session.ansB).length;
  note.textContent = '已作答 ' + answered + ' / ' + total;
  const sub = U.$('#exSubmit');
  if (sub && session.instant) sub.disabled = answered < total;
}
function startTimer() {
  clearTimer();
  const box = U.$('#timerBox'), val = U.$('#timerVal');
  session.timerId = setInterval(() => {
    session.remaining--;
    if (val) val.textContent = U.fmtTime(Math.max(session.remaining, 0));
    if (box) box.classList.toggle('warn', session.remaining <= 60);
    if (session.remaining <= 0) { clearTimer(); U.toast('时间到，自动交卷', 'bad'); submit(); }
  }, 1000);
}

/* ---------- 批改 ---------- */
function gradeB(q, ok) {
  Store.record(q.w, ok);
  if (ok) { if (Store.hasWrong({ t: 'B', id: q.id })) { Store.removeWrong({ t: 'B', id: q.id }); updateBadge(); } }
  else { Store.addWrong({ t: 'B', id: q.id }); updateBadge(); }
}
function finishInstant() {
  session.submitted = true;
  const sb = session.bIds.filter(id => session.ansB[id] === BQ.find(q => q.id === id).a).length;
  SND.done();
  const note = U.$('#exNote');
  const sub = U.$('#exSubmit');
  if (sub) { sub.disabled = false; sub.textContent = '本组完成 · ' + sb + '/12 · 查看小结'; sub.onclick = () => renderResult(U.$('#app'), { sa: 0, sb, total: sb, outOf: 12 }); }
  if (note) note.textContent = '本组作答完成';
  U.toast('本组完成：' + sb + ' / 12', sb >= 9 ? 'ok' : 'info');
}
function submit() {
  clearTimer();
  const p = session.pid ? PASSAGES.find(x => x.id === session.pid) : null;
  let sa = 0;
  if (p) {
    for (let n = 1; n <= 15; n++) {
      const letter = p.ans[n]; const bi = p.bank.find(b => b.l === letter);
      const ok = session.ansA[n] === letter;
      if (ok) sa++;
      Store.record(bi.b, ok);
      if (ok) { if (Store.hasWrong({ t: 'A', pid: p.id, n })) { Store.removeWrong({ t: 'A', pid: p.id, n }); updateBadge(); } }
      else { Store.addWrong({ t: 'A', pid: p.id, n }); updateBadge(); }
    }
    const prev = Store.data.best[p.id] || { score: 0, n: 0 };
    Store.data.best[p.id] = { score: Math.max(prev.score, sa), n: prev.n + 1 };
  }
  let sb = 0;
  session.bIds.forEach(id => {
    const q = BQ.find(x => x.id === id);
    const ok = session.ansB[id] === q.a;
    if (ok) sb++;
    if (!session.instant) gradeB(q, ok);
  });
  const total = sa + sb;
  const outOf = (p ? 15 : 0) + session.bIds.length;
  const time = Math.round((Date.now() - session.startTs) / 1000);
  if (session.mode === 'exam') {
    Store.data.exams.unshift({ t: Date.now(), sa, sb, total, time: Math.min(time, 1800), pid: p.id });
    Store.data.exams = Store.data.exams.slice(0, 30);
  }
  Store.save();
  session.submitted = true;
  SND.done();
  renderResult(U.$('#app'), { sa, sb, total, outOf, time });
}

/* ---------- 成绩与回顾 ---------- */
function renderResult(app, r) {
  const p = session.pid ? PASSAGES.find(x => x.id === session.pid) : null;
  const pct = U.pct(r.total, r.outOf);
  const cls = pct >= 85 ? 'r-great' : (pct >= 60 ? 'r-ok' : 'r-weak');
  const verdict = pct >= 85 ? '出色！期末词汇部分稳了。' : (pct >= 60 ? '达标，但还有提升空间，消灭错题更稳。' : '词汇缺口较大，建议先刷专项再模考。');
  let html = '<div class="view"><div class="result-hero ' + cls + '"><div class="result-score">' + r.total + '<small> / ' + r.outOf + '</small></div>' +
    '<div class="result-verdict">' + verdict + '</div><div class="result-break">' +
    (p ? '<div><b>' + r.sa + ' / 15</b>A级选词填空</div>' : '') +
    (session.bIds.length ? '<div><b>' + r.sb + ' / ' + session.bIds.length + '</b>B级单项选择</div>' : '') +
    '<div><b>' + pct + '%</b>正确率</div>' +
    (r.time ? '<div><b>' + U.fmtTime(r.time) + '</b>用时</div>' : '') +
    '</div></div>';

  if (p) {
    html += '<div class="review-block"><h3>Section A · 逐空回顾</h3>';
    for (let n = 1; n <= 15; n++) {
      const letter = p.ans[n]; const bi = p.bank.find(b => b.l === letter);
      const my = session.ansA[n]; const ok = my === letter;
      const myBi = my ? p.bank.find(b => b.l === my) : null;
      const sent = U.sentenceWith(p.id, n).replace('{' + n + '}', '<b style="color:var(--ok)">(' + n + ') ' + U.esc(bi.w) + '</b>');
      html += '<div class="card review-item ' + (ok ? 'ri-ok' : 'ri-bad') + '"><div class="review-q">' + sent + '</div>' +
        '<div class="review-line">你的答案：' + (my ? '<span class="' + (ok ? 'rv-ok' : 'rv-bad') + '">' + my + ') ' + U.esc(myBi.w) + '</span>' : '<span class="rv-bad">未作答</span>') +
        (ok ? '' : ' · 正确答案：<span class="rv-ok">' + letter + ') ' + U.esc(bi.w) + '</span>') + '</div>' +
        '<div class="review-exp">' + U.esc(p.exp[n]) + '</div></div>';
    }
    html += '</div>';
  }
  if (session.bIds.length) {
    html += '<div class="review-block"><h3>Section B · 逐题回顾</h3>';
    session.bIds.forEach((id, i) => {
      const q = BQ.find(x => x.id === id);
      const my = session.ansB[id]; const ok = my === q.a;
      html += '<div class="card review-item ' + (ok ? 'ri-ok' : 'ri-bad') + '"><div class="review-q"><span class="bq-num">' + (p ? 16 + i : i + 1) + '.</span>' + U.esc(q.s) + '</div>' +
        '<div class="review-line">你的答案：' + (my !== undefined ? '<span class="' + (ok ? 'rv-ok' : 'rv-bad') + '">' + 'ABCD'[my] + ') ' + U.esc(q.o[my]) + '</span>' : '<span class="rv-bad">未作答</span>') +
        (ok ? '' : ' · 正确答案：<span class="rv-ok">' + 'ABCD'[q.a] + ') ' + U.esc(q.o[q.a]) + '</span>') + '</div>' +
        '<div class="review-exp"><b>' + U.esc(q.w) + '</b> · ' + U.esc(q.x) + '</div></div>';
    });
    html += '</div>';
  }
  html += '<div class="exam-actions">' +
    (session.mode === 'exam' ? '<button class="btn btn-primary" id="rsAgain">再来一套</button>' : '') +
    (session.mode === 'pa' ? '<button class="btn btn-primary" id="rsAgain">换一篇语篇</button>' : '') +
    (session.mode === 'pb' ? '<button class="btn btn-primary" id="rsAgain">换一组题</button>' : '') +
    '<button class="btn btn-gold" id="rsWrong">查看错题本</button>' +
    '<button class="btn btn-ghost" id="rsHome">返回首页</button></div></div>';
  app.innerHTML = html;
  window.scrollTo({ top: 0 });
  U.$('#rsAgain').onclick = () => {
    if (session.mode === 'exam') EXAM.startExam();
    else if (session.mode === 'pa') { session = null; Router.go('pa'); }
    else { session = null; Router.go('pb'); }
  };
  U.$('#rsWrong').onclick = () => Router.go('wrong');
  U.$('#rsHome').onclick = () => Router.go('home');
}
})();
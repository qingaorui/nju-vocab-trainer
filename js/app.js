/* 南大词汇 · 核心：工具 / 存储 / 音效 / 路由 / 首页 / 词纲 / 错题本 */
(function () {
'use strict';

/* ---------- 工具 ---------- */
const U = {
  esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); },
  $(sel, root) { return (root || document).querySelector(sel); },
  $$(sel, root) { return Array.from((root || document).querySelectorAll(sel)); },
  shuffle(a) { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; },
  sample(a, n) { return U.shuffle(a).slice(0, n); },
  fmtTime(s) { const m = Math.floor(s / 60), ss = s % 60; return String(m).padStart(2, '0') + ':' + String(ss).padStart(2, '0'); },
  pct(c, s) { return s ? Math.round(c / s * 100) : 0; },
  toast(msg, type) {
    const w = U.$('#toastWrap'); const t = document.createElement('div');
    t.className = 'toast t-' + (type || 'info'); t.textContent = msg; w.appendChild(t);
    setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 320); }, 2400);
  },
  modal(title, body, okText) {
    return new Promise(res => {
      const scrim = U.$('#modalScrim');
      U.$('#modalTitle').textContent = title; U.$('#modalBody').textContent = body;
      U.$('#modalOk').textContent = okText || '确定'; scrim.hidden = false;
      const close = v => { scrim.hidden = true; U.$('#modalOk').onclick = U.$('#modalCancel').onclick = scrim.onclick = null; res(v); };
      U.$('#modalOk').onclick = () => close(true);
      U.$('#modalCancel').onclick = () => close(false);
      scrim.onclick = e => { if (e.target === scrim) close(false); };
    });
  },
  sentenceWith(pid, n) {
    const p = PASSAGES.find(x => x.id === pid); if (!p) return '';
    const marker = '{' + n + '}';
    for (const para of p.paras) {
      if (!para.includes(marker)) continue;
      const sentences = para.match(/[^.!?]*[.!?]+["']?|[^.!?]+$/g) || [para];
      const hit = sentences.find(s => s.includes(marker));
      return (hit || para).trim();
    }
    return '';
  }
};
window.U = U;

/* ---------- 词索引 ---------- */
const WORD_INDEX = {};
WORDS.A.forEach(e => WORD_INDEX[e.w.toLowerCase()] = { m: e.m, l: 'A' });
WORDS.B.forEach(e => WORD_INDEX[e.w.toLowerCase()] = { m: e.m, l: 'B' });
window.WORD_INDEX = WORD_INDEX;

/* ---------- 持久化 ---------- */
const KEY = 'njuVocab.v1';
const Store = {
  data: null,
  load() {
    try { this.data = JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { this.data = null; }
    if (!this.data) this.data = {};
    const d = this.data;
    d.stats = d.stats || {}; d.mastered = d.mastered || {}; d.hard = d.hard || {}; d.wrong = d.wrong || [];
    d.exams = d.exams || []; d.best = d.best || {}; if (d.sound === undefined) d.sound = true;
    return d;
  },
  save() { try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch (e) {} },
  record(word, ok) {
    const d = this.data; const s = d.stats[word] || (d.stats[word] = { s: 0, c: 0, w: 0 });
    s.s++; if (ok) s.c++; else s.w++;
    if (ok) { const i = d.wrong.findIndex(x => x.t === 'B' && x.id === word); }
    this.save();
  },
  addWrong(item) {
    const d = this.data;
    const dup = d.wrong.some(x => x.t === item.t && (item.t === 'B' ? x.id === item.id : (x.pid === item.pid && x.n === item.n)));
    if (!dup) { d.wrong.unshift(item); this.save(); }
  },
  removeWrong(item) {
    const d = this.data;
    d.wrong = d.wrong.filter(x => !(x.t === item.t && (item.t === 'B' ? x.id === item.id : (x.pid === item.pid && x.n === item.n))));
    this.save();
  },
  hasWrong(item) { return this.data.wrong.some(x => x.t === item.t && (item.t === 'B' ? x.id === item.id : (x.pid === item.pid && x.n === item.n))); },
  totals() {
    const st = this.data.stats; let s = 0, c = 0, tested = 0;
    Object.keys(st).forEach(k => { s += st[k].s; c += st[k].c; tested++; });
    return { s, c, tested };
  }
};
Store.load();
window.Store = Store;

/* ---------- 掌握状态：未掌握 / 已掌握 / 生难词（互斥） ---------- */
const WState = {
  get(k) { if (Store.data.mastered[k]) return 'mastered'; if (Store.data.hard[k]) return 'hard'; return 'none'; },
  set(k, s) {
    if (s === 'mastered') { delete Store.data.hard[k]; Store.data.mastered[k] = 1; }
    else if (s === 'hard') { delete Store.data.mastered[k]; if (!Store.data.hard[k]) Store.data.hard[k] = 1; }
    else { delete Store.data.mastered[k]; delete Store.data.hard[k]; }
    Store.save(); updateBadge();
  }
};
window.WState = WState;

/* ---------- 词条 enrichment：搭配 / 同源词 / 例句 ---------- */
function splitEnZh(s) {
  s = String(s);
  const m = s.match(/[一-鿿（]/);
  if (!m) return { en: s.trim(), zh: '' };
  return { en: s.slice(0, m.index).trim(), zh: s.slice(m.index).trim() };
}
function enrichHtml(k) {
  const en = (window.ENRICH || {})[k];
  if (!en) return '';
  const li = x => { const s = splitEnZh(x); return '<li>' + (s.en ? '<b>' + U.esc(s.en) + '</b>' : '') + (s.zh ? '<span>' + U.esc(s.zh) + '</span>' : '') + '</li>'; };
  let h = '';
  if (en.p && en.p.length) h += '<div class="wd-sec"><div class="wd-sec-t">常用搭配 · 词组</div><ul class="wd-list">' + en.p.map(li).join('') + '</ul></div>';
  if (en.f && en.f.length) h += '<div class="wd-sec"><div class="wd-sec-t">同源词</div><ul class="wd-list">' + en.f.map(li).join('') + '</ul></div>';
  if (en.e) {
    const s = splitEnZh(en.e);
    h += '<div class="wd-sec"><div class="wd-sec-t">例句</div><div class="wd-ex"><p class="ex-en">' + U.esc(s.en) + '</p>' + (s.zh ? '<p class="ex-zh">' + U.esc(s.zh) + '</p>' : '') + '</div></div>';
  }
  return h;
}

/* ---------- 音效（WebAudio 合成，无外部资源） ---------- */
const SND = {
  ctx: null,
  ensure() { if (!this.ctx) { try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume(); },
  tone(freq, dur, type, gain, when) {
    if (!Store.data.sound) return; this.ensure(); if (!this.ctx) return;
    const t = this.ctx.currentTime + (when || 0);
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type || 'sine'; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain || .08, t + .012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.ctx.destination); o.start(t); o.stop(t + dur + .05);
  },
  ok() { this.tone(660, .12, 'sine', .07); this.tone(880, .16, 'sine', .07, .09); },
  bad() { this.tone(196, .22, 'triangle', .09); this.tone(147, .24, 'triangle', .07, .08); },
  done() { [523, 659, 784].forEach((f, i) => this.tone(f, .4, 'sine', .06, i * .07)); },
  pick() { this.tone(1180, .045, 'sine', .035); }
};
window.SND = SND;

/* ---------- 路由 ---------- */
const Router = {
  current: 'home',
  go(view, arg) {
    if (window.EXAM) window.EXAM.pause();
    this.current = view;
    U.$$('#navLinks a').forEach(a => a.classList.toggle('active', a.dataset.nav === view));
    U.$('#navLinks').classList.remove('open');
    const app = U.$('#app');
    if (view === 'exam' || view === 'pa' || view === 'pb') { window.EXAM.render(view, arg, app); }
    else if (view === 'home') renderHome(app);
    else if (view === 'words') renderWords(app);
    else if (view === 'hard') renderHard(app);
    else if (view === 'wrong') renderWrong(app);
    window.scrollTo({ top: 0 });
    updateBadge();
  }
};
window.Router = Router;

function updateBadge() {
  const n = Store.data.wrong.length; const b = U.$('#wrongBadge');
  b.hidden = n === 0; b.textContent = n > 99 ? '99+' : n;
  const h = Object.keys(Store.data.hard).length; const hb = U.$('#hardBadge');
  hb.hidden = h === 0; hb.textContent = h > 99 ? '99+' : h;
}
window.updateBadge = updateBadge;

/* ---------- 首页 ---------- */
function ring(pct, color) {
  const r = 24, c = 2 * Math.PI * r, off = c * (1 - Math.min(pct, 100) / 100);
  return '<div class="stat-ring"><svg width="58" height="58"><circle cx="29" cy="29" r="' + r + '" fill="none" stroke="#ece5d8" stroke-width="6"/>' +
    '<circle cx="29" cy="29" r="' + r + '" fill="none" stroke="' + color + '" stroke-width="6" stroke-linecap="round" stroke-dasharray="' + c + '" stroke-dashoffset="' + off + '"/></svg>' +
    '<span class="ring-val">' + pct + '%</span></div>';
}
function renderHome(app) {
  const d = Store.data, t = Store.totals();
  const testedA = Object.keys(d.stats).filter(w => WORD_INDEX[w] && WORD_INDEX[w].l === 'A').length;
  const testedB = Object.keys(d.stats).filter(w => WORD_INDEX[w] && WORD_INDEX[w].l === 'B').length;
  const bestExam = d.exams.reduce((m, e) => Math.max(m, e.total), 0);
  const acc = U.pct(t.c, t.s);
  const hist = d.exams.slice(0, 5).map(e => {
    const dt = new Date(e.t);
    return '<div class="history-item"><span class="history-score">' + e.total + '<small style="font-size:13px;color:var(--ink-faint)">/27</small></span>' +
      '<div class="history-meta"><b>' + (PASSAGES.find(p => p.id === e.pid) || { zh: '综合卷' }).zh + '</b>' +
      'A级 ' + e.sa + '/15 · B级 ' + e.sb + '/12 · 用时 ' + U.fmtTime(e.time) + '</div>' +
      '<span style="font-size:12px;color:var(--ink-faint)">' + (dt.getMonth() + 1) + '/' + dt.getDate() + '</span></div>';
  }).join('') || '<div class="empty" style="padding:26px"><div class="empty-ico">📝</div>还没有模考记录，开始第一套吧</div>';

  app.innerHTML = '<div class="view">' +
    '<section class="hero"><span class="hero-kicker">NJU · COLLEGE ENGLISH · FINAL</span>' +
    '<h1>期末词汇，<em>刷</em>出底气。</h1>' +
    '<p>严格对照期末考试 Part IV Vocabulary 题型：15 道 A 级词选词填空 + 12 道 B 级词单项选择，30 分钟限时。' +
    '覆盖词纲 A 级 570 词、B 级 1217 词，作答数据本机保存，错题自动归集。</p>' +
    '<div class="hero-actions"><button class="btn btn-gold" data-act="start-exam">▶ 开始模拟考试</button>' +
    '<button class="btn btn-ghost" style="color:#fff;border-color:rgba(255,255,255,.4)" data-act="go-pa">A级专项</button>' +
    '<button class="btn btn-ghost" style="color:#fff;border-color:rgba(255,255,255,.4)" data-act="go-pb">B级专项</button></div></section>' +

    '<div class="exam-spec stagger">' +
    '<div class="spec-card spec-a"><div class="spec-head"><span class="spec-num">15</span><h3>A级词 · 选词填空</h3><span class="tag tag-a">Section A</span></div>' +
    '<p>一篇约 300 词语篇，15 个空，从 20 词词库（A–T）中选词填空，每词限用一次。考查四级高频词与学术词。</p>' +
    '<div class="spec-meter"><div class="meter-label"><span>已测 A 级词</span><span>' + testedA + ' / 570</span></div>' +
    '<div class="meter"><i style="width:' + (testedA / 570 * 100).toFixed(1) + '%"></i></div></div></div>' +
    '<div class="spec-card spec-b"><div class="spec-head"><span class="spec-num">12</span><h3>B级词 · 单项选择</h3><span class="tag tag-b">Section B</span></div>' +
    '<p>12 个不完整句子，每题四个选项（A–D），选出最佳答案。考查四级次高频词的词义与搭配。</p>' +
    '<div class="spec-meter"><div class="meter-label"><span>已测 B 级词</span><span>' + testedB + ' / 1217</span></div>' +
    '<div class="meter"><i style="width:' + (testedB / 1217 * 100).toFixed(1) + '%"></i></div></div></div></div>' +

    '<div class="stat-row stagger">' +
    '<div class="card stat-card">' + ring(acc, 'var(--purple-600)') + '<div class="stat-info"><div class="stat-num">' + t.s + '</div><div class="stat-label">累计答题</div></div></div>' +
    '<div class="card stat-card">' + ring(acc, 'var(--ok)') + '<div class="stat-info"><div class="stat-num">' + acc + '%</div><div class="stat-label">总正确率</div></div></div>' +
    '<div class="card stat-card">' + ring(Math.round(t.tested / 1787 * 100), 'var(--amber)') + '<div class="stat-info"><div class="stat-num">' + t.tested + '</div><div class="stat-label">已测词汇</div></div></div>' +
    '<div class="card stat-card">' + ring(Math.round(bestExam / 27 * 100), 'var(--info)') + '<div class="stat-info"><div class="stat-num">' + bestExam + '<small style="font-size:14px;color:var(--ink-faint)">/27</small></div><div class="stat-label">模考最佳 · ' + d.exams.length + ' 次</div></div></div></div>' +

    '<div class="home-grid"><div class="card panel"><h3>📊 最近模考</h3>' + hist + '</div>' +
    '<div class="card panel"><h3>⚡ 快速开始</h3><div class="quick-list">' +
    '<button class="quick-item" data-act="start-exam"><span class="quick-ico">⏱</span><span><b>全真模拟考试</b><span>27 题 · 30 分钟限时</span></span><span class="quick-arrow">›</span></button>' +
    '<button class="quick-item qb" data-act="go-pb"><span class="quick-ico">✎</span><span><b>B级词专项</b><span>120 题题库 · 即时批改</span></span><span class="quick-arrow">›</span></button>' +
    '<button class="quick-item qw" data-act="go-wrong"><span class="quick-ico">✗</span><span><b>错题重练</b><span>' + d.wrong.length + ' 道待消灭</span></span><span class="quick-arrow">›</span></button>' +
    '<button class="quick-item qh" data-act="go-hard"><span class="quick-ico">★</span><span><b>生词本复习</b><span>' + Object.keys(d.hard).length + ' 词待攻克 · 卡片式复习</span></span><span class="quick-arrow">›</span></button>' +
    '<button class="quick-item qv" data-act="go-words"><span class="quick-ico">📖</span><span><b>词纲浏览</b><span>1787 词 · 点词显义 · 快捷键标记</span></span><span class="quick-arrow">›</span></button>' +
    '</div></div></div></div>';

  U.$$('[data-act]', app).forEach(b => b.onclick = () => {
    const a = b.dataset.act; SND.pick();
    if (a === 'start-exam') window.EXAM.startExam();
    else if (a === 'go-pa') Router.go('pa');
    else if (a === 'go-pb') Router.go('pb');
    else if (a === 'go-wrong') Router.go('wrong');
    else if (a === 'go-hard') Router.go('hard');
    else if (a === 'go-words') Router.go('words');
  });
}

/* ---------- 词纲浏览 ---------- */
let wordsFilter = { q: '', level: 'all', status: 'all' };
let wordsSel = null, wordsRevealed = false, wordsShuffled = false, wordsOrder = null;
let wordsApi = null;
const WORDS_ALL = WORDS.A.map(e => ({ w: e.w, m: e.m, l: 'A' })).concat(WORDS.B.map(e => ({ w: e.w, m: e.m, l: 'B' })));
const STATE_LABEL = { none: '未掌握', mastered: '已掌握', hard: '生难词' };
function renderWords(app) {
  app.innerHTML = '<div class="view"><button class="back-link" data-back>‹ 返回首页</button>' +
    '<h2 class="section-title">词纲浏览</h2><p class="section-sub">A 级 570 词 + B 级 1217 词。单词默认隐藏释义：先回忆，点词或按空格核对；用快捷键标记掌握状态，生难词自动进入生词本。</p>' +
    '<div class="card words-toolbar"><div class="search-box"><input id="wSearch" type="text" placeholder="搜索单词或释义…" value="' + U.esc(wordsFilter.q) + '"></div>' +
    '<div class="seg" id="wLevel"><button data-l="all" class="' + (wordsFilter.level === 'all' ? 'on' : '') + '">全部</button><button data-l="A" class="' + (wordsFilter.level === 'A' ? 'on' : '') + '">A级</button><button data-l="B" class="' + (wordsFilter.level === 'B' ? 'on' : '') + '">B级</button></div>' +
    '<div class="seg" id="wStatus"><button data-s="all" class="' + (wordsFilter.status === 'all' ? 'on' : '') + '">全部</button><button data-s="none" class="' + (wordsFilter.status === 'none' ? 'on' : '') + '">未掌握</button><button data-s="mastered" class="' + (wordsFilter.status === 'mastered' ? 'on' : '') + '">已掌握</button><button data-s="hard" class="' + (wordsFilter.status === 'hard' ? 'on' : '') + '">生难词</button><button data-s="tested" class="' + (wordsFilter.status === 'tested' ? 'on' : '') + '">已测</button><button data-s="untested" class="' + (wordsFilter.status === 'untested' ? 'on' : '') + '">未测</button></div>' +
    '<button class="btn btn-ghost btn-sm btn-shuffle" id="wShuffle">🔀 乱序自查</button>' +
    '<span class="words-count" id="wCount"></span></div>' +
    '<div class="kbd-hints"><span><kbd>1</kbd> 未掌握</span><span><kbd>2</kbd> 已掌握</span><span><kbd>3</kbd> 生难词</span><span><kbd>←</kbd><kbd>→</kbd> 切换单词</span><span><kbd>空格</kbd> 显示 / 隐藏释义</span><span class="kh-note">标记后自动跳到下一词 · 搜索框输入时快捷键暂停</span></div>' +
    '<div class="words-layout"><div class="word-grid" id="wGrid"></div><div class="card word-detail" id="wDetail"></div></div></div>';

  const grid = U.$('#wGrid'), detail = U.$('#wDetail');
  function filtered() {
    const q = wordsFilter.q.trim().toLowerCase();
    return WORDS_ALL.filter(e => {
      if (wordsFilter.level !== 'all' && e.l !== wordsFilter.level) return false;
      const k = e.w.toLowerCase(), st = Store.data.stats[k], s = WState.get(k);
      if (wordsFilter.status === 'none' && s !== 'none') return false;
      if (wordsFilter.status === 'mastered' && s !== 'mastered') return false;
      if (wordsFilter.status === 'hard' && s !== 'hard') return false;
      if (wordsFilter.status === 'tested' && !st) return false;
      if (wordsFilter.status === 'untested' && st) return false;
      if (q && e.w.toLowerCase().indexOf(q) < 0 && e.m.indexOf(q) < 0) return false;
      return true;
    });
  }
  function currentList() {
    const list = filtered();
    if (!wordsShuffled || !wordsOrder) return list;
    const pos = {}; wordsOrder.forEach((k, i) => pos[k] = i);
    return list.slice().sort((a, b) => (pos[a.w.toLowerCase()] === undefined ? 1e9 : pos[a.w.toLowerCase()]) - (pos[b.w.toLowerCase()] === undefined ? 1e9 : pos[b.w.toLowerCase()]));
  }
  function syncSel() { const c = U.$('.word-chip.sel', grid); if (c) c.scrollIntoView({ block: 'nearest' }); }
  function drawGrid() {
    const list = currentList();
    U.$('#wCount').textContent = list.length + ' 词' + (wordsShuffled ? ' · 乱序' : '');
    grid.innerHTML = list.map(e => {
      const k = e.w.toLowerCase();
      return '<button class="word-chip wc-' + e.l.toLowerCase() + ' st-' + WState.get(k) + (wordsSel === k ? ' sel' : '') + '" data-w="' + U.esc(k) + '">' +
        '<span class="wc-w">' + U.esc(e.w) + '</span></button>';
    }).join('') || '<div class="empty" style="grid-column:1/-1"><div class="empty-ico">🔍</div>没有匹配的单词</div>';
    U.$$('.word-chip', grid).forEach(c => c.onclick = () => { wordsSel = c.dataset.w; wordsRevealed = false; SND.pick(); drawGrid(); drawDetail(); });
  }
  function drawDetail() {
    if (!wordsSel || !WORD_INDEX[wordsSel]) {
      detail.innerHTML = '<div class="wd-empty">👈 点击左侧单词<br>先回忆词义，再按 <kbd>空格</kbd> 核对<br><br>用 <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> 快速标记掌握状态</div>';
      return;
    }
    const info = WORD_INDEX[wordsSel], st = Store.data.stats[wordsSel], state = WState.get(wordsSel);
    const display = (WORDS_ALL.find(e => e.w.toLowerCase() === wordsSel) || {}).w || wordsSel;
    const list = currentList(), idx = list.findIndex(e => e.w.toLowerCase() === wordsSel);
    let h = '<div><span class="tag tag-' + info.l.toLowerCase() + '">' + info.l + ' 级核心词</span><span class="wd-state ws-' + state + '">' + STATE_LABEL[state] + '</span></div>' +
      '<div class="wd-word" style="margin-top:10px">' + U.esc(display) + '</div>';
    if (!wordsRevealed) {
      h += '<div class="wd-hidden"><div class="wh-ico">🙈</div><p>释义已隐藏 · 先自行回忆词义与搭配</p><button class="btn btn-primary" id="wReveal">显示释义 <kbd>空格</kbd></button></div>';
    } else {
      h += '<div class="wd-meaning">' + U.esc(info.m) + '</div>' + enrichHtml(wordsSel) +
        '<div class="wd-stats" style="margin-top:14px"><div class="wd-stat"><b>' + (st ? st.s : 0) + '</b><span>作答次数</span></div>' +
        '<div class="wd-stat"><b>' + (st ? st.c : 0) + '</b><span>答对</span></div>' +
        '<div class="wd-stat"><b>' + (st ? U.pct(st.c, st.s) + '%' : '—') + '</b><span>正确率</span></div></div>';
    }
    h += '<div class="mark-row">' +
      '<button class="mark-btn mk-none' + (state === 'none' ? ' on' : '') + '" data-mark="none"><kbd>1</kbd>未掌握</button>' +
      '<button class="mark-btn mk-mastered' + (state === 'mastered' ? ' on' : '') + '" data-mark="mastered"><kbd>2</kbd>已掌握</button>' +
      '<button class="mark-btn mk-hard' + (state === 'hard' ? ' on' : '') + '" data-mark="hard"><kbd>3</kbd>生难词</button></div>' +
      '<div class="wd-nav"><button class="btn btn-ghost btn-sm" id="wPrev">‹ 上一词</button><span class="wd-pos">' + (idx >= 0 ? (idx + 1) + ' / ' + list.length : '— / ' + list.length) + '</span><button class="btn btn-ghost btn-sm" id="wNext">下一词 ›</button></div>';
    detail.innerHTML = h;
    const rv = U.$('#wReveal'); if (rv) rv.onclick = () => toggleReveal();
    U.$$('.mark-btn', detail).forEach(b => b.onclick = () => mark(b.dataset.mark));
    U.$('#wPrev').onclick = () => nav(-1);
    U.$('#wNext').onclick = () => nav(1);
  }
  function nav(d) {
    const list = currentList(); if (!list.length) return;
    let idx = wordsSel ? list.findIndex(e => e.w.toLowerCase() === wordsSel) : -1;
    idx = idx < 0 ? (d > 0 ? 0 : list.length - 1) : (idx + d + list.length) % list.length;
    wordsSel = list[idx].w.toLowerCase(); wordsRevealed = false;
    SND.pick(); drawGrid(); drawDetail(); syncSel();
  }
  function mark(s) {
    if (!wordsSel) return;
    const marked = wordsSel, before = currentList().findIndex(e => e.w.toLowerCase() === marked);
    WState.set(marked, s);
    if (s === 'mastered') SND.ok(); else SND.pick();
    if (s === 'hard') U.toast('已收入生词本', 'info');
    const list = currentList();
    if (!list.length) wordsSel = null;
    else {
      const nowIdx = list.findIndex(e => e.w.toLowerCase() === marked);
      let idx = nowIdx >= 0 ? nowIdx + 1 : Math.max(before, 0);
      if (idx >= list.length) idx = list.length - 1;
      wordsSel = list[idx].w.toLowerCase();
    }
    wordsRevealed = false; drawGrid(); drawDetail(); syncSel();
  }
  function toggleReveal() { if (!wordsSel) return; wordsRevealed = !wordsRevealed; SND.pick(); drawDetail(); }
  U.$('#wSearch').oninput = e => { wordsFilter.q = e.target.value; drawGrid(); drawDetail(); };
  U.$$('#wLevel button').forEach(b => b.onclick = () => { wordsFilter.level = b.dataset.l; U.$$('#wLevel button').forEach(x => x.classList.toggle('on', x === b)); drawGrid(); drawDetail(); });
  U.$$('#wStatus button').forEach(b => b.onclick = () => { wordsFilter.status = b.dataset.s; U.$$('#wStatus button').forEach(x => x.classList.toggle('on', x === b)); drawGrid(); drawDetail(); });
  const shBtn = U.$('#wShuffle');
  function syncShuffle() { shBtn.classList.toggle('on', wordsShuffled); shBtn.textContent = wordsShuffled ? '🔀 乱序中 · 恢复' : '🔀 乱序自查'; }
  shBtn.onclick = () => {
    wordsShuffled = !wordsShuffled;
    wordsOrder = wordsShuffled ? U.shuffle(WORDS_ALL.map(e => e.w.toLowerCase())) : null;
    syncShuffle(); drawGrid(); drawDetail(); SND.pick();
    U.toast(wordsShuffled ? '已打乱顺序，开始自查' : '已恢复词纲顺序', 'info');
  };
  syncShuffle();
  U.$('[data-back]', app).onclick = () => Router.go('home');
  wordsApi = {
    key(e) {
      if (e.key === '1') mark('none');
      else if (e.key === '2') mark('mastered');
      else if (e.key === '3') mark('hard');
      else if (e.key === 'ArrowLeft') nav(-1);
      else if (e.key === 'ArrowRight') nav(1);
      else if (e.key === ' ') toggleReveal();
      else return;
      e.preventDefault();
    }
  };
  drawGrid(); drawDetail();
}

/* ---------- 生词本 ---------- */
let hardSel = null, hardRevealed = false, hardShuffled = false, hardOrder = null, hardLevel = 'all';
let hardApi = null;
function hardKeys() {
  const keys = Object.keys(Store.data.hard).filter(k => WORD_INDEX[k] && (hardLevel === 'all' || WORD_INDEX[k].l === hardLevel));
  if (hardShuffled && hardOrder) {
    const pos = {}; hardOrder.forEach((k, i) => pos[k] = i);
    keys.sort((a, b) => (pos[a] === undefined ? 1e9 : pos[a]) - (pos[b] === undefined ? 1e9 : pos[b]));
  }
  return keys;
}
function renderHard(app) {
  const allKeys = Object.keys(Store.data.hard).filter(k => WORD_INDEX[k]);
  if (!allKeys.length) {
    app.innerHTML = '<div class="view"><button class="back-link" data-back>‹ 返回首页</button>' +
      '<h2 class="section-title">生词本</h2><p class="section-sub">在词纲浏览中标记为「生难词」的单词会自动收录到这里，卡片式反复复习，直到全部掌握。</p>' +
      '<div class="card hard-done"><div class="hd-ico">📭</div><h3>生词本还是空的</h3><p>去词纲浏览，看到不认识的词按 <kbd>3</kbd> 标记为生难词，<br>它们就会出现在这里，帮你考前集中攻克。</p>' +
      '<button class="btn btn-primary" data-gowords>去词纲标记生难词</button></div></div>';
    U.$('[data-back]', app).onclick = () => Router.go('home');
    U.$('[data-gowords]', app).onclick = () => Router.go('words');
    hardApi = null;
    return;
  }
  const nA = allKeys.filter(k => WORD_INDEX[k].l === 'A').length, nB = allKeys.length - nA;
  app.innerHTML = '<div class="view"><button class="back-link" data-back>‹ 返回首页</button>' +
    '<h2 class="section-title">生词本</h2><p class="section-sub">共 ' + allKeys.length + ' 个生难词。先看词回忆，再按空格核对释义与搭配；标为「已掌握」即移出，「仍生难」留到下一轮循环复习。</p>' +
    '<div class="card mode-bar"><span class="mode-label">筛选</span>' +
    '<div class="seg" id="hLevel"><button data-l="all" class="' + (hardLevel === 'all' ? 'on' : '') + '">全部 ' + allKeys.length + '</button><button data-l="A" class="' + (hardLevel === 'A' ? 'on' : '') + '">A级 ' + nA + '</button><button data-l="B" class="' + (hardLevel === 'B' ? 'on' : '') + '">B级 ' + nB + '</button></div>' +
    '<button class="btn btn-ghost btn-sm btn-shuffle" id="hShuffle">🔀 乱序复习</button>' +
    '<span class="words-count" id="hCount"></span>' +
    '<button class="btn btn-danger btn-sm" id="hClear" style="margin-left:auto">清空生词本</button></div>' +
    '<div class="kbd-hints"><span><kbd>空格</kbd> 显示 / 隐藏释义</span><span><kbd>2</kbd> 已掌握 · 移出</span><span><kbd>3</kbd> 仍生难 · 下一张</span><span><kbd>1</kbd> 未掌握 · 移出</span><span><kbd>←</kbd><kbd>→</kbd> 切换卡片</span></div>' +
    '<div class="card hard-review" id="hCard"></div>' +
    '<div class="hard-list-head"><h3>全部生难词</h3><span>点击词条跳到该卡片 · × 直接移出</span></div>' +
    '<div class="hard-chips" id="hChips"></div></div>';

  const card = U.$('#hCard'), chips = U.$('#hChips');
  function displayOf(k) { return (WORDS_ALL.find(e => e.w.toLowerCase() === k) || {}).w || k; }
  function drawChips() {
    const keys = hardKeys();
    U.$('#hCount').textContent = keys.length + ' 词' + (hardShuffled ? ' · 乱序' : '');
    chips.innerHTML = keys.map(k => {
      const info = WORD_INDEX[k];
      return '<button class="hard-chip' + (hardSel === k ? ' sel' : '') + '" data-w="' + U.esc(k) + '"><span class="hc-l ' + (info.l === 'A' ? 'la' : 'lb') + '">' + info.l + '</span><b>' + U.esc(displayOf(k)) + '</b><span class="hc-x" data-rm title="移出生词本">×</span></button>';
    }).join('') || '<div class="empty" style="grid-column:1/-1"><div class="empty-ico">🔍</div>该分类下没有生难词</div>';
    U.$$('.hard-chip', chips).forEach(c => {
      c.onclick = () => {
        hardSel = c.dataset.w; hardRevealed = false; SND.pick(); drawChips(); drawCard();
        if (window.innerWidth <= 960) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
      U.$('[data-rm]', c).onclick = e => {
        e.stopPropagation();
        WState.set(c.dataset.w, 'none'); SND.pick();
        if (hardSel === c.dataset.w) hardSel = null;
        if (!Object.keys(Store.data.hard).length) { renderHard(app); return; }
        drawChips(); drawCard();
      };
    });
  }
  function drawCard() {
    const keys = hardKeys();
    if (!keys.length) {
      card.innerHTML = '<div class="hard-done" style="padding:30px 16px"><div class="hd-ico">🎉</div><h3>该分类下没有生难词</h3><p>切换其他分类继续复习，或去词纲标记新的生难词。</p></div>';
      return;
    }
    if (!hardSel || keys.indexOf(hardSel) < 0) { hardSel = keys[0]; hardRevealed = false; }
    const k = hardSel, info = WORD_INDEX[k], st = Store.data.stats[k], idx = keys.indexOf(k);
    let h = '<div class="hr-top"><span class="hr-title">📇 复习卡片</span><span class="tag tag-' + info.l.toLowerCase() + '">' + info.l + ' 级核心词</span><span class="hr-pos">第 ' + (idx + 1) + ' / ' + keys.length + ' 张</span></div>' +
      '<div class="hr-bar"><i style="width:' + ((idx + 1) / keys.length * 100).toFixed(1) + '%"></i></div>' +
      '<div class="hr-word">' + U.esc(displayOf(k)) + '</div>';
    if (!hardRevealed) {
      h += '<div class="wd-hidden"><div class="wh-ico">🙈</div><p>先回忆词义、搭配与例句，再核对答案</p><button class="btn btn-primary" id="hReveal">显示释义 <kbd>空格</kbd></button></div>';
    } else {
      h += '<div class="hr-meaning">' + U.esc(info.m) + '</div>' + enrichHtml(k) +
        (st ? '<div class="wd-stats" style="margin-top:14px"><div class="wd-stat"><b>' + st.s + '</b><span>作答次数</span></div><div class="wd-stat"><b>' + st.c + '</b><span>答对</span></div><div class="wd-stat"><b>' + U.pct(st.c, st.s) + '%</b><span>正确率</span></div></div>' : '');
    }
    h += '<div class="hr-actions">' +
      '<button class="btn btn-ok" id="hMastered">✓ 已掌握 · 移出 <kbd>2</kbd></button>' +
      '<button class="btn btn-ghost" id="hKeep">★ 仍生难 · 下一张 <kbd>3</kbd></button>' +
      '<button class="btn btn-ghost" id="hNone">未掌握 · 移出 <kbd>1</kbd></button></div>' +
      '<div class="wd-nav"><button class="btn btn-ghost btn-sm" id="hPrev">‹ 上一张</button><span class="wd-pos"><kbd>←</kbd> <kbd>→</kbd> 切换</span><button class="btn btn-ghost btn-sm" id="hNext">下一张 ›</button></div>';
    card.innerHTML = h;
    const rv = U.$('#hReveal'); if (rv) rv.onclick = () => { hardRevealed = true; SND.pick(); drawCard(); };
    U.$('#hMastered').onclick = () => hardMark('mastered');
    U.$('#hKeep').onclick = () => hardMark('hard');
    U.$('#hNone').onclick = () => hardMark('none');
    U.$('#hPrev').onclick = () => hardNav(-1);
    U.$('#hNext').onclick = () => hardNav(1);
  }
  function hardNav(d) {
    const keys = hardKeys(); if (!keys.length) return;
    let idx = hardSel ? keys.indexOf(hardSel) : -1;
    idx = idx < 0 ? (d > 0 ? 0 : keys.length - 1) : (idx + d + keys.length) % keys.length;
    hardSel = keys[idx]; hardRevealed = false; SND.pick(); drawChips(); drawCard();
  }
  function hardMark(s) {
    if (!hardSel) return;
    const marked = hardSel, before = hardKeys().indexOf(marked);
    WState.set(marked, s);
    if (s === 'mastered') { SND.ok(); U.toast('已掌握，移出生词本', 'ok'); }
    else if (s === 'none') { SND.pick(); U.toast('已移出生词本', 'info'); }
    else SND.pick();
    if (!Object.keys(Store.data.hard).length) { SND.done(); renderHard(app); return; }
    const keys = hardKeys();
    if (!keys.length) hardSel = null;
    else {
      const nowIdx = keys.indexOf(marked);
      let idx = nowIdx >= 0 ? nowIdx + 1 : Math.max(before, 0);
      if (idx >= keys.length) idx = 0;
      hardSel = keys[idx];
    }
    hardRevealed = false; drawChips(); drawCard();
  }
  U.$$('#hLevel button').forEach(b => b.onclick = () => { hardLevel = b.dataset.l; U.$$('#hLevel button').forEach(x => x.classList.toggle('on', x === b)); drawChips(); drawCard(); });
  const shBtn = U.$('#hShuffle');
  function syncShuffle() { shBtn.classList.toggle('on', hardShuffled); shBtn.textContent = hardShuffled ? '🔀 乱序中 · 恢复' : '🔀 乱序复习'; }
  shBtn.onclick = () => {
    hardShuffled = !hardShuffled;
    hardOrder = hardShuffled ? U.shuffle(Object.keys(Store.data.hard)) : null;
    syncShuffle(); drawChips(); drawCard(); SND.pick();
    U.toast(hardShuffled ? '已打乱复习顺序' : '已恢复收录顺序', 'info');
  };
  syncShuffle();
  U.$('#hClear').onclick = async () => {
    if (await U.modal('清空生词本？', '将移除全部 ' + Object.keys(Store.data.hard).length + ' 个生难词标记（不影响已掌握状态），此操作不可撤销。', '清空')) {
      Store.data.hard = {}; Store.save(); updateBadge(); renderHard(app); U.toast('生词本已清空', 'info');
    }
  };
  U.$('[data-back]', app).onclick = () => Router.go('home');
  hardApi = {
    key(e) {
      if (e.key === '1') hardMark('none');
      else if (e.key === '2') hardMark('mastered');
      else if (e.key === '3') hardMark('hard');
      else if (e.key === 'ArrowLeft') hardNav(-1);
      else if (e.key === 'ArrowRight') hardNav(1);
      else if (e.key === ' ') { if (hardSel) { hardRevealed = !hardRevealed; SND.pick(); drawCard(); } }
      else return;
      e.preventDefault();
    }
  };
  drawChips(); drawCard();
}

/* ---------- 错题本 ---------- */
let wrongFilter = 'all';
function renderWrong(app) {
  const d = Store.data;
  const items = d.wrong.filter(x => wrongFilter === 'all' || x.t === wrongFilter);
  app.innerHTML = '<div class="view"><button class="back-link" data-back>‹ 返回首页</button>' +
    '<h2 class="section-title">错题本</h2><p class="section-sub">答错自动收录；重练答对后自动移除。A 级错题展示原句与正确词，B 级错题可直接重做。</p>' +
    '<div class="card mode-bar"><span class="mode-label">筛选</span>' +
    '<div class="seg" id="wgFilter"><button data-f="all" class="' + (wrongFilter === 'all' ? 'on' : '') + '">全部 ' + d.wrong.length + '</button>' +
    '<button data-f="A" class="' + (wrongFilter === 'A' ? 'on' : '') + '">A级填空</button><button data-f="B" class="' + (wrongFilter === 'B' ? 'on' : '') + '">B级选择</button></div>' +
    '<button class="btn btn-danger btn-sm" id="wgClear" style="margin-left:auto"' + (d.wrong.length ? '' : ' disabled') + '>清空错题本</button></div>' +
    '<div id="wgList"></div></div>';
  const list = U.$('#wgList');
  if (!items.length) {
    list.innerHTML = '<div class="card empty"><div class="empty-ico">🎉</div>' + (d.wrong.length ? '该分类下没有错题' : '错题本空空如也，保持住！') + '</div>';
  } else {
    list.innerHTML = items.map((it, i) => it.t === 'B' ? wrongBHtml(it, i) : wrongAHtml(it, i)).join('');
    items.forEach((it, i) => it.t === 'B' ? wireWrongB(it, i, list) : wireWrongA(it, i, list));
  }
  U.$$('#wgFilter button').forEach(b => b.onclick = () => { wrongFilter = b.dataset.f; renderWrong(app); });
  U.$('#wgClear').onclick = async () => {
    if (await U.modal('清空错题本？', '将移除全部 ' + d.wrong.length + ' 道错题记录，此操作不可撤销。', '清空')) {
      d.wrong = []; Store.save(); updateBadge(); renderWrong(app); U.toast('错题本已清空', 'info');
    }
  };
  U.$('[data-back]', app).onclick = () => Router.go('home');
}
function wrongAHtml(it, i) {
  const p = PASSAGES.find(x => x.id === it.pid); if (!p) return '';
  const letter = p.ans[it.n]; const bi = p.bank.find(b => b.l === letter);
  const sent = U.sentenceWith(it.pid, it.n).replace('{' + it.n + '}', '<b style="color:var(--ok)">(' + it.n + ') ' + U.esc(bi.w) + '</b>');
  return '<div class="card wrong-item" data-wi="' + i + '"><div class="wrong-head"><span class="tag tag-a">A级填空</span>' +
    '<span class="tag tag-info">' + U.esc(p.zh) + ' · 第' + it.n + '空</span><span class="wrong-src">正确答案 ' + letter + ') ' + U.esc(bi.w) + '</span>' +
    '<button class="wrong-del" data-del>移除</button></div>' +
    '<div class="bq-stem" style="font-size:14.5px">' + sent + '</div>' +
    '<div class="bq-exp">' + U.esc(p.exp[it.n]) + '</div></div>';
}
function wireWrongA(it, i, list) {
  const card = U.$('[data-wi="' + i + '"]', list);
  U.$('[data-del]', card).onclick = () => { Store.removeWrong(it); updateBadge(); renderWrong(U.$('#app')); U.toast('已移除', 'info'); };
}
function wrongBHtml(it, i) {
  const q = BQ.find(x => x.id === it.id); if (!q) return '';
  return '<div class="card wrong-item" data-wi="' + i + '"><div class="wrong-head"><span class="tag tag-b">B级选择</span>' +
    '<span class="tag tag-info">' + U.esc(q.w) + '</span><span class="wrong-src">重做答对后自动移除</span>' +
    '<button class="wrong-del" data-del>移除</button></div>' +
    '<div class="bq-stem">' + U.esc(q.s) + '</div><div class="bq-opts">' +
    q.o.map((o, oi) => '<button class="bq-opt" data-oi="' + oi + '"><span class="opt-l">' + 'ABCD'[oi] + '</span><span>' + U.esc(o) + '</span></button>').join('') +
    '</div><div class="bq-feedback"></div></div>';
}
function wireWrongB(it, i, list) {
  const card = U.$('[data-wi="' + i + '"]', list); const q = BQ.find(x => x.id === it.id);
  U.$('[data-del]', card).onclick = () => { Store.removeWrong(it); updateBadge(); renderWrong(U.$('#app')); U.toast('已移除', 'info'); };
  U.$$('.bq-opt', card).forEach(btn => btn.onclick = () => {
    if (card.dataset.done) return; card.dataset.done = '1';
    const oi = +btn.dataset.oi, ok = oi === q.a;
    U.$$('.bq-opt', card).forEach((b, bi) => { b.classList.add('locked'); if (bi === q.a) b.classList.add('opt-correct'); else if (bi === oi) b.classList.add('opt-wrong'); });
    Store.record(q.w, ok);
    const fb = U.$('.bq-feedback', card);
    if (ok) { SND.ok(); Store.removeWrong(it); updateBadge(); fb.innerHTML = '<div class="bq-verdict v-ok">✓ 答对了，已移出错题本</div><div class="bq-exp">' + U.esc(q.x) + '</div>'; }
    else { SND.bad(); fb.innerHTML = '<div class="bq-verdict v-bad">✗ 仍答错，继续加油</div><div class="bq-exp">' + U.esc(q.x) + '</div>'; }
  });
}

/* ---------- 导航与初始化 ---------- */
document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const t = e.target, tag = (t.tagName || '').toLowerCase();
  if (tag === 'input' || tag === 'textarea' || t.isContentEditable) return;
  if (!U.$('#modalScrim').hidden) return;
  if (Router.current === 'words' && wordsApi) wordsApi.key(e);
  else if (Router.current === 'hard' && hardApi) hardApi.key(e);
});
U.$$('#navLinks a').forEach(a => a.onclick = e => { e.preventDefault(); SND.pick(); Router.go(a.dataset.nav); });
U.$('.brand').onclick = e => { e.preventDefault(); Router.go('home'); };
U.$('#navBurger').onclick = () => U.$('#navLinks').classList.toggle('open');
const soundBtn = U.$('#soundBtn');
function syncSound() { soundBtn.classList.toggle('muted', !Store.data.sound); soundBtn.title = Store.data.sound ? '音效：开' : '音效：关'; }
soundBtn.onclick = () => { Store.data.sound = !Store.data.sound; Store.save(); syncSound(); if (Store.data.sound) SND.pick(); U.toast(Store.data.sound ? '音效已开启' : '音效已关闭', 'info'); };
syncSound();
updateBadge();
Router.go('home');
})();
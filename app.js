/* 小豆芽学堂 —— 本地版学习平台（题库见 content.js） */
const STORAGE_KEY = 'xiaoya-learning-v2';

const SUBJECT_STYLE = {
  语文: { bg: '#fff0f4', color: '#d24c68' },
  数学: { bg: '#eef2ff', color: '#5b7cfa' },
  英语: { bg: '#e8f8f4', color: '#219e83' }
};
const LEVELS = ['学习新星', '勤奋学徒', '知识小舟', '智慧之星', '学霸达人', '超级学神'];

function todayStr(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function yesterdayStr() {
  const d = new Date(); d.setDate(d.getDate() - 1); return todayStr(d);
}
function defaultState() {
  return {
    name: '小朋友', grade: 3, xp: 0, done: {}, history: [], badges: [],
    bonusClaimedDates: [], streak: { days: 0, last: '' }, seen: {}, writingDrafts: {}
  };
}
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    return Object.assign(defaultState(), JSON.parse(raw));
  } catch (e) {
    return defaultState();
  }
}
let state = loadState();
if (!state.seen) state.seen = {};
if (!state.writingDrafts) state.writingDrafts = {};
let currentQuiz = null;
let currentWriting = null;
let activeSubject = 'all';
let activeUnit = 'all';
/* 英语听力页独立筛选状态 */
let listenGrade = 4;
let listenUnit = 'all';

/* 英语听力训练：人教版 PEP 四上 / 六上，Unit 1–6 */
const AUDIO_PARTS = [
  { key: 'get-ready', name: 'Get ready' },
  { key: 'start-up', name: 'Start up' },
  { key: 'speed-up', name: 'Speed up' }
];
/* 各年级英语册次配置：单词音频 + 课文音频/视频，按单元分组 */
const LISTEN_BOOKS = {
  4: {
    label: '四上', book: '人教版 PEP 四年级上册',
    units: [
      { num: 1, title: 'Helping at home' }, { num: 2, title: 'My friends' },
      { num: 3, title: 'Places we live in' }, { num: 4, title: 'Helping in the community' },
      { num: 5, title: 'The weather and us' }, { num: 6, title: 'Changing for the seasons' }
    ],
    sections: [
      { key: 'word', name: '单词音频', type: 'audio', path: u => `audio/4yy/word-u${u}.mp3` },
      { key: 'video', name: '课文视频', type: 'video', path: (u, p) => `video/4yy/u${u}-${p}.mp4` }
    ]
  },
  6: {
    label: '六上', book: '人教版 PEP 六年级上册',
    units: [
      { num: 1, title: 'Amazing places' }, { num: 2, title: 'Getting together' },
      { num: 3, title: 'Healthy life' }, { num: 4, title: '' },
      { num: 5, title: '' }, { num: 6, title: '' }
    ],
    sections: [
      { key: 'word', name: '单词音频', type: 'audio', path: u => `audio/6yy/word-u${u}.mp3` },
      { key: 'text', name: '课文音频', type: 'audio', path: (u, p) => `audio/6yy/u${u}-${p}.mp3` }
    ]
  }
};
let activeListenSection = 'word';
/* 按年级记住上次选择的板块；课文视频 / 课文音频视为等价板块 */
const listenSectionByGrade = {};
function resolveListenSection(grade, preferred) {
  const book = LISTEN_BOOKS[grade];
  if (!book) return 'word';
  const keys = book.sections.map(s => s.key);
  if (keys.indexOf(preferred) >= 0) return preferred;
  const alias = preferred === 'video' ? 'text' : preferred === 'text' ? 'video' : null;
  if (alias && keys.indexOf(alias) >= 0) return alias;
  return book.sections[0].key;
}
function preferredListenSection(grade) {
  return Object.prototype.hasOwnProperty.call(listenSectionByGrade, grade)
    ? listenSectionByGrade[grade]
    : activeListenSection;
}
function listenSectionName(grade, key) {
  const book = LISTEN_BOOKS[grade];
  const section = book && book.sections.find(s => s.key === key);
  return section ? section.name : '';
}
function notifyListenGradeSwitch(prevGrade, prevSection, nextGrade, nextSection) {
  if (prevGrade === nextGrade) return;
  const nextBook = LISTEN_BOOKS[nextGrade];
  const nextName = listenSectionName(nextGrade, nextSection) || '单词音频';
  const prevName = listenSectionName(prevGrade, prevSection) || '原板块';
  const isEquivalent = (prevSection === 'video' && nextSection === 'text') ||
    (prevSection === 'text' && nextSection === 'video');
  let msg;
  if (prevSection === nextSection) {
    msg = `已切换到${nextBook.label}英语 · ${nextName}`;
  } else if (isEquivalent) {
    msg = `${prevName}在${nextBook.label}对应${nextName}，已自动切换`;
  } else {
    msg = `${nextBook.label}暂无${prevName}，已切换到${nextName}`;
  }
  toast(msg);
}

function saveState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
function $(id) { return document.getElementById(id); }
function toast(msg) {
  const el = $('toast'); el.textContent = msg; el.classList.add('show');
  clearTimeout(el._timer); el._timer = setTimeout(() => el.classList.remove('show'), 2200);
}
function tasksFor(grade, subject) {
  return TASKS.filter(t => t.grade === grade && (subject === 'all' || t.subject === subject));
}
function visibleTasks() {
  return tasksFor(state.grade, activeSubject).filter(t => activeUnit === 'all' || t.unit === activeUnit);
}
function renderUnitOptions() {
  const units = [...new Set(tasksFor(state.grade, activeSubject).map(t => t.unit))];
  if (activeUnit !== 'all' && !units.includes(activeUnit)) activeUnit = 'all';
  const groups = {};
  units.forEach(u => {
    let label;
    if (u.includes('综合复习')) label = '综合复习';
    else if (u.startsWith('预备级')) label = '预备级话题';
    else if (/^[一二三四五六]上/.test(u)) label = '上册';
    else label = '下册';
    (groups[label] = groups[label] || []).push(u);
  });
  const groupOrder = ['预备级话题', '上册', '下册', '综合复习'];
  const html = '<option value="all">全部单元</option>' + groupOrder.filter(label => groups[label]).map(label =>
    `<optgroup label="${label}">${groups[label].map(u => `<option value="${u}">${u}</option>`).join('')}</optgroup>`
  ).join('');
  [$('homeUnitSelect'), $('taskUnitSelect')].forEach(sel => {
    sel.innerHTML = html;
    sel.value = activeUnit;
  });
}

/* 学习数据计算 */
function dailyCount(date = todayStr()) {
  return new Set(state.history.filter(h => h.date === date).map(h => h.taskId)).size;
}
function checkBadges() {
  const fresh = [];
  BADGES.forEach(b => {
    if (!state.badges.includes(b.id) && b.check(state)) {
      state.badges.push(b.id); fresh.push(b);
    }
  });
  return fresh;
}
function levelInfo() {
  const level = Math.floor(state.xp / 100) + 1;
  const current = state.xp % 100;
  return {
    level, title: LEVELS[Math.min(level - 1, LEVELS.length - 1)],
    current, next: 100, pct: current
  };
}

/* 页面切换 */
function goPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.toggle('active', p.id === `page-${page}`));
  document.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.page === page));
  window.scrollTo({ top: 0, behavior: 'smooth' });
  renderAll();
}
document.querySelectorAll('[data-page]').forEach(btn => {
  btn.addEventListener('click', () => goPage(btn.dataset.page));
});

/* 首页渲染 */
function renderHome() {
  const hour = new Date().getHours();
  const hi = hour < 11 ? '早上好' : hour < 14 ? '中午好' : hour < 18 ? '下午好' : '晚上好';
  $('greeting').textContent = `${hi}，${state.name}！`;
  $('topXp').textContent = state.xp;
  $('topStreak').textContent = state.streak.days;
  $('statXp').textContent = state.xp;
  $('statDone').textContent = Object.keys(state.done).length;
  $('statStreak').textContent = state.streak.days;
  $('statBadges').textContent = state.badges.length;
  $('todayDate').textContent = `${new Date().getMonth() + 1}月${new Date().getDate()}日`;

  const count = dailyCount();
  const DAILY_GOAL = 10;
  $('dailyCount').textContent = `${count}/${DAILY_GOAL}`;
  $('dailyRing').style.setProperty('--p', `${Math.min(count / DAILY_GOAL, 1) * 100}%`);
  $('bonusStatus').textContent = state.bonusClaimedDates.includes(todayStr()) ? '已领取' : '未领取';
  $('dailyTip').textContent = count >= DAILY_GOAL ? '今日目标达成啦，继续保持！' : `再完成 ${DAILY_GOAL - count} 个任务，就能获得额外奖励！`;

  const available = visibleTasks();
  const subjectName = activeSubject === 'all' ? '全部学科' : activeSubject;
  const unitName = activeUnit === 'all' ? '' : ` · ${activeUnit}`;
  $('recommendHint').textContent = `${state.grade} 年级 · ${subjectName}${unitName}`;
  const recommended = available.filter(t => !state.done[t.id]).slice(0, 3);
  const list = recommended.length ? recommended : available.slice(0, 3);
  $('recommendList').innerHTML = list.map(t => {
    const st = SUBJECT_STYLE[t.subject];
    return `<div class="recommend-item" data-task="${t.id}">
      <div class="rec-icon" style="background:${st.bg}">${t.emoji}</div>
      <div class="rec-info"><strong>${t.title}</strong><small>${t.unit} · ${t.xp} XP</small></div>
      <span class="rec-go">${state.done[t.id] ? '再练一次' : '去学习'}</span>
    </div>`;
  }).join('') || '<p class="empty">当前年级和学科还没有任务，换个组合试试吧。</p>';
  $('recommendList').querySelectorAll('[data-task]').forEach(el => {
    el.addEventListener('click', () => openQuiz(el.dataset.task));
  });
}

/* 任务页渲染 */
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}
function pickQuizQuestions(task) {
  const pool = buildQuestionPool(task);
  const seen = state.seen[task.id] || [];
  const fresh = shuffle(pool.filter(q => seen.indexOf(q.key) < 0));
  const old = shuffle(pool.filter(q => seen.indexOf(q.key) >= 0))
    .sort((a, b) => (seen.indexOf(a.key) - seen.indexOf(b.key)) + (Math.random() - 0.5) * 6);
  return shuffle(fresh.concat(old).slice(0, 10));
}

function renderTasks() {
  const gradeOptions = Array.from({ length: 6 }, (_, i) => i + 1);
  [$('gradeSelect'), $('homeGradeSelect'), $('profileGradeSelect')].forEach(sel => {
    if (sel && !sel.options.length) {
      sel.innerHTML = gradeOptions.map(g => `<option value="${g}">${g} 年级</option>`).join('');
    }
    if (sel) sel.value = state.grade;
  });
  const list = visibleTasks();
  $('taskGrid').innerHTML = list.map(t => {
    const st = SUBJECT_STYLE[t.subject];
    const best = state.done[t.id];
    return `<div class="task-card">
      ${best ? '<div class="done-ribbon">已完成</div>' : ''}
      <div class="task-top">
        <div class="task-icon" style="background:${st.bg}">${t.emoji}</div>
        <span class="subject-tag" style="background:${st.bg};color:${st.color}">${t.subject}</span>
      </div>
      <div class="task-unit">📘 人教版 · ${t.unit}</div>
      <h3>${t.title}</h3><p>${t.desc}</p>
      <div class="task-meta"><span>${t.practiceType === 'writing' ? '写作自评 · 保存草稿' : t.practiceType === 'reading' ? '短文阅读 · 每次 10 题' : '每次 10 题'} · ${t.xp} XP</span>${best ? `<span class="task-best">最好 ${best.score}/${best.total}</span>` : ''}</div>
      <button class="task-action" data-task="${t.id}">${best ? '再练一次' : '开始挑战'}</button>
    </div>`;
  }).join('') || '<p class="empty">该年级暂无这个学科的任务，换个学科看看吧。</p>';
  $('taskGrid').querySelectorAll('[data-task]').forEach(el => {
    el.addEventListener('click', () => openQuiz(el.dataset.task));
  });
}
/* 英语听力页：独立的年级与单元筛选控件 */
function renderListenControls() {
  const gradeSel = $('listenGradeSelect'); if (!gradeSel) return;
  if (!LISTEN_BOOKS[listenGrade]) listenGrade = 4;
  gradeSel.innerHTML = [4, 6].map(g =>
    `<option value="${g}" ${g === listenGrade ? 'selected' : ''}>${LISTEN_BOOKS[g].label}英语</option>`
  ).join('');
  const units = LISTEN_BOOKS[listenGrade].units;
  if (listenUnit !== 'all' && !units.some(u => `Unit ${u.num}` === listenUnit)) listenUnit = 'all';
  $('listenUnitSelect').innerHTML = '<option value="all">全部单元</option>' +
    units.map(u => `<option value="Unit ${u.num}" ${`Unit ${u.num}` === listenUnit ? 'selected' : ''}>Unit ${u.num}${u.title ? ' · ' + u.title : ''}</option>`).join('');
}

/* 英语听力区：按听力页独立的年级与单元筛选渲染 */
function renderAudioPanel() {
  const panel = $('audioPanel'); if (!panel) return;
  const book = LISTEN_BOOKS[listenGrade];
  if (!book) return;

  let units = book.units;
  if (listenUnit !== 'all') {
    const m = listenUnit.match(/Unit\s*(\d+)/i);
    if (m) units = units.filter(u => u.num === +m[1]);
    if (!units.length) units = book.units;
  }

  // 当前板块在该年级若不存在：课文视频 ↔ 课文音频等价切换，否则回退到第一个
  activeListenSection = resolveListenSection(listenGrade, activeListenSection);
  const section = book.sections.find(s => s.key === activeListenSection);
  const isWord = section.key === 'word';

  const sig = [listenGrade, activeListenSection, units.map(u => u.num).join(',')].join('|');
  if (panel._sig === sig) return; // 避免重绘导致正在播放的音频/视频被重置
  panel._sig = sig;

  $('audioPanelTitle').textContent = `${book.label}英语 · 听力训练`;
  $('audioPanelDesc').textContent = `${book.book} · Unit 1–6 · 单词 + 课文跟读`;
  $('audioCount').textContent = `共 ${units.length * (isWord ? 1 : AUDIO_PARTS.length)} 段`;
  $('audioHint').textContent = isWord
    ? '点击播放整单元单词，边听边跟读；切换单元筛选时只显示对应单元。'
    : (section.type === 'video' ? '点击播放课文动画，看听结合跟读；切换单元筛选时只显示对应单元。' : '点击播放课文音频，边听边跟读；切换单元筛选时只显示对应单元。');

  $('audioTabs').innerHTML = book.sections.map(s =>
    `<button class="audio-tab ${s.key === activeListenSection ? 'active' : ''}" data-section="${s.key}">${s.name}</button>`
  ).join('');

  $('audioGrid').innerHTML = units.map(u => {
    let tracks;
    if (isWord) {
      const src = section.path(u.num);
      tracks = `<div class="audio-track"><strong>📖 本单元单词</strong><audio controls preload="none" src="${src}"></audio></div>`;
    } else {
      tracks = AUDIO_PARTS.map(p => {
        const src = section.path(u.num, p.key);
        const player = section.type === 'video'
          ? `<video controls preload="none" playsinline src="${src}"></video>`
          : `<audio controls preload="none" src="${src}"></audio>`;
        return `<div class="audio-track"><strong>${p.name}</strong>${player}</div>`;
      }).join('');
    }
    return `<div class="audio-unit ${units.length === 1 ? 'highlight' : ''}">
      <h3>🎧 Unit ${u.num}${u.title ? ' · ' + u.title : ''}</h3>
      <div class="audio-tracks ${isWord ? 'single' : ''}">${tracks}</div>
    </div>`;
  }).join('');
}

function syncSubjectTabs() {
  document.querySelectorAll('.subject-tab').forEach(b => {
    b.classList.toggle('active', b.dataset.subject === activeSubject);
  });
}
function setSubject(subject) {
  activeSubject = subject;
  syncSubjectTabs();
  renderUnitOptions();
  renderHome();
  renderTasks();
}
[$('subjectTabs'), $('homeSubjectTabs')].forEach(group => {
  group.addEventListener('click', e => {
    const btn = e.target.closest('.subject-tab');
    if (btn) setSubject(btn.dataset.subject);
  });
});
[$('gradeSelect'), $('homeGradeSelect')].forEach(sel => {
  sel.addEventListener('change', e => { state.grade = +e.target.value; saveState(); renderAll(); });
});
$('audioTabs').addEventListener('click', e => {
  const btn = e.target.closest('.audio-tab'); if (!btn) return;
  activeListenSection = btn.dataset.section;
  listenSectionByGrade[listenGrade] = activeListenSection;
  renderAudioPanel();
});
$('listenGradeSelect').addEventListener('change', e => {
  const prevGrade = listenGrade;
  const prevSection = activeListenSection;
  const nextGrade = +e.target.value;
  // 单元编号两册都是 Unit 1–6，能保留就保留；无效时由 renderListenControls 回退到全部
  if (listenUnit !== 'all' && !LISTEN_BOOKS[nextGrade].units.some(u => `Unit ${u.num}` === listenUnit)) {
    listenUnit = 'all';
  }
  listenGrade = nextGrade;
  activeListenSection = resolveListenSection(listenGrade, preferredListenSection(listenGrade));
  listenSectionByGrade[listenGrade] = activeListenSection;
  renderListenControls(); renderAudioPanel();
  notifyListenGradeSwitch(prevGrade, prevSection, listenGrade, activeListenSection);
});
$('listenUnitSelect').addEventListener('change', e => {
  listenUnit = e.target.value;
  renderAudioPanel();
});
[$('taskUnitSelect'), $('homeUnitSelect')].forEach(sel => {
  sel.addEventListener('change', e => { activeUnit = e.target.value; renderAll(); });
});

/* 勋章墙 */
function renderBadges() {
  $('badgeCount').textContent = state.badges.length;
  $('badgeTotal').textContent = BADGES.length;
  $('badgeGrid').innerHTML = BADGES.map(b => {
    const got = state.badges.includes(b.id);
    return `<div class="badge-card ${got ? '' : 'locked'}">
      <div class="badge-emoji">${b.emoji}</div>
      <h3>${b.name}</h3><p>${b.desc}</p>
      <span class="badge-status">${got ? '✓ 已解锁' : '🔒 未解锁'}</span>
    </div>`;
  }).join('');
}

/* 进度页 */
function renderProgress() {
  const lv = levelInfo();
  $('levelBadge').textContent = `Lv.${lv.level}`;
  $('levelTitle').textContent = lv.title;
  $('levelHint').textContent = `再获得 ${lv.next - lv.current} XP 升级`;
  $('levelBar').style.width = `${lv.pct}%`;
  $('levelCurrent').textContent = `${state.xp} XP`;
  $('levelNext').textContent = `${lv.level * 100} XP`;

  $('subjectProgress').innerHTML = ['语文', '数学', '英语'].map(sub => {
    const all = TASKS.filter(t => t.subject === sub);
    const done = all.filter(t => state.done[t.id]).length;
    const pct = Math.round(done / all.length * 100);
    const st = SUBJECT_STYLE[sub];
    return `<div class="sp-row"><div class="sp-label"><span>${sub}</span><span>${done}/${all.length}</span></div>
      <div class="sp-track"><div class="sp-fill" style="width:${pct}%;background:${st.color}"></div></div></div>`;
  }).join('');

  const history = [...state.history].reverse().slice(0, 8);
  $('historyList').innerHTML = history.length ? history.map(h => {
    const t = TASKS.find(x => x.id === h.taskId);
    return `<div class="history-item">
      <div class="history-dot">${t ? t.emoji : '📖'}</div>
      <span class="h-name">${t ? `${t.title} · ${t.unit}` : h.taskId}</span>
      <span class="h-time">${h.date}</span>
      <span class="h-score">${h.score}/${h.total} ${h.score === h.total ? '满分' : ''}</span>
    </div>`;
  }).join('') : '<p class="empty">还没有学习记录，去完成第一个任务吧！</p>';
}

function renderAll() {
  renderUnitOptions();
  renderListenControls();
  renderHome(); renderTasks(); renderAudioPanel(); renderBadges(); renderProgress();
}

/* 答题流程 */
function openQuiz(taskId) {
  const task = TASKS.find(t => t.id === taskId); if (!task) return;
  if (task.practiceType === 'writing') { openWriting(task); return; }
  const questions = pickQuizQuestions(task);
  currentQuiz = { task, questions, index: 0, score: 0, answered: false };
  // 记录本次抽到的题，下次优先抽没做过的题
  const seen = state.seen[task.id] || [];
  state.seen[task.id] = questions.map(q => q.key).concat(seen).slice(0, 20);
  saveState();
  $('quizModal').hidden = false;
  $('quizTitle').textContent = task.title;
  $('quizSubject').textContent = `${task.subject} · ${task.unit}`;
  renderQuestion();
}
function renderQuestion() {
  const { task, index, questions } = currentQuiz;
  const q = questions[index];
  currentQuiz.answered = false;
  $('quizStep').textContent = `${index + 1} / ${questions.length}`;
  $('quizBar').style.width = `${index / questions.length * 100}%`;
  const shuffled = q.options.map((text, i) => ({ text, i }));
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = shuffled[i]; shuffled[i] = shuffled[j]; shuffled[j] = tmp;
  }
  $('quizBody').innerHTML = `
    ${q.passage ? `<div class="passage-box"><strong>📖 阅读短文</strong><p>${q.passage}</p></div>` : ''}
    <div class="question-text">${q.q}</div>
    <div class="options">${shuffled.map(o => `<button class="option" data-answer="${o.i}">${o.text}</button>`).join('')}</div>
    <div class="quiz-feedback" id="quizFeedback"></div>
    <button class="btn primary quiz-next" id="quizNext" hidden>${index === questions.length - 1 ? '查看结果' : '下一题 →'}</button>`;
  $('quizBody').querySelectorAll('.option').forEach(btn => {
    btn.addEventListener('click', () => {
      if (currentQuiz.answered) return;
      currentQuiz.answered = true;
      const picked = +btn.dataset.answer;
      const right = picked === q.answer;
      if (right) currentQuiz.score++;
      document.querySelectorAll('.option').forEach(b => {
        b.disabled = true;
        if (+b.dataset.answer === q.answer) b.classList.add('correct');
      });
      if (!right) btn.classList.add('wrong');
      const fb = $('quizFeedback');
      fb.className = `quiz-feedback ${right ? 'good' : 'bad'}`;
      fb.textContent = right ? '✅ 答对啦，真棒！' : `❌ 再想想，正确答案是：${q.options[q.answer]}`;
      $('quizNext').hidden = false;
    });
  });
  $('quizNext').addEventListener('click', () => {
    currentQuiz.index++;
    if (currentQuiz.index < currentQuiz.questions.length) renderQuestion();
    else completeTask(currentQuiz.task, currentQuiz.score, currentQuiz.questions.length);
  });
}
function completeTask(task, score, total) {
  const firstTime = !state.done[task.id];
  let gained = firstTime ? task.xp : Math.max(5, Math.round(task.xp * 0.2));
  if (score === total && firstTime) gained += 10;

  state.xp += gained;
  if (!state.done[task.id] || state.done[task.id].score < score) {
    state.done[task.id] = { score, total, date: todayStr() };
  }
  state.history.push({ taskId: task.id, score, total, date: todayStr() });

  const today = todayStr();
  if (state.streak.last !== today) {
    state.streak.days = state.streak.last === yesterdayStr() ? state.streak.days + 1 : 1;
    state.streak.last = today;
  }
  let bonusGained = 0;
  if (dailyCount() >= 10 && !state.bonusClaimedDates.includes(today)) {
    state.bonusClaimedDates.push(today);
    state.xp += 100;
    bonusGained = 100;
  }
  const freshBadges = checkBadges();
  saveState();

  $('quizModal').hidden = true;
  const isWriting = task.practiceType === 'writing';
  $('resultEmoji').textContent = score === total ? '🏆' : '🎉';
  $('resultTitle').textContent = isWriting ? (score === total ? '写作完成得很棒！' : '作文已保存！') : (score === total ? '太厉害了，全对！' : '闯关成功！');
  $('resultDesc').textContent = isWriting ? '草稿已经保存，对照清单再改一改会更好。' : (score === total ? '每个题目都答对了，继续保持！' : '做错也没关系，多练几次就会啦。');
  $('resultScore').textContent = `${score}/${total}`;
  $('resultXp').textContent = `+${gained + bonusGained}`;
  $('newBadges').innerHTML = freshBadges.map(b =>
    `<div class="unlock-item">${b.emoji} 解锁新勋章「${b.name}」！</div>`
  ).join('');
  $('resultModal').hidden = false;
  renderAll();
}

/* 写作训练 */
function updateWritingCount() {
  const n = $('writingDraft').value.replace(/\s/g, '').length;
  $('writingCharCount').textContent = `已写 ${n} 字`;
}
function openWriting(task) {
  currentWriting = task;
  const w = task.writing;
  $('writingModal').hidden = false;
  $('writingTitle').textContent = task.title;
  $('writingSubject').textContent = `语文 · ${task.unit}`;
  $('writingPrompt').textContent = w.prompt;
  $('writingCount').textContent = `字数要求：不少于 ${w.minChars} 字`;
  $('writingOutline').innerHTML = w.outline.map(x => `<li>${x}</li>`).join('');
  $('writingDraft').value = state.writingDrafts[task.id] || '';
  $('writingChecklist').innerHTML = w.checklist.map((c, i) =>
    `<label><input type="checkbox" data-i="${i}"> ${c}</label>`).join('');
  updateWritingCount();
}
$('writingDraft').addEventListener('input', updateWritingCount);
$('writingClose').addEventListener('click', () => { $('writingModal').hidden = true; });
$('writingSubmit').addEventListener('click', () => {
  if (!currentWriting) return;
  const text = $('writingDraft').value.trim();
  if (!text) { toast('先写点内容再提交吧'); return; }
  const task = currentWriting;
  const chars = text.replace(/\s/g, '').length;
  const checked = $('writingChecklist').querySelectorAll('input:checked').length;
  const lengthScore = chars >= task.writing.minChars ? 2 : chars >= task.writing.minChars / 2 ? 1 : 0;
  const score = Math.min(10, checked + lengthScore);
  state.writingDrafts[task.id] = text;
  saveState();
  $('writingModal').hidden = true;
  completeTask(task, score, 10);
});

$('quizClose').addEventListener('click', () => { $('quizModal').hidden = true; });
$('resultClose').addEventListener('click', () => { $('resultModal').hidden = true; });
$('startToday').addEventListener('click', () => {
  const pool = visibleTasks();
  const next = pool.find(t => !state.done[t.id]) || pool[0];
  if (next) openQuiz(next.id);
  else toast('当前年级和学科暂无任务，请换一个选择');
});

/* 资料与重置 */
$('avatarBtn').addEventListener('click', () => {
  $('nameInput').value = state.name;
  $('profileGradeSelect').value = state.grade;
  $('profileModal').hidden = false;
});
$('profileClose').addEventListener('click', () => { $('profileModal').hidden = true; });
$('saveProfile').addEventListener('click', () => {
  state.name = $('nameInput').value.trim() || '小朋友';
  state.grade = +$('profileGradeSelect').value;
  saveState(); $('profileModal').hidden = true; renderAll(); toast('资料已保存');
});
$('resetBtn').addEventListener('click', () => {
  if (confirm('确定要清空所有学习进度、经验值和勋章吗？此操作无法撤销。')) {
    state = defaultState(); saveState(); renderAll(); toast('学习数据已重置');
  }
});

/* 先用本地题库渲染首屏，再异步接入云端题库；云端就绪后覆盖并刷新 */
renderAll();
if (window.CloudBank && typeof window.CloudBank.load === 'function') {
  window.CloudBank.load().then(() => { renderAll(); });
}

/* 补齐综合复习：每个年级每科增加「上学期期末综合复习」与「下学期期中综合复习」。
   1–2 年级英语为预备级，按「上半册期末 / 下半册期中」处理。
   题目从该学期各单元挑选题干，作为复习题；后续由 question-generator 补足到 20 题池。 */

const CN_NUM = { 1: '一', 2: '二', 3: '三', 4: '四', 5: '五', 6: '六' };
const REVIEW_TASKS = [];
const REVIEW_BY_COMBO = {};

function pickReviewQuestions(tasks, count) {
  const qs = [];
  tasks.slice(0, count).forEach(t => {
    if (t.questions && t.questions.length) qs.push(t.questions[0]);
  });
  while (qs.length < count && tasks.length) {
    const t = tasks[qs.length % tasks.length];
    const extra = t.questions && t.questions[1];
    if (extra) qs.push(extra);
    else break;
  }
  return qs;
}

for (let g = 1; g <= 6; g++) {
  for (const s of ['语文', '数学', '英语']) {
    const key = `${g}-${s}`;
    const prefix = s === '语文' ? 'yw' : s === '数学' ? 'sx' : 'yy';
    const isPrep = g <= 2 && s === '英语';
    const upper = isPrep ? '预备级' : `${CN_NUM[g]}上`;
    const lower = isPrep ? '预备级' : `${CN_NUM[g]}下`;
    const base = TASKS.filter(t => t.grade === g && t.subject === s && !t.practiceType);
    const upperUnits = isPrep ? base.slice(0, 9) : base.filter(t => t.unit.startsWith(upper + ' ·') && !t.unit.includes('综合复习')).slice(0, 9);
    const lowerUnits = isPrep ? base.slice(9, 18) : base.filter(t => t.unit.startsWith(lower + ' ·') && !t.unit.includes('综合复习')).slice(0, 9);
    const uid = `${prefix}${g}u`, vid = `${prefix}${g}v`;
    const upperTask = {
      id: uid, grade: g, subject: s, emoji: '📝', xp: 25,
      unit: isPrep ? '预备级 · 上半册期末综合复习' : `${upper} · 期末综合复习（全册）`,
      title: `${isPrep ? '预备级' : upper}期末综合复习`,
      desc: isPrep ? '复习预备级前 9 个话题，做一次阶段检测。' : `复习${upper}全册知识，查漏补缺。`,
      questions: pickReviewQuestions(upperUnits.length ? upperUnits : base, 3)
    };
    const lowerTask = {
      id: vid, grade: g, subject: s, emoji: '📝', xp: 25,
      unit: isPrep ? '预备级 · 下半册期中综合复习' : `${lower} · 期中综合复习（1–4 单元）`,
      title: `${isPrep ? '预备级' : lower}期中综合复习`,
      desc: isPrep ? '复习预备级后 9 个话题，做一次阶段检测。' : `复习${lower}前半册知识，检验阶段性学习。`,
      questions: pickReviewQuestions(lowerUnits.length ? lowerUnits : base, 3)
    };
    REVIEW_TASKS.push(upperTask, lowerTask);
    REVIEW_BY_COMBO[key] = { upper: upperTask, lower: lowerTask, isPrep };
  }
}
TASKS.push(...REVIEW_TASKS);

/* 插入到正确位置：上册单元→上期中→上期末→下册单元→下期中→下期末 */
const arrangedReviews = [];
const reviewInserted = {};
const reviewIds = new Set(REVIEW_TASKS.map(t => t.id));
TASKS.forEach(t => {
  if (reviewIds.has(t.id)) return; // 复习任务已在插入点加入，避免末尾重复
  const key = `${t.grade}-${t.subject}`;
  const r = REVIEW_BY_COMBO[key];
  if (r && !reviewInserted[key + '-u']) {
    const beforeLower = r.isPrep
      ? (t.unit.includes('期中综合复习') && !t.unit.includes('下半册'))
      : t.unit.startsWith(CN_NUM[t.grade] + '下');
    if (beforeLower) { arrangedReviews.push(r.upper); reviewInserted[key + '-u'] = true; }
  }
  if (r && !reviewInserted[key + '-v']) {
    const beforeFinal = r.isPrep
      ? (t.unit.includes('期末综合复习') && !t.unit.includes('上半册'))
      : (t.unit.startsWith(CN_NUM[t.grade] + '下') && t.unit.includes('期末综合复习'));
    if (beforeFinal) { arrangedReviews.push(r.lower); reviewInserted[key + '-v'] = true; }
  }
  arrangedReviews.push(t);
});
TASKS.length = 0;
TASKS.push(...arrangedReviews);

const reviewBadge = BADGES.find(b => b.id === 'all12');
if (reviewBadge) reviewBadge.desc = `完成全部 ${TASKS.length} 个学习任务`;

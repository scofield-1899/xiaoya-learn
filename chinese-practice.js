/* 语文专项：在每个语文单元下加入「阅读理解」与「写作训练」两类任务。
   短文与题目原创，按年级梯度设计；阅读理解题带短文，写作题带题目与自评清单。 */

function cpRandom(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  let s = h >>> 0 || 1;
  return function () { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
}
function cpPick(rand, arr, n) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
  return a.slice(0, n);
}
function cpQ(q, correct, pool, rand, passageText) {
  const ds = cpPick(rand, pool.filter(x => x !== correct), 3);
  const opts = [correct].concat(ds);
  for (let i = opts.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); const t = opts[i]; opts[i] = opts[j]; opts[j] = t; }
  const item = { q, options: opts, answer: opts.indexOf(correct) };
  if (passageText !== undefined) item.passage = passageText;
  return item;
}

const CP_NAMES = ['小明', '小红', '小刚', '小华', '乐乐', '朵朵'];
const CP_PLACES = ['公园', '学校', '图书馆', '小河边', '教室', '校园'];
const CP_TIMES = ['早晨', '中午', '下午', '傍晚', '星期天'];
const CP_ACTIONS = ['看书', '放风筝', '踢球', '画画', '种花', '观察蚂蚁'];
const CP_FEELINGS = ['开心', '自豪', '感动', '兴奋', '温暖'];
const CP_DETAILS = ['一朵小花被风吹倒了', '一只小鸟停在窗台上', '地上的纸屑还没有打扫', '同学忘带了文具'];
const CP_RESULTS = ['大家一起把事情做好了', '他终于完成了任务', '大家开心地笑了', '教室变得干干净净'];

function cpPassage(theme, grade, kind, rand) {
  const who = cpPick(rand, CP_NAMES, 1)[0];
  const where = cpPick(rand, CP_PLACES, 1)[0];
  const time = cpPick(rand, CP_TIMES, 1)[0];
  const activity = cpPick(rand, CP_ACTIONS, 1)[0];
  const detail = cpPick(rand, CP_DETAILS, 1)[0];
  const result = cpPick(rand, CP_RESULTS, 1)[0];
  const feeling = cpPick(rand, CP_FEELINGS, 1)[0];
  let title, text, genre, moral;
  if (kind === 0) {
    title = `${theme}小故事`;
    text = `${time}，${who}来到${where}，想在那里${activity}。刚到不久，${who}发现${detail}。他想了想，决定先停下来帮忙。大家齐心协力，${result}。看着眼前的一切，${who}心里感到很${feeling}。`;
    genre = '记叙文'; moral = '遇到事情要先想办法，再动手去做。';
  } else if (kind === 1) {
    const thing = grade <= 2 ? '小草' : '嫩芽';
    title = `${where}的${theme}`;
    text = `${where}的风景真美。${thing}从泥土里探出头来，轻轻摇晃。${who}常常在${time}来到这里${activity}。今天，${who}发现${detail}，于是停下来仔细看着。${result}。这真是一个让人感到${feeling}的日子。`;
    genre = '写景短文'; moral = '只要细心观察，身边处处都有美景。';
  } else {
    title = `${theme}的启示`;
    text = `从前，${who}想学会${activity}。一开始，他总觉得太难，差点放弃。后来，${detail}，这让他明白不能着急。于是他每天练习，认真请教别人。慢慢地，${result}。${who}终于懂了：做事要有耐心，${moralPlaceholder()}。`;
    genre = '寓言故事'; moral = '做事要有耐心，坚持练习就会进步。';
  }
  const statement = kind === 2 ? `主人公想学会${activity}。` : `主人公在${where}${activity}。`;
  return { title, text, genre, moral, facts: { who, where, time, activity, detail, result, feeling, statement } };
}
function moralPlaceholder() { return '坚持就会进步'; }

function cpReadingQuestions(theme, grade, taskId) {
  const rand = cpRandom(taskId + ':reading');
  const passages = [0, 1, 2].map(k => cpPassage(theme, grade, k, rand));
  const qs = [];
  const add = (q, correct, pool, pi) => qs.push(cpQ(`【短文${pi + 1}】${q}`, correct, pool, rand, passages[pi].text));
  passages.forEach((p, pi) => {
    const f = p.facts;
    add(`短文《${p.title}》里主要写了谁？`, f.who, CP_NAMES, pi);
    add('故事发生在哪里？', f.where, CP_PLACES, pi);
    add('事情发生在什么时候？', f.time, CP_TIMES, pi);
    add('短文中的主人公在做什么？', f.activity, CP_ACTIONS, pi);
    add('主人公发现了什么？', f.detail, CP_DETAILS, pi);
    add('最后结果怎样？', f.result, CP_RESULTS, pi);
    add('主人公的心情是怎样的？', f.feeling, CP_FEELINGS, pi);
    add('这篇短文属于哪一类文章？', p.genre, ['记叙文', '写景短文', '寓言故事', '说明文'], pi);
    add('这篇短文告诉我们的道理是什么？', p.moral, ['做事要有耐心，坚持练习就会进步。', '遇到事情要先想办法，再动手去做。', '只要细心观察，身边处处都有美景。', '遇到困难要马上放弃。'], pi);
    add('下面哪句话与短文内容一致？', f.statement, [`主人公在${f.where}睡觉。`, `主人公从来没有去过${f.where}。`, `主人公不喜欢${f.activity}。`], pi);
  });
  return { passages, questions: qs.slice(0, 20) };
}

function cpWritingContent(theme, grade) {
  const prompts = {
    1: `用几句话写一写“${theme}”，句子要通顺，用上“因为……所以……”。`,
    2: `写一段话，介绍“${theme}”。按“先……然后……最后……”的顺序写清楚。`,
    3: `围绕“${theme}”写一件事，把时间、地点、人物和事情经过写清楚，不少于 150 字。`,
    4: `以“${theme}”为题目写一篇短文，按事情发展顺序写，注意写出人物的动作和语言，不少于 200 字。`,
    5: `围绕“${theme}”写一篇短文，先列提纲再写，注意细节描写和开头结尾的呼应，不少于 300 字。`,
    6: `以“${theme}”为中心意思写一篇习作，可以从不同方面举例，写出自己的感受，不少于 400 字。`
  };
  return {
    prompt: prompts[grade] || prompts[3],
    minChars: grade <= 2 ? 40 : grade <= 4 ? 150 : grade === 5 ? 300 : 400,
    checklist: [
      '书写工整，没有明显错别字',
      '标点符号使用正确',
      '围绕题目或中心意思来写',
      '有清楚的开头和结尾',
      '内容具体，不是空话套话',
      '写到了人物的动作、语言或心理',
      '段落分明，顺序合理',
      '读一遍，句子通顺'
    ],
    outline: ['开头：点明要写的内容', '中间：写清楚事情的经过或几个方面', '结尾：写出自己的感受或收获']
  };
}

/* 为每个语文单元追加阅读理解与写作训练任务，并紧跟在原单元任务之后 */
const cpBaseTasks = TASKS.filter(t => t.subject === '语文' && !t.practiceType).slice();
const cpNewTasks = [];
cpBaseTasks.forEach(t => {
  let theme = t.unit.replace(/^[一二三四五六][上下]\s*·\s*/, '').trim();
  const inner = theme.match(/（([^）]+)）/);
  if (inner) theme = inner[1];
  theme = theme.split('/')[0].trim() || '生活';
  const rid = t.id + 'R', wid = t.id + 'W';
  if (TASKS.some(x => x.id === rid) || TASKS.some(x => x.id === wid)) return;
  const reading = cpReadingQuestions(theme, t.grade, rid);
  cpNewTasks.push({
    id: rid, grade: t.grade, subject: '语文', emoji: '📖', unit: t.unit,
    title: `阅读理解 · ${theme}`, desc: `读 3 篇短文，完成理解与思考题。`, xp: 25,
    practiceType: 'reading', passages: reading.passages, questions: reading.questions
  });
  cpNewTasks.push({
    id: wid, grade: t.grade, subject: '语文', emoji: '✍️', unit: t.unit,
    title: `写作训练 · ${theme}`, desc: `围绕主题写作，写完后对照清单自评。`, xp: 25,
    practiceType: 'writing', writing: cpWritingContent(theme, t.grade)
  });
});
TASKS.push(...cpNewTasks);

/* 按原单元顺序插入：原任务 → 阅读理解 → 写作训练 */
const cpById = {};
TASKS.forEach(t => { cpById[t.id] = t; });
const cpArranged = [];
TASKS.forEach(t => {
  if (t.practiceType) return;
  cpArranged.push(t);
  if (cpById[t.id + 'R']) cpArranged.push(cpById[t.id + 'R']);
  if (cpById[t.id + 'W']) cpArranged.push(cpById[t.id + 'W']);
});
TASKS.length = 0;
TASKS.push(...cpArranged);

const cpGrandSlam = BADGES.find(b => b.id === 'all12');
if (cpGrandSlam) cpGrandSlam.desc = `完成全部 ${TASKS.length} 个学习任务`;

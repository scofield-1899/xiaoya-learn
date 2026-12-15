/* 题库扩充：为每个任务补足题目池（原 3 题 + 生成题），答题时每次抽 10 题并轮换。
   生成题按年级知识点用规则编写，答案由程序计算或从固定词库取，保证正确。 */

function seededRandom(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  let s = h >>> 0 || 1;
  return function () { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
}
function shuffleWith(rand, arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}
function makeQ(q, correct, distractors, rand) {
  const pool = [];
  distractors.forEach(x => { if (x !== correct && pool.indexOf(x) < 0) pool.push(x); });
  // 兜底：保证始终有 3 个不同干扰项
  let i = 1;
  while (pool.length < 3) {
    const x = `${correct}（${i++}）`;
    if (pool.indexOf(x) < 0) pool.push(x);
  }
  const opts = shuffleWith(rand, [correct].concat(pool.slice(0, 3)));
  return { q: q, options: opts, answer: opts.indexOf(correct) };
}
function numDistract(rand, correct, min) {
  if (min === undefined) min = 0;
  const offsets = shuffleWith(rand, [1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6, 8, -8, 10, -10]);
  const out = [];
  for (const o of offsets) {
    const v = correct + o;
    if (v >= min && v !== correct && out.indexOf(v) < 0) out.push(v);
    if (out.length === 3) break;
  }
  return out.map(String);
}
function ri(rand, min, max) { return min + Math.floor(rand() * (max - min + 1)); }

/* ---------- 数学：按年级生成计算题，答案程序计算 ---------- */
function mathQuestion(grade, rand) {
  let a, b, c, correct, distract, q;
  if (grade === 1) {
    switch (ri(rand, 0, 4)) {
      case 0: a = ri(rand, 4, 9); b = ri(rand, 2, 9); correct = a + b; return makeQ(`${a} + ${b} = ?`, String(correct), numDistract(rand, correct, 1), rand);
      case 1: a = ri(rand, 11, 18); b = ri(rand, 2, 9); correct = a - b; return makeQ(`${a} - ${b} = ?`, String(correct), numDistract(rand, correct, 0), rand);
      case 2: a = ri(rand, 3, 9); b = ri(rand, 2, 9); c = a + b; return makeQ(`${a} + （ ） = ${c}，括号里填几？`, String(b), numDistract(rand, b, 1), rand);
      case 3: a = ri(rand, 1, 5); b = rand() < 0.5 ? 2 : 5; return makeQ(`${a}，${a + b}，${a + 2 * b}，（ ）`, String(a + 3 * b), numDistract(rand, a + 3 * b, 1), rand);
      default: a = ri(rand, 2, 20); b = ri(rand, 2, 20); if (a === b) b++; correct = a > b ? '>' : '<'; return makeQ(`${a} ○ ${b}，○里应填？`, correct, ['=', '+', '-'], rand);
    }
  }
  if (grade === 2) {
    switch (ri(rand, 0, 4)) {
      case 0: a = ri(rand, 2, 9); b = ri(rand, 2, 9); correct = a * b; return makeQ(`${a} × ${b} = ?`, String(correct), numDistract(rand, correct, 1), rand);
      case 1: a = ri(rand, 12, 58); b = ri(rand, 11, 39); correct = a + b; return makeQ(`${a} + ${b} = ?`, String(correct), numDistract(rand, correct, 1), rand);
      case 2: a = ri(rand, 45, 99); b = ri(rand, 11, 39); correct = a - b; return makeQ(`${a} - ${b} = ?`, String(correct), numDistract(rand, correct, 0), rand);
      case 3: {
        const units = [['1米', '100厘米', ['10厘米', '1000厘米', '60厘米']], ['1时', '60分', ['30分', '100分', '24分']], ['1元', '10角', ['100角', '5角', '20角']]];
        const u = units[ri(rand, 0, 2)]; return makeQ(`${u[0]} = （ ）`, u[1], u[2], rand);
      }
      default: a = ri(rand, 2, 9); correct = a * 10 + 5; return makeQ(`${a}元5角 = （ ）角`, String(correct), numDistract(rand, correct, 1), rand);
    }
  }
  if (grade === 3) {
    switch (ri(rand, 0, 4)) {
      case 0: a = ri(rand, 12, 49); b = ri(rand, 2, 9); correct = a * b; return makeQ(`${a} × ${b} = ?`, String(correct), numDistract(rand, correct, 1), rand);
      case 1: b = ri(rand, 2, 9); c = ri(rand, 3, 12); correct = b * c; return makeQ(`${correct} ÷ ${b} = ?`, String(c), numDistract(rand, c, 1), rand);
      case 2: a = ri(rand, 1, 4); b = ri(rand, 2, 6); c = a + b; return makeQ(`${a}/${c} + ${b}/${c} = ?`, `${c}/${c}`, [`${a + b}/${c * 2}`, `${a}/${c}`, `${c + 1}/${c}`, `${a}/${c + 1}`], rand);
      case 3: {
        a = ri(rand, 3, 12); b = ri(rand, 2, 9);
        const isArea = rand() < 0.5;
        correct = isArea ? a * b : (a + b) * 2;
        q = `长方形长 ${a} 厘米、宽 ${b} 厘米，${isArea ? '面积' : '周长'}是？`;
        return makeQ(q, `${correct} ${isArea ? '平方厘米' : '厘米'}`, [isArea ? `${correct} 厘米` : `${correct} 平方厘米`, `${a + b} 厘米`, `${a * b + 2} 平方厘米`], rand);
      }
      default: a = ri(rand, 1, 11); return makeQ(`${a}:20 再过 20 分钟是几时几分？`, `${a}:40`, [`${a + 1}:20`, `${a}:00`, `${a + 1}:40`], rand);
    }
  }
  if (grade === 4) {
    switch (ri(rand, 0, 4)) {
      case 0: a = ri(rand, 2, 9); c = ri(rand, 1, 9) * 1000 + a * 100 + ri(rand, 0, 9) * 10 + ri(rand, 0, 9); return makeQ(`数字 ${a} 在 ${c} 中表示什么？`, `${a}个百`, [`${a}个十`, `${a}个千`, `${a}个一`], rand);
      case 1: return makeQ('比直角大的角叫作什么角？', '钝角', ['锐角', '平角', '直角'], rand);
      case 2: a = ri(rand, 11, 29); b = ri(rand, 11, 29); correct = a * b; return makeQ(`${a} × ${b} = ?`, String(correct), numDistract(rand, correct, 1), rand);
      case 3: {
        const units = [['5千米', '5000米', ['500米', '50米', '50000米']], ['2吨', '2000千克', ['200千克', '20千克', '20000千克']], ['3分', '180秒', ['30秒', '18秒', '360秒']]];
        const u = units[ri(rand, 0, 2)]; return makeQ(`${u[0]} = （ ）`, u[1], u[2], rand);
      }
      default: b = ri(rand, 3, 12); c = ri(rand, 11, 99); correct = b * c; return makeQ(`${correct} ÷ ${b} = ?`, String(c), numDistract(rand, c, 1), rand);
    }
  }
  if (grade === 5) {
    switch (ri(rand, 0, 4)) {
      case 0: a = ri(rand, 11, 89) / 10; b = ri(rand, 11, 89) / 10; correct = Math.round((a + b) * 10) / 10; return makeQ(`${a.toFixed(1)} + ${b.toFixed(1)} = ?`, correct.toFixed(1), numDistract(rand, Math.round(correct * 10), 1).map(x => (Number(x) / 10).toFixed(1)), rand);
      case 1: a = ri(rand, 2, 9) / 10; b = ri(rand, 2, 9); correct = Math.round(a * b * 10) / 10; return makeQ(`${a.toFixed(1)} × ${b} = ?`, correct.toFixed(1), numDistract(rand, Math.round(correct * 10), 1).map(x => (Number(x) / 10).toFixed(1)), rand);
      case 2: a = ri(rand, 2, 8); b = ri(rand, 1, 7); c = ri(rand, 2, 9); return makeQ(`${a}/${c} + ${b}/${c} = ?`, `${a + b}/${c}`, [`${a + b}/${c * 2}`, `${a}/${c}`, `${a + b + 1}/${c}`, `${a + b}/${c + 1}`], rand);
      case 3: a = ri(rand, 3, 20); b = ri(rand, 11, 60); correct = b - a; return makeQ(`解方程：x + ${a} = ${b}，x = ?`, String(correct), numDistract(rand, correct, 1), rand);
      default: a = ri(rand, 2, 10) * 2; b = ri(rand, 2, 10); correct = a * b / 2; return makeQ(`三角形底 ${a} 厘米、高 ${b} 厘米，面积是？`, `${correct} 平方厘米`, ['单位错误', `${a * b} 平方厘米`, `${correct} 厘米`], rand);
    }
  }
  // 六年级
  switch (ri(rand, 0, 4)) {
    case 0: a = ri(rand, 2, 9); b = ri(rand, 2, 9) * a; correct = b / a; return makeQ(`${b} × 1/${a} = ?`, String(correct), numDistract(rand, correct, 1), rand);
    case 1: a = ri(rand, 1, 4); b = ri(rand, 2, 5); c = ri(rand, 2, 8) * (a + b); correct = c * a / (a + b); return makeQ(`把 ${c} 按 ${a}:${b} 分配，较小的数是多少？`, String(correct), numDistract(rand, correct, 1), rand);
    case 2: a = ri(rand, 1, 5) * 20; b = [10, 20, 25, 50][ri(rand, 0, 3)]; correct = a * b / 100; return makeQ(`${a} 的 ${b}% 是多少？`, String(correct), numDistract(rand, correct, 1), rand);
    case 3: a = ri(rand, 2, 9); b = ri(rand, 1, 20); c = a * ri(rand, 2, 9) + b; correct = (c - b) / a; return makeQ(`解方程：${a}x + ${b} = ${c}，x = ?`, String(correct), numDistract(rand, correct, 0), rand);
    default: a = ri(rand, 1, 5); correct = 2 * 3.14 * a; return makeQ(`半径 ${a} 厘米的圆，周长约是多少？（π取3.14）`, correct.toFixed(2) + ' 厘米', ['单位错误', (3.14 * a * a).toFixed(2) + ' 平方厘米', (6.28 * a * a).toFixed(2) + ' 厘米'], rand);
  }
}

/* ---------- 英语：固定词汇库，英汉互译 ---------- */
const EN_BANK = {
  1: [['apple', '苹果'], ['banana', '香蕉'], ['cat', '猫'], ['dog', '狗'], ['egg', '鸡蛋'], ['fish', '鱼'], ['bird', '鸟'], ['book', '书'], ['pen', '钢笔'], ['bag', '书包'], ['red', '红色'], ['blue', '蓝色'], ['green', '绿色'], ['yellow', '黄色'], ['one', '一'], ['two', '二'], ['three', '三'], ['mouth', '嘴'], ['nose', '鼻子'], ['eye', '眼睛'], ['ear', '耳朵'], ['hand', '手'], ['milk', '牛奶'], ['bread', '面包'], ['rice', '米饭'], ['water', '水'], ['panda', '熊猫'], ['tiger', '老虎'], ['boy', '男孩'], ['girl', '女孩']],
  2: [['apple', '苹果'], ['orange', '橙子'], ['cat', '猫'], ['dog', '狗'], ['rabbit', '兔子'], ['book', '书'], ['pencil', '铅笔'], ['ruler', '尺子'], ['red', '红色'], ['black', '黑色'], ['white', '白色'], ['four', '四'], ['five', '五'], ['six', '六'], ['foot', '脚'], ['leg', '腿'], ['head', '头'], ['cake', '蛋糕'], ['juice', '果汁'], ['water', '水'], ['fish', '鱼'], ['chicken', '鸡肉'], ['monkey', '猴子'], ['elephant', '大象'], ['school', '学校'], ['teacher', '老师'], ['student', '学生'], ['dad', '爸爸'], ['mum', '妈妈'], ['friend', '朋友']],
  3: [['friend', '朋友'], ['teacher', '老师'], ['student', '学生'], ['name', '名字'], ['morning', '早晨'], ['afternoon', '下午'], ['colour', '颜色'], ['pencil', '铅笔'], ['ruler', '尺子'], ['school', '学校'], ['head', '头'], ['face', '脸'], ['leg', '腿'], ['foot', '脚'], ['cake', '蛋糕'], ['juice', '果汁'], ['elephant', '大象'], ['monkey', '猴子'], ['zoo', '动物园'], ['farm', '农场'], ['father', '爸爸'], ['mother', '妈妈'], ['sister', '姐妹'], ['brother', '兄弟'], ['happy', '高兴的'], ['sad', '伤心的'], ['tall', '高的'], ['short', '矮的'], ['nice', '好的'], ['great', '很棒的']],
  4: [['classroom', '教室'], ['window', '窗户'], ['door', '门'], ['blackboard', '黑板'], ['light', '灯'], ['picture', '图画'], ['desk', '课桌'], ['chair', '椅子'], ['schoolbag', '书包'], ['maths', '数学'], ['Chinese', '语文'], ['English', '英语'], ['music', '音乐'], ['art', '美术'], ['breakfast', '早餐'], ['lunch', '午餐'], ['dinner', '晚餐'], ['potato', '土豆'], ['tomato', '西红柿'], ['soup', '汤'], ['beef', '牛肉'], ['vegetable', '蔬菜'], ['shirt', '衬衫'], ['skirt', '裙子'], ['trousers', '裤子'], ['shoes', '鞋'], ['sunny', '晴朗的'], ['rainy', '下雨的'], ['cloudy', '多云的'], ['windy', '有风的']],
  5: [['Monday', '星期一'], ['Tuesday', '星期二'], ['Wednesday', '星期三'], ['Thursday', '星期四'], ['Friday', '星期五'], ['Saturday', '星期六'], ['Sunday', '星期日'], ['weekend', '周末'], ['homework', '作业'], ['young', '年轻的'], ['old', '年老的'], ['funny', '有趣的'], ['kind', '和蔼的'], ['strict', '严格的'], ['polite', '有礼貌的'], ['helpful', '乐于助人的'], ['clever', '聪明的'], ['shy', '害羞的'], ['sandwich', '三明治'], ['salad', '沙拉'], ['hamburger', '汉堡包'], ['ice cream', '冰淇淋'], ['tea', '茶'], ['fresh', '新鲜的'], ['healthy', '健康的'], ['delicious', '美味的'], ['river', '河流'], ['lake', '湖泊'], ['forest', '森林'], ['mountain', '高山'], ['village', '村庄'], ['city', '城市']],
  6: [['travel', '旅行'], ['holiday', '假期'], ['museum', '博物馆'], ['shop', '商店'], ['cinema', '电影院'], ['restaurant', '餐馆'], ['postcard', '明信片'], ['gift', '礼物'], ['photo', '照片'], ['tradition', '传统'], ['festival', '节日'], ['dumpling', '饺子'], ['mooncake', '月饼'], ['protect', '保护'], ['recycle', '回收利用'], ['pollution', '污染'], ['environment', '环境'], ['plastic', '塑料'], ['glass', '玻璃'], ['health', '健康'], ['exercise', '锻炼'], ['sleep', '睡眠'], ['diet', '饮食'], ['habit', '习惯'], ['hobby', '爱好'], ['reading', '阅读'], ['swimming', '游泳'], ['dancing', '跳舞'], ['subway', '地铁'], ['traffic', '交通'], ['rule', '规则'], ['visited', '参观过'], ['went', '去过'], ['saw', '看见过'], ['ate', '吃过'], ['bought', '买过'], ['took', '拿过'], ['healthy', '健康的'], ['delicious', '美味的']]
};
function englishQuestion(grade, rand) {
  const bank = EN_BANK[grade] || EN_BANK[3];
  const picked = shuffleWith(rand, bank).slice(0, 8);
  const item = picked[ri(rand, 0, picked.length - 1)];
  const others = picked.filter(x => x !== item);
  if (rand() < 0.5) return makeQ(`“${item[0]}”的中文意思是？`, item[1], others.map(x => x[1]), rand);
  return makeQ(`“${item[1]}”对应的英文是？`, item[0], others.map(x => x[0]), rand);
}

/* ---------- 语文：反义词、成语补全、古诗接句 ---------- */
const ANTONYMS = [['大', '小'], ['多', '少'], ['上', '下'], ['左', '右'], ['前', '后'], ['高', '矮'], ['长', '短'], ['早', '晚'], ['黑', '白'], ['冷', '热'], ['开', '关'], ['来', '去'], ['新', '旧'], ['快', '慢'], ['明', '暗'], ['甜', '苦'], ['喜欢', '讨厌'], ['高兴', '难过'], ['认真', '马虎'], ['勇敢', '胆小'], ['安静', '吵闹'], ['干净', '肮脏'], ['安全', '危险'], ['容易', '困难']];
const IDIOMS = [['亡羊补', '牢'], ['画蛇添', '足'], ['守株待', '兔'], ['掩耳盗', '铃'], ['井底之', '蛙'], ['狐假虎', '威'], ['自相矛', '盾'], ['刻舟求', '剑'], ['叶公好', '龙'], ['对牛弹', '琴'], ['画龙点', '睛'], ['雪中送', '炭'], ['锦上添', '花'], ['一箭双', '雕'], ['水落石', '出']];
const POEMS = [['床前明月光', '疑是地上霜'], ['举头望明月', '低头思故乡'], ['春眠不觉晓', '处处闻啼鸟'], ['白日依山尽', '黄河入海流'], ['欲穷千里目', '更上一层楼'], ['海内存知己', '天涯若比邻'], ['谁言寸草心', '报得三春晖'], ['停车坐爱枫林晚', '霜叶红于二月花'], ['但愿人长久', '千里共婵娟'], ['两个黄鹂鸣翠柳', '一行白鹭上青天'], ['锄禾日当午', '汗滴禾下土'], ['离离原上草', '一岁一枯荣']];
function chineseQuestion(rand) {
  const type = ri(rand, 0, 2);
  if (type === 0) {
    const picked = shuffleWith(rand, ANTONYMS).slice(0, 4);
    const item = picked[0];
    return makeQ(`“${item[0]}”的反义词是？`, item[1], picked.slice(1).map(x => x[1]), rand);
  }
  if (type === 1) {
    const picked = shuffleWith(rand, IDIOMS).slice(0, 4);
    const item = picked[0];
    return makeQ(`把成语补充完整：${item[0]}（ ）`, item[1], picked.slice(1).map(x => x[1]), rand);
  }
  const picked = shuffleWith(rand, POEMS).slice(0, 4);
  const item = picked[0];
  return makeQ(`“${item[0]}”的下一句是？`, item[1], picked.slice(1).map(x => x[1]), rand);
}

/* ---------- 汇总：每个任务补到 20 道题 ---------- */
function buildQuestionPool(task) {
  if (task._pool) return task._pool;
  const rand = seededRandom(task.id);
  const pool = task.questions.map((q, i) => {
    const item = { q: q.q, options: q.options.slice(), answer: q.answer, key: 'o' + i };
    if (q.passage) item.passage = q.passage;
    return item;
  });
  let guard = 0;
  while (pool.length < 20 && guard++ < 600) {
    let gen;
    if (task.subject === '数学') gen = mathQuestion(task.grade, rand);
    else if (task.subject === '英语') gen = englishQuestion(task.grade, rand);
    else gen = chineseQuestion(rand);
    if (pool.some(p => p.q === gen.q)) continue;
    pool.push({ q: gen.q, options: gen.options, answer: gen.answer, key: 'g' + pool.length });
  }
  task._pool = pool;
  return pool;
}

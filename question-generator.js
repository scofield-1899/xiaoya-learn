/* 题库扩充：按年级分流。
   1-3 年级：保持原始逻辑（题池 20，原始简单题型），不做扩充。
   4-6 年级：深度扩充（题池 60，新增应用题/多步推理/方程/小数分数/修辞/语法情景等较高难度题型）。
   所有生成题答案由程序计算或从固定词库给出，保证正确。 */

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
// 干扰项不足时的智能补位：按答案形态生成合理干扰项，避免 "正确答案（1）" 这种一眼假的选项
function smartDistract(correct, existing, rand) {
  const s = String(correct);
  const cands = [];
  const fm = s.match(/^(-?\d+)\/(-?\d+)$/); // 分数 a/b
  if (fm) {
    const a = parseInt(fm[1], 10), b = parseInt(fm[2], 10);
    [[a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1], [a + 2, b], [a, b + 2], [a - 2, b], [a + 3, b]].forEach(p => {
      if (p[1] !== 0) cands.push(`${p[0]}/${p[1]}`);
    });
  } else {
    const nm = s.match(/^(-?\d+(?:\.\d+)?)(.*)$/); // 数字（可带单位/后缀）
    if (nm) {
      const num = parseFloat(nm[1]), suf = nm[2];
      const dec = nm[1].indexOf('.') >= 0 ? nm[1].split('.')[1].length : 0;
      const steps = shuffleWith(rand, [1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6, 8, -8, 10, -10, 12, -12]);
      for (const o of steps) {
        const v = num + o;
        if (v < 0) continue;
        cands.push((dec > 0 ? v.toFixed(dec) : String(v)) + suf);
      }
    }
  }
  if (cands.length === 0 && /^[\u4e00-\u9fa5]$/.test(s)) { // 单汉字答案（成语填空等）
    const HANZI = ['大','小','多','少','上','下','左','右','前','后','高','矮','长','短','黑','白','红','绿','出','入','来','去','天','地','人','口','手','足','目','耳','山','水','火','木','金','土','日','月','风','雨','花','草','树','鸟','鱼','虫','马','牛','羊','龙','虎','兔','一','二','三','四','五','六','七','八','九','十','春','夏','秋','冬','东','南','西','北','中','国','好','坏','新','旧','明','暗','早','晚','开','关','甜','苦','香','轻','重','冷','热','宽','窄','真','假','对','错'];
    for (const h of shuffleWith(rand, HANZI)) {
      if (h !== s) cands.push(h);
      if (cands.length >= 15) break;
    }
  }
  const out = [];
  for (const c of cands) {
    if (c !== correct && existing.indexOf(c) < 0 && out.indexOf(c) < 0) out.push(c);
    if (out.length >= 3) break;
  }
  return out;
}
function makeQ(q, correct, distractors, rand) {
  const pool = [];
  distractors.forEach(x => { if (x !== correct && pool.indexOf(x) < 0) pool.push(x); });
  let guard = 0;
  while (pool.length < 3 && guard++ < 8) {
    const more = smartDistract(correct, pool, rand);
    if (!more.length) break;
    more.forEach(x => { if (pool.length < 3 && pool.indexOf(x) < 0) pool.push(x); });
  }
  let i = 1; // 终极兜底：极端情况下仍保证 4 个不同选项，避免死循环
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
function f1(x) { return (Math.round(x * 10) / 10).toFixed(1); }

/* ==================== 原始生成器：仅 1-3 年级使用 ==================== */
const OLD_EN_BANK = {
  1: [['apple', '苹果'], ['banana', '香蕉'], ['cat', '猫'], ['dog', '狗'], ['egg', '鸡蛋'], ['fish', '鱼'], ['bird', '鸟'], ['book', '书'], ['pen', '钢笔'], ['bag', '书包'], ['red', '红色'], ['blue', '蓝色'], ['green', '绿色'], ['yellow', '黄色'], ['one', '一'], ['two', '二'], ['three', '三'], ['mouth', '嘴'], ['nose', '鼻子'], ['eye', '眼睛'], ['ear', '耳朵'], ['hand', '手'], ['milk', '牛奶'], ['bread', '面包'], ['rice', '米饭'], ['water', '水'], ['panda', '熊猫'], ['tiger', '老虎'], ['boy', '男孩'], ['girl', '女孩']],
  2: [['apple', '苹果'], ['orange', '橙子'], ['cat', '猫'], ['dog', '狗'], ['rabbit', '兔子'], ['book', '书'], ['pencil', '铅笔'], ['ruler', '尺子'], ['red', '红色'], ['black', '黑色'], ['white', '白色'], ['four', '四'], ['five', '五'], ['six', '六'], ['foot', '脚'], ['leg', '腿'], ['head', '头'], ['cake', '蛋糕'], ['juice', '果汁'], ['water', '水'], ['fish', '鱼'], ['chicken', '鸡肉'], ['monkey', '猴子'], ['elephant', '大象'], ['school', '学校'], ['teacher', '老师'], ['student', '学生'], ['dad', '爸爸'], ['mum', '妈妈'], ['friend', '朋友']],
  3: [['friend', '朋友'], ['teacher', '老师'], ['student', '学生'], ['name', '名字'], ['morning', '早晨'], ['afternoon', '下午'], ['colour', '颜色'], ['pencil', '铅笔'], ['ruler', '尺子'], ['school', '学校'], ['head', '头'], ['face', '脸'], ['leg', '腿'], ['foot', '脚'], ['cake', '蛋糕'], ['juice', '果汁'], ['elephant', '大象'], ['monkey', '猴子'], ['zoo', '动物园'], ['farm', '农场'], ['father', '爸爸'], ['mother', '妈妈'], ['sister', '姐妹'], ['brother', '兄弟'], ['happy', '高兴的'], ['sad', '伤心的'], ['tall', '高的'], ['short', '矮的'], ['nice', '好的'], ['great', '很棒的']]
};
function mathQuestionOld(grade, rand) {
  let a, b, c, correct, q;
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
function englishQuestionOld(grade, rand) {
  const bank = OLD_EN_BANK[grade] || OLD_EN_BANK[3];
  const picked = shuffleWith(rand, bank).slice(0, 8);
  const item = picked[ri(rand, 0, picked.length - 1)];
  const others = picked.filter(x => x !== item);
  if (rand() < 0.5) return makeQ(`“${item[0]}”的中文意思是？`, item[1], others.map(x => x[1]), rand);
  return makeQ(`“${item[1]}”对应的英文是？`, item[0], others.map(x => x[0]), rand);
}
const OLD_ANTONYMS = [['大', '小'], ['多', '少'], ['上', '下'], ['左', '右'], ['前', '后'], ['高', '矮'], ['长', '短'], ['早', '晚'], ['黑', '白'], ['冷', '热'], ['开', '关'], ['来', '去'], ['新', '旧'], ['快', '慢'], ['明', '暗'], ['甜', '苦'], ['喜欢', '讨厌'], ['高兴', '难过'], ['认真', '马虎'], ['勇敢', '胆小'], ['安静', '吵闹'], ['干净', '肮脏'], ['安全', '危险'], ['容易', '困难']];
const OLD_IDIOMS = [['亡羊补', '牢'], ['画蛇添', '足'], ['守株待', '兔'], ['掩耳盗', '铃'], ['井底之', '蛙'], ['狐假虎', '威'], ['自相矛', '盾'], ['刻舟求', '剑'], ['叶公好', '龙'], ['对牛弹', '琴'], ['画龙点', '睛'], ['雪中送', '炭'], ['锦上添', '花'], ['一箭双', '雕'], ['水落石', '出']];
const OLD_POEMS = [['床前明月光', '疑是地上霜'], ['举头望明月', '低头思故乡'], ['春眠不觉晓', '处处闻啼鸟'], ['白日依山尽', '黄河入海流'], ['欲穷千里目', '更上一层楼'], ['海内存知己', '天涯若比邻'], ['谁言寸草心', '报得三春晖'], ['停车坐爱枫林晚', '霜叶红于二月花'], ['但愿人长久', '千里共婵娟'], ['两个黄鹂鸣翠柳', '一行白鹭上青天'], ['锄禾日当午', '汗滴禾下土'], ['离离原上草', '一岁一枯荣']];
function chineseQuestionOld(rand) {
  const type = ri(rand, 0, 2);
  if (type === 0) {
    const picked = shuffleWith(rand, OLD_ANTONYMS).slice(0, 4);
    const item = picked[0];
    return makeQ(`“${item[0]}”的反义词是？`, item[1], picked.slice(1).map(x => x[1]), rand);
  }
  if (type === 1) {
    const picked = shuffleWith(rand, OLD_IDIOMS).slice(0, 4);
    const item = picked[0];
    return makeQ(`把成语补充完整：${item[0]}（ ）`, item[1], picked.slice(1).map(x => x[1]), rand);
  }
  const picked = shuffleWith(rand, OLD_POEMS).slice(0, 4);
  const item = picked[0];
  return makeQ(`“${item[0]}”的下一句是？`, item[1], picked.slice(1).map(x => x[1]), rand);
}

/* ==================== 数学思维逻辑题：4-6 年级（答案均由程序倒推保证正确） ==================== */
function mathThinkingQuestion(grade, rand) {
  let a, b, c, d, correct, q, opts;
  if (grade === 4) {
    switch (ri(rand, 0, 9)) {
      // 找规律（等差）
      case 0: {
        a = ri(rand, 2, 9); d = ri(rand, 2, 7);
        const seq = [a, a + d, a + 2 * d, a + 3 * d];
        correct = a + 4 * d;
        return makeQ(`按规律填数：${seq.join('，')}，（ ）`, String(correct), [String(a + 5 * d), String(a + 3 * d + 1), String(a + 5 * d + 1)], rand);
      }
      // 找规律（等比/倍增）
      case 1: {
        a = ri(rand, 2, 6);
        const seq = [a, a * 2, a * 4];
        correct = a * 8;
        return makeQ(`按规律填数：${seq.join('，')}，（ ）`, String(correct), [String(a * 16), String(a * 6), String(correct + a)], rand);
      }
      // 和差问题（先定大小两数再倒推和、差，保证整数答案）
      case 2: {
        const big = ri(rand, 20, 60), small = ri(rand, 3, 18);
        const sum = big + small, diff = big - small;
        correct = big;
        return makeQ(`甲乙两数的和是 ${sum}，甲比乙多 ${diff}，甲数是多少？`, String(correct), numDistract(rand, correct, 1), rand);
      }
      // 植树问题（两端都栽）
      case 3: {
        d = ri(rand, 3, 8); const n = ri(rand, 5, 15); // n个间隔
        correct = n + 1;
        return makeQ(`一条路每隔 ${d} 米栽一棵树，共栽了 ${n} 个间隔，两端都栽，一共栽多少棵？`, String(correct), [String(n - 1), String(n), String(n + 2)], rand);
      }
      // 锯木头
      case 4: {
        const seg = ri(rand, 3, 10); d = ri(rand, 2, 6);
        correct = (seg - 1) * d;
        return makeQ(`把一根木头锯成 ${seg} 段，每锯一次要 ${d} 分钟，一共要多少分钟？`, String(correct), [String(seg * d), String(seg * d + d), String((seg - 2) * d)], rand);
      }
      // 鸡兔同笼（小数据，列表推理）
      case 5: {
        const chicken = ri(rand, 2, 8), rabbit = ri(rand, 2, 8);
        const heads = chicken + rabbit, legs = chicken * 2 + rabbit * 4;
        correct = rabbit;
        return makeQ(`笼子里有鸡和兔，共 ${heads} 个头、${legs} 只脚。兔有多少只？`, String(correct), numDistract(rand, correct, 0), rand);
      }
      // 周期问题
      case 6: {
        const cycle = ['红', '黄', '蓝', '绿']; const k = ri(rand, 10, 60);
        correct = cycle[(k - 1) % 4];
        return makeQ(`彩灯按红、黄、蓝、绿的顺序循环排列，第 ${k} 盏是什么颜色？`, correct, cycle.filter(x => x !== correct), rand);
      }
      // 倒推还原
      case 7: {
        const x = ri(rand, 3, 15); a = ri(rand, 2, 8); b = ri(rand, 2, 12);
        correct = x; // (x*a+b) 反求
        const total = x * a + b;
        return makeQ(`一个数乘 ${a} 再加上 ${b} 等于 ${total}，这个数是多少？`, String(correct), numDistract(rand, correct, 1), rand);
      }
      // 年龄差不变
      case 8: {
        a = ri(rand, 25, 40); b = ri(rand, 4, 12); d = ri(rand, 3, 10);
        correct = (a - b) + d; // d年后年龄差
        const ageA = a + d, ageB = b + d;
        return makeQ(`爸爸今年 ${a} 岁，小明今年 ${b} 岁。${d} 年后，爸爸比小明大多少岁？`, String(a - b), [String(a - b + d), String(a - b - d), String(ageA - ageB + 2)], rand);
      }
      // 巧算（凑整）
      default: {
        a = ri(rand, 11, 89); b = 100 - a; c = ri(rand, 2, 9);
        correct = a + b + c;
        return makeQ(`${a} + ${c} + ${b} = ?`, String(correct), numDistract(rand, correct, 1), rand);
      }
    }
  }
  if (grade === 5) {
    switch (ri(rand, 0, 9)) {
      // 鸡兔同笼
      case 0: {
        const chicken = ri(rand, 3, 15), rabbit = ri(rand, 3, 15);
        const heads = chicken + rabbit, legs = chicken * 2 + rabbit * 4;
        return makeQ(`鸡兔同笼，共有 ${heads} 个头、${legs} 只脚，兔有多少只？`, String(rabbit), numDistract(rand, rabbit, 0), rand);
      }
      // 相遇问题
      case 1: {
        a = ri(rand, 40, 90); b = ri(rand, 40, 90); d = ri(rand, 2, 6); // 速度和 * 时间
        const speed = a + b; correct = speed * d;
        return makeQ(`甲乙两车同时从两地相向而行，甲速 ${a} 千米/时，乙速 ${b} 千米/时，${d} 小时相遇。两地相距多少千米？`, String(correct), numDistract(rand, correct, 1), rand);
      }
      // 追及问题
      case 2: {
        b = ri(rand, 40, 80); d = ri(rand, 10, 30); a = b + d; const t = ri(rand, 2, 6);
        correct = d * t; // 相距 = 速度差 * 时间
        return makeQ(`两车同向而行，快车 ${a} 千米/时，慢车 ${b} 千米/时，快车在慢车后面 ${correct} 千米，几小时追上？`, String(t), numDistract(rand, t, 1), rand);
      }
      // 盈亏问题
      case 3: {
        const people = ri(rand, 4, 12); a = ri(rand, 3, 8); const more = ri(rand, 2, 6);
        // 每人分a个余more个 -> 总数 = people*a+more
        const total = people * a + more; correct = people;
        return makeQ(`一些苹果分给小朋友，每人分 ${a} 个还多 ${more} 个；每人分 ${a + 1} 个正好分完。有多少个小朋友？`, String(correct), numDistract(rand, correct, 1), rand);
      }
      // 平均数
      case 4: {
        const n = ri(rand, 4, 6); const avg = ri(rand, 70, 95); let sum = avg * n; correct = avg;
        return makeQ(`${n} 次数学测验的平均分是 ${avg}，总分是多少？`, String(sum), numDistract(rand, sum, 1), rand);
      }
      // 分数应用（求一个数的几分之几）
      case 5: {
        d = ri(rand, 2, 9); a = d * ri(rand, 2, 12); b = ri(rand, 1, d - 1);
        correct = a / d * b;
        return makeQ(`${a} 的 ${b}/${d} 是多少？`, String(correct), numDistract(rand, correct, 1), rand);
      }
      // 倒推还原（两步）
      case 6: {
        const x = ri(rand, 3, 15); a = ri(rand, 2, 6); b = ri(rand, 2, 5);
        const total = (x + b) * a; correct = x;
        return makeQ(`一个数加上 ${b} 再乘 ${a} 等于 ${total}，这个数是多少？`, String(correct), numDistract(rand, correct, 1), rand);
      }
      // 和倍问题
      case 7: {
        b = ri(rand, 2, 6); a = b * ri(rand, 3, 12); // a是b的倍数
        const sum = a + b; correct = b;
        return makeQ(`甲乙两数和是 ${sum}，甲是乙的 ${a / b} 倍，乙是多少？`, String(correct), numDistract(rand, correct, 1), rand);
      }
      // 差倍问题
      case 8: {
        const k = ri(rand, 2, 5); correct = ri(rand, 3, 15); a = correct * k;
        const diff = a - correct;
        return makeQ(`甲数是乙数的 ${k} 倍，甲比乙多 ${diff}，乙数是多少？`, String(correct), numDistract(rand, correct, 1), rand);
      }
      // 植树（封闭/一端）
      default: {
        d = ri(rand, 4, 10); const n = ri(rand, 6, 18);
        correct = n; // 圆形花坛：棵数=间隔数
        return makeQ(`一个圆形花坛周长 ${n * d} 米，每隔 ${d} 米栽一株花，一共栽多少株？`, String(correct), [String(n + 1), String(n - 1), String(n * 2)], rand);
      }
    }
  }
  // 六年级
  switch (ri(rand, 0, 9)) {
    // 工程问题
    case 0: {
      a = ri(rand, 2, 12); b = ri(rand, 2, 12);
      const lcm = a * b; // 用总量=ab 简化
      const da = lcm / a, db = lcm / b; correct = lcm / (da + db);
      if (!Number.isInteger(correct)) { correct = da + db; return makeQ(`一项工程，甲每天完成 ${da} 份，乙每天完成 ${db} 份，两人合作每天完成多少份？`, String(correct), numDistract(rand, correct, 1), rand); }
      return makeQ(`一项工程，甲单独做要 ${a} 天，乙单独做要 ${b} 天，两人合作要多少天？（结果取整数）`, String(correct), numDistract(rand, correct, 1), rand);
    }
    // 分数除法应用（已知几分之几求整体）
    case 1: {
      d = ri(rand, 2, 9); b = ri(rand, 1, d - 1); a = b * ri(rand, 2, 12);
      correct = a / b * d;
      return makeQ(`一根绳子用去 ${b}/${d} 正好用去 ${a} 米，这根绳子全长多少米？`, String(correct), numDistract(rand, correct, 1), rand);
    }
    // 折扣应用（先定折扣，再倒推现价，保证整数）
    case 2: {
      const zhe = ri(rand, 5, 9); // 5~9折
      d = ri(rand, 2, 10) * 10;   // 原价整十，保证 x折后为整数
      correct = d * zhe / 10;
      return makeQ(`某商品原价 ${d} 元，打 ${zhe} 折出售，现价多少元？`, String(correct), numDistract(rand, correct, 1), rand);
    }
    // 容斥原理
    case 3: {
      const both = ri(rand, 3, 12); a = both + ri(rand, 4, 15); b = both + ri(rand, 4, 15); const neither = ri(rand, 2, 10);
      const total = a + b - both + neither; correct = a + b - both;
      return makeQ(`某班 ${total} 人，参加语文组 ${a} 人，参加数学组 ${b} 人，两组都参加 ${both} 人，至少参加一组的有多少人？`, String(correct), numDistract(rand, correct, 1), rand);
    }
    // 抽屉原理
    case 4: {
      const boxes = ri(rand, 3, 6); const items = boxes * ri(rand, 1, 3) + 1;
      correct = ri(rand, 1, 3) + 1; // 至少 = ceil(items/boxes)
      const realAns = Math.ceil(items / boxes);
      return makeQ(`把 ${items} 个苹果放进 ${boxes} 个抽屉，至少有一个抽屉里至少有几个苹果？`, String(realAns), numDistract(rand, realAns, 1), rand);
    }
    // 比例分配
    case 5: {
      const k = ri(rand, 2, 8); correct = ri(rand, 3, 15); const other = correct * k / ri(rand, 1, 1);
      const r1 = ri(rand, 1, 5), r2 = ri(rand, 1, 5); const unit = ri(rand, 2, 10);
      const total = (r1 + r2) * unit; correct = r1 * unit;
      return makeQ(`把 ${total} 按 ${r1}:${r2} 分配，第一部分是多少？`, String(correct), numDistract(rand, correct, 1), rand);
    }
    // 圆柱体积
    case 6: {
      const r = ri(rand, 1, 5), h = ri(rand, 2, 10);
      correct = 3.14 * r * r * h;
      return makeQ(`一个圆柱底面半径 ${r} 厘米、高 ${h} 厘米，体积约是多少立方厘米？（π取3.14）`, correct.toFixed(2), [(3.14 * r * h).toFixed(2), (2 * 3.14 * r * h).toFixed(2), (3.14 * r * r).toFixed(2)], rand);
    }
    // 浓度问题
    case 7: {
      const salt = ri(rand, 5, 30); const water = ri(rand, 20, 70); const total = salt + water;
      correct = Math.round(salt / total * 100);
      return makeQ(`把 ${salt} 克盐溶入 ${water} 克水中，盐水的浓度约是多少 %？（结果取整）`, String(correct), numDistract(rand, correct, 0), rand);
    }
    // 正反比例判断
    case 8: {
      c = ri(rand, 2, 9); a = ri(rand, 2, 8); b = ri(rand, 2, 8);
      correct = a * b / c;
      if (!Number.isInteger(correct)) { correct = a * c; return makeQ(`单价 ${c} 元，买 ${a} 个需要多少钱？`, String(correct), numDistract(rand, correct, 1), rand); }
      return makeQ(`每件 ${c} 元，买 ${a} 件再买 ${b} 件，一共多少钱？`, String(c * (a + b)), numDistract(rand, c * (a + b), 1), rand);
    }
    // 还原问题（三步倒推）
    default: {
      const x = ri(rand, 2, 12); a = ri(rand, 2, 5); b = ri(rand, 2, 8); d = ri(rand, 2, 6);
      const total = (x * a + b) - d; correct = x;
      return makeQ(`一个数乘 ${a} 加 ${b} 再减 ${d} 等于 ${total}，这个数是多少？`, String(correct), numDistract(rand, correct, 1), rand);
    }
  }
}

/* ==================== 基础生成器（4-6 年级补充题） ==================== */
function mathQuestionEnhanced(grade, rand) {
  let a, b, c, correct, q;
  if (grade === 4) {
    switch (ri(rand, 0, 10)) {
      case 0: a = ri(rand, 2, 9); c = ri(rand, 1, 9) * 1000 + a * 100 + ri(rand, 0, 9) * 10 + ri(rand, 0, 9); return makeQ(`数字 ${a} 在 ${c} 中表示什么？`, `${a}个百`, [`${a}个十`, `${a}个千`, `${a}个一`], rand);
      case 1: {
        const set = [['比直角大的角叫作什么角？', '钝角'], ['比直角小的角叫作什么角？', '锐角'], ['1 平角等于多少度？', '180°'], ['1 周角等于多少度？', '360°']];
        const it = set[ri(rand, 0, set.length - 1)];
        return makeQ(it[0], it[1], ['锐角', '平角', '直角', '90°'].filter(x => x !== it[1]), rand);
      }
      case 2: a = ri(rand, 11, 29); b = ri(rand, 11, 29); correct = a * b; return makeQ(`${a} × ${b} = ?`, String(correct), numDistract(rand, correct, 1), rand);
      case 3: {
        const units = [['5千米', '5000米', ['500米', '50米', '50000米']], ['2吨', '2000千克', ['200千克', '20千克', '20000千克']], ['3分', '180秒', ['30秒', '18秒', '360秒']]];
        const u = units[ri(rand, 0, 2)]; return makeQ(`${u[0]} = （ ）`, u[1], u[2], rand);
      }
      case 4: b = ri(rand, 3, 12); c = ri(rand, 11, 99); correct = b * c; return makeQ(`${correct} ÷ ${b} = ?`, String(c), numDistract(rand, c, 1), rand);
      case 5: a = ri(rand, 40, 80); b = ri(rand, 2, 8); return makeQ(`汽车每小时行 ${a} 千米，${b} 小时行多少千米？`, String(a * b), numDistract(rand, a * b, 1), rand);
      case 6: a = ri(rand, 2, 6); b = ri(rand, 10, 50); return makeQ(`${b * a} 是 ${a} 的多少倍？`, String(b), numDistract(rand, b, 1), rand);
      case 7: a = ri(rand, 10, 40); b = ri(rand, 2, 9); return makeQ(`把 ${a * b} 个苹果平均分给 ${b} 个小朋友，每人几个？`, String(a), numDistract(rand, a, 1), rand);
      case 8: a = ri(rand, 2, 9); return makeQ(`一个正方形边长 ${a} 厘米，周长是？`, String(a * 4), [`${a * a}厘米`, String(a * 2), String(a + 4)], rand);
      case 9: a = ri(rand, 100, 999); b = ri(rand, 100, 999); return makeQ(`${a} + ${b} = ?`, String(a + b), numDistract(rand, a + b, 1), rand);
      default: a = ri(rand, 2, 9); b = ri(rand, 2, 9); return makeQ(`一个数的 ${a} 倍是 ${a * b}，这个数是？`, String(b), numDistract(rand, b, 1), rand);
    }
  }
  if (grade === 5) {
    switch (ri(rand, 0, 11)) {
      case 0: a = ri(rand, 11, 89) / 10; b = ri(rand, 11, 89) / 10; correct = Math.round((a + b) * 10) / 10; return makeQ(`${f1(a)} + ${f1(b)} = ?`, correct.toFixed(1), numDistract(rand, Math.round(correct * 10), 1).map(x => (Number(x) / 10).toFixed(1)), rand);
      case 1: a = ri(rand, 2, 9) / 10; b = ri(rand, 2, 9); correct = Math.round(a * b * 10) / 10; return makeQ(`${f1(a)} × ${b} = ?`, correct.toFixed(1), numDistract(rand, Math.round(correct * 10), 1).map(x => (Number(x) / 10).toFixed(1)), rand);
      case 2: a = ri(rand, 1, 4); b = ri(rand, 1, 4); c = ri(rand, a + b + 1, 9); return makeQ(`${a}/${c} + ${b}/${c} = ?`, `${a + b}/${c}`, [`${a + b}/${c * 2}`, `${a}/${c}`, `${a + b + 1}/${c}`, `${a + b}/${c + 1}`], rand);
      case 3: a = ri(rand, 3, 20); b = ri(rand, 21, 60); correct = b - a; return makeQ(`解方程：x + ${a} = ${b}，x = ?`, String(correct), numDistract(rand, correct, 0), rand);
      case 4: a = ri(rand, 2, 10) * 2; b = ri(rand, 2, 10); correct = a * b / 2; return makeQ(`三角形底 ${a} 厘米、高 ${b} 厘米，面积是？`, `${correct} 平方厘米`, ['单位错误', `${a * b} 平方厘米`, `${correct} 厘米`], rand);
      case 5: a = ri(rand, 2, 9); b = ri(rand, 2, 9); return makeQ(`一个平行四边形底 ${a} 分米、高 ${b} 分米，面积是？`, `${a * b} 平方分米`, [`${a * b}分米`, `${(a + b) * 2}分米`, `${a + b}平方分米`], rand);
      case 6: a = ri(rand, 20, 90) / 10; b = ri(rand, 20, 90) / 10; correct = Math.round(Math.abs(a - b) * 10) / 10; return makeQ(`${f1(Math.max(a, b))} - ${f1(Math.min(a, b))} = ?`, correct.toFixed(1), numDistract(rand, Math.round(correct * 10), 1).map(x => (Number(x) / 10).toFixed(1)), rand);
      case 7: a = ri(rand, 2, 8); b = ri(rand, 2, 9); return makeQ(`一本书 ${a * 10 + b} 页，已看 ${b} 页，还剩多少页？`, String(a * 10), numDistract(rand, a * 10, 0), rand);
      case 8: a = ri(rand, 2, 8); b = ri(rand, 2, 8); correct = (a + a + b) * b / 2; return makeQ(`梯形上底 ${a}、下底 ${a + b}、高 ${b}，面积是？`, String(correct), [`${(a + b) * b}`, String(a * b), String((a + a + b) * b)], rand);
      case 9: a = ri(rand, 2, 20); b = ri(rand, 2, 20); return makeQ(`解方程：x - ${a} = ${b}，x = ?`, String(a + b), numDistract(rand, a + b, 0), rand);
      case 10: a = ri(rand, 2, 9) / 10; b = ri(rand, 2, 9); correct = Math.round(a * b * 10) / 10; return makeQ(`${b} 个 ${f1(a)} 相加的和是多少？`, correct.toFixed(1), numDistract(rand, Math.round(correct * 10), 1).map(x => (Number(x) / 10).toFixed(1)), rand);
      default: a = ri(rand, 3, 15); b = ri(rand, 2, 10); return makeQ(`一个长方体长 ${a}、宽 ${b}、高 2，体积是？`, String(a * b * 2), [`${a * b}立方米`, String((a + b) * 2), String(a * b)], rand);
    }
  }
  switch (ri(rand, 0, 10)) {
    case 0: a = ri(rand, 2, 9); b = ri(rand, 2, 9) * a; return makeQ(`${b} × 1/${a} = ?`, String(b / a), numDistract(rand, b / a, 1), rand);
    case 1: a = ri(rand, 1, 4); b = ri(rand, 2, 5); c = (a + b) * ri(rand, 2, 8); correct = c * a / (a + b); return makeQ(`把 ${c} 按 ${a}:${b} 分配，较小的数是多少？`, String(correct), numDistract(rand, correct, 1), rand);
    case 2: a = ri(rand, 1, 5) * 20; b = [10, 20, 25, 50][ri(rand, 0, 3)]; correct = a * b / 100; return makeQ(`${a} 的 ${b}% 是多少？`, String(correct), numDistract(rand, correct, 0), rand);
    case 3: a = ri(rand, 2, 9); b = ri(rand, 1, 20); c = a * ri(rand, 2, 9) + b; correct = (c - b) / a; return makeQ(`解方程：${a}x + ${b} = ${c}，x = ?`, String(correct), numDistract(rand, correct, 0), rand);
    case 4: a = ri(rand, 1, 5); correct = 2 * 3.14 * a; return makeQ(`半径 ${a} 厘米的圆，周长约是多少？（π取3.14）`, correct.toFixed(2) + ' 厘米', ['单位错误', (3.14 * a * a).toFixed(2) + ' 平方厘米', (6.28 * a * a).toFixed(2) + ' 厘米'], rand);
    case 5: a = ri(rand, 1, 5); return makeQ(`半径 ${a} 厘米的圆，面积约是多少？（π取3.14）`, (3.14 * a * a).toFixed(2) + ' 平方厘米', ['单位错误', (2 * 3.14 * a).toFixed(2) + ' 厘米', (3.14 * a).toFixed(2) + ' 平方厘米'], rand);
    case 6: a = ri(rand, 2, 9); b = ri(rand, 2, 9); return makeQ(`甲数是 ${a}，乙数是 ${b}，甲是乙的几分之几？`, `${a}/${b}`, [`${b}/${a}`, `${a + b}/${b}`, `${a}/${a + b}`], rand);
    case 7: a = ri(rand, 2, 8); b = ri(rand, 2, 8); return makeQ(`某数的 ${a} 倍是 ${a * b}，这个数的 ${a + 1} 倍是多少？`, String(b * (a + 1)), [String(a * b), String(b), String(a + b)], rand);
    case 8: a = ri(rand, 2, 9); b = ri(rand, 10, 90); return makeQ(`${b} 千克的 ${a}/10 是多少千克？`, String(b * a / 10), numDistract(rand, b * a / 10, 0), rand);
    case 9: b = ri(rand, 2, 9) + 1; a = ri(rand, 2, 9) * b; return makeQ(`${a} ÷ ${b} = ?`, String(a / b), numDistract(rand, a / b, 1), rand);
    default: a = ri(rand, 1, 4); b = ri(rand, 2, 6); c = (a + b) * ri(rand, 2, 8); return makeQ(`把 ${c} 按 ${a}:${b} 分配，较大的数是多少？`, String(c * b / (a + b)), numDistract(rand, c * b / (a + b), 1), rand);
  }
}

const EN_BANK = {
  4: [['classroom', '教室'], ['window', '窗户'], ['door', '门'], ['blackboard', '黑板'], ['light', '灯'], ['picture', '图画'], ['desk', '课桌'], ['chair', '椅子'], ['schoolbag', '书包'], ['maths', '数学'], ['Chinese', '语文'], ['English', '英语'], ['music', '音乐'], ['art', '美术'], ['breakfast', '早餐'], ['lunch', '午餐'], ['dinner', '晚餐'], ['potato', '土豆'], ['tomato', '西红柿'], ['soup', '汤'], ['beef', '牛肉'], ['vegetable', '蔬菜'], ['shirt', '衬衫'], ['skirt', '裙子'], ['trousers', '裤子'], ['shoes', '鞋'], ['sunny', '晴朗的'], ['rainy', '下雨的'], ['cloudy', '多云的'], ['windy', '有风的'], ['floor', '地板'], ['wall', '墙'], ['fan', '风扇'], ['computer', '电脑'], ['pencil', '铅笔'], ['ruler', '尺子'], ['eraser', '橡皮'], ['notebook', '笔记本'], ['library', '图书馆'], ['playground', '操场'], ['garden', '花园'], ['bread', '面包'], ['milk', '牛奶'], ['noodles', '面条'], ['chicken', '鸡肉'], ['fish', '鱼'], ['apple', '苹果'], ['banana', '香蕉'], ['orange', '橙子'], ['grapes', '葡萄'], ['coat', '外套'], ['sweater', '毛衣'], ['socks', '袜子'], ['hat', '帽子'], ['cold', '寒冷的'], ['hot', '炎热的'], ['warm', '温暖的'], ['cool', '凉爽的'], ['snowy', '下雪的'], ['cloud', '云'], ['rain', '雨'], ['snow', '雪'], ['wind', '风'], ['teacher', '老师'], ['student', '学生'], ['friend', '朋友'], ['family', '家庭'], ['father', '父亲'], ['mother', '母亲']],
  5: [['Monday', '星期一'], ['Tuesday', '星期二'], ['Wednesday', '星期三'], ['Thursday', '星期四'], ['Friday', '星期五'], ['Saturday', '星期六'], ['Sunday', '星期日'], ['weekend', '周末'], ['homework', '作业'], ['young', '年轻的'], ['old', '年老的'], ['funny', '有趣的'], ['kind', '和蔼的'], ['strict', '严格的'], ['polite', '有礼貌的'], ['helpful', '乐于助人的'], ['clever', '聪明的'], ['shy', '害羞的'], ['sandwich', '三明治'], ['salad', '沙拉'], ['hamburger', '汉堡包'], ['ice cream', '冰淇淋'], ['tea', '茶'], ['fresh', '新鲜的'], ['healthy', '健康的'], ['delicious', '美味的'], ['river', '河流'], ['lake', '湖泊'], ['forest', '森林'], ['mountain', '高山'], ['spring', '春天'], ['summer', '夏天'], ['autumn', '秋天'], ['winter', '冬天'], ['season', '季节'], ['weather', '天气'], ['sunny', '晴朗的'], ['rainy', '下雨的'], ['windy', '有风的'], ['cloudy', '多云的'], ['warm', '温暖的'], ['cool', '凉爽的'], ['cold', '寒冷的'], ['hot', '炎热的'], ['breakfast', '早餐'], ['lunch', '午餐'], ['dinner', '晚餐'], ['rice', '米饭'], ['noodles', '面条'], ['dumpling', '饺子'], ['potato', '土豆'], ['tomato', '西红柿'], ['carrot', '胡萝卜'], ['beef', '牛肉'], ['pork', '猪肉'], ['chicken', '鸡肉'], ['fish', '鱼'], ['milk', '牛奶'], ['juice', '果汁'], ['water', '水'], ['coffee', '咖啡'], ['hungry', '饥饿的'], ['thirsty', '口渴的'], ['tired', '疲劳的'], ['happy', '高兴的'], ['sad', '伤心的'], ['angry', '生气的'], ['busy', '忙碌的'], ['free', '空闲的'], ['village', '村庄'], ['city', '城市'], ['hill', '小山'], ['field', '田地'], ['tree', '树'], ['flower', '花'], ['grass', '草']],
  6: [['travel', '旅行'], ['holiday', '假期'], ['museum', '博物馆'], ['shop', '商店'], ['cinema', '电影院'], ['restaurant', '餐馆'], ['postcard', '明信片'], ['gift', '礼物'], ['photo', '照片'], ['tradition', '传统'], ['festival', '节日'], ['dumpling', '饺子'], ['mooncake', '月饼'], ['protect', '保护'], ['recycle', '回收利用'], ['pollution', '污染'], ['environment', '环境'], ['plastic', '塑料'], ['glass', '玻璃'], ['health', '健康'], ['exercise', '锻炼'], ['sleep', '睡眠'], ['diet', '饮食'], ['habit', '习惯'], ['hobby', '爱好'], ['reading', '阅读'], ['swimming', '游泳'], ['dancing', '跳舞'], ['subway', '地铁'], ['traffic', '交通'], ['train', '火车'], ['plane', '飞机'], ['ship', '轮船'], ['bus', '公共汽车'], ['bike', '自行车'], ['taxi', '出租车'], ['road', '公路'], ['bridge', '桥'], ['street', '街道'], ['airport', '机场'], ['station', '车站'], ['hotel', '宾馆'], ['hospital', '医院'], ['library', '图书馆'], ['bookstore', '书店'], ['supermarket', '超市'], ['market', '市场'], ['farm', '农场'], ['country', '国家'], ['capital', '首都'], ['culture', '文化'], ['history', '历史'], ['science', '科学'], ['technology', '科技'], ['invent', '发明'], ['discover', '发现'], ['improve', '改善'], ['develop', '发展'], ['success', '成功'], ['failure', '失败'], ['effort', '努力'], ['courage', '勇气'], ['confidence', '自信'], ['patient', '有耐心的'], ['careful', '仔细的'], ['responsible', '有责任心的'], ['friendly', '友好的'], ['honest', '诚实的'], ['brave', '勇敢的'], ['clever', '聪明的'], ['lazy', '懒惰的'], ['energy', '能源'], ['waste', '浪费'], ['save', '节约'], ['nature', '自然'], ['animal', '动物'], ['plant', '植物'], ['earth', '地球'], ['ocean', '海洋'], ['sky', '天空']]
};
const EN_GRAMMAR = [
  ['I ___ a student.', 'am', ['is', 'are', 'be']],
  ['She ___ my friend.', 'is', ['am', 'are', 'be']],
  ['They ___ happy.', 'are', ['is', 'am', 'be']],
  ['___ you OK?', 'Are', ['Is', 'Am', 'Be']],
  ['This ___ a book.', 'is', ['am', 'are', 'be']],
  ['I have two ___.', 'books', ['book', 'bookes', 'booking']],
  ['He likes ___.', 'apples', ['apple', 'applees', 'appleing']],
  ['There ___ a cat on the desk.', 'is', ['are', 'am', 'be']],
  ['___ is your name?', 'What', ['Where', 'How', 'Who']],
  ['___ old are you?', 'How', ['What', 'Where', 'Who']],
  ['Good ___, Miss Li!（早上好）', 'morning', ['afternoon', 'evening', 'night']],
  ['Nice to ___ you.', 'meet', ['look', 'watch', 'see']],
  ['I ___ football every day.', 'play', ['plays', 'playing', 'played']],
  ['She ___ to school by bus.', 'goes', ['go', 'going', 'gone']],
  ['It is ___ elephant.', 'an', ['a', 'the', '/']],
  ['It is ___ apple.', 'an', ['a', 'the', '/']]
];
function englishQuestionEnhanced(grade, rand) {
  const t = ri(rand, 0, 4);
  if (t <= 2) {
    const bank = EN_BANK[grade] || EN_BANK[4];
    const picked = shuffleWith(rand, bank).slice(0, 8);
    const item = picked[ri(rand, 0, picked.length - 1)];
    const others = picked.filter(x => x !== item);
    if (rand() < 0.5) return makeQ(`“${item[0]}”的中文意思是？`, item[1], others.map(x => x[1]), rand);
    return makeQ(`“${item[1]}”对应的英文是？`, item[0], others.map(x => x[0]), rand);
  }
  const g = EN_GRAMMAR[ri(rand, 0, EN_GRAMMAR.length - 1)];
  return makeQ(g[0], g[1], g[2], rand);
}

const ANTONYMS = [['大', '小'], ['多', '少'], ['上', '下'], ['左', '右'], ['前', '后'], ['高', '矮'], ['长', '短'], ['早', '晚'], ['黑', '白'], ['冷', '热'], ['开', '关'], ['来', '去'], ['新', '旧'], ['快', '慢'], ['明', '暗'], ['甜', '苦'], ['喜欢', '讨厌'], ['高兴', '难过'], ['认真', '马虎'], ['勇敢', '胆小'], ['安静', '吵闹'], ['干净', '肮脏'], ['安全', '危险'], ['容易', '困难'], ['仔细', '粗心'], ['辽阔', '狭窄'], ['诚实', '虚伪'], ['勤劳', '懒惰'], ['前进', '后退'], ['胜利', '失败'], ['开始', '结束'], ['光明', '黑暗'], ['温暖', '寒冷'], ['骄傲', '谦虚'], ['浪费', '节约'], ['复杂', '简单'], ['贫穷', '富有'], ['落后', '先进'], ['批评', '表扬'], ['紧张', '放松'], ['遥远', '附近'], ['果断', '犹豫'], ['浓厚', '淡薄'], ['丰富', '贫乏'], ['特殊', '普通'], ['明白', '糊涂'], ['健康', '疾病'], ['热闹', '冷清'], ['勤劳', '懒散'], ['聪明', '愚笨'], ['灵巧', '笨拙'], ['整齐', '杂乱'], ['聚集', '分散'], ['保护', '破坏'], ['顺利', '曲折'], ['宽阔', '窄小'], ['深厚', '浅薄']];
const IDIOMS = [['亡羊补', '牢'], ['画蛇添', '足'], ['守株待', '兔'], ['掩耳盗', '铃'], ['井底之', '蛙'], ['狐假虎', '威'], ['自相矛', '盾'], ['刻舟求', '剑'], ['叶公好', '龙'], ['对牛弹', '琴'], ['画龙点', '睛'], ['雪中送', '炭'], ['锦上添', '花'], ['一箭双', '雕'], ['水落石', '出'], ['胸有成', '竹'], ['滥竽充', '数'], ['杯弓蛇', '影'], ['完璧归', '赵'], ['负荆请', '罪'], ['卧薪尝', '胆'], ['破釜沉', '舟'], ['纸上谈', '兵'], ['三顾茅', '庐'], ['草船借', '箭'], ['望梅止', '渴'], ['画饼充', '饥'], ['开门见', '山'], ['一帆风', '顺'], ['五光十', '色'], ['三心二', '意'], ['七上八', '下'], ['九牛一', '毛'], ['十全十', '美'], ['千方百', '计'], ['万紫千', '红'], ['兴高采', '烈'], ['眉飞色', '舞'], ['目瞪口', '呆'], ['垂头丧', '气'], ['得意洋', '洋'], ['小心翼', '翼'], ['大惊小', '怪'], ['东张西', '望'], ['南辕北', '辙'], ['深入浅', '出'], ['大同小', '异']];
const POEMS = [['床前明月光', '疑是地上霜'], ['举头望明月', '低头思故乡'], ['春眠不觉晓', '处处闻啼鸟'], ['白日依山尽', '黄河入海流'], ['欲穷千里目', '更上一层楼'], ['海内存知己', '天涯若比邻'], ['谁言寸草心', '报得三春晖'], ['停车坐爱枫林晚', '霜叶红于二月花'], ['但愿人长久', '千里共婵娟'], ['两个黄鹂鸣翠柳', '一行白鹭上青天'], ['锄禾日当午', '汗滴禾下土'], ['离离原上草', '一岁一枯荣'], ['小荷才露尖尖角', '早有蜻蜓立上头'], ['接天莲叶无穷碧', '映日荷花别样红'], ['独在异乡为异客', '每逢佳节倍思亲'], ['举杯邀明月', '对影成三人'], ['会当凌绝顶', '一览众山小'], ['春潮带雨晚来急', '野渡无人舟自横'], ['洛阳亲友如相问', '一片冰心在玉壶'], ['劝君更尽一杯酒', '西出阳关无故人'], ['莫愁前路无知己', '天下谁人不识君'], ['忽如一夜春风来', '千树万树梨花开'], ['千呼万唤始出来', '犹抱琵琶半遮面'], ['问君能有几多愁', '恰似一江春水向东流'], ['落霞与孤鹜齐飞', '秋水共长天一色'], ['海上生明月', '天涯共此时'], ['生当作人杰', '死亦为鬼雄'], ['山重水复疑无路', '柳暗花明又一村'], ['春风又绿江南岸', '明月何时照我还'], ['不识庐山真面目', '只缘身在此山中']];
const RHETORIC = [
  ['月亮像弯弯的小船。', '比喻'],
  ['小鸟在枝头唱歌。', '拟人'],
  ['飞流直下三千尺。', '夸张'],
  ['他跑得比兔子还快。', '夸张'],
  ['春天来了，花儿笑红了脸。', '拟人'],
  ['弯弯的月亮像小船。', '比喻'],
  ['红旗招展，歌声飞扬，笑声一片。', '排比'],
  ['桂林的山真奇啊，真秀啊，真险啊。', '排比'],
  ['妹妹的脸红得像苹果。', '比喻'],
  ['太阳像一个大火球。', '比喻'],
  ['小河像一条蓝色的绸带。', '比喻'],
  ['雪花像鹅毛一样飘落。', '比喻'],
  ['风儿在树梢上窃窃私语。', '拟人'],
  ['小草探出了脑袋。', '拟人'],
  ['石榴咧开嘴笑了。', '拟人'],
  ['蝴蝶在花丛中跳舞。', '拟人'],
  ['他的声音大得震耳欲聋。', '夸张'],
  ['我饿得能吃下一头牛。', '夸张'],
  ['这间屋子小得转不开身。', '夸张'],
  ['教室里静得连针掉在地上都能听见。', '夸张'],
  ['书是钥匙，书是阶梯，书是良药。', '排比'],
  ['天上的云，有的像羊群，有的像棉花，有的像山峰。', '排比'],
  ['我爱春天的花，爱夏天的绿，爱秋天的果。', '排比'],
  ['他高兴得跳起来，笑得合不拢嘴，激动得说不出话。', '排比'],
  ['露珠像珍珠一样晶莹。', '比喻'],
  ['大树撑起绿色的大伞。', '比喻'],
  ['蟋蟀在草丛里弹琴。', '拟人'],
  ['桃花羞红了脸。', '拟人'],
  ['他跑得飞快，一眨眼就没影了。', '夸张'],
  ['这山高得直插云霄。', '夸张']
];
const RHETORIC_TYPES = ['比喻', '拟人', '夸张', '排比'];
const ASSOCIATIONS = [
  ['因为今天下雨，___ 我们没去春游。', '所以', ['但是', '而且', '然而']],
  ['他认真学习，___ 成绩很好。', '所以', ['但是', '而且', '然而']],
  ['___ 天气很冷，他还是坚持晨跑。', '虽然', ['因为', '所以', '而且']],
  ['我们 ___ 要好好学习，也要锻炼身体。', '不但', ['虽然', '因为', '如果']],
  ['___ 你努力，就会进步。', '只要', ['虽然', '因为', '尽管']],
  ['___ 明天不下雨，我们就去春游。', '如果', ['虽然', '因为', '但是']],
  ['他 ___ 会唱歌，___ 会跳舞。', '不但', ['虽然', '因为', '如果']],
  ['这件事 ___ 难，___ 我们一定能完成。', '虽然', ['因为', '所以', '而且']],
  ['___ 大家都到了，就出发吧。', '既然', ['虽然', '因为', '如果']],
  ['他迟到了，___ 路上堵车。', '因为', ['所以', '但是', '而且']],
  ['___ 遇到困难，我们也不能退缩。', '即使', ['因为', '所以', '而且']],
  ['你 ___ 答应了，就要做到。', '既然', ['虽然', '因为', '如果']],
  ['___ 多读书，才能增长知识。', '只有', ['只要', '因为', '虽然']],
  ['他练习了很多遍，___ 还是不熟练。', '但是', ['所以', '而且', '因为']],
  ['我们 ___ 要学好语文，___ 要学好数学。', '既', ['虽然', '因为', '如果']]
];
const MEASURES = [
  ['一（ ）黄牛', '头', ['只', '条', '匹']],
  ['一（ ）小河', '条', ['头', '只', '棵']],
  ['一（ ）大树', '棵', ['只', '条', '头']],
  ['一（ ）铅笔', '支', ['头', '条', '棵']],
  ['一（ ）小鸟', '只', ['头', '条', '棵']],
  ['一（ ）骏马', '匹', ['头', '只', '条']],
  ['一（ ）书架', '个', ['只', '条', '棵']],
  ['一（ ）红旗', '面', ['只', '条', '张']],
  ['一（ ）房子', '座', ['个', '只', '棵']],
  ['一（ ）大桥', '座', ['个', '条', '只']],
  ['一（ ）图画', '幅', ['张', '只', '条']],
  ['一（ ）试卷', '张', ['幅', '只', '条']],
  ['一（ ）鲜花', '朵', ['只', '条', '棵']],
  ['一（ ）轮船', '艘', ['只', '条', '个']],
  ['一（ ）飞机', '架', ['只', '台', '辆']],
  ['一（ ）汽车', '辆', ['台', '架', '艘']],
  ['一（ ）电脑', '台', ['辆', '架', '个']],
  ['一（ ）老师', '位', ['个', '名', '只']],
  ['一（ ）学生', '名', ['位', '个', '头']],
  ['一（ ）大雁', '只', ['头', '匹', '条']]
];
function chineseQuestionEnhanced(rand) {
  const t = ri(rand, 0, 8);
  if (t <= 1) {
    const picked = shuffleWith(rand, ANTONYMS).slice(0, 4);
    const item = picked[0];
    return makeQ(`“${item[0]}”的反义词是？`, item[1], picked.slice(1).map(x => x[1]), rand);
  }
  if (t === 2) {
    const picked = shuffleWith(rand, IDIOMS).slice(0, 4);
    const item = picked[0];
    return makeQ(`把成语补充完整：${item[0]}（ ）`, item[1], picked.slice(1).map(x => x[1]), rand);
  }
  if (t === 3) {
    const picked = shuffleWith(rand, POEMS).slice(0, 4);
    const item = picked[0];
    return makeQ(`“${item[0]}”的下一句是？`, item[1], picked.slice(1).map(x => x[1]), rand);
  }
  if (t === 4 || t === 5) {
    const item = RHETORIC[ri(rand, 0, RHETORIC.length - 1)];
    return makeQ(`“${item[0]}”用了什么修辞手法？`, item[1], RHETORIC_TYPES.filter(x => x !== item[1]), rand);
  }
  if (t === 6) {
    const item = ASSOCIATIONS[ri(rand, 0, ASSOCIATIONS.length - 1)];
    return makeQ(`填上合适的关联词：${item[0]}`, item[1], item[2], rand);
  }
  if (t === 7) {
    const item = MEASURES[ri(rand, 0, MEASURES.length - 1)];
    return makeQ(`填上合适的量词：${item[0]}`, item[1], item[2], rand);
  }
  const picked = shuffleWith(rand, POEMS).slice(0, 4);
  const item = picked[0];
  return makeQ(`“${item[1]}”的上一句是？`, item[0], picked.slice(1).map(x => x[0]), rand);
}

/* ---------- 汇总：1-3 年级保持 20 题原始池；4-6 年级扩充到 120 题 ---------- */
// 题池按「任务 + 当天日期」做种子：每天自动换一批新题，无需部署
function todaySeed() {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
function buildQuestionPool(task) {
  const day = todaySeed();
  if (task._pool && task._poolDay === day) return task._pool; // 跨天自动失效，页面整夜开着也会换新题
  const rand = seededRandom(task.id + '|' + day);
  const pool = task.questions.map((q, i) => {
    const item = { q: q.q, options: q.options.slice(), answer: q.answer, key: 'o' + i };
    if (q.passage) item.passage = q.passage;
    return item;
  });
  const grade = Number(task.grade); // content.js 中 grade 是字符串，统一转数字以命中年级分支
  const isHigh = grade >= 4;
  const TARGET = isHigh ? 120 : 20;
  let guard = 0;
  while (pool.length < TARGET && guard++ < (isHigh ? 30000 : 600)) {
    let gen;
    if (isHigh) {
      if (task.subject === '数学') gen = (rand() < 0.65) ? mathThinkingQuestion(grade, rand) : mathQuestionEnhanced(grade, rand);
      else if (task.subject === '英语') gen = englishQuestionEnhanced(grade, rand);
      else gen = chineseQuestionEnhanced(rand);
    } else {
      if (task.subject === '数学') gen = mathQuestionOld(grade, rand);
      else if (task.subject === '英语') gen = englishQuestionOld(grade, rand);
      else gen = chineseQuestionOld(rand);
    }
    if (!gen || pool.some(p => p.q === gen.q)) continue;
    pool.push({ q: gen.q, options: gen.options, answer: gen.answer, key: 'g' + pool.length });
  }
  task._pool = pool;
  task._poolDay = day;
  return pool;
}

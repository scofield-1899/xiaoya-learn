/* 题库：按人教版（部编版语文 / 人教版数学 / 人教版 PEP 英语）知识点编排
   题目为原创练习，用于对应教材知识点，不复制课本原文。
   term: 一上/一下…六下；unit: 对应册次单元或知识点。 */

const TASKS = [
  /* ============ 语文 一年级 ============ */
  {
    id: 'yw1a', grade: 1, subject: '语文', emoji: '🗣️', unit: '一上 · 汉语拼音',
    title: '拼音小火车', desc: '认声母、读韵母，拼音入门第一站。', xp: 20,
    questions: [
      { q: '下面哪个是声母？', options: ['b', 'a', 'o', 'e'], answer: 0 },
      { q: '“mā” 中的声调是第几声？', options: ['第一声', '第二声', '第三声', '第四声'], answer: 0 },
      { q: '“shū”的声母是？', options: ['sh', 's', 'u', 'h'], answer: 0 }
    ]
  },
  {
    id: 'yw1b', grade: 1, subject: '语文', emoji: '🌏', unit: '一上 · 识字（天地人 / 金木水火土）',
    title: '汉字好朋友', desc: '从天地人开始，认识最常用的汉字。', xp: 20,
    questions: [
      { q: '“上”的反义词是？', options: ['下', '大', '日', '人'], answer: 0 },
      { q: '“金木水火土”中排在第二的是？', options: ['木', '金', '水', '火'], answer: 0 },
      { q: '“口耳目”中，用来看东西的是？', options: ['目', '口', '耳', '手'], answer: 0 }
    ]
  },

  /* ============ 语文 二年级 ============ */
  {
    id: 'yw2a', grade: 2, subject: '语文', emoji: '🐸', unit: '二上 · 课文（小蝌蚪找妈妈 / 我是什么）',
    title: '课文小问答', desc: '读过的课文，还记得这些细节吗？', xp: 20,
    questions: [
      { q: '小蝌蚪先长出的是什么？', options: ['两条后腿', '两条前腿', '尾巴', '翅膀'], answer: 0 },
      { q: '《我是什么》中的“我”会变成什么？', options: ['云', '石头', '大树', '小花'], answer: 0 },
      { q: '蒲公英传播种子主要靠什么？', options: ['风', '水', '动物', '弹力'], answer: 0 }
    ]
  },
  {
    id: 'yw2b', grade: 2, subject: '语文', emoji: '🌳', unit: '二上 · 识字（场景歌 / 树之歌）',
    title: '量词与树木', desc: '一（只）海鸥，杨树高、榕树壮。', xp: 20,
    questions: [
      { q: '“一（ ）海鸥”，正确的量词是？', options: ['只', '条', '匹', '棵'], answer: 0 },
      { q: '“杨树高，榕树壮”，哪种树高？', options: ['杨树', '榕树', '松树', '柏树'], answer: 0 },
      { q: '“枫树秋天叶儿红”，枫叶秋天变成什么颜色？', options: ['红色', '蓝色', '紫色', '白色'], answer: 0 }
    ]
  },

  /* ============ 语文 三年级 ============ */
  {
    id: 'yw3a', grade: 3, subject: '语文', emoji: '🍁', unit: '三上 · 古诗三首（山行 / 赠刘景文 / 夜书所见）',
    title: '古诗积累', desc: '把学过的诗句补完整。', xp: 25,
    questions: [
      { q: '“停车坐爱枫林晚”的下一句是？', options: ['霜叶红于二月花', '白云生处有人家', '远上寒山石径斜', '江枫渔火对愁眠'], answer: 0 },
      { q: '“一年好景君须记”出自哪首诗？', options: ['《赠刘景文》', '《山行》', '《夜书所见》', '《望天门山》'], answer: 0 },
      { q: '“知有儿童挑促织”中的“促织”指？', options: ['蟋蟀', '蝴蝶', '蜻蜓', '小鱼'], answer: 0 }
    ]
  },
  {
    id: 'yw3b', grade: 3, subject: '语文', emoji: '📖', unit: '三上 · 阅读（大青树下的小学 / 花的学校）',
    title: '词句理解', desc: '读懂句子，也读懂作者的心思。', xp: 25,
    questions: [
      { q: '《大青树下的小学》里，同学们来自不同的？', options: ['民族', '国家', '省份', '班级'], answer: 0 },
      { q: '《花的学校》的作者是？', options: ['泰戈尔', '老舍', '叶圣陶', '冰心'], answer: 0 },
      { q: '“湿润的东风走过荒野”用了什么修辞？', options: ['拟人', '夸张', '比喻', '排比'], answer: 0 }
    ]
  },

  /* ============ 语文 四年级 ============ */
  {
    id: 'yw4a', grade: 4, subject: '语文', emoji: '🏔️', unit: '四上 · 古诗三首（暮江吟 / 题西林壁 / 雪梅）',
    title: '哲理古诗', desc: '诗句里藏着观察和思考。', xp: 25,
    questions: [
      { q: '“不识庐山真面目”的下一句是？', options: ['只缘身在此山中', '远近高低各不同', '横看成岭侧成峰', '山色空蒙雨亦奇'], answer: 0 },
      { q: '“横看成岭侧成峰”写的是哪座山？', options: ['庐山', '泰山', '黄山', '华山'], answer: 0 },
      { q: '“梅须逊雪三分白”的下一句是？', options: ['雪却输梅一段香', '梅雪争春未肯降', '骚人阁笔费评章', '遥知不是雪'], answer: 0 }
    ]
  },
  {
    id: 'yw4b', grade: 4, subject: '语文', emoji: '🔎', unit: '四上 · 观察（爬山虎的脚 / 蟋蟀的住宅）',
    title: '观察表达', desc: '学着作者的样子，把观察写具体。', xp: 25,
    questions: [
      { q: '课文说爬山虎的脚形状像什么？', options: ['蜗牛的触角', '小圆球', '扇子', '细线'], answer: 0 },
      { q: '蟋蟀的住宅被作者称为什么？', options: ['伟大的工程', '小小的洞穴', '临时住所', '地下宫殿'], answer: 0 },
      { q: '写观察日记最重要的是？', options: ['细致观察并写出变化', '多写形容词', '只写结果', '写得越短越好'], answer: 0 }
    ]
  },

  /* ============ 语文 五年级 ============ */
  {
    id: 'yw5a', grade: 5, subject: '语文', emoji: '🥜', unit: '五上 · 课文（白鹭 / 落花生 / 桂花雨）',
    title: '借物抒情', desc: '读懂文章借事物想说的话。', xp: 30,
    questions: [
      { q: '《落花生》中，父亲借花生告诉我们？', options: ['要做有用的人', '要多种花生', '花生最好吃', '不要讲体面'], answer: 0 },
      { q: '《白鹭》中，作者说白鹭是一首？', options: ['精巧的诗', '长长的歌', '优美的画', '古老的谣'], answer: 0 },
      { q: '《桂花雨》中，母亲觉得哪里的桂花最香？', options: ['家乡院子里的', '杭州的', '市场上的', '山里的'], answer: 0 }
    ]
  },
  {
    id: 'yw5b', grade: 5, subject: '语文', emoji: '🇨🇳', unit: '五上 · 古诗三首（示儿 / 题临安邸 / 己亥杂诗）',
    title: '爱国诗篇', desc: '诗句中的家国情怀。', xp: 30,
    questions: [
      { q: '“王师北定中原日”的作者是？', options: ['陆游', '苏轼', '李白', '林升'], answer: 0 },
      { q: '“暖风熏得游人醉”的下一句是？', options: ['直把杭州作汴州', '西湖歌舞几时休', '山外青山楼外楼', '家祭无忘告乃翁'], answer: 0 },
      { q: '“我劝天公重抖擞”的下一句是？', options: ['不拘一格降人才', '万马齐喑究可哀', '九州生气恃风雷', '只缘身在此山中'], answer: 0 }
    ]
  },

  /* ============ 语文 六年级 ============ */
  {
    id: 'yw6a', grade: 6, subject: '语文', emoji: '🌿', unit: '六上 · 课文（草原 / 丁香结 / 宿建德江）',
    title: '情景交融', desc: '景物里藏着作者的心情。', xp: 30,
    questions: [
      { q: '“移舟泊烟渚”的下一句是？', options: ['日暮客愁新', '江清月近人', '野旷天低树', '明月别枝惊鹊'], answer: 0 },
      { q: '《草原》的作者是？', options: ['老舍', '巴金', '茅盾', '朱自清'], answer: 0 },
      { q: '《丁香结》中，“丁香结”常象征什么？', options: ['解不开的愁怨', '丰收的喜悦', '远行的祝福', '童年的快乐'], answer: 0 }
    ]
  },
  {
    id: 'yw6b', grade: 6, subject: '语文', emoji: '🏮', unit: '六下 · 古诗三首（寒食 / 迢迢牵牛星 / 十五夜望月）',
    title: '传统节日诗', desc: '古诗里的节日与传说。', xp: 30,
    questions: [
      { q: '“春城无处不飞花”写的节日是？', options: ['寒食节', '春节', '端午节', '重阳节'], answer: 0 },
      { q: '《迢迢牵牛星》中，牵牛星和织女星隔着什么？', options: ['银河', '高山', '大海', '长城'], answer: 0 },
      { q: '“今夜月明人尽望”写的是哪个节日？', options: ['中秋节', '元宵节', '清明节', '七夕节'], answer: 0 }
    ]
  },

  /* ============ 数学 一年级 ============ */
  {
    id: 'sx1a', grade: 1, subject: '数学', emoji: '➕', unit: '一上 · 20以内的进位加法',
    title: '进位加法闯关', desc: '用“凑十法”算得又快又准。', xp: 20,
    questions: [
      { q: '9 + 6 = ?', options: ['15', '14', '16', '13'], answer: 0 },
      { q: '8 + 5 = ?', options: ['13', '12', '14', '15'], answer: 0 },
      { q: '7 + 4 = ?', options: ['11', '10', '12', '13'], answer: 0 }
    ]
  },
  {
    id: 'sx1b', grade: 1, subject: '数学', emoji: '💰', unit: '一下 · 100以内数的认识 / 认识人民币',
    title: '数与人民币', desc: '认识两位数，也认识钱币。', xp: 20,
    questions: [
      { q: '48 里面有几个十和几个一？', options: ['4个十和8个一', '8个十和4个一', '4个十和4个一', '8个十和8个一'], answer: 0 },
      { q: '1 元 = （ ）角', options: ['10', '5', '100', '1'], answer: 0 },
      { q: '最小的两位数是？', options: ['10', '11', '99', '1'], answer: 0 }
    ]
  },

  /* ============ 数学 二年级 ============ */
  {
    id: 'sx2a', grade: 2, subject: '数学', emoji: '✖️', unit: '二上 · 表内乘法',
    title: '乘法口诀', desc: '口诀背得熟，算题不用愁。', xp: 25,
    questions: [
      { q: '6 × 7 = ?', options: ['42', '40', '48', '36'], answer: 0 },
      { q: '9 × 9 = ?', options: ['81', '72', '90', '99'], answer: 0 },
      { q: '3 × 8 = ?', options: ['24', '21', '27', '18'], answer: 0 }
    ]
  },
  {
    id: 'sx2b', grade: 2, subject: '数学', emoji: '➗', unit: '二下 · 表内除法 / 有余数的除法',
    title: '除法小能手', desc: '平均分一分，学会有余数。', xp: 25,
    questions: [
      { q: '42 ÷ 6 = ?', options: ['7', '6', '8', '9'], answer: 0 },
      { q: '17 ÷ 5 = ?', options: ['3余2', '2余7', '4余1', '3余3'], answer: 0 },
      { q: '56 ÷ 8 = ?', options: ['7', '6', '8', '9'], answer: 0 }
    ]
  },

  /* ============ 数学 三年级 ============ */
  {
    id: 'sx3a', grade: 3, subject: '数学', emoji: '🍰', unit: '三上 · 分数的初步认识 / 长方形和正方形',
    title: '分数与周长', desc: '半个蛋糕和方形花坛，都会算。', xp: 25,
    questions: [
      { q: '把一个蛋糕平均分成 4 份，每份是它的？', options: ['1/4', '1/2', '4/1', '1/8'], answer: 0 },
      { q: '长方形长 5 厘米、宽 3 厘米，周长是？', options: ['16 厘米', '15 厘米', '8 厘米', '30 厘米'], answer: 0 },
      { q: '正方形边长 6 厘米，周长是？', options: ['24 厘米', '12 厘米', '36 厘米', '6 厘米'], answer: 0 }
    ]
  },
  {
    id: 'sx3b', grade: 3, subject: '数学', emoji: '📏', unit: '三下 · 小数的初步认识 / 面积',
    title: '小数与面积', desc: '价格里的小数，图形里的面积。', xp: 25,
    questions: [
      { q: '0.5 元是几角？', options: ['5 角', '50 角', '1 角', '10 角'], answer: 0 },
      { q: '长方形长 8 米、宽 4 米，面积是？', options: ['32 平方米', '24 平方米', '12 平方米', '32 米'], answer: 0 },
      { q: '1 平方米 = （ ）平方分米', options: ['100', '10', '1000', '60'], answer: 0 }
    ]
  },

  /* ============ 数学 四年级 ============ */
  {
    id: 'sx4a', grade: 4, subject: '数学', emoji: '🔢', unit: '四上 · 大数的认识 / 三位数乘两位数',
    title: '大数运算', desc: '读大数、算大数。', xp: 25,
    questions: [
      { q: '1 亿里面有多少个万？', options: ['10000 个', '1000 个', '100 个', '10 个'], answer: 0 },
      { q: '120 × 30 = ?', options: ['3600', '360', '36000', '4200'], answer: 0 },
      { q: '最大的四位数是？', options: ['9999', '1000', '999', '10000'], answer: 0 }
    ]
  },
  {
    id: 'sx4b', grade: 4, subject: '数学', emoji: '△', unit: '四下 · 运算律 / 三角形',
    title: '运算律与三角形', desc: '简便运算和图形规律。', xp: 25,
    questions: [
      { q: '25×4×8 = 25×(4×8) 用了什么运算律？', options: ['乘法结合律', '乘法分配律', '加法结合律', '乘法交换律'], answer: 0 },
      { q: '三角形的内角和是多少度？', options: ['180°', '90°', '360°', '270°'], answer: 0 },
      { q: '等边三角形每个角是多少度？', options: ['60°', '45°', '90°', '30°'], answer: 0 }
    ]
  },

  /* ============ 数学 五年级 ============ */
  {
    id: 'sx5a', grade: 5, subject: '数学', emoji: '🧮', unit: '五上 · 小数乘除法 / 简易方程',
    title: '小数与方程', desc: '小数计算，解简单的方程。', xp: 30,
    questions: [
      { q: '0.8 × 0.7 = ?', options: ['0.56', '0.46', '5.6', '0.056'], answer: 0 },
      { q: 'x + 12 = 30，x = ?', options: ['18', '42', '20', '16'], answer: 0 },
      { q: '3.6 ÷ 0.6 = ?', options: ['6', '0.6', '60', '3'], answer: 0 }
    ]
  },
  {
    id: 'sx5b', grade: 5, subject: '数学', emoji: '🧩', unit: '五下 · 因数与倍数 / 分数的加减法',
    title: '因数与分数', desc: '找因数、通分、算分数。', xp: 30,
    questions: [
      { q: '12 一共有几个因数？', options: ['6 个', '4 个', '5 个', '8 个'], answer: 0 },
      { q: '1/3 + 1/3 = ?', options: ['2/3', '2/6', '1/3', '1/6'], answer: 0 },
      { q: '既是 2 的倍数又是 3 的倍数的最小数是？', options: ['6', '12', '9', '8'], answer: 0 }
    ]
  },

  /* ============ 数学 六年级 ============ */
  {
    id: 'sx6a', grade: 6, subject: '数学', emoji: '⚖️', unit: '六上 · 分数乘除法 / 比',
    title: '分数与比', desc: '分数运算和按比分配。', xp: 30,
    questions: [
      { q: '3/4 × 8 = ?', options: ['6', '4', '8', '12'], answer: 0 },
      { q: '把 20 按 2:3 分配，较小的数是多少？', options: ['8', '12', '10', '6'], answer: 0 },
      { q: '1/2 ÷ 1/4 = ?', options: ['2', '1/2', '4', '1/8'], answer: 0 }
    ]
  },
  {
    id: 'sx6b', grade: 6, subject: '数学', emoji: '📐', unit: '六下 · 负数 / 比例 / 圆柱与圆锥',
    title: '比例与立体图形', desc: '生活里的负数、比例尺和圆柱。', xp: 30,
    questions: [
      { q: '零下 5℃ 记作？', options: ['-5℃', '5℃', '+5℃', '0℃'], answer: 0 },
      { q: '圆柱底面半径 2、高 5，体积是？', options: ['20π', '10π', '40π', '5π'], answer: 0 },
      { q: '比例尺 1:100 表示图上 1 厘米相当于实际？', options: ['1 米', '10 米', '100 米', '1 厘米'], answer: 0 }
    ]
  },

  /* ============ 英语 一年级（预备级） ============ */
  {
    id: 'yy1a', grade: 1, subject: '英语', emoji: '👋', unit: '预备级 · Greetings',
    title: '打招呼', desc: 'Hello! Good morning!', xp: 20,
    questions: [
      { q: 'Hello! 的中文意思是？', options: ['你好！', '再见！', '谢谢！', '对不起！'], answer: 0 },
      { q: '“早上好”用英语怎么说？', options: ['Good morning', 'Good night', 'Goodbye', 'Thank you'], answer: 0 },
      { q: 'How are you? 合适的回答是？', options: ["I'm fine, thank you", 'My name is Tom', 'It is a cat', 'Good morning'], answer: 0 }
    ]
  },
  {
    id: 'yy1b', grade: 1, subject: '英语', emoji: '🎨', unit: '预备级 · Colours',
    title: '颜色词', desc: 'red、blue、yellow 认一认。', xp: 20,
    questions: [
      { q: 'red 是什么颜色？', options: ['红色', '蓝色', '黄色', '绿色'], answer: 0 },
      { q: 'blue 是什么颜色？', options: ['蓝色', '红色', '黑色', '白色'], answer: 0 },
      { q: 'yellow 是什么颜色？', options: ['黄色', '紫色', '橙色', '灰色'], answer: 0 }
    ]
  },

  /* ============ 英语 二年级（预备级） ============ */
  {
    id: 'yy2a', grade: 2, subject: '英语', emoji: '✏️', unit: '预备级 · School things',
    title: '学习用品', desc: '铅笔、书、尺子用英语怎么说？', xp: 20,
    questions: [
      { q: 'pencil 是什么？', options: ['铅笔', '橡皮', '书包', '尺子'], answer: 0 },
      { q: 'book 是什么？', options: ['书', '桌子', '椅子', '钢笔'], answer: 0 },
      { q: 'ruler 是什么？', options: ['尺子', '铅笔', '文具盒', '课本'], answer: 0 }
    ]
  },
  {
    id: 'yy2b', grade: 2, subject: '英语', emoji: '🔟', unit: '预备级 · Numbers 1–10',
    title: '数字 1–10', desc: '用英语数到十。', xp: 20,
    questions: [
      { q: 'three 是数字几？', options: ['3', '2', '4', '5'], answer: 0 },
      { q: 'seven 是数字几？', options: ['7', '6', '8', '9'], answer: 0 },
      { q: 'ten 是数字几？', options: ['10', '2', '6', '9'], answer: 0 }
    ]
  },

  /* ============ 英语 三年级 ============ */
  {
    id: 'yy3a', grade: 3, subject: '英语', emoji: '🤝', unit: '三上 · Unit 1 Making friends',
    title: 'Making friends', desc: '新版 PEP 三上第一单元：认识新朋友。', xp: 25,
    questions: [
      { q: '“你叫什么名字？”用英语怎么说？', options: ["What's your name?", 'How old are you?', 'Where are you from?', 'What colour is it?'], answer: 0 },
      { q: '别人说 Nice to meet you. 你回应？', options: ['Nice to meet you too.', 'Good night.', "I'm nine.", 'Thank you.'], answer: 0 },
      { q: '“I am Wu Binbin.” 的意思是？', options: ['我是吴彬彬。', '他叫吴彬彬。', '你叫吴彬彬。', '这是吴彬彬。'], answer: 0 }
    ]
  },
  {
    id: 'yy3b', grade: 3, subject: '英语', emoji: '🍎', unit: '三下 · Unit 4 Healthy food',
    title: 'Healthy food', desc: '新版 PEP 三下第四单元：健康饮食。', xp: 25,
    questions: [
      { q: 'apple 是什么水果？', options: ['苹果', '香蕉', '橙子', '葡萄'], answer: 0 },
      { q: 'milk 是什么饮品？', options: ['牛奶', '果汁', '水', '茶'], answer: 0 },
      { q: 'bread 是什么食物？', options: ['面包', '米饭', '面条', '鸡蛋'], answer: 0 }
    ]
  },

  /* ============ 英语 四年级 ============ */
  {
    id: 'yy4a', grade: 4, subject: '英语', emoji: '🏠', unit: '四上 · Unit 3 Places we live in',
    title: 'Places we live in', desc: '新版 PEP 四上第三单元：居住的地方。', xp: 25,
    questions: [
      { q: 'bedroom 是哪个房间？', options: ['卧室', '厨房', '客厅', '书房'], answer: 0 },
      { q: 'kitchen 是哪个房间？', options: ['厨房', '卧室', '浴室', '阳台'], answer: 0 },
      { q: '“Where do you live?” 是在问什么？', options: ['你住在哪里', '你叫什么名字', '你几岁了', '你喜欢什么'], answer: 0 }
    ]
  },
  {
    id: 'yy4b', grade: 4, subject: '英语', emoji: '🛒', unit: '四下 · Unit 4 Going shopping',
    title: 'Going shopping', desc: '新版 PEP 四下第四单元：购物用语。', xp: 25,
    questions: [
      { q: '“How much is it?” 是在问？', options: ['多少钱', '几点了', '在哪里', '是谁的'], answer: 0 },
      { q: '“It’s ten yuan.” 的意思是？', options: ['十元。', '十个。', '十岁。', '十点。'], answer: 0 },
      { q: '走进商店时，店员常说？', options: ['Can I help you?', 'How are you?', 'Good night.', 'See you.'], answer: 0 }
    ]
  },

  /* ============ 英语 五年级 ============ */
  {
    id: 'yy5a', grade: 5, subject: '英语', emoji: '😊', unit: '五上 · Unit 2 My feelings',
    title: 'My feelings', desc: '新版 PEP 五上第二单元：表达情绪。', xp: 30,
    questions: [
      { q: 'happy 表示什么心情？', options: ['开心', '难过', '生气', '害怕'], answer: 0 },
      { q: 'sad 表示什么心情？', options: ['难过', '开心', '兴奋', '平静'], answer: 0 },
      { q: 'angry 表示什么心情？', options: ['生气', '开心', '困倦', '惊喜'], answer: 0 }
    ]
  },
  {
    id: 'yy5b', grade: 5, subject: '英语', emoji: '🏘️', unit: '五下 · Unit 2 Our community',
    title: 'Our community', desc: '新版 PEP 五下第二单元：社区与方位。', xp: 30,
    questions: [
      { q: 'library 是什么地方？', options: ['图书馆', '医院', '公园', '超市'], answer: 0 },
      { q: 'hospital 是什么地方？', options: ['医院', '学校', '银行', '邮局'], answer: 0 },
      { q: '“Where is the park?” 是在问？', options: ['公园在哪里', '公园有多大', '谁在公园', '公园什么时候开'], answer: 0 }
    ]
  },

  /* ============ 英语 六年级 ============ */
  {
    id: 'yy6a', grade: 6, subject: '英语', emoji: '💪', unit: '六上 · Unit 3 Healthy life',
    title: 'Healthy life', desc: '新版 PEP 六上第三单元：健康生活。', xp: 30,
    questions: [
      { q: 'vegetables 是什么食物？', options: ['蔬菜', '水果', '肉类', '饮料'], answer: 0 },
      { q: '“You should exercise every day.” 的意思是？', options: ['你应该每天锻炼。', '你应该每天睡觉。', '你不该锻炼。', '你可以吃糖果。'], answer: 0 },
      { q: '“How do you keep healthy?” 是在问？', options: ['你怎样保持健康', '你住在哪里', '你几点起床', '你最喜欢什么颜色'], answer: 0 }
    ]
  },
  {
    id: 'yy6b', grade: 6, subject: '英语', emoji: '🏮', unit: '六下 · Unit 2 Our traditions',
    title: 'Our traditions', desc: '新版 PEP 六下第二单元：传统与文化。', xp: 30,
    questions: [
      { q: 'Spring Festival 是哪个节日？', options: ['春节', '中秋节', '端午节', '元旦'], answer: 0 },
      { q: '春节时人们常吃什么？', options: ['dumplings（饺子）', 'mooncakes（月饼）', 'zongzi（粽子）', 'cake（蛋糕）'], answer: 0 },
      { q: 'Mid-Autumn Festival 是哪个节日？', options: ['中秋节', '春节', '元宵节', '重阳节'], answer: 0 }
    ]
  },

  /* ============ 扩充单元：语文 ============ */
  {
    id: 'yw1c', grade: 1, subject: '语文', emoji: '🌸', unit: '一下 · 识字（春夏秋冬 / 姓氏歌 / 小青蛙）',
    title: '春天与姓氏', desc: '从识字课文里认识季节和姓氏。', xp: 20,
    questions: [
      { q: '“春”的反义词是？', options: ['秋', '夏', '冬', '风'], answer: 0 },
      { q: '“木子”合起来是哪个姓？', options: ['李', '王', '张', '陈'], answer: 0 },
      { q: '“蛙”字的偏旁是？', options: ['虫字旁', '三点水', '木字旁', '提手旁'], answer: 0 }
    ]
  },
  {
    id: 'yw1d', grade: 1, subject: '语文', emoji: '🌙', unit: '一下 · 课文（静夜思 / 端午粽 / 彩虹）',
    title: '课文小天地', desc: '古诗、节日和雨后彩虹。', xp: 20,
    questions: [
      { q: '“床前明月光，疑是地上霜”的作者是？', options: ['李白', '杜甫', '白居易', '王维'], answer: 0 },
      { q: '《端午粽》写的是哪个节日？', options: ['端午节', '春节', '中秋节', '元宵节'], answer: 0 },
      { q: '彩虹一般在什么时候容易出现？', options: ['雨后', '下雪时', '刮风前', '半夜'], answer: 0 }
    ]
  },
  {
    id: 'yw2c', grade: 2, subject: '语文', emoji: '🏮', unit: '二下 · 识字（神州谣 / 传统节日 / “贝”的故事）',
    title: '传统文化识字', desc: '节日、汉字和中华美食。', xp: 20,
    questions: [
      { q: '“春节到，人欢笑”出自哪篇识字课文？', options: ['《传统节日》', '《神州谣》', '《中国美食》', '《“贝”的故事》'], answer: 0 },
      { q: '“贝”字旁的字多与什么有关？', options: ['钱财', '动物', '植物', '天气'], answer: 0 },
      { q: '下面哪个是中国传统美食？', options: ['饺子', '汉堡', '披萨', '薯条'], answer: 0 }
    ]
  },
  {
    id: 'yw2d', grade: 2, subject: '语文', emoji: '🌿', unit: '二下 · 课文（古诗二首 / 找春天）',
    title: '春天古诗与散文', desc: '村居、咏柳，还有找春天。', xp: 20,
    questions: [
      { q: '“草长莺飞二月天”的下一句是？', options: ['拂堤杨柳醉春烟', '儿童散学归来早', '忙趁东风放纸鸢', '碧玉妆成一树高'], answer: 0 },
      { q: '“碧玉妆成一树高”写的是什么？', options: ['柳树', '桃花', '小草', '燕子'], answer: 0 },
      { q: '《找春天》中，孩子们把什么当作春天的眉毛？', options: ['小草', '野花', '树木', '小溪'], answer: 0 }
    ]
  },
  {
    id: 'yw3c', grade: 3, subject: '语文', emoji: '🦆', unit: '三下 · 古诗三首（绝句 / 惠崇春江晚景 / 三衢道中）',
    title: '春日古诗', desc: '把春天写进诗里。', xp: 25,
    questions: [
      { q: '“竹外桃花三两枝”的下一句是？', options: ['春江水暖鸭先知', '蒌蒿满地芦芽短', '正是河豚欲上时', '迟日江山丽'], answer: 0 },
      { q: '“梅子黄时日日晴”出自哪首诗？', options: ['《三衢道中》', '《绝句》', '《惠崇春江晚景》', '《元日》'], answer: 0 },
      { q: '“迟日江山丽”描写的是哪个季节？', options: ['春季', '夏季', '秋季', '冬季'], answer: 0 }
    ]
  },
  {
    id: 'yw3d', grade: 3, subject: '语文', emoji: '🕊️', unit: '三下 · 课文（燕子 / 荷花 / 赵州桥）',
    title: '万物与建筑', desc: '燕子、荷花和古老的桥。', xp: 25,
    questions: [
      { q: '《燕子》的作者是？', options: ['郑振铎', '老舍', '叶圣陶', '冰心'], answer: 0 },
      { q: '《荷花》中，作者觉得自己变成了什么？', options: ['荷花', '小鱼', '蜻蜓', '荷叶'], answer: 0 },
      { q: '赵州桥是哪个朝代建造的？', options: ['隋朝', '唐朝', '宋朝', '明朝'], answer: 0 }
    ]
  },
  {
    id: 'yw4c', grade: 4, subject: '语文', emoji: '🍃', unit: '四下 · 古诗三首（宿新市徐公店 / 四时田园杂兴 / 清平乐·村居）',
    title: '田园诗词', desc: '乡村生活里的诗情画意。', xp: 25,
    questions: [
      { q: '“儿童急走追黄蝶”的下一句是？', options: ['飞入菜花无处寻', '篱落疏疏一径深', '树头新绿未成阴', '梅子金黄杏子肥'], answer: 0 },
      { q: '“梅子金黄杏子肥”描写的是什么季节？', options: ['初夏', '初春', '深秋', '寒冬'], answer: 0 },
      { q: '《清平乐·村居》中“最喜小儿亡赖”下一句是？', options: ['溪头卧剥莲蓬', '大儿锄豆溪东', '中儿正织鸡笼', '茅檐低小'], answer: 0 }
    ]
  },
  {
    id: 'yw4d', grade: 4, subject: '语文', emoji: '🦕', unit: '四下 · 课文（琥珀 / 飞向蓝天的恐龙 / 猫 / 母鸡）',
    title: '科学与动物', desc: '远古的琥珀、恐龙和家里的猫。', xp: 25,
    questions: [
      { q: '《琥珀》中，琥珀里包着什么？', options: ['蜘蛛和苍蝇', '蚂蚁', '蜜蜂', '树叶'], answer: 0 },
      { q: '《飞向蓝天的恐龙》告诉我们鸟类可能由什么演化而来？', options: ['恐龙', '鱼类', '两栖类', '昆虫'], answer: 0 },
      { q: '老舍笔下的猫性格有什么特点？', options: ['古怪又可爱', '胆小怕事', '凶猛异常', '懒惰无比'], answer: 0 }
    ]
  },
  {
    id: 'yw5c', grade: 5, subject: '语文', emoji: '🤝', unit: '五上 · 课文（搭石 / 将相和 / 太阳 / 松鼠）',
    title: '阅读与说明', desc: '历史故事和说明性文章。', xp: 30,
    questions: [
      { q: '《将相和》中的“将”指谁？', options: ['廉颇', '蔺相如', '赵王', '秦王'], answer: 0 },
      { q: '《太阳》一课说太阳离我们约有多远？', options: ['一亿五千万千米', '一百万千米', '一万千米', '一千千米'], answer: 0 },
      { q: '《松鼠》的作者是？', options: ['布封', '法布尔', '老舍', '叶圣陶'], answer: 0 }
    ]
  },
  {
    id: 'yw5d', grade: 5, subject: '语文', emoji: '🧒', unit: '五下 · 古诗三首（四时田园杂兴 / 稚子弄冰 / 村晚）',
    title: '童年古诗', desc: '古诗里天真可爱的孩子。', xp: 30,
    questions: [
      { q: '“童孙未解供耕织”的下一句是？', options: ['也傍桑阴学种瓜', '稚子金盆脱晓冰', '牧童归去横牛背', '昼出耘田夜绩麻'], answer: 0 },
      { q: '“稚子金盆脱晓冰”中“稚子”指？', options: ['幼小的孩子', '老人', '农民', '客人'], answer: 0 },
      { q: '《村晚》中“牧童归去横牛背”的下一句是？', options: ['短笛无腔信口吹', '草满池塘水满陂', '山衔落日浸寒漪', '乡村四月闲人少'], answer: 0 }
    ]
  },
  {
    id: 'yw6c', grade: 6, subject: '语文', emoji: '🚩', unit: '六上 · 课文（狼牙山五壮士 / 开国大典 / 少年闰土）',
    title: '难忘岁月', desc: '革命故事与经典小说。', xp: 30,
    questions: [
      { q: '《狼牙山五壮士》中五位壮士最后跳下了什么？', options: ['悬崖', '高山', '大河', '雪山'], answer: 0 },
      { q: '《开国大典》写的是哪一年？', options: ['1949 年', '1945 年', '1950 年', '1937 年'], answer: 0 },
      { q: '《少年闰土》的作者是？', options: ['鲁迅', '老舍', '巴金', '茅盾'], answer: 0 }
    ]
  },
  {
    id: 'yw6d', grade: 6, subject: '语文', emoji: '🥟', unit: '六下 · 课文（北京的春节 / 腊八粥 / 古诗三首）',
    title: '节日与古诗', desc: '老北京春节和托物言志诗。', xp: 30,
    questions: [
      { q: '《北京的春节》作者是？', options: ['老舍', '鲁迅', '朱自清', '沈从文'], answer: 0 },
      { q: '“千锤万凿出深山”出自哪首诗？', options: ['《石灰吟》', '《马诗》', '《竹石》', '《寒食》'], answer: 0 },
      { q: '《腊八粥》中，八儿盼着吃什么？', options: ['腊八粥', '月饼', '饺子', '粽子'], answer: 0 }
    ]
  },

  /* ============ 扩充单元：数学 ============ */
  {
    id: 'sx1c', grade: 1, subject: '数学', emoji: '📍', unit: '一上 · 位置 / 认识图形（一）',
    title: '位置与图形', desc: '上下前后，认识立体图形。', xp: 20,
    questions: [
      { q: '下面哪个是立体图形？', options: ['球', '正方形', '三角形', '圆'], answer: 0 },
      { q: '圆柱上下两个面是什么形状？', options: ['圆形', '正方形', '三角形', '长方形'], answer: 0 },
      { q: '排队时，小明在小丽的前面，小丽在小明的？', options: ['后面', '前面', '左边', '右边'], answer: 0 }
    ]
  },
  {
    id: 'sx1d', grade: 1, subject: '数学', emoji: '🔢', unit: '一下 · 20以内退位减法 / 找规律',
    title: '退位减法与规律', desc: '破十法计算，发现数字规律。', xp: 20,
    questions: [
      { q: '15 - 8 = ?', options: ['7', '6', '8', '9'], answer: 0 },
      { q: '13 - 6 = ?', options: ['7', '6', '8', '5'], answer: 0 },
      { q: '按规律填数：1, 3, 5, 7, ( )', options: ['9', '8', '10', '11'], answer: 0 }
    ]
  },
  {
    id: 'sx2c', grade: 2, subject: '数学', emoji: '📏', unit: '二上 · 100以内加减法 / 长度单位 / 角',
    title: '长度与角', desc: '量一量、比一比、认一认。', xp: 25,
    questions: [
      { q: '1 米 = （ ）厘米', options: ['100', '10', '1000', '1'], answer: 0 },
      { q: '一个角有几个顶点？', options: ['1 个', '2 个', '3 个', '0 个'], answer: 0 },
      { q: '48 + 27 = ?', options: ['75', '65', '85', '74'], answer: 0 }
    ]
  },
  {
    id: 'sx2d', grade: 2, subject: '数学', emoji: '⚖️', unit: '二下 · 混合运算 / 克与千克 / 数据收集',
    title: '运算与统计', desc: '先乘除后加减，学会记录数据。', xp: 25,
    questions: [
      { q: '1 千克 = （ ）克', options: ['1000', '100', '10', '1'], answer: 0 },
      { q: '计算 12 + 8 × 3，应先算？', options: ['乘法', '加法', '从左往右', '随便算'], answer: 0 },
      { q: '用“正”字记录数据，一个“正”代表几？', options: ['5', '10', '1', '2'], answer: 0 }
    ]
  },
  {
    id: 'sx3c', grade: 3, subject: '数学', emoji: '⏰', unit: '三上 · 时、分、秒 / 万以内加减法',
    title: '时间与计算', desc: '认识秒，算大数。', xp: 25,
    questions: [
      { q: '1 分 = （ ）秒', options: ['60', '100', '10', '30'], answer: 0 },
      { q: '304 + 298 = ?', options: ['602', '592', '612', '502'], answer: 0 },
      { q: '213 × 3 = ?', options: ['639', '629', '619', '649'], answer: 0 }
    ]
  },
  {
    id: 'sx3d', grade: 3, subject: '数学', emoji: '📅', unit: '三下 · 除数是一位数的除法 / 年月日',
    title: '除法与日历', desc: '除法计算，认识年月日。', xp: 25,
    questions: [
      { q: '84 ÷ 4 = ?', options: ['21', '12', '24', '14'], answer: 0 },
      { q: '24 × 12 = ?', options: ['288', '268', '248', '308'], answer: 0 },
      { q: '一年有多少个月？', options: ['12', '10', '24', '365'], answer: 0 }
    ]
  },
  {
    id: 'sx4c', grade: 4, subject: '数学', emoji: '📐', unit: '四上 · 角的度量 / 平行四边形和梯形 / 条形统计图',
    title: '图形与统计', desc: '量角、认图形、读统计图。', xp: 25,
    questions: [
      { q: '直角是多少度？', options: ['90°', '180°', '60°', '360°'], answer: 0 },
      { q: '两组对边分别平行的四边形是？', options: ['平行四边形', '梯形', '三角形', '圆形'], answer: 0 },
      { q: '条形统计图便于看出什么？', options: ['数量的多少', '时间的长短', '温度的变化', '物体的方向'], answer: 0 }
    ]
  },
  {
    id: 'sx4d', grade: 4, subject: '数学', emoji: '📊', unit: '四下 · 小数的意义 / 观察物体 / 平均数',
    title: '小数与平均数', desc: '读小数、看物体、算平均。', xp: 25,
    questions: [
      { q: '0.6 里面有几个 0.1？', options: ['6 个', '60 个', '1 个', '10 个'], answer: 0 },
      { q: '观察物体时，从正面看到的图形叫？', options: ['正视图', '俯视图', '侧视图', '后视图'], answer: 0 },
      { q: '一组数 2、4、6 的平均数是？', options: ['4', '3', '5', '6'], answer: 0 }
    ]
  },
  {
    id: 'sx5c', grade: 5, subject: '数学', emoji: '📍', unit: '五上 · 位置 / 多边形的面积 / 可能性',
    title: '位置与面积', desc: '数对定位，计算图形面积。', xp: 30,
    questions: [
      { q: '数对（3, 5）中，第一个数表示？', options: ['列', '行', '高', '宽'], answer: 0 },
      { q: '平行四边形底 6、高 4，面积是？', options: ['24', '12', '20', '10'], answer: 0 },
      { q: '袋子里全是红球，摸出一个球一定是？', options: ['红球', '白球', '黄球', '不确定'], answer: 0 }
    ]
  },
  {
    id: 'sx5d', grade: 5, subject: '数学', emoji: '📦', unit: '五下 · 长方体和正方体 / 旋转 / 折线统计图',
    title: '立体图形与统计', desc: '体积、旋转和折线统计图。', xp: 30,
    questions: [
      { q: '正方体有几个面？', options: ['6 个', '4 个', '8 个', '12 个'], answer: 0 },
      { q: '把图形绕一个点转动，这种运动是？', options: ['旋转', '平移', '轴对称', '放大'], answer: 0 },
      { q: '折线统计图最适合表示什么？', options: ['数量的增减变化', '各部分占比', '数量的多少', '物体的方向'], answer: 0 }
    ]
  },
  {
    id: 'sx6c', grade: 6, subject: '数学', emoji: '⭕', unit: '六上 · 圆 / 位置与方向（二）/ 扇形统计图',
    title: '圆与统计图', desc: '圆的周长面积，扇形统计图。', xp: 30,
    questions: [
      { q: '圆的半径是直径的？', options: ['一半', '两倍', '相等', '四分之一'], answer: 0 },
      { q: '圆的周长公式是？', options: ['C = πd', 'C = πr²', 'C = 2r', 'C = d²'], answer: 0 },
      { q: '扇形统计图能清楚表示什么？', options: ['各部分占总数的百分比', '数量的多少', '变化的趋势', '具体的数量'], answer: 0 }
    ]
  },
  {
    id: 'sx6d', grade: 6, subject: '数学', emoji: '🏷️', unit: '六下 · 百分数（二）/ 鸽巢问题 / 整理复习',
    title: '百分数与策略', desc: '折扣利率，鸽巢原理。', xp: 30,
    questions: [
      { q: '一件商品打八折，现价是原价的？', options: ['80%', '8%', '20%', '120%'], answer: 0 },
      { q: '把 5 个苹果放进 4 个抽屉，至少有一个抽屉里有几个苹果？', options: ['2 个', '1 个', '3 个', '4 个'], answer: 0 },
      { q: '利息 = 本金 × 利率 × ？', options: ['时间', '本金', '利率', '价格'], answer: 0 }
    ]
  },

  /* ============ 扩充单元：英语 ============ */
  {
    id: 'yy1c', grade: 1, subject: '英语', emoji: '🐱', unit: '预备级 · Animals',
    title: '动物朋友', desc: 'cat、dog、bird 认一认。', xp: 20,
    questions: [
      { q: 'cat 是什么动物？', options: ['猫', '狗', '鸟', '鱼'], answer: 0 },
      { q: 'dog 是什么动物？', options: ['狗', '猫', '兔子', '鸭子'], answer: 0 },
      { q: 'bird 是什么动物？', options: ['鸟', '鱼', '马', '牛'], answer: 0 }
    ]
  },
  {
    id: 'yy1d', grade: 1, subject: '英语', emoji: '🍚', unit: '预备级 · Food',
    title: '食物词', desc: 'rice、egg、water 都能说。', xp: 20,
    questions: [
      { q: 'rice 是什么食物？', options: ['米饭', '面包', '牛奶', '鸡蛋'], answer: 0 },
      { q: 'egg 是什么食物？', options: ['鸡蛋', '苹果', '香蕉', '水'], answer: 0 },
      { q: 'water 是什么饮品？', options: ['水', '果汁', '牛奶', '茶'], answer: 0 }
    ]
  },
  {
    id: 'yy2c', grade: 2, subject: '英语', emoji: '👨‍👩‍👧', unit: '预备级 · Family',
    title: '我的家人', desc: 'mum、dad、family。', xp: 20,
    questions: [
      { q: 'mum 是谁？', options: ['妈妈', '爸爸', '姐姐', '爷爷'], answer: 0 },
      { q: 'dad 是谁？', options: ['爸爸', '妈妈', '奶奶', '哥哥'], answer: 0 },
      { q: '“This is my family.” 的意思是？', options: ['这是我的家人。', '这是我的学校。', '这是我的书。', '这是我的玩具。'], answer: 0 }
    ]
  },
  {
    id: 'yy2d', grade: 2, subject: '英语', emoji: '🧸', unit: '预备级 · Toys',
    title: '玩具总动员', desc: 'ball、kite、toy car。', xp: 20,
    questions: [
      { q: 'ball 是什么玩具？', options: ['球', '积木', '娃娃', '风筝'], answer: 0 },
      { q: 'kite 是什么玩具？', options: ['风筝', '汽车', '球', '机器人'], answer: 0 },
      { q: 'toy car 是什么？', options: ['玩具汽车', '玩具飞机', '玩具火车', '玩具船'], answer: 0 }
    ]
  },
  {
    id: 'yy3c', grade: 3, subject: '英语', emoji: '👨‍👩‍👧‍👦', unit: '三上 · Unit 2 Different families',
    title: 'Different families', desc: '新版 PEP 三上第二单元：介绍家人。', xp: 25,
    questions: [
      { q: '“Who is she?” 是在问？', options: ['她是谁', '她在哪里', '她几岁', '她做什么'], answer: 0 },
      { q: '“She is my mother.” 的意思是？', options: ['她是我的妈妈。', '他是我的爸爸。', '她是我的老师。', '她是我的朋友。'], answer: 0 },
      { q: 'brother 是什么意思？', options: ['兄弟', '姐妹', '妈妈', '爷爷'], answer: 0 }
    ]
  },
  {
    id: 'yy3d', grade: 3, subject: '英语', emoji: '🐼', unit: '三上 · Unit 3 Amazing animals',
    title: 'Amazing animals', desc: '新版 PEP 三上第三单元：奇妙动物。', xp: 25,
    questions: [
      { q: '别人问“What’s this?”，回答“它是一只熊猫”是？', options: ["It's a panda.", "It's a book.", "I'm fine.", 'Thank you.'], answer: 0 },
      { q: 'panda 是什么动物？', options: ['熊猫', '老虎', '狮子', '大象'], answer: 0 },
      { q: '“Look at the monkey!” 的意思是？', options: ['看那只猴子！', '我喜欢猴子。', '猴子在哪里？', '这是猴子。'], answer: 0 }
    ]
  },
  {
    id: 'yy4c', grade: 4, subject: '英语', emoji: '🧹', unit: '四上 · Unit 1 Helping at home',
    title: 'Helping at home', desc: '新版 PEP 四上第一单元：家务帮忙。', xp: 25,
    questions: [
      { q: '“I can help at home.” 的意思是？', options: ['我可以在家帮忙。', '我在家睡觉。', '我在家读书。', '我在家玩。'], answer: 0 },
      { q: 'clean the room 是什么意思？', options: ['打扫房间', '做饭', '洗衣服', '浇花'], answer: 0 },
      { q: '“Can you help me?” 合适的回答是？', options: ['Yes, I can.', "I'm nine.", "It's red.", 'Good night.'], answer: 0 }
    ]
  },
  {
    id: 'yy4d', grade: 4, subject: '英语', emoji: '📋', unit: '四下 · Unit 1 Class rules',
    title: 'Class rules', desc: '新版 PEP 四下第一单元：班级规则。', xp: 25,
    questions: [
      { q: '“Keep quiet.” 的意思是？', options: ['保持安静', '大声说话', '跑来跑去', '吃东西'], answer: 0 },
      { q: 'class rules 是什么意思？', options: ['班级规则', '家庭作业', '课堂游戏', '学校活动'], answer: 0 },
      { q: '“Don’t run in class.” 的意思是？', options: ['不要在教室里跑', '在教室里跑', '在操场上跑', '慢慢走'], answer: 0 }
    ]
  },
  {
    id: 'yy5c', grade: 5, subject: '英语', emoji: '🧑‍🤝‍🧑', unit: '五上 · Unit 1 Different friends',
    title: 'Different friends', desc: '新版 PEP 五上第一单元：描述朋友。', xp: 30,
    questions: [
      { q: '“He is tall and strong.” 的意思是？', options: ['他又高又壮。', '他又矮又瘦。', '他很安静。', '他很友好。'], answer: 0 },
      { q: '“What’s he like?” 是在问？', options: ['他是个什么样的人', '他叫什么', '他几岁', '他在哪里'], answer: 0 },
      { q: 'friendly 是什么意思？', options: ['友好的', '高大的', '聪明的', '有趣的'], answer: 0 }
    ]
  },
  {
    id: 'yy5d', grade: 5, subject: '英语', emoji: '🚦', unit: '五下 · Unit 1 Following the rules',
    title: 'Following the rules', desc: '新版 PEP 五下第一单元：遵守规则。', xp: 30,
    questions: [
      { q: '“We must follow the rules.” 的意思是？', options: ['我们必须遵守规则。', '我们可以违反规则。', '规则不重要。', '我们不知道规则。'], answer: 0 },
      { q: '“Keep to the right.” 的意思是？', options: ['靠右行', '靠左行', '向前走', '向后退'], answer: 0 },
      { q: 'traffic rules 是什么意思？', options: ['交通规则', '班级规则', '家庭规则', '游戏规则'], answer: 0 }
    ]
  },
  {
    id: 'yy6c', grade: 6, subject: '英语', emoji: '🏯', unit: '六上 · Unit 1 Amazing places',
    title: 'Amazing places', desc: '新版 PEP 六上第一单元：名胜与旅行。', xp: 30,
    questions: [
      { q: '“Where did you go?” 是在问？', options: ['你去了哪里', '你要去哪里', '你在哪里', '你是谁'], answer: 0 },
      { q: '“I went to Beijing.” 的意思是？', options: ['我去了北京。', '我要去北京。', '我在北京。', '我喜欢北京。'], answer: 0 },
      { q: 'the Great Wall 是什么？', options: ['长城', '故宫', '天坛', '西湖'], answer: 0 }
    ]
  },
  {
    id: 'yy6d', grade: 6, subject: '英语', emoji: '🌍', unit: '六下 · Unit 1 Happy together',
    title: 'Happy together', desc: '新版 PEP 六下第一单元：文化与友谊。', xp: 30,
    questions: [
      { q: '“Where are you from?” 是在问？', options: ['你来自哪里', '你叫什么', '你几岁', '你在做什么'], answer: 0 },
      { q: '“I’m from China.” 的意思是？', options: ['我来自中国。', '我在中国。', '我喜欢中国。', '我去过中国。'], answer: 0 },
      { q: '“Nice to meet you.” 用于？', options: ['初次见面', '告别', '道歉', '道谢'], answer: 0 }
    ]
  },

  /* ============ 第三批扩充：语文 ============ */
  {
    id: 'yw1e', grade: 1, subject: '语文', emoji: '🍂', unit: '一上 · 课文（秋天 / 小小的船 / 江南 / 四季）',
    title: '四季与小船', desc: '读短文，感受四季的变化。', xp: 20,
    questions: [
      { q: '“弯弯的月儿小小的船”把月亮比作什么？', options: ['小船', '圆盘', '镰刀', '镜子'], answer: 0 },
      { q: '《江南》中“莲叶何田田”写的是？', options: ['莲叶茂盛', '荷花凋谢', '鱼儿游动', '天气寒冷'], answer: 0 },
      { q: '《四季》中，草芽尖尖说的是哪个季节？', options: ['春天', '夏天', '秋天', '冬天'], answer: 0 }
    ]
  },
  {
    id: 'yw1f', grade: 1, subject: '语文', emoji: '🪷', unit: '一下 · 古诗二首（池上 / 小池）/ 荷叶圆圆',
    title: '夏日小诗', desc: '小娃、小荷和圆圆的荷叶。', xp: 20,
    questions: [
      { q: '“小荷才露尖尖角”的下一句是？', options: ['早有蜻蜓立上头', '树阴照水爱晴柔', '泉眼无声惜细流', '浮萍一道开'], answer: 0 },
      { q: '《池上》中，小娃撑小艇偷偷去做什么？', options: ['采白莲', '钓鱼', '游泳', '划船比赛'], answer: 0 },
      { q: '《荷叶圆圆》中，小青蛙把荷叶当作什么？', options: ['歌台', '摇篮', '凉伞', '停机坪'], answer: 0 }
    ]
  },
  {
    id: 'yw2e', grade: 2, subject: '语文', emoji: '🐘', unit: '二上 · 课文（曹冲称象 / 玲玲的画 / 一封信）',
    title: '动脑筋的故事', desc: '聪明的曹冲和生活中的道理。', xp: 20,
    questions: [
      { q: '曹冲用什么办法称象？', options: ['用石头替换大象再称重', '直接把大象放秤上', '用尺子量', '问大象自己'], answer: 0 },
      { q: '《玲玲的画》告诉我们什么道理？', options: ['坏事有时能变成好事', '画画很难', '不要哭', '要早点睡'], answer: 0 },
      { q: '《一封信》中，露西第二封信写了什么？', options: ['开心的事', '抱怨的事', '天气寒冷', '妈妈生病'], answer: 0 }
    ]
  },
  {
    id: 'yw2f', grade: 2, subject: '语文', emoji: '🦊', unit: '二下 · 课文（寓言二则 / 画杨桃 / 小马过河）',
    title: '寓言与思考', desc: '小故事里藏着大道理。', xp: 20,
    questions: [
      { q: '《亡羊补牢》告诉我们什么？', options: ['出了问题及时补救还不晚', '羊不会丢', '不要养羊', '修补羊圈没用'], answer: 0 },
      { q: '《画杨桃》中，为什么杨桃看起来像五角星？', options: ['观察角度不同', '画错了', '杨桃本来就是星形', '光线太暗'], answer: 0 },
      { q: '《小马过河》中，老牛说河水？', options: ['很浅', '很深', '刚好', '不能过'], answer: 0 }
    ]
  },
  {
    id: 'yw3e', grade: 3, subject: '语文', emoji: '🌧️', unit: '三上 · 课文（秋天的雨 / 铺满金色巴掌的水泥道）',
    title: '秋天在哪里', desc: '跟着作者找秋天。', xp: 25,
    questions: [
      { q: '“秋天的雨，有一盒五彩缤纷的颜料”用了什么修辞？', options: ['比喻', '设问', '反问', '夸张'], answer: 0 },
      { q: '《铺满金色巴掌的水泥道》中“金色巴掌”指什么？', options: ['梧桐树叶', '金色手掌', '小脚印', '花瓣'], answer: 0 },
      { q: '《听听，秋的声音》中，蟋蟀的声音像什么？', options: ['唱歌', '打鼓', '弹琴', '吹风'], answer: 0 }
    ]
  },
  {
    id: 'yw3f', grade: 3, subject: '语文', emoji: '🐝', unit: '三下 · 课文（花钟 / 蜜蜂 / 海底世界 / 火烧云）',
    title: '奇妙的自然', desc: '花开的时间、蜜蜂和海底。', xp: 25,
    questions: [
      { q: '《花钟》里，凌晨四点开放的是什么花？', options: ['牵牛花', '蔷薇', '睡莲', '万寿菊'], answer: 0 },
      { q: '《蜜蜂》的作者是？', options: ['法布尔', '布封', '老舍', '叶圣陶'], answer: 0 },
      { q: '《海底世界》中，海底动物的活动方法有什么特点？', options: ['各不相同', '都一样', '只会游', '不会动'], answer: 0 }
    ]
  },
  {
    id: 'yw4e', grade: 4, subject: '语文', emoji: '⚡', unit: '四上 · 课文（盘古开天地 / 精卫填海 / 普罗米修斯）',
    title: '神话故事', desc: '认识中国古代和西方的神话。', xp: 25,
    questions: [
      { q: '盘古倒下后，他的气息变成了什么？', options: ['风和云', '江河', '树木', '大地'], answer: 0 },
      { q: '《精卫填海》中，精卫原本是谁？', options: ['女娃', '小鸟', '神仙', '龙女'], answer: 0 },
      { q: '普罗米修斯为人类做了什么？', options: ['盗取火种', '发明文字', '造人', '播种'], answer: 0 }
    ]
  },
  {
    id: 'yw4f', grade: 4, subject: '语文', emoji: '🌅', unit: '四下 · 课文（海上日出 / 记金华的双龙洞 / 小英雄雨来）',
    title: '游记与故事', desc: '看日出、游双龙洞、认识雨来。', xp: 25,
    questions: [
      { q: '《海上日出》的作者是？', options: ['巴金', '老舍', '叶圣陶', '冰心'], answer: 0 },
      { q: '《记金华的双龙洞》是按什么顺序写的？', options: ['游览顺序', '时间顺序', '事情发展', '倒序'], answer: 0 },
      { q: '《小英雄雨来》中，雨来最擅长什么？', options: ['游泳', '唱歌', '画画', '骑马'], answer: 0 }
    ]
  },
  {
    id: 'yw5e', grade: 5, subject: '语文', emoji: '💎', unit: '五上 · 课文（猎人海力布 / 牛郎织女 / 圆明园的毁灭）',
    title: '民间故事与历史', desc: '动人的传说和沉痛的历史。', xp: 30,
    questions: [
      { q: '海力布为什么变成石头？', options: ['为救乡亲说出秘密', '贪玩', '打猎失败', '迷路'], answer: 0 },
      { q: '《牛郎织女》中，织女是天上的？', options: ['仙女', '王母', '凡人', '龙女'], answer: 0 },
      { q: '圆明园被英法联军焚毁于哪一年？', options: ['1860 年', '1840 年', '1900 年', '1911 年'], answer: 0 }
    ]
  },
  {
    id: 'yw5f', grade: 5, subject: '语文', emoji: '🛶', unit: '五下 · 课文（祖父的园子 / 月是故乡明 / 威尼斯的小艇）',
    title: '童年与远方', desc: '园子里的自由、思乡和小艇。', xp: 30,
    questions: [
      { q: '《祖父的园子》作者是？', options: ['萧红', '冰心', '老舍', '鲁迅'], answer: 0 },
      { q: '“月是故乡明”表达了作者什么感情？', options: ['思念故乡', '喜欢月亮', '讨厌家乡', '想去旅行'], answer: 0 },
      { q: '《威尼斯的小艇》中，小艇被比作什么？', options: ['独木舟', '新月', '香蕉', '羽毛'], answer: 0 }
    ]
  },
  {
    id: 'yw6e', grade: 6, subject: '语文', emoji: '🌊', unit: '六上 · 古诗三首（浪淘沙 / 江南春 / 书湖阴先生壁）',
    title: '山河与庭院', desc: '黄河、江南和庭院的诗意。', xp: 30,
    questions: [
      { q: '“千里莺啼绿映红”的下一句是？', options: ['水村山郭酒旗风', '南朝四百八十寺', '多少楼台烟雨中', '茅檐长扫净无苔'], answer: 0 },
      { q: '“九曲黄河万里沙”出自哪首诗？', options: ['《浪淘沙》', '《江南春》', '《书湖阴先生壁》', '《望洞庭》'], answer: 0 },
      { q: '“一水护田将绿绕”的下一句是？', options: ['两山排闼送青来', '花木成畦手自栽', '茅檐长扫净无苔', '千里莺啼绿映红'], answer: 0 }
    ]
  },
  {
    id: 'yw6f', grade: 6, subject: '语文', emoji: '⏳', unit: '六下 · 课文（匆匆 / 那个星期天）',
    title: '时光与心情', desc: '体会时间的流逝和心情变化。', xp: 30,
    questions: [
      { q: '《匆匆》的作者是？', options: ['朱自清', '老舍', '鲁迅', '冰心'], answer: 0 },
      { q: '“燕子去了，有再来的时候”的下一句是？', options: ['杨柳枯了，有再青的时候', '桃花谢了，有再开的时候', '日子一去不复返', '聪明的人会珍惜时间'], answer: 0 },
      { q: '《那个星期天》中，孩子的心情经历了什么变化？', options: ['期待到失望', '开心到愤怒', '害怕到高兴', '平静到激动'], answer: 0 }
    ]
  },

  /* ============ 第三批扩充：数学 ============ */
  {
    id: 'sx1e', grade: 1, subject: '数学', emoji: '🕒', unit: '一上 · 5以内数的认识和加减法 / 认识钟表',
    title: '小数与钟表', desc: '5 以内加减，认识整点。', xp: 20,
    questions: [
      { q: '3 + 2 = ?', options: ['5', '4', '6', '3'], answer: 0 },
      { q: '分针指向 12，时针指向 3，是几点？', options: ['3 点', '12 点', '2 点', '4 点'], answer: 0 },
      { q: '5 - 1 = ?', options: ['4', '3', '5', '6'], answer: 0 }
    ]
  },
  {
    id: 'sx1f', grade: 1, subject: '数学', emoji: '🔷', unit: '一下 · 认识图形（二）/ 分类与整理 / 100以内加减（一）',
    title: '图形与分类', desc: '平面图形和简单统计。', xp: 20,
    questions: [
      { q: '下面哪个是平面图形？', options: ['长方形', '球', '圆柱', '正方体'], answer: 0 },
      { q: '分类整理时，同一类物品应该？', options: ['放在一起', '随便放', '分开远处', '扔掉'], answer: 0 },
      { q: '30 + 40 = ?', options: ['70', '60', '80', '34'], answer: 0 }
    ]
  },
  {
    id: 'sx2e', grade: 2, subject: '数学', emoji: '🕰️', unit: '二上 · 认识时间 / 观察物体（一）/ 搭配（一）',
    title: '时间、观察与搭配', desc: '认时间，看物体，学搭配。', xp: 25,
    questions: [
      { q: '时针走一大格是几小时？', options: ['1 小时', '5 小时', '60 小时', '12 小时'], answer: 0 },
      { q: '从前面观察一个正方体，看到的图形是？', options: ['正方形', '长方形', '圆形', '三角形'], answer: 0 },
      { q: '2 件上衣配 2 条裤子，有几种搭配？', options: ['4 种', '2 种', '3 种', '6 种'], answer: 0 }
    ]
  },
  {
    id: 'sx2f', grade: 2, subject: '数学', emoji: '🔍', unit: '二下 · 万以内数的认识 / 图形的运动（一）/ 推理',
    title: '大数与推理', desc: '认大数、看平移、做推理。', xp: 25,
    questions: [
      { q: '最大的三位数是？', options: ['999', '1000', '99', '9999'], answer: 0 },
      { q: '推拉窗户的运动是？', options: ['平移', '旋转', '轴对称', '放大'], answer: 0 },
      { q: '甲比乙高，乙比丙高，谁最矮？', options: ['丙', '甲', '乙', '一样高'], answer: 0 }
    ]
  },
  {
    id: 'sx3e', grade: 3, subject: '数学', emoji: '📐', unit: '三上 · 倍的认识 / 测量 / 集合',
    title: '倍与测量', desc: '认识“倍”，学会量长度和质量。', xp: 25,
    questions: [
      { q: '8 是 2 的几倍？', options: ['4 倍', '2 倍', '6 倍', '16 倍'], answer: 0 },
      { q: '1 千米 = （ ）米', options: ['1000', '100', '10', '10000'], answer: 0 },
      { q: '1 吨 = （ ）千克', options: ['1000', '100', '10', '10000'], answer: 0 }
    ]
  },
  {
    id: 'sx3f', grade: 3, subject: '数学', emoji: '🧭', unit: '三下 · 位置与方向（一）/ 复式统计表 / 搭配',
    title: '方向与统计', desc: '辨认方向，读复式统计表。', xp: 25,
    questions: [
      { q: '面向东方，你的右边是？', options: ['南方', '北方', '西方', '东方'], answer: 0 },
      { q: '复式统计表比单式统计表的优点是？', options: ['能比较两组数据', '更简单', '只能看一组', '不需要数字'], answer: 0 },
      { q: '用 2、3、5 组成没有重复数字的两位数，共几个？', options: ['6 个', '3 个', '9 个', '12 个'], answer: 0 }
    ]
  },
  {
    id: 'sx4e', grade: 4, subject: '数学', emoji: '🌾', unit: '四上 · 两位数除法 / 公顷和平方千米 / 优化',
    title: '除法与优化', desc: '大数除法、土地面积和合理安排。', xp: 25,
    questions: [
      { q: '840 ÷ 21 = ?', options: ['40', '42', '38', '4'], answer: 0 },
      { q: '1 公顷 = （ ）平方米', options: ['10000', '1000', '100', '100000'], answer: 0 },
      { q: '烙饼时合理安排，是为了？', options: ['节省时间', '多放油', '更好吃', '不用锅'], answer: 0 }
    ]
  },
  {
    id: 'sx4f', grade: 4, subject: '数学', emoji: '🐔', unit: '四下 · 四则运算 / 小数加减法 / 鸡兔同笼',
    title: '运算与趣题', desc: '四则混合运算和经典趣题。', xp: 25,
    questions: [
      { q: '0.7 + 0.5 = ?', options: ['1.2', '0.12', '1.1', '12'], answer: 0 },
      { q: '鸡兔同笼，头 5 个，脚 14 只，兔有几只？', options: ['2 只', '3 只', '4 只', '1 只'], answer: 0 },
      { q: '只有加减法的算式，应？', options: ['从左往右算', '先算加法', '先算减法', '随便算'], answer: 0 }
    ]
  },
  {
    id: 'sx5e', grade: 5, subject: '数学', emoji: '🔢', unit: '五上 · 数字编码 / 观察物体（三）/ 植树问题',
    title: '编码与规律', desc: '数字编码、观察物体和植树问题。', xp: 30,
    questions: [
      { q: '下面哪个是数字编码的例子？', options: ['学号', '铅笔', '书包', '橡皮'], answer: 0 },
      { q: '从上面看到的图形叫？', options: ['俯视图', '正视图', '侧视图', '后视图'], answer: 0 },
      { q: '一条路长 20 米，每隔 5 米栽一棵，两端都栽，共栽几棵？', options: ['5 棵', '4 棵', '6 棵', '3 棵'], answer: 0 }
    ]
  },
  {
    id: 'sx5f', grade: 5, subject: '数学', emoji: '⚖️', unit: '五下 · 找次品 / 打电话 / 分数单位',
    title: '策略与分数', desc: '找次品、打电话和分数单位。', xp: 30,
    questions: [
      { q: '用天平找次品时，把物品尽量分成几份最合理？', options: ['3 份', '2 份', '4 份', '5 份'], answer: 0 },
      { q: '打电话通知 15 人，每分钟通知 1 人，最少几分钟？', options: ['4 分钟', '15 分钟', '8 分钟', '3 分钟'], answer: 0 },
      { q: '把单位“1”平均分成若干份，表示其中一份的数叫？', options: ['分数单位', '真分数', '假分数', '带分数'], answer: 0 }
    ]
  },
  {
    id: 'sx6e', grade: 6, subject: '数学', emoji: '🔷', unit: '六上 · 数学广角——数与形 / 确定起跑线',
    title: '数与形', desc: '用图形发现数的规律。', xp: 30,
    questions: [
      { q: '1 + 3 + 5 + … + (2n-1) = ?', options: ['n²', '2n', 'n(n+1)', 'n+1'], answer: 0 },
      { q: '跑步时，外道的起跑线要比内道？', options: ['靠前', '靠后', '一样', '随便'], answer: 0 },
      { q: '用图形帮助发现数的规律，体现了什么思想？', options: ['数形结合', '分类', '转化', '假设'], answer: 0 }
    ]
  },
  {
    id: 'sx6f', grade: 6, subject: '数学', emoji: '📊', unit: '六下 · 整理和复习（图形与几何 / 统计与概率）',
    title: '总复习', desc: '回顾小学阶段的图形与统计。', xp: 30,
    questions: [
      { q: '长方体的体积公式是？', options: ['长×宽×高', '长+宽+高', '底面积×2', '棱长总和'], answer: 0 },
      { q: '表示各部分占总数的百分比，用哪种统计图？', options: ['扇形统计图', '条形统计图', '折线统计图', '统计表'], answer: 0 },
      { q: '一个三角形底 6、高 4，面积是？', options: ['12', '24', '10', '6'], answer: 0 }
    ]
  },

  /* ============ 第三批扩充：英语 ============ */
  {
    id: 'yy1e', grade: 1, subject: '英语', emoji: '🏫', unit: '预备级 · School',
    title: '学校里', desc: 'school、desk、chair。', xp: 20,
    questions: [
      { q: 'school 是什么地方？', options: ['学校', '公园', '医院', '商店'], answer: 0 },
      { q: 'desk 是什么？', options: ['书桌', '椅子', '黑板', '书包'], answer: 0 },
      { q: 'chair 是什么？', options: ['椅子', '桌子', '门', '窗'], answer: 0 }
    ]
  },
  {
    id: 'yy1f', grade: 1, subject: '英语', emoji: '👀', unit: '预备级 · Body parts',
    title: '身体部位', desc: 'eye、nose、ear。', xp: 20,
    questions: [
      { q: 'eye 是什么？', options: ['眼睛', '鼻子', '嘴巴', '耳朵'], answer: 0 },
      { q: 'nose 是什么？', options: ['鼻子', '眼睛', '手', '脚'], answer: 0 },
      { q: '“Touch your ear.” 的意思是？', options: ['摸摸你的耳朵', '摸摸你的眼睛', '摸摸你的鼻子', '拍拍手'], answer: 0 }
    ]
  },
  {
    id: 'yy2e', grade: 2, subject: '英语', emoji: '🍌', unit: '预备级 · Fruit',
    title: '水果词', desc: 'banana、orange、pear。', xp: 20,
    questions: [
      { q: 'banana 是什么水果？', options: ['香蕉', '苹果', '葡萄', '西瓜'], answer: 0 },
      { q: 'orange 是什么水果？', options: ['橙子', '香蕉', '梨', '桃子'], answer: 0 },
      { q: 'pear 是什么水果？', options: ['梨', '橙子', '苹果', '草莓'], answer: 0 }
    ]
  },
  {
    id: 'yy2f', grade: 2, subject: '英语', emoji: '☀️', unit: '预备级 · Weather',
    title: '天气词', desc: 'sunny、rainy，问天气。', xp: 20,
    questions: [
      { q: 'sunny 表示什么天气？', options: ['晴朗的', '下雨的', '刮风的', '下雪的'], answer: 0 },
      { q: 'rainy 表示什么天气？', options: ['下雨的', '晴朗的', '多云的', '下雪的'], answer: 0 },
      { q: '“How’s the weather?” 是在问？', options: ['天气怎么样', '你叫什么', '你几岁', '你在哪里'], answer: 0 }
    ]
  },
  {
    id: 'yy3e', grade: 3, subject: '英语', emoji: '🌱', unit: '三上 · Unit 4 Plants around us',
    title: 'Plants around us', desc: '新版 PEP 三上第四单元：身边的植物。', xp: 25,
    questions: [
      { q: 'plant 是什么意思？', options: ['植物', '动物', '石头', '天空'], answer: 0 },
      { q: '“I can see a flower.” 的意思是？', options: ['我能看见一朵花。', '我喜欢花。', '我有一朵花。', '这是一朵花。'], answer: 0 },
      { q: 'tree 是什么？', options: ['树', '草', '花', '叶子'], answer: 0 }
    ]
  },
  {
    id: 'yy3f', grade: 3, subject: '英语', emoji: '🌈', unit: '三上 · Unit 5 The colourful world',
    title: 'The colourful world', desc: '新版 PEP 三上第五单元：多彩世界。', xp: 25,
    questions: [
      { q: 'colourful 是什么意思？', options: ['五彩缤纷的', '黑色的', '安静的', '大的'], answer: 0 },
      { q: '“What colour is it?” 是在问？', options: ['它是什么颜色', '它是什么', '它在哪里', '它多大'], answer: 0 },
      { q: 'green 是什么颜色？', options: ['绿色', '红色', '蓝色', '黄色'], answer: 0 }
    ]
  },
  {
    id: 'yy4e', grade: 4, subject: '英语', emoji: '🤝', unit: '四上 · Unit 2 My friends',
    title: 'My friends', desc: '新版 PEP 四上第二单元：介绍朋友。', xp: 25,
    questions: [
      { q: '“This is my friend.” 的意思是？', options: ['这是我的朋友。', '这是我的老师。', '这是我的家人。', '这是我的同学。'], answer: 0 },
      { q: '“He is kind.” 的意思是？', options: ['他很友善。', '他很高。', '他很忙。', '他很瘦。'], answer: 0 },
      { q: '“Who is your friend?” 是在问？', options: ['谁是你的朋友', '你的朋友在哪里', '你的朋友几岁', '你的朋友在做什么'], answer: 0 }
    ]
  },
  {
    id: 'yy4f', grade: 4, subject: '英语', emoji: '🌍', unit: '四上 · Unit 4 Helping in the community',
    title: 'Helping in the community', desc: '新版 PEP 四上第四单元：社区服务。', xp: 25,
    questions: [
      { q: 'community 是什么意思？', options: ['社区', '学校', '家庭', '公园'], answer: 0 },
      { q: '“I can help clean the park.” 的意思是？', options: ['我可以帮忙打扫公园。', '我在公园玩。', '我住在公园。', '我喜欢公园。'], answer: 0 },
      { q: 'volunteer 是什么意思？', options: ['志愿者', '老师', '医生', '司机'], answer: 0 }
    ]
  },
  {
    id: 'yy5e', grade: 5, subject: '英语', emoji: '⚽', unit: '五上 · Unit 3 Work and play',
    title: 'Work and play', desc: '新版 PEP 五上第三单元：学习与娱乐。', xp: 30,
    questions: [
      { q: '“Work and play” 的意思是？', options: ['工作与娱乐', '学习与睡觉', '吃饭与喝水', '走路与跑步'], answer: 0 },
      { q: '“I play football after school.” 的意思是？', options: ['放学后我踢足球。', '放学后我写作业。', '我在学校踢球。', '我喜欢足球。'], answer: 0 },
      { q: 'hobby 是什么意思？', options: ['爱好', '工作', '学校', '家庭'], answer: 0 }
    ]
  },
  {
    id: 'yy5f', grade: 5, subject: '英语', emoji: '🛌', unit: '五上 · Unit 4 Healthy habits',
    title: 'Healthy habits', desc: '新版 PEP 五上第四单元：健康习惯。', xp: 30,
    questions: [
      { q: 'habit 是什么意思？', options: ['习惯', '爱好', '工作', '运动'], answer: 0 },
      { q: '“Go to bed early.” 的意思是？', options: ['早点睡觉', '晚点睡觉', '早起', '不吃早餐'], answer: 0 },
      { q: '“Wash your hands before meals.” 的意思是？', options: ['饭前洗手', '饭后洗手', '饭前刷牙', '饭后运动'], answer: 0 }
    ]
  },
  {
    id: 'yy6e', grade: 6, subject: '英语', emoji: '🎑', unit: '六上 · Unit 2 Getting together',
    title: 'Getting together', desc: '新版 PEP 六上第二单元：相聚与节日。', xp: 30,
    questions: [
      { q: '“We are getting together.” 的意思是？', options: ['我们正在聚会。', '我们正在分开。', '我们正在学习。', '我们正在工作。'], answer: 0 },
      { q: 'Mid-Autumn Festival 时人们常做什么？', options: ['赏月、吃月饼', '放鞭炮', '赛龙舟', '扫墓'], answer: 0 },
      { q: '“get together” 的意思是？', options: ['聚会', '离开', '出发', '迟到'], answer: 0 }
    ]
  },
  {
    id: 'yy6f', grade: 6, subject: '英语', emoji: '🔙', unit: '六下 · Unit 3 Then and now',
    title: 'Then and now', desc: '新版 PEP 六下第三单元：过去与现在。', xp: 30,
    questions: [
      { q: '“Then and now” 的意思是？', options: ['过去与现在', '昨天与明天', '这里与那里', '老师与学生'], answer: 0 },
      { q: '“There was no computer then.” 的意思是？', options: ['那时没有电脑。', '现在没有电脑。', '那时有电脑。', '我喜欢电脑。'], answer: 0 },
      { q: '“Now we have many changes.” 的意思是？', options: ['现在我们有很多变化。', '现在我们没有变化。', '以前有很多变化。', '我们不喜欢变化。'], answer: 0 }
    ]
  }
];

const BADGES = [
  { id: 'first', emoji: '🌱', name: '初来乍到', desc: '完成第一个学习任务', check: s => Object.keys(s.done).length >= 1 },
  { id: 'five', emoji: '📚', name: '学习小能手', desc: '完成 5 个不同的任务', check: s => Object.keys(s.done).length >= 5 },
  { id: 'allsubjects', emoji: '🌈', name: '全科小达人', desc: '语文、数学、英语各完成 1 个任务', check: s => ['语文', '数学', '英语'].every(sub => TASKS.some(t => t.subject === sub && s.done[t.id])) },
  { id: 'perfect3', emoji: '💯', name: '满分小达人', desc: '累计 3 次全对', check: s => s.history.filter(h => h.score === h.total).length >= 3 },
  { id: 'streak3', emoji: '🔥', name: '坚持不懈', desc: '连续学习 3 天', check: s => s.streak.days >= 3 },
  { id: 'xp200', emoji: '⭐', name: '积分达人', desc: '累计获得 200 XP', check: s => s.xp >= 200 },
  { id: 'daily', emoji: '🎁', name: '全勤小明星', desc: '一天内完成 10 个任务', check: s => s.bonusClaimedDates.length >= 1 },
  { id: 'all12', emoji: '👑', name: '任务大满贯', desc: `完成全部 ${TASKS.length} 个学习任务`, check: s => Object.keys(s.done).length >= TASKS.length }
];

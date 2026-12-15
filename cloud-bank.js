/* 小豆芽学堂 · 云端题库接入
   启动流程：初始化 SDK → 读取 question_bank → 云端为空时把本地题库分批灌入 → 用云端 payload 覆盖本地 TASKS。
   任何云端异常都静默回退到本地题库，保证离线可用。后台可通过数据库管理接口更新 payload 中的题目。 */

const CLOUD_BANK_KEY = 'xiaoya-cloud-bank-cache-v1';
let cloudClient = null;

function cloudReady() {
  return !!(window.WorkBuddyCloud && window.CLOUD_CONFIG && window.CLOUD_CONFIG.endpoint && window.CLOUD_CONFIG.publishableKey);
}
function initCloud() {
  if (cloudClient || !cloudReady()) return cloudClient;
  cloudClient = window.WorkBuddyCloud.createWorkBuddyCloud({
    endpoint: window.CLOUD_CONFIG.endpoint,
    oauthRelayBaseUrl: window.CLOUD_CONFIG.oauthRelayBaseUrl,
    publishableKey: window.CLOUD_CONFIG.publishableKey
  });
  return cloudClient;
}

/* 把本地题目池/阅读/写作序列化成可入库的行（与导出脚本结构一致） */
function buildLocalBankRows() {
  return TASKS.map((t, i) => ({
    task_id: t.id, grade: t.grade, subject: t.subject, unit: t.unit,
    practice_type: t.practiceType || '', sort_key: i,
    payload: {
      title: t.title, desc: t.desc, emoji: t.emoji, xp: t.xp, unit: t.unit,
      practiceType: t.practiceType || '',
      questions: t.practiceType === 'writing' ? [] : buildQuestionPool(t)
        .map(q => ({ q: q.q, options: q.options.slice(), answer: q.answer, key: q.key, ...(q.passage ? { passage: q.passage } : {}) })),
      passages: t.passages || [], writing: t.writing || null
    }
  }));
}

function chunks(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

function setCloudBadge(text, cls) {
  const el = document.getElementById('cloudBadge');
  if (!el) return;
  el.textContent = text;
  el.className = 'cloud-badge ' + (cls || '');
}

/* 用云端题库覆盖本地 TASKS 的题目内容 */
function applyCloudRows(rows) {
  if (!Array.isArray(rows) || !rows.length) return false;
  const map = {};
  rows.forEach(r => { if (r.payload) map[r.task_id] = r.payload; });
  let applied = 0;
  TASKS.forEach(t => {
    const p = map[t.id];
    if (!p) return;
    if (p.title) t.title = p.title;
    if (p.desc) t.desc = p.desc;
    if (p.emoji) t.emoji = p.emoji;
    if (typeof p.xp === 'number') t.xp = p.xp;
    if (Array.isArray(p.questions) && p.questions.length) {
      t.questions = p.questions.map(q => ({ q: q.q, options: q.options, answer: q.answer, ...(q.passage ? { passage: q.passage } : {}) }));
      t._pool = p.questions.map((q, i) => ({ q: q.q, options: q.options, answer: q.answer, key: q.key || ('c' + i), ...(q.passage ? { passage: q.passage } : {}) }));
    }
    if (Array.isArray(p.passages)) t.passages = p.passages;
    if (p.writing) t.writing = p.writing;
    applied++;
  });
  return applied > 0;
}

function cacheLocal(rows) {
  try { localStorage.setItem(CLOUD_BANK_KEY, JSON.stringify(rows)); } catch (e) { /* 忽略容量异常 */ }
}
function readCache() {
  try { return JSON.parse(localStorage.getItem(CLOUD_BANK_KEY) || 'null'); } catch (e) { return null; }
}

async function loadCloudBank() {
  // 1) SDK 不可用：直接用本地题库（离线回退）
  if (!cloudReady()) { setCloudBadge('📴 本地题库', 'local'); return { source: 'local', rows: null }; }

  try {
    const cloud = initCloud();
    // 2) 读取云端题库
    const { data, error } = await cloud.database.from('question_bank').select('task_id, payload, sort_key').order('sort_key', { ascending: true });
    if (error) throw error;

    if (data && data.length >= TASKS.length) {
      // 云端已有完整题库：覆盖本地并更新缓存
      applyCloudRows(data);
      cacheLocal(data);
      setCloudBadge('☁️ 云端题库已同步', 'cloud');
      return { source: 'cloud', rows: data };
    }

    // 3) 云端为空/不完整：分批把本地题库灌入
    const rows = buildLocalBankRows();
    for (const batch of chunks(rows, 40)) {
      const { error: rpcErr } = await cloud.database.rpc('seed_question_bank', { p_data: batch });
      if (rpcErr) throw rpcErr;
    }
    cacheLocal(rows);
    applyCloudRows(rows);
    setCloudBadge('☁️ 已上传本地题库', 'cloud');
    return { source: 'seeded', rows };
  } catch (e) {
    // 4) 任何云端异常：优先用缓存，否则本地题库
    const cached = readCache();
    if (cached && applyCloudRows(cached)) {
      setCloudBadge('⚠️ 离线缓存题库', 'local');
      return { source: 'cache', rows: cached };
    }
    setCloudBadge('📴 本地题库', 'local');
    return { source: 'local', rows: null };
  }
}

window.CloudBank = { load: loadCloudBank };

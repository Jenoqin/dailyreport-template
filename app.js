// ============================================
// AI Intelligence Daily Brief - App Logic
// ============================================

// --- Sample Data (OpenClaw Template Format) ---
const NEWS_DATA = [
  {
    id: 1, category: 'llm', importance: 'breaking', time: '09:15',
    title: 'OpenAI 正式发布 GPT-5 Turbo：推理能力提升 40%，支持百万级上下文',
    summary: 'GPT-5 Turbo 在数学推理、代码生成和多模态理解等基准测试中全面超越前代，同时推理成本降低 60%。',
    source: 'OpenAI Blog', sourceInitial: 'O', heat: 'critical',
    content: 'OpenAI 今日正式发布 GPT-5 Turbo 模型，这是自 GPT-4 以来最大的一次升级。新模型在 MMLU、HumanEval、MATH 等主流基准测试中均取得了显著提升。推理能力提升约 40%，上下文窗口扩展至 100 万 token，推理成本相比 GPT-4o 降低 60%。',
    aiAnalysis: '此次发布标志着大模型竞争进入新阶段。百万级上下文将显著改变 RAG 架构设计，企业级应用可能转向"长上下文优先"策略。',
    url: '#'
  },
  {
    id: 2, category: 'agent', importance: 'important', time: '10:30',
    title: 'Anthropic 推出 Claude Agent SDK，支持多智能体协作框架',
    summary: 'Claude Agent SDK 提供原生多 Agent 编排能力，支持工具调用、记忆管理和任务分解，开发者可快速构建复杂 AI 工作流。',
    source: 'Anthropic', sourceInitial: 'A', heat: 'high',
    content: 'Anthropic 发布全新 Claude Agent SDK，为开发者提供构建多智能体系统的标准化工具。SDK 支持 Agent 间消息传递、共享记忆池、工具注册与调用等核心功能。',
    aiAnalysis: 'Agent SDK 的推出将加速 AI Agent 生态的标准化进程，预计未来 6 个月内主要云厂商将跟进发布类似框架。',
    url: '#'
  },
  {
    id: 3, category: 'chip', importance: 'important', time: '11:00',
    title: 'NVIDIA 发布 Blackwell Ultra B300：AI 训练性能提升 4 倍',
    summary: '新一代 Blackwell Ultra GPU 采用 4nm 工艺，HBM4 显存达 288GB，专为万亿参数模型训练优化。',
    source: 'NVIDIA', sourceInitial: 'N', heat: 'high',
    content: 'NVIDIA CEO 黄仁勋在 GTC 2026 发布 Blackwell Ultra B300 GPU，搭载 HBM4 显存 288GB，FP8 算力达 20 PFLOPS。',
    aiAnalysis: 'B300 的发布将进一步巩固 NVIDIA 在 AI 训练芯片的统治地位，但 AMD MI450 和自研芯片的追赶值得关注。',
    url: '#'
  },
  {
    id: 4, category: 'robot', importance: 'normal', time: '11:45',
    title: 'Figure 发布第三代人形机器人 Figure 03，已进入宝马工厂实测',
    summary: 'Figure 03 具备双手精细操作能力，搭载自研 VLA 模型，可完成 200+ 种工厂装配任务。',
    source: 'Figure AI', sourceInitial: 'F', heat: 'medium',
    content: 'Figure AI 发布第三代人形机器人 Figure 03，该机器人已在宝马斯帕坦堡工厂进行为期 3 个月的实际生产环境测试。',
    aiAnalysis: '具身智能进入"工厂验证"阶段，Figure 03 的实测数据将成为行业能否规模化落地的关键参考。',
    url: '#'
  },
  {
    id: 5, category: 'invest', importance: 'important', time: '13:20',
    title: 'xAI 完成 120 亿美元 C 轮融资，估值突破 1000 亿美元',
    summary: 'Elon Musk 旗下 xAI 获红杉资本、a16z 等领投，资金将用于扩建 Memphis 超级数据中心。',
    source: 'Bloomberg', sourceInitial: 'B', heat: 'high',
    content: 'xAI 宣布完成 120 亿美元 C 轮融资，投后估值达 1000 亿美元。本轮融资由红杉资本和 a16z 联合领投。',
    aiAnalysis: 'AI 领域融资规模持续攀升，头部公司估值已进入"千亿美元俱乐部"，行业集中度进一步提升。',
    url: '#'
  },
  {
    id: 6, category: 'policy', importance: 'normal', time: '14:00',
    title: '欧盟 AI 法案正式生效：高风险 AI 系统需通过合规评估',
    summary: '《人工智能法案》全面实施，要求高风险 AI 系统进行透明度披露、偏见审计和人工监督。',
    source: 'EU Commission', sourceInitial: 'E', heat: 'medium',
    content: '欧盟《人工智能法案》(AI Act) 正式全面生效，成为全球首个综合性 AI 监管法律框架。',
    aiAnalysis: '欧盟 AI 法案将成为全球 AI 监管的参照标准，中国和美国的监管政策预计将在部分领域趋同。',
    url: '#'
  },
  {
    id: 7, category: 'llm', importance: 'normal', time: '14:30',
    title: 'Meta 开源 Llama 4 Scout：首个原生多模态开源大模型',
    summary: 'Llama 4 Scout 支持文本、图像、音频、视频四模态统一理解，在开源模型中性能排名第一。',
    source: 'Meta AI', sourceInitial: 'M', heat: 'medium',
    content: 'Meta 正式开源 Llama 4 Scout 模型，这是首个原生支持四种模态的开源大模型。',
    aiAnalysis: '开源多模态大模型将显著降低企业接入门槛，预计将催生大量垂直领域应用。',
    url: '#'
  },
  {
    id: 8, category: 'app', importance: 'normal', time: '15:15',
    title: 'Cursor 推出企业版：支持私有部署和代码库全量索引',
    summary: 'AI 编程工具 Cursor 发布企业版，支持本地部署、团队协作和完整代码库上下文理解。',
    source: 'TechCrunch', sourceInitial: 'T', heat: 'medium',
    content: 'Anysphere 旗下 AI 编程工具 Cursor 推出企业版，面向大型开发团队提供私有化部署方案。',
    aiAnalysis: 'AI 编程工具从个人开发者向企业市场渗透，将重塑软件工程组织架构和开发流程。',
    url: '#'
  },
  {
    id: 9, category: 'agent', importance: 'normal', time: '15:45',
    title: 'Google 发布 Project Mariner 2.0：AI Agent 可自主完成跨应用任务',
    summary: 'Mariner 2.0 支持跨浏览器、邮件、日历等多应用的自主任务执行，任务完成率达 87%。',
    source: 'Google', sourceInitial: 'G', heat: 'medium',
    content: 'Google 在 I/O 2026 大会上发布 Project Mariner 2.0，这是一款基于 Gemini 2.5 的通用 AI Agent。',
    aiAnalysis: 'Google 在 AI Agent 赛道的发力值得关注，操作系统级别的 Agent 集成将成为下一个竞争焦点。',
    url: '#'
  },
  {
    id: 10, category: 'chip', importance: 'normal', time: '16:00',
    title: '华为昇腾 920 发布：国产 AI 芯片性能首次逼近国际一线',
    summary: '昇腾 920 采用先进封装技术，INT8 算力达 800 TOPS，生态适配率提升至 85%。',
    source: '华为', sourceInitial: '华', heat: 'medium',
    content: '华为正式发布新一代 AI 训练芯片昇腾 920，INT8 推理算力达 800 TOPS。',
    aiAnalysis: '国产 AI 芯片在性能上持续追赶，但生态建设和软件栈成熟度仍是关键差距，需持续关注。',
    url: '#'
  },
  {
    id: 11, category: 'app', importance: 'normal', time: '16:30',
    title: '字节跳动推出 AI 视频生成工具"即梦 Pro"，支持 4K 长视频',
    summary: '即梦 Pro 支持生成 4K 分辨率、最长 5 分钟的连贯视频，可控性和一致性大幅提升。',
    source: '36Kr', sourceInitial: '36', heat: 'low',
    content: '字节跳动旗下 AI 视频生成工具"即梦"推出 Pro 版本，支持 4K 分辨率和最长 5 分钟的连贯视频生成。',
    aiAnalysis: 'AI 视频生成正从"短片段"向"长内容"演进，内容创作行业将面临结构性变革。',
    url: '#'
  },
  {
    id: 12, category: 'invest', importance: 'normal', time: '17:00',
    title: '月之暗面完成 10 亿美元融资，加速多模态和 Agent 研发',
    summary: '本轮融资由腾讯、阿里领投，月之暗面将加大在多模态理解和 AI Agent 方向的投入。',
    source: '晚点LatePost', sourceInitial: '晚', heat: 'low',
    content: '月之暗面（Moonshot AI）宣布完成新一轮 10 亿美元融资，估值达 65 亿美元。',
    aiAnalysis: '国内 AI 大模型创业公司融资规模持续增长，但商业化能力将成为下一阶段的核心考验。',
    url: '#'
  }
];

// --- Category Config ---
const CATEGORY_CONFIG = {
  llm: { label: '大模型', icon: '🧠' },
  agent: { label: 'AI Agent', icon: '🤖' },
  chip: { label: '芯片算力', icon: '⚡' },
  robot: { label: '具身智能', icon: '🦾' },
  invest: { label: '投融资', icon: '💰' },
  policy: { label: '政策监管', icon: '📋' },
  app: { label: '应用落地', icon: '📱' }
};

// --- DOM References ---
const feedEl = document.getElementById('news-feed');
const modalOverlay = document.getElementById('modal-overlay');
const modalBody = document.getElementById('modal-body');
const modalClose = document.getElementById('modal-close');
const categoryChips = document.querySelectorAll('.category-chip');

// --- Set Date ---
function setDate() {
  const now = new Date();
  const months = ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'];
  document.getElementById('date-day').textContent = now.getDate();
  document.getElementById('date-month').textContent = months[now.getMonth()];
  document.getElementById('footer-date').textContent =
    `${now.getFullYear()}年${now.getMonth()+1}月${now.getDate()}日 · 日报`;
}
setDate();

// --- Render News Feed ---
function renderFeed(category = 'all') {
  const filtered = category === 'all'
    ? NEWS_DATA
    : NEWS_DATA.filter(n => n.category === category);

  document.getElementById('total-count').textContent = filtered.length;
  document.getElementById('important-count').textContent =
    filtered.filter(n => n.importance !== 'normal').length;

  feedEl.innerHTML = '';

  // Time sections
  const morning = filtered.filter(n => parseInt(n.time) < 12);
  const afternoon = filtered.filter(n => parseInt(n.time) >= 12);

  if (morning.length) {
    feedEl.appendChild(createTimeSection('上午'));
    morning.forEach(n => feedEl.appendChild(createNewsCell(n)));
  }
  if (afternoon.length) {
    feedEl.appendChild(createTimeSection('下午'));
    afternoon.forEach(n => feedEl.appendChild(createNewsCell(n)));
  }
}

function createTimeSection(label) {
  const div = document.createElement('div');
  div.className = 'time-section';
  div.innerHTML = `
    <span class="time-section-label">${label}</span>
    <div class="time-section-line"></div>
  `;
  return div;
}

function createNewsCell(item) {
  const cell = document.createElement('article');
  const impClass = item.importance === 'breaking' ? ' news-cell--breaking' :
                   item.importance === 'important' ? ' news-cell--important' : '';
  cell.className = `news-cell${impClass}`;
  cell.setAttribute('data-id', item.id);

  const impTag = item.importance === 'breaking'
    ? '<span class="cell-tag cell-tag--breaking">⚡ 突发</span>'
    : item.importance === 'important'
    ? '<span class="cell-tag cell-tag--important">🔥 重要</span>'
    : '';

  cell.innerHTML = `
    <div class="cell-header">
      <div class="cell-tags">
        <span class="cell-tag cell-tag--${item.category}">
          ${CATEGORY_CONFIG[item.category].icon} ${CATEGORY_CONFIG[item.category].label}
        </span>
        ${impTag}
      </div>
      <span class="cell-time">${item.time}</span>
    </div>
    <h2 class="cell-title">${item.title}</h2>
    <p class="cell-summary">${item.summary}</p>
    <div class="cell-footer">
      <div class="cell-source">
        <div class="source-avatar">${item.sourceInitial}</div>
        <span class="source-name">${item.source}</span>
      </div>
      <div class="ai-analysis-badge">
        <svg viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.5"/><path d="M8 5v3l2 1.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
        AI 解读
      </div>
    </div>
    <div class="cell-heat">
      <div class="cell-heat-bar cell-heat-bar--${item.heat}"></div>
    </div>
  `;

  cell.addEventListener('click', () => openModal(item));
  return cell;
}

// --- Modal ---
function openModal(item) {
  const cat = CATEGORY_CONFIG[item.category];
  modalBody.innerHTML = `
    <span class="modal-category-tag cell-tag cell-tag--${item.category}">
      ${cat.icon} ${cat.label}
    </span>
    <h2 class="modal-title">${item.title}</h2>
    <div class="modal-meta">
      <span class="modal-meta-item">🕐 ${item.time}</span>
      <span class="modal-meta-item">📰 ${item.source}</span>
    </div>
    <div class="modal-content">
      <p>${item.content}</p>
    </div>
    <div class="modal-ai-section">
      <div class="modal-ai-title">
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.5"/>
          <path d="M6 8h4M8 6v4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
        AI 深度分析
      </div>
      <p class="modal-ai-text">${item.aiAnalysis}</p>
    </div>
    <a href="${item.url}" class="modal-source-link" target="_blank" rel="noopener">
      <svg viewBox="0 0 16 16" fill="none">
        <path d="M6 3H4a1 1 0 00-1 1v8a1 1 0 001 1h8a1 1 0 001-1v-2M9 3h4v4M14 2L7 9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      查看原文来源
    </a>
  `;
  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});

// --- Category Filtering ---
categoryChips.forEach(chip => {
  chip.addEventListener('click', () => {
    categoryChips.forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    renderFeed(chip.dataset.category);
  });
});

// --- Init ---
renderFeed();

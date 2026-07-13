const NOTE_FILE = "./电力市场概述-学习笔记.md";

const quizBank = [
  {
    module: "1",
    type: "single",
    question: "电力作为特殊商品，最核心的运行特征是什么？",
    options: ["生产与消费需要实时平衡", "可以低成本长期大规模存储", "输送完全不受网络约束", "用户短期需求弹性很强"],
    answer: 0,
    explain: "笔记强调电力不易大规模存储，生产与消费需要实时平衡，并受电网约束。"
  },
  {
    module: "1",
    type: "single",
    question: "中长期市场在电力市场体系中的主要作用更接近哪一项？",
    options: ["提前锁量锁价、规避现货波动", "只负责实时安全校核", "替代辅助服务市场", "只交易输电权"],
    answer: 0,
    explain: "中长期市场发挥稳定收益、规避风险和保障供应的压舱石作用。"
  },
  {
    module: "1",
    type: "single",
    question: "辅助服务市场主要解决的问题是？",
    options: ["电网如何安全、稳定、可靠运行", "用户零售合同怎么签", "容量电费如何分摊", "年度双边协商如何成交"],
    answer: 0,
    explain: "辅助服务以调频、备用、调峰等服务为标的，核心是保障电网安全稳定运行。"
  },
  {
    module: "2",
    type: "single",
    question: "对火电厂来说，中长期合约通常意味着什么？",
    options: ["提前卖出未来某时段电量，形成售电合同仓位", "承诺物理上必须按合同曲线发电", "只参与绿证交易", "把发电资产出售给售电公司"],
    answer: 0,
    explain: "中长期合约主要是结算和风险管理工具，不应简单理解为物理发电计划。"
  },
  {
    module: "2",
    type: "single",
    question: "集中竞价中，买卖报价曲线有交叉时通常如何形成价格？",
    options: ["交叉点价格为边际出清价", "全部按最高买方报价成交", "全部按最低卖方报价成交", "不成交"],
    answer: 0,
    explain: "笔记中的集中竞价规则写明：有交叉时，交叉点价格为边际出清价。"
  },
  {
    module: "2",
    type: "single",
    question: "滚动撮合的基本原则是？",
    options: ["价格优先、时间优先", "容量优先、区域优先", "新能源优先、合同优先", "随机匹配"],
    answer: 0,
    explain: "滚动撮合按价格优先、时间优先连续撮合。"
  },
  {
    module: "2",
    type: "single",
    question: "合约均价正确计算方式是？",
    options: ["Σ(时段合同电量×合同价格)/Σ时段合同电量", "各合同价格直接算术平均", "最高价和最低价平均", "现货均价减容量电价"],
    answer: 0,
    explain: "分时段合约均价必须按电量加权计算。"
  },
  {
    module: "2",
    type: "single",
    question: "预计现货低价时，笔记中的合约仓位策略倾向于？",
    options: ["较高合约仓位和较高合约价提供保护", "尽量完全不签中长期合同", "只做实时市场", "只买输电权"],
    answer: 0,
    explain: "低现货价格预期下，提高中长期合约覆盖有助于锁住合同收益。"
  },
  {
    module: "3",
    type: "single",
    question: "湖北电力现货市场常见理解包括哪两类市场？",
    options: ["日前市场和实时市场", "容量市场和绿电市场", "零售市场和煤炭市场", "年度市场和月度市场"],
    answer: 0,
    explain: "笔记明确：多数场景下现货市场可理解为日前市场 + 实时市场。"
  },
  {
    module: "3",
    type: "single",
    question: "现货市场通常以多少分钟为一个交易出清时段？",
    options: ["15 分钟", "30 分钟", "60 分钟", "1 天"],
    answer: 0,
    explain: "现货市场通常以 15 分钟为一个交易出清时段，一天 96 个时段。"
  },
  {
    module: "3",
    type: "single",
    question: "节点电价可简化理解为系统能量价格加上什么？",
    options: ["阻塞分量和网损分量", "容量电费和绿证价值", "煤价和税费", "售电服务费和代理费"],
    answer: 0,
    explain: "节点电价 ≈ 系统能量价格 + 阻塞分量 + 网损分量。"
  },
  {
    module: "3",
    type: "single",
    question: "当线路阻塞导致便宜电送不进受端区域时，受端区域可能出现什么情况？",
    options: ["调用本地高价机组，节点电价抬升", "所有节点价格完全相同", "实时市场自动取消", "中长期合同失效"],
    answer: 0,
    explain: "阻塞使不同位置的边际供电成本不同，从而拉开节点电价。"
  },
  {
    module: "3",
    type: "single",
    question: "日前市场采用的两个核心优化模型是？",
    options: ["SCUC 和 SCED", "AGC 和 AVC", "M+2 和 T+1", "PPA 和 CFD"],
    answer: 0,
    explain: "日前市场采用安全约束机组组合 SCUC 和安全约束经济调度 SCED。"
  },
  {
    module: "3",
    type: "single",
    question: "现阶段，日前出清结果在笔记中被描述为？",
    options: ["不作为财务结算依据，主要作为运行计划基础", "直接作为全部电能量结算依据", "只用于绿电交易", "只用于容量市场"],
    answer: 0,
    explain: "笔记写明日前结果主要披露并作为运行计划基础，现阶段不作为财务结算依据。"
  },
  {
    module: "3",
    type: "single",
    question: "实时市场通常基于哪个模型滚动修正发用电计划？",
    options: ["SCED", "SCUC", "双边协商", "合同转让"],
    answer: 0,
    explain: "实时现货市场在实时开机组合基础上采用 SCED。"
  },
  {
    module: "3",
    type: "single",
    question: "实时市场滚动计算的时间描述正确的是？",
    options: ["提前 15 分钟滚动计算未来 3 小时结果", "提前一年计算月度结果", "运行后一天统一计算", "只在月末计算"],
    answer: 0,
    explain: "笔记中实时交易周期为 15 分钟，并提前 15 分钟滚动计算未来 3 小时。"
  },
  {
    module: "4",
    type: "single",
    question: "发电侧现货电能量通常以什么作为结算价格？",
    options: ["机组所在节点的实时节点电价", "年度双边协商最高价", "容量电价", "零售套餐价"],
    answer: 0,
    explain: "发电侧现货电能量通常以机组所在节点的实时节点电价结算。"
  },
  {
    module: "4",
    type: "single",
    question: "每小时实时节点电价可如何由 15 分钟价格得到？",
    options: ["该小时内 4 个 15 分钟价格算术平均", "取最高一个价格", "取最低一个价格", "乘以容量系数"],
    answer: 0,
    explain: "笔记明确：每小时实时节点电价可由该小时 4 个 15 分钟实时节点电价算术平均得到。"
  },
  {
    module: "4",
    type: "single",
    question: "笔记中百万千瓦机组按 165 元/kW·年计算，年容量电费为？",
    options: ["1.65 亿元", "165 万元", "1375 亿元", "1.65 万元"],
    answer: 0,
    explain: "1,000,000 kW × 165 元/kW·年 = 1.65 亿元。"
  },
  {
    module: "4",
    type: "single",
    question: "实时综合电价的直观计算口径更接近哪一项？",
    options: ["按发电企业上网电量和节点电价加权平均", "所有节点电价简单相加", "容量电价除以用电量", "绿电溢价和煤价平均"],
    answer: 0,
    explain: "实时综合电价可按发电企业上网电量及其节点电价加权平均计算。"
  },
  {
    module: "5",
    type: "single",
    question: "火电竞价空间的公式中不包括哪一项？",
    options: ["售电公司办公费用", "短期系统负荷预测", "省间联络线送受电预计划", "新能源发电预测"],
    answer: 0,
    explain: "火电竞价空间 = 负荷预测 - 省间联络线 - 非市场机组 - 新能源。"
  },
  {
    module: "5",
    type: "single",
    question: "竞价空间大时，火电通常面临什么市场含义？",
    options: ["中标概率和价格支撑可能更强", "一定无法中标", "节点电价必为零", "只参与辅助服务"],
    answer: 0,
    explain: "笔记指出竞价空间大时，火电中标概率和价格支撑可能更强。"
  },
  {
    module: "5",
    type: "single",
    question: "控制超额获利回收的常见操作不包括？",
    options: ["完全忽略分时段合约仓位", "连续运营交易", "滚动撮合", "合同转让"],
    answer: 0,
    explain: "控制风险需要通过交易调整合同电量、实际发电量和现货暴露的匹配。"
  },
  {
    module: "6",
    type: "single",
    question: "后期应对思路中，运营能力强调联动观察哪些市场？",
    options: ["电力、煤炭、热力、副产品市场", "只看零售套餐", "只看容量市场", "只看银行利率"],
    answer: 0,
    explain: "笔记提出要把电力市场、煤炭市场、热力市场、副产品市场联动起来看。"
  },
  {
    module: "6",
    type: "single",
    question: "风险管控能力建设更应包含哪一组能力？",
    options: ["边际成本测算、竞价空间预测、报价评估、复盘模型", "只保存交易截图", "只关注年度计划", "只做行政审批"],
    answer: 0,
    explain: "这是笔记在后期应对思路中列出的核心风控建设方向。"
  },
  {
    module: "7",
    type: "single",
    question: "中长期曲线和实际发电曲线的关系应如何理解？",
    options: ["中长期曲线是结算和风险管理工具，不等于物理执行曲线", "两者必须完全相同", "中长期曲线只用于容量市场", "实际发电曲线由售电公司决定"],
    answer: 0,
    explain: "实际发电曲线由现货出清和调度运行决定。"
  },
  {
    module: "7",
    type: "single",
    question: "参与出清和参与定价的关系正确的是？",
    options: ["部分机组可参与出清但不参与定价", "只要参与出清就一定参与定价", "必开机组一定决定价格", "自备电厂不能被调度"],
    answer: 0,
    explain: "笔记列出必开、必停、试验调试、自备电厂等可能参与出清但不参与定价的类型。"
  },
  {
    module: "7",
    type: "single",
    question: "现货量和偏差量最容易混淆的原因是？",
    options: ["不同条款中的口径可能不同，需确认定义", "两者永远完全相等", "偏差量只在容量市场出现", "现货量只能指绿电量"],
    answer: 0,
    explain: "笔记提醒：现货量有时指实际上网电量，有时指与中长期曲线的偏差电量。"
  }
];

const flashcards = [
  ["装机容量", "机组额定发电能力，不等于实际发电量。"],
  ["统调机组", "纳入调度机构统一调度的机组。"],
  ["中长期持仓", "当前持有的中长期合同电量或合同责任。"],
  ["现货暴露", "实际发电量中未被中长期合约覆盖的部分。"],
  ["合约均价", "某时段合同金额除以合同电量的加权平均价。"],
  ["节点电价", "某节点边际供电成本，受阻塞和网损影响。"],
  ["阻塞", "输电线路或断面限额导致便宜电无法自由送达。"],
  ["竞价空间", "扣除省间、非市场机组、新能源后留给火电竞争的负荷空间。"],
  ["超额获利回收", "规则对某些现货高收益或合同偏差收益进行回收的机制。"],
  ["单偏差结算", "日前结果不做财务结算，偏差电量按实时市场价格结算。"],
  ["SCUC", "安全约束机组组合，用于确定开机组合。"],
  ["SCED", "安全约束经济调度，用于优化出力和实时滚动修正。"]
];

const state = {
  modules: [],
  activeModule: "1",
  activeView: "notes",
  currentQuiz: [],
  quizIndex: 0,
  answered: false,
  session: { right: 0, total: 0 },
  search: ""
};

const saved = JSON.parse(localStorage.getItem("powerStudyProgress") || "{}");
saved.doneModules ||= {};
saved.correct ||= {};
saved.wrong ||= {};
saved.streak ||= 0;

const el = (id) => document.getElementById(id);

function saveProgress() {
  localStorage.setItem("powerStudyProgress", JSON.stringify(saved));
}

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function inlineFormat(text) {
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
}

function markdownToHtml(markdown) {
  const lines = markdown.split(/\r?\n/);
  let html = "";
  let inCode = false;
  let code = [];
  let codeIndent = "";
  let inList = false;
  let inTable = false;

  const closeList = () => {
    if (inList) {
      html += "</ul>";
      inList = false;
    }
  };

  const closeTable = () => {
    if (inTable) {
      html += "</tbody></table>";
      inTable = false;
    }
  };

  lines.forEach((rawLine, index) => {
    const line = rawLine.trimEnd();

    const fence = rawLine.match(/^(\s*)```/);
    if (fence) {
      if (inCode) {
        html += `<pre><code>${escapeHtml(code.join("\n"))}</code></pre>`;
        code = [];
        codeIndent = "";
        inCode = false;
      } else {
        closeList();
        closeTable();
        codeIndent = fence[1];
        inCode = true;
      }
      return;
    }

    if (inCode) {
      const codeLine = codeIndent && rawLine.startsWith(codeIndent) ? rawLine.slice(codeIndent.length) : rawLine;
      code.push(codeLine);
      return;
    }

    if (!line.trim()) {
      closeList();
      closeTable();
      return;
    }

    if (/^\|.+\|$/.test(line)) {
      closeList();
      const cells = line.split("|").slice(1, -1).map((cell) => inlineFormat(cell.trim()));
      const next = lines[index + 1] || "";
      const isSeparator = /^\|\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?$/.test(line);
      if (isSeparator) return;
      if (!inTable) {
        const nextIsSeparator = /^\|\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?$/.test(next);
        html += "<table>";
        html += nextIsSeparator ? "<thead><tr>" : "<tbody><tr>";
        html += cells.map((cell) => `<th>${cell}</th>`).join("");
        html += nextIsSeparator ? "</tr></thead><tbody>" : "</tr>";
        inTable = true;
      } else {
        html += "<tr>" + cells.map((cell) => `<td>${cell}</td>`).join("") + "</tr>";
      }
      return;
    }

    closeTable();

    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      closeList();
      const level = heading[1].length;
      html += `<h${level}>${inlineFormat(heading[2])}</h${level}>`;
      return;
    }

    const bullet = line.match(/^\s*[-*]\s+(.+)$/);
    if (bullet) {
      if (!inList) {
        html += "<ul>";
        inList = true;
      }
      html += `<li>${inlineFormat(bullet[1])}</li>`;
      return;
    }

    const ordered = line.match(/^\s*\d+\.\s+(.+)$/);
    if (ordered) {
      if (!inList) {
        html += "<ul>";
        inList = true;
      }
      html += `<li>${inlineFormat(ordered[1])}</li>`;
      return;
    }

    if (line.startsWith(">")) {
      closeList();
      html += `<blockquote>${inlineFormat(line.replace(/^>\s?/, ""))}</blockquote>`;
      return;
    }

    closeList();
    html += `<p>${inlineFormat(line)}</p>`;
  });

  closeList();
  closeTable();
  return html;
}

function parseModules(markdown) {
  const title = markdown.match(/^#\s+(.+)$/m)?.[1] || "学习笔记";
  const chunks = markdown.split(/\n(?=##\s+\d+\.?\s*)/);
  return chunks
    .filter((chunk) => /^##\s+\d+/.test(chunk.trim()))
    .map((chunk, index) => {
      const heading = chunk.match(/^##\s+(.+)$/m)?.[1].trim() || `模块 ${index + 1}`;
      const id = heading.match(/^(\d+)/)?.[1] || String(index + 1);
      return {
        id,
        title: heading,
        subtitle: title,
        markdown: chunk.trim()
      };
    });
}

function highlight(html, query) {
  if (!query.trim()) return html;
  const safe = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return html.replace(new RegExp(`(${safe})`, "gi"), "<mark>$1</mark>");
}

function renderNav() {
  const nav = el("moduleNav");
  nav.innerHTML = "";
  state.modules.forEach((module) => {
    const count = quizBank.filter((q) => q.module === module.id).length;
    const button = document.createElement("button");
    button.className = `module-button ${module.id === state.activeModule ? "active" : ""}`;
    button.innerHTML = `<span>${module.title}</span><small>${count} 道题 · ${saved.doneModules[module.id] ? "已读" : "未读"}</small>`;
    button.addEventListener("click", () => {
      state.activeModule = module.id;
      saved.doneModules[module.id] = true;
      saveProgress();
      render();
    });
    nav.appendChild(button);
  });
}

function renderNotes() {
  const module = state.modules.find((item) => item.id === state.activeModule) || state.modules[0];
  if (!module) {
    el("noteContent").innerHTML = `<div class="empty-state">未读取到 Markdown 笔记。请确认 ${NOTE_FILE} 与网站文件在同一目录。</div>`;
    return;
  }
  const html = markdownToHtml(module.markdown);
  el("noteContent").innerHTML = highlight(html, state.search);
}

function pickQuiz() {
  const mode = el("quizMode").value;
  if (mode === "all") return [...quizBank];
  if (mode === "wrong") return quizBank.filter((q) => saved.wrong[q.question]);
  return quizBank.filter((q) => q.module === state.activeModule);
}

function startQuiz() {
  state.currentQuiz = pickQuiz();
  state.quizIndex = 0;
  state.answered = false;
  state.session = { right: 0, total: 0 };
  renderQuiz();
}

function renderQuiz() {
  const card = el("quizCard");
  const module = state.modules.find((item) => item.id === state.activeModule);
  el("quizMeta").textContent = `${module?.title || "全部模块"} · 第 ${Math.min(state.quizIndex + 1, state.currentQuiz.length || 1)} / ${state.currentQuiz.length || 0} 题`;

  if (!state.currentQuiz.length) {
    card.innerHTML = `<div class="empty-state">当前范围还没有题目。可以切换到“全部题目”，或先答错几题后再用错题复练。</div>`;
    renderQuizStats();
    return;
  }

  const q = state.currentQuiz[state.quizIndex];
  const optionHtml = q.options
    .map((option, index) => `<button class="option-button" data-option="${index}">${String.fromCharCode(65 + index)}. ${option}</button>`)
    .join("");
  card.innerHTML = `
    <div class="quiz-question">${q.question}</div>
    <div class="options">${optionHtml}</div>
    <div id="explainBox"></div>
    <div class="quiz-actions">
      <button class="primary-button" id="nextQuestion">下一题</button>
      <button class="secondary-button" id="markKnown">标记掌握</button>
    </div>
  `;
  card.querySelectorAll(".option-button").forEach((button) => {
    button.addEventListener("click", () => answerQuestion(Number(button.dataset.option)));
  });
  el("nextQuestion").addEventListener("click", nextQuestion);
  el("markKnown").addEventListener("click", () => {
    saved.correct[q.question] = true;
    delete saved.wrong[q.question];
    saveProgress();
    updateProgress();
    nextQuestion();
  });
  renderQuizStats();
}

function answerQuestion(choice) {
  if (state.answered) return;
  state.answered = true;
  const q = state.currentQuiz[state.quizIndex];
  const isRight = choice === q.answer;
  state.session.total += 1;
  if (isRight) {
    state.session.right += 1;
    saved.correct[q.question] = true;
    delete saved.wrong[q.question];
    saved.streak += 1;
  } else {
    saved.wrong[q.question] = true;
    saved.streak = 0;
  }
  saveProgress();

  document.querySelectorAll(".option-button").forEach((button) => {
    const option = Number(button.dataset.option);
    if (option === q.answer) button.classList.add("correct");
    if (option === choice && !isRight) button.classList.add("wrong");
  });
  el("explainBox").innerHTML = `<div class="explain"><strong>${isRight ? "回答正确" : "再看一眼"}</strong><br>${q.explain}</div>`;
  renderQuizStats();
  updateProgress();
}

function nextQuestion() {
  if (!state.currentQuiz.length) return;
  state.quizIndex = (state.quizIndex + 1) % state.currentQuiz.length;
  state.answered = false;
  renderQuiz();
}

function renderQuizStats() {
  el("quizStats").innerHTML = `
    <div><span>本轮正确</span><strong>${state.session.right}</strong></div>
    <div><span>本轮作答</span><strong>${state.session.total}</strong></div>
    <div><span>错题数量</span><strong>${Object.keys(saved.wrong).length}</strong></div>
    <div><span>连续答对</span><strong>${saved.streak}</strong></div>
  `;
}

function renderCards() {
  const grid = el("flashcardGrid");
  grid.innerHTML = "";
  flashcards.forEach(([front, back]) => {
    const button = document.createElement("button");
    button.className = "flashcard";
    button.innerHTML = `<strong class="front">${front}</strong><span class="front">点击查看解释</span><span class="back"><strong>${front}</strong>${back}</span>`;
    button.addEventListener("click", () => button.classList.toggle("flipped"));
    grid.appendChild(button);
  });
}

function updateProgress() {
  const done = Object.keys(saved.doneModules).length;
  const correct = Object.keys(saved.correct).length;
  const progress = Math.round(((done / Math.max(state.modules.length, 1)) * 45 + (correct / quizBank.length) * 55));
  el("progressText").textContent = `学习进度 ${progress}%`;
  el("progressBar").style.width = `${progress}%`;
  el("moduleCount").textContent = state.modules.length;
  el("questionCount").textContent = quizBank.length;
  el("masteredCount").textContent = correct;
  el("streakCount").textContent = saved.streak;
}

function switchView(view) {
  state.activeView = view;
  document.querySelectorAll(".tab").forEach((tab) => tab.classList.toggle("active", tab.dataset.view === view));
  document.querySelectorAll(".view").forEach((section) => section.classList.remove("active"));
  el(`${view}View`).classList.add("active");
  if (view === "quiz") startQuiz();
}

function render() {
  renderNav();
  renderNotes();
  renderCards();
  updateProgress();
  if (state.activeView === "quiz") startQuiz();
}

function parseNumberList(value) {
  return String(value)
    .split(/[，,\s]+/)
    .map(Number)
    .filter((item) => Number.isFinite(item));
}

function initTools() {
  el("calcAvg").addEventListener("click", () => {
    const qty = parseNumberList(el("avgQty").value);
    const prices = parseNumberList(el("avgPrice").value);
    const amount = qty.reduce((sum, item, index) => sum + item * (prices[index] || 0), 0);
    const totalQty = qty.reduce((sum, item) => sum + item, 0);
    el("avgResult").textContent = totalQty ? `合约均价：${(amount / totalQty).toFixed(2)} 元/MWh` : "请输入有效电量。";
  });

  el("calcCap").addEventListener("click", () => {
    const kw = Number(el("capKw").value);
    const price = Number(el("capPrice").value);
    const yearly = kw * price;
    el("capResult").textContent = `年容量电费：${(yearly / 100000000).toFixed(3)} 亿元；月均：${(yearly / 12 / 10000).toFixed(2)} 万元`;
  });

  el("calcSpace").addEventListener("click", () => {
    const space = Number(el("loadMw").value) - Number(el("tieMw").value) - Number(el("nonMarketMw").value) - Number(el("renewMw").value);
    el("spaceResult").textContent = `火电竞价空间：${space.toLocaleString("zh-CN")} MW`;
  });
}

async function init() {
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => switchView(tab.dataset.view));
  });
  el("quizMode").addEventListener("change", startQuiz);
  el("resetQuiz").addEventListener("click", startQuiz);
  el("shuffleCards").addEventListener("click", () => {
    flashcards.sort(() => Math.random() - 0.5);
    renderCards();
  });
  el("searchInput").addEventListener("input", (event) => {
    state.search = event.target.value.trim();
    renderNotes();
  });
  initTools();

  try {
    const response = await fetch(NOTE_FILE);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const markdown = await response.text();
    state.modules = parseModules(markdown);
    state.activeModule = state.modules[0]?.id || "1";
    saved.doneModules[state.activeModule] = true;
    saveProgress();
  } catch (error) {
    state.modules = [];
    console.error(error);
  }
  render();
}

init();

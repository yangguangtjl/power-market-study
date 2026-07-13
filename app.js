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

const drillItems = [
  {
    module: "1",
    term: "电力特殊商品属性",
    definition: "电能不易大规模存储，生产和消费需要实时平衡，并受电网约束",
    trap: "把电力理解成可以像煤炭一样低成本长期堆存的普通库存商品",
    focus: "负荷、新能源出力、机组状态和网络约束的实时匹配",
    features: ["实时平衡", "短期需求弹性较弱", "输送受电网约束"],
    notFeature: "运输和存储几乎不受物理约束"
  },
  {
    module: "1",
    term: "电力市场建设目的",
    definition: "通过市场化机制优化资源配置、降低系统发电成本并保障安全稳定供应",
    trap: "只追求单个电厂短期利润最大化，忽略系统安全和资源配置",
    focus: "系统总成本、清洁能源消纳和火电基础支撑之间的平衡",
    features: ["资源优化配置", "降低系统发电成本", "保障安全稳定运行"],
    notFeature: "取消调度机构对安全约束的管理"
  },
  {
    module: "1",
    term: "容量市场",
    definition: "对机组可用容量或核定容量给予补偿，激励保持顶峰发电能力",
    trap: "把容量电费误认为按实际上网电量支付的电能量电费",
    focus: "可用容量、顶峰能力和无法履约时的扣减考核",
    features: ["回收固定成本", "保障高峰供电能力", "强调可用状态"],
    notFeature: "只按实时节点电价结算每一度电"
  },
  {
    module: "1",
    term: "电能量市场",
    definition: "以电能量为交易标的，解决发多少、用多少、以什么价格成交的问题",
    trap: "把电能量市场当成只交易机组容量资格的市场",
    focus: "电量、时段价格以及发用电资源配置",
    features: ["中长期交易", "现货交易", "形成电能量价格信号"],
    notFeature: "主要补偿机组固定投资成本而不关心电量"
  },
  {
    module: "1",
    term: "辅助服务市场",
    definition: "以调频、备用、调峰等服务为标的，保障电网安全稳定运行",
    trap: "把辅助服务理解成售电公司给用户提供的客服套餐",
    focus: "调节能力、响应速度、备用和系统稳定需求",
    features: ["调频", "备用", "调峰"],
    notFeature: "只用于确定零售用户月度套餐价格"
  },
  {
    module: "1",
    term: "输电权市场",
    definition: "围绕输电通道或断面能力管理阻塞价差风险",
    trap: "把输电权理解成发电企业获得永久线路所有权",
    focus: "合同电量送受路径、断面约束和节点价差风险",
    features: ["锁定输电能力", "对冲阻塞价差", "服务电能量市场"],
    notFeature: "决定机组是否具备 AGC 功能"
  },
  {
    module: "2",
    term: "中长期市场",
    definition: "在现货运行前提前确定大部分电量和价格，用于锁量锁价和风险对冲",
    trap: "把中长期合同曲线当成调度必须逐点执行的物理发电指令",
    focus: "合约电量、分时曲线、合同价格和现货暴露",
    features: ["稳定收益", "规避现货波动", "提供结算依据"],
    notFeature: "实时滚动计算未来 3 小时出清结果"
  },
  {
    module: "2",
    term: "双边协商交易",
    definition: "买卖双方直接协商电量、电价、曲线和相关条件",
    trap: "认为双边协商必须由所有市场主体同时统一竞价出清",
    focus: "交易对手、合同周期、分时曲线和价格条款",
    features: ["直接谈判", "适合锁定底仓", "可约定曲线"],
    notFeature: "按平台连续订单自动高低匹配"
  },
  {
    module: "2",
    term: "集中竞价",
    definition: "多个买卖方集中申报并统一出清，重点关注边际出清价",
    trap: "认为所有成交电量都按各自申报价分别结算，不形成统一出清价",
    focus: "买卖报价曲线是否交叉以及边际价格位置",
    features: ["集中申报", "统一出清", "边际定价"],
    notFeature: "买卖双方私下逐笔谈判后直接签约"
  },
  {
    module: "2",
    term: "滚动撮合",
    definition: "按价格优先、时间优先连续撮合买卖订单",
    trap: "忽略时间优先原则，只看申报主体规模大小",
    focus: "买方高价优先、卖方低价优先以及申报时间顺序",
    features: ["连续运营", "价格优先", "时间优先"],
    notFeature: "只在年度双边协商前一次性完成"
  },
  {
    module: "2",
    term: "挂牌交易",
    definition: "一方挂出电量、价格和时段条件，另一方接受后摘牌成交",
    trap: "把挂牌交易等同于系统自动优化的 SCED 出清",
    focus: "挂牌条件、摘牌时点和合同条款是否匹配",
    features: ["挂出量价", "接受即成交", "适合明确条件"],
    notFeature: "根据节点边际成本每 15 分钟自动定价"
  },
  {
    module: "2",
    term: "合同转让",
    definition: "将已有中长期合约仓位转给其他主体，用于调整风险暴露",
    trap: "把合同转让误解为出售发电机组资产",
    focus: "转让电量、价格、时段和剩余合约责任",
    features: ["调仓", "控制偏差风险", "改变合约覆盖"],
    notFeature: "改变机组物理装机容量"
  },
  {
    module: "2",
    term: "合约均价",
    definition: "按电量加权计算合同金额与合同电量的比值",
    trap: "直接把各笔合同价格做简单算术平均",
    focus: "每个时段的合同电量权重和合同价格",
    features: ["电量加权", "反映仓位成本", "用于结算分析"],
    notFeature: "只取最高合同价格作为均价"
  },
  {
    module: "2",
    term: "高电价低合约策略",
    definition: "预计现货高价时减少低价合约锁定，保留部分现货收益空间",
    trap: "在高价预期下把所有电量都锁在低价中长期合同里",
    focus: "现货价格预期、超额获利回收和偏差风险",
    features: ["保留现货收益", "降低低价锁定比例", "需要风控配合"],
    notFeature: "完全不考虑现货价格波动"
  },
  {
    module: "2",
    term: "低电价高合约策略",
    definition: "预计现货低价时提高中长期合约覆盖，锁住合同收益",
    trap: "低价预期下主动扩大未覆盖现货暴露",
    focus: "合同覆盖率、合约均价和现货低价风险",
    features: ["锁住收益", "提高合约仓位", "降低低价暴露"],
    notFeature: "完全依赖实时市场赚取高价差"
  },
  {
    module: "2",
    term: "绿电交易",
    definition: "交易新能源电量及其绿色环境价值，通常包含绿色属性溢价",
    trap: "把绿电交易仅理解成普通煤电电量的低价促销",
    focus: "新能源电量、绿色属性和绿色溢价",
    features: ["以新能源为主", "包含绿色价值", "可集中竞价"],
    notFeature: "只交易燃煤机组深度调峰容量"
  },
  {
    module: "3",
    term: "现货市场",
    definition: "在日前及更短时间内按实时供需和安全约束发现边际价格",
    trap: "把现货市场当成年度固定电价合同的签订平台",
    focus: "负荷预测、新能源预测、机组约束和电网安全约束",
    features: ["日前市场", "实时市场", "节点电价"],
    notFeature: "提前多年锁定所有电量价格"
  },
  {
    module: "3",
    term: "日前市场",
    definition: "运行日前一日组织，形成次日开机组合、出力曲线和日前节点电价",
    trap: "把日前市场结果直接当作现阶段全部财务结算依据",
    focus: "日前申报、SCUC/SCED、次日运行计划",
    features: ["运行日前组织", "形成发电计划", "作为运行基础"],
    notFeature: "运行后月末才统一决定机组组合"
  },
  {
    module: "3",
    term: "实时市场",
    definition: "运行日内根据最新状态滚动修正计划并形成实时节点电价",
    trap: "认为实时市场只看日前预测，不再接受实际运行状态变化",
    focus: "最新负荷、新能源出力、机组状态和电网运行方式",
    features: ["滚动修正", "实时节点电价", "偏差结算信号"],
    notFeature: "只用于签订年度双边合同"
  },
  {
    module: "3",
    term: "15 分钟交易周期",
    definition: "现货市场常以 15 分钟为一个出清时段，一天共有 96 个时段",
    trap: "按一个自然月只形成一个现货出清价格",
    focus: "分时段出清、日内曲线和小时价格折算",
    features: ["96 点", "分时出清", "反映短时供需"],
    notFeature: "全年只出清一次"
  },
  {
    module: "3",
    term: "节点电价",
    definition: "某节点增加 1MWh 负荷时系统成本的边际变化",
    trap: "把所有节点电价都视为永远相同的全省统一固定价",
    focus: "系统能量价格、阻塞分量和网损分量",
    features: ["边际成本", "受阻塞影响", "受网损影响"],
    notFeature: "只由售电公司零售套餐决定"
  },
  {
    module: "3",
    term: "阻塞",
    definition: "线路或断面限额导致便宜电无法自由送达，引起节点价差",
    trap: "认为只要总发电量足够，线路约束就不会影响电价",
    focus: "送受端约束、断面限额和本地边际机组",
    features: ["形成价差", "可能抬升受端价格", "可能压低送端价格"],
    notFeature: "消除所有节点电价差异"
  },
  {
    module: "3",
    term: "SCUC",
    definition: "安全约束机组组合，用于确定满足约束的开机组合",
    trap: "把 SCUC 当成用户侧零售套餐自动推荐工具",
    focus: "机组启停状态、最小开停机时间和安全约束",
    features: ["机组组合", "安全约束", "日前优化"],
    notFeature: "只计算用户月度电费发票"
  },
  {
    module: "3",
    term: "SCED",
    definition: "安全约束经济调度，用于在安全约束下优化机组出力",
    trap: "把 SCED 误认为年度双边协商合同模板",
    focus: "机组出力、边际成本、实时滚动修正",
    features: ["经济调度", "优化出力", "可用于实时市场"],
    notFeature: "决定售电公司办公费用预算"
  },
  {
    module: "3",
    term: "市场经营主体",
    definition: "参与现货市场交易或结算的发电、储能、虚拟电厂、用户和售电公司等主体",
    trap: "认为只有公用燃煤电厂能进入现货市场，其他资源都不能参与",
    focus: "主体资格、申报方式和结算责任",
    features: ["燃煤电厂", "新能源和储能", "售电公司和用户"],
    notFeature: "只包括银行和保险机构"
  },
  {
    module: "3",
    term: "燃煤机组分段报价",
    definition: "燃煤机组按多个电力-价格段申报，反映不同出力区间成本和策略",
    trap: "把燃煤机组报价理解成只能报一个固定价格且不能分段",
    focus: "分段容量、价格单调性和相邻价差",
    features: ["多段申报", "报量报价", "影响出清排序"],
    notFeature: "只申报充放电曲线不报价"
  },
  {
    module: "3",
    term: "新能源申报",
    definition: "新能源可按预测曲线或分组申报参与，受功率预测和优先消纳影响",
    trap: "认为新能源出力完全稳定，不需要日前或日内预测",
    focus: "功率预测、出力上限和消纳规则",
    features: ["受预测影响", "可分组申报", "优先消纳相关"],
    notFeature: "不受天气和预测误差影响"
  },
  {
    module: "3",
    term: "新型储能申报",
    definition: "独立储能通常申报运行日充放电功率曲线并接受出清价格",
    trap: "把储能理解成只能发电、不能充电的传统火电机组",
    focus: "充放电时段、功率曲线和价格套利空间",
    features: ["充放电曲线", "削峰填谷", "接受出清价格"],
    notFeature: "只提供煤耗曲线"
  },
  {
    module: "3",
    term: "省间交易衔接",
    definition: "省间中长期、日前现货和辅助服务会作为边界或机会与省内现货衔接",
    trap: "认为省内现货出清完全不受省间联络线计划影响",
    focus: "省间计划、联络线边界和可调容量空间",
    features: ["影响省内边界", "衔接日前现货", "涉及联络线"],
    notFeature: "只影响零售用户缴费日期"
  },
  {
    module: "3",
    term: "代理购电衔接",
    definition: "电网代理购电用户通过中长期采购与现货结算衔接",
    trap: "认为代理购电用户的采购与中长期市场完全无关",
    focus: "挂牌采购、实际用电和实时综合电价衔接",
    features: ["电网企业代理", "可通过挂牌采购", "与现货结算衔接"],
    notFeature: "由用户直接控制机组启停"
  },
  {
    module: "3",
    term: "必开必停机组",
    definition: "因安全、供热、试验等原因被约束开停，可能参与出清但不参与定价",
    trap: "认为必开机组的所有出力一定都决定市场边际价格",
    focus: "约束原因、出清身份和是否参与定价",
    features: ["安全约束", "可能不参与定价", "接受市场安排"],
    notFeature: "不受任何调度约束"
  },
  {
    module: "3",
    term: "实时计划执行偏差",
    definition: "实际发电或充放电计划偏离实时出清曲线超过允许范围时可能被考核",
    trap: "认为报价中标后是否按计划执行都不会产生考核风险",
    focus: "实际出力、允许偏差范围和豁免情形",
    features: ["执行约束", "可能考核", "与实时出清曲线相关"],
    notFeature: "只考核售电公司办公面积"
  },
  {
    module: "4",
    term: "单偏差结算",
    definition: "日前结果不进行财务结算，偏差电量按实时市场价格结算",
    trap: "把日前节点电价直接用于所有电能量最终结算",
    focus: "中长期合约曲线、实际电量和实时价格之间的偏差",
    features: ["日前不财务结算", "实时价格结算偏差", "衔接中长期合约"],
    notFeature: "完全取消中长期合同结算"
  },
  {
    module: "4",
    term: "日清月结",
    definition: "以日为周期形成清分依据，以月度为周期出具正式结算",
    trap: "认为现货结算只在年末一次性粗略核算",
    focus: "日清分结果、月度正式账单和时段电费",
    features: ["日度清分", "月度结算", "便于跟踪偏差"],
    notFeature: "每天都重新签全年合同"
  },
  {
    module: "4",
    term: "实时节点电价结算",
    definition: "发电侧现货电能量通常按机组所在节点的实时节点电价结算",
    trap: "用全省零售套餐价格替代机组所在节点实时价格",
    focus: "机组节点、实时价格和实际上网电量",
    features: ["发电侧", "节点口径", "实时价格"],
    notFeature: "固定按容量电价结算每 MWh 电量"
  },
  {
    module: "4",
    term: "小时节点电价",
    definition: "某小时节点电价可由该小时 4 个 15 分钟节点电价算术平均得到",
    trap: "只取该小时内最高的 15 分钟价格作为小时均价",
    focus: "4 个 15 分钟价格的算术平均口径",
    features: ["小时口径", "四点平均", "用于结算计算"],
    notFeature: "由年度集中竞价价差直接决定"
  },
  {
    module: "4",
    term: "实时综合电价",
    definition: "按发电企业上网电量和对应节点电价加权形成的综合参考价格",
    trap: "把所有节点价格简单相加后直接作为综合电价",
    focus: "各节点上网电量权重和对应实时节点价格",
    features: ["电量加权", "综合口径", "用户侧结算相关"],
    notFeature: "不考虑任何电量权重"
  },
  {
    module: "4",
    term: "燃煤中长期偏差电量",
    definition: "合同分解、匹配或折算层面的差额，暂按同类合同均价统一参考",
    trap: "简单理解成实际上网电量减中长期电量的全部差额",
    focus: "规则口径、时段合同均价和偏差定义",
    features: ["口径特殊", "按合同均价参考", "与合同分解相关"],
    notFeature: "一定等于机组物理发电偏差"
  },
  {
    module: "4",
    term: "容量电费计算",
    definition: "容量电费可按核定容量乘以容量电价计算",
    trap: "用实时上网电量乘以节点电价来计算容量电费",
    focus: "kW 容量、元/kW·年标准和年度/月度折算",
    features: ["容量口径", "固定成本补偿", "可按月折算"],
    notFeature: "随每 15 分钟节点电价逐点波动"
  },
  {
    module: "4",
    term: "市场运营费用",
    definition: "包括超额获利回收、偏差考核、不平衡资金、省间偏差费用等",
    trap: "认为市场运营费用只包括交易员差旅费",
    focus: "各项费用触发条件、结算月份和分摊返还规则",
    features: ["超额获利回收", "偏差考核", "不平衡资金"],
    notFeature: "只记录办公用品采购"
  },
  {
    module: "4",
    term: "超额获利回收",
    definition: "对某些现货高收益或合约偏差收益按规则回收",
    trap: "只追求扩大现货高价暴露，不检查回收触发条件",
    focus: "正负偏差、合约规模、现货均价和集中竞价价格差",
    features: ["控制异常收益", "与偏差相关", "需分时段管理"],
    notFeature: "奖励所有偏差越大的主体"
  },
  {
    module: "4",
    term: "市场化不平衡资金",
    definition: "不同主体和价格口径之间差额形成的资金，按规则分摊或返还",
    trap: "认为所有主体都按同一价格结算，因此永远不会有不平衡资金",
    focus: "燃煤偏差、新能源偏差和储能上下网价格差",
    features: ["价格口径差异", "可能分摊返还", "反映结算不一致"],
    notFeature: "只由单个电厂自由支配"
  },
  {
    module: "5",
    term: "火电竞价空间",
    definition: "系统负荷扣除省间联络线、非市场机组和新能源后留给火电竞争的空间",
    trap: "把售电公司办公费用加入火电竞价空间公式",
    focus: "短期负荷预测、省间计划、非市场机组和新能源预测",
    features: ["影响中标概率", "影响价格支撑", "与新能源出力相关"],
    notFeature: "由员工人数直接决定"
  },
  {
    module: "5",
    term: "竞价空间小",
    definition: "火电竞争更激烈，午间新能源大发时现货价格容易被压低",
    trap: "认为竞价空间越小火电越容易高价中标",
    focus: "新能源大发、负荷低谷和火电报价竞争",
    features: ["竞争加剧", "价格承压", "需控制合约暴露"],
    notFeature: "必然推高所有节点价格"
  },
  {
    module: "5",
    term: "谷段回收风险",
    definition: "谷段合同少、实际发电多且现货价格高时可能触发超额获利回收",
    trap: "只看全天合约总量，不检查谷段分时合约仓位",
    focus: "谷段合同电量、实际上网电量和现货价格",
    features: ["分时段管理", "与偏差相关", "需滚动调仓"],
    notFeature: "只发生在用户侧零售套餐命名时"
  },
  {
    module: "5",
    term: "连续运营交易",
    definition: "通过滚动撮合、合同转让等持续调整分时段合约仓位",
    trap: "签完年度合同后不再根据运行和价格变化调仓",
    focus: "分时仓位、现货暴露、偏差和回收风险",
    features: ["动态调仓", "配合现货运行", "降低偏差风险"],
    notFeature: "完全脱离中长期合约"
  },
  {
    module: "5",
    term: "发售一体化",
    definition: "把发电侧策略和售电侧合同组织联动起来优化整体收益风险",
    trap: "发电和售电各自独立决策，互不共享仓位和风险信息",
    focus: "合同签订、曲线分解、现货暴露和客户负荷",
    features: ["协同营销", "优化合约分解", "联动风险管理"],
    notFeature: "只让电厂独自关注煤耗"
  },
  {
    module: "5",
    term: "复盘模型",
    definition: "对报价、出清、执行、结算和偏差进行回看，改进下一轮策略",
    trap: "只保存交易截图，不分析价格、仓位和执行结果",
    focus: "边际成本、竞价空间、报价命中和结算偏差",
    features: ["事后分析", "策略迭代", "风控闭环"],
    notFeature: "替代全部实时调度指令"
  },
  {
    module: "6",
    term: "调频辅助服务",
    definition: "通过 AGC 快速调节维持系统频率稳定，交易调频容量和里程",
    trap: "把调频理解成按小时安排机组深度下调来消纳新能源",
    focus: "AGC 性能、响应速度、容量费和里程费",
    features: ["毫秒到秒级响应", "AGC 跟踪", "容量费加里程费"],
    notFeature: "主要用于年度双边电量谈判"
  },
  {
    module: "6",
    term: "调峰辅助服务",
    definition: "跟踪日负荷峰谷变化和新能源波动，提供可调发电或负荷能力",
    trap: "把调峰等同于频率秒级自动控制",
    focus: "削峰、填谷、深度调峰和新能源消纳",
    features: ["分钟到小时级", "消纳新能源", "煤电和储能可参与"],
    notFeature: "只计算调频里程性能系数"
  },
  {
    module: "6",
    term: "AGC",
    definition: "自动发电控制，用于机组跟随调度指令快速调整出力",
    trap: "认为 AGC 是售电公司给用户发送账单的系统",
    focus: "上下限、响应能力和调频辅助服务资格",
    features: ["自动调节出力", "参与调频", "有上下限约束"],
    notFeature: "决定用户是否能选择售电公司"
  }
];

const genericDistractors = [
  "只用于确定零售套餐名称",
  "主要解决办公费用分摊问题",
  "完全不受负荷预测和电网约束影响",
  "只在年度财务报表中出现",
  "与电量、电价和曲线管理无关",
  "由单个主体自行决定且无需市场规则"
];

function pickDistractors(item, count, offset = 0) {
  const pool = [
    item.trap,
    item.notFeature,
    ...genericDistractors
  ].filter((option) => option && option !== item.definition);
  const result = [];
  for (let index = 0; result.length < count; index += 1) {
    const option = pool[(index + offset) % pool.length];
    if (!result.includes(option)) result.push(option);
  }
  return result;
}

function buildDrillQuestions(items) {
  return items.flatMap((item, itemIndex) => {
    const baseOffset = itemIndex % genericDistractors.length;
    return [
      {
        module: item.module,
        type: "single",
        question: `关于“${item.term}”，哪项说法最准确？`,
        options: [item.definition, ...pickDistractors(item, 3, baseOffset)],
        answer: 0,
        explain: `${item.term}的核心是：${item.definition}。`
      },
      {
        module: item.module,
        type: "single",
        question: `学习“${item.term}”时，哪种理解最容易出错？`,
        options: [item.trap, item.definition, item.features[0], item.focus],
        answer: 0,
        explain: `易错点在于：${item.trap}；实际应关注${item.focus}。`
      },
      {
        module: item.module,
        type: "single",
        question: `交易员应用“${item.term}”时，最应优先关注什么？`,
        options: [item.focus, ...pickDistractors(item, 3, baseOffset + 2)],
        answer: 0,
        explain: `围绕${item.term}做判断时，关键关注点是${item.focus}。`
      },
      {
        module: item.module,
        type: "single",
        question: `下列哪项不是“${item.term}”的典型特征或作用？`,
        options: [item.notFeature, ...item.features],
        answer: 0,
        explain: `“${item.notFeature}”不属于${item.term}的典型特征；常见特征包括${item.features.join("、")}。`
      }
    ];
  });
}

function rebalanceQuizOptions(bank) {
  bank.forEach((question, questionIndex) => {
    const correctOption = question.options[question.answer];
    const otherOptions = question.options.filter((_, optionIndex) => optionIndex !== question.answer);
    const targetAnswer = questionIndex % question.options.length;
    const nextOptions = [];
    let otherIndex = 0;

    for (let optionIndex = 0; optionIndex < question.options.length; optionIndex += 1) {
      if (optionIndex === targetAnswer) {
        nextOptions.push(correctOption);
      } else {
        nextOptions.push(otherOptions[otherIndex]);
        otherIndex += 1;
      }
    }

    question.options = nextOptions;
    question.answer = targetAnswer;
  });
}

const targetQuizCount = 200;
quizBank.push(...buildDrillQuestions(drillItems).slice(0, Math.max(targetQuizCount - quizBank.length, 0)));
rebalanceQuizOptions(quizBank);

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

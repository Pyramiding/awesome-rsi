# Awesome RSI · 2026

**[打开网页版 →](https://pyramiding.github.io/awesome-rsi/)** · 搜索、分类和分页 · [网页维护说明](WEB.md)

> 递归式自我改进（Recursive Self-Improvement）的项目与评测索引。看清每个项目改了哪一层、谁接手下一轮，以及改进能否迁移。

A source-checked guide to recursive self-improvement, automated research, and agent evaluation. Chinese notes with original-language sources.

**136 条资料** · **23 个公开代码入口** · 核对截至 **2026-12-18（Asia/Shanghai）**

**本期导读 · [分数涨了，Agent 也更会改进自己了吗？](RSI_VALIDATION.md)**

让新旧两代改进器从同一起点出发，再换一位裁判检查分差。网页版按问题浏览 [改进器验证](https://pyramiding.github.io/awesome-rsi/?q=%E6%94%B9%E8%BF%9B%E5%99%A8%E9%AA%8C%E8%AF%81#library) 和 [裁判与奖励](https://pyramiding.github.io/awesome-rsi/?q=%E8%A3%81%E5%88%A4%E4%B8%8E%E5%A5%96%E5%8A%B1#library)。

| 你的目标 | 从这里开始 |
| --- | --- |
| 看最近有什么值得跟 | [近期发布与社区关注](#近期发布与社区关注) |
| 理解 Agent 怎样改进自身 | [Agent 自改写](#agent-自改写) → [模型与 harness 联动](#模型与-harness-联动) |
| 找可借鉴的实验工具 | [工程工具与自动实验](#工程工具与自动实验) |
| 从 AutoResearch 项目读到导读和复跑 | [打开项目卡片，查看详情中的专题](https://pyramiding.github.io/awesome-rsi/?category=engineering&q=karpathy%2Fautoresearch#library) |
| 找能按示例试用的实现 | [落地项目](#落地项目) → [项目试用路线](PROJECT_GUIDE.md#从示例开始) |
| 看公开实录和工程方案 | [公开分享与技术方案](TALKS.md) |
| 看社区实测、教程和讨论 | [国内外社区资料](COMMUNITY.md) → [网页筛选](https://pyramiding.github.io/awesome-rsi/?category=community#library) |
| 查学术论文与会议去向 | [研究论文索引](PAPERS.md) |
| 评估改进是否能迁移 | [评测与环境](#评测与环境) · [四个 RSI 评测对照](PROJECT_GUIDE.md#四个-rsi-评测对照) · [项目试读路线](PROJECT_GUIDE.md#评估改进能不能迁移) |
| 给 DataAgent 做一个小实验 | [DataAgent 试用路线](PROJECT_GUIDE.md#给-dataagent-做一个小实验) |

[收录规则](METHODOLOGY.md) · [更新记录](UPDATES.md) · [机器可读索引](resources.json) · [贡献指南](CONTRIBUTING.md)

## 落地项目

| 项目 | 从哪里开始 | 可对照的变化 |
| --- | --- | --- |
| [Agent Lightning](https://github.com/microsoft/agent-lightning) | [v1.0.4 快速开始](https://github.com/microsoft/agent-lightning/blob/v1.0.4/docs/01-quick-start.md) · [旧版 v0.3.0 Spider 示例](https://github.com/microsoft/agent-lightning/blob/v0.3.0/examples/spider/README.md) | 读 Agent 轨迹怎样进入训练。问数场景沿旧版示例检查 SQL 执行结果与奖励。 |
| [Hermes Agent](https://github.com/NousResearch/hermes-agent) | [技能系统文档](https://hermes-agent.nousresearch.com/docs/user-guide/features/skills) | 复做同类任务，观察技能怎样被创建、更新、再加载。 |
| [Agentic Context Engine](https://github.com/kayba-ai/agentic-context-engine) | [Quick Start](https://kayba-ai.github.io/agentic-context-engine/latest/getting-started/quick-start/) | 将任务反馈沉淀到 playbook，在新任务里检查可复用性。 |
| [AIDE ML](https://github.com/WecoAI/aideml) | [v0.2.2 房价预测示例](https://github.com/WecoAI/aideml/tree/v0.2.2) | 从候选代码树追到验证指标、分支扩展与调试。 |
| [AgentEvolver](https://github.com/modelscope/AgentEvolver) | [AppWorld 基础配置](https://github.com/modelscope/AgentEvolver/blob/a5a8db8689d6493b028107dcb4c27415441581dc/examples/basic.yaml) | 对照基础版与带经验复用版怎样产生任务和奖励。 |
| [OpenEvolve](https://github.com/algorithmicsuperintelligence/openevolve) | [v0.4.1 函数最小化示例](https://github.com/algorithmicsuperintelligence/openevolve/blob/v0.4.1/examples/function_minimization/config.yaml) | 对比初始程序、评分器和迭代后的候选。 |

公开分享里可以从 [Karpathy 的 AutoResearch 实录](https://www.youtube.com/watch?v=kwSVtQ7dziU) 开始，工程方案里可以先读 [OpenAI 内部 Data Agent 的记忆与标准 SQL 评测](https://openai.com/index/inside-our-in-house-data-agent/) 与 [Performance Factory 上线后的回验](https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/)。 [完整导航](TALKS.md)

## 近期发布与社区关注

| 近期信号 | 入口 | 看什么 |
| --- | --- | --- |
| 2026-12-16 · 预印本 | [Codar-Bio-Bench](https://arxiv.org/abs/2612.25928) | 追踪结论、图表和源表。单一模型裁判留下了哪些疑问？ |
| 2026-12-14 · 预印本 | [RSI-Audit](https://arxiv.org/abs/2612.22670) · [RSI-Drift](https://arxiv.org/abs/2612.21771) | 一个查测试会不会判错，一个查环境变化后 Agent 会不会继续套用过期经验。 |
| 2026-12-11 · 技术报告 | [RSI-Compass](https://arxiv.org/abs/2612.18769) | 分开测基础能力、一轮改进和改进能力本身的变化。 |
| 2026-12-09 · v0.10.8 | [Prime Agent](https://github.com/PrimeIntellect-ai/prime-agent/releases/tag/v0.10.8) | 从[版本文档](https://github.com/PrimeIntellect-ai/prime-agent/blob/v0.10.8/README.md)看哪些状态可由 /refine 更新、哪些保持固定。 |
| 2026-12-08 · 1.0 | [RSI-Exam](https://arxiv.org/abs/2612.12838) | 研究阶段可反复自测，提交后在隐藏输入上独立执行一次。 |
| 2026-12-04 · v2.4.0 | [pi-autoresearch](https://github.com/davebcn87/pi-autoresearch/releases/tag/v2.4.0) | 多目标看板展示同一次实验的结果，方便检查不同目标之间的取舍。 |
| 2026-12-03 · 预印本 | [Waiting for Gödel](https://arxiv.org/abs/2612.06167) | 任务分数提高了，让新旧编辑器修改相同目标时，结果如何？ |
| 2026-11-24 · 预印本 | [RecurSciBench](https://arxiv.org/abs/2611.32508) | 用独立的科研数据任务测跨类和跨域迁移，同时记录单项退化。 |
| 2026-11-06 · 预印本 | [Flex-RSI](https://arxiv.org/abs/2611.08946) | 固定预算下，任务执行器与改进器分别如何演化。 |
| 2026-11-02 · 预印本 | [SelfImprove-Bench](https://arxiv.org/abs/2611.02797) | 用 G0–G4 区分同类拟合与向更远场景迁移。 |
| 2026-09-21 · 预印本 | [Google Research RRSI](https://arxiv.org/abs/2609.24972) | 为候选修改加约束，用外部任务看泛化，用 token 用量看代价。 |

部分仓库的累计 Star 快照（2026-12-18）。近期信号取自发布或论文日期，累计 Star 反映截至当天的社区关注。

| 仓库 | GitHub Stars | 主要类别 |
| --- | ---: | --- |
| [karpathy/autoresearch](https://github.com/karpathy/autoresearch) | 102,542 | 自动实验 |
| [PrimeIntellect-ai/prime-agent](https://github.com/PrimeIntellect-ai/prime-agent) | 23,163 | Agent 运行时与持久状态 |
| [davebcn87/pi-autoresearch](https://github.com/davebcn87/pi-autoresearch) | 8,568 | 通用实验循环 |
| [gepa-ai/gepa](https://github.com/gepa-ai/gepa) | 7,890 | 反思式优化 |
| [jennyzzt/dgm](https://github.com/jennyzzt/dgm) | 2,629 | Agent 自改写 |
| [google-research/rrsi](https://github.com/google-research/rrsi) | 1,889 | Agent harness 自改写 |
| [SakanaAI/ShinkaEvolve](https://github.com/SakanaAI/ShinkaEvolve) | 1,622 | 进化式程序搜索 |
| [FrontisAI/OpenRSI](https://github.com/FrontisAI/OpenRSI) | 952 | 模型训练与搜索联动 |

## Agent 自改写

这里的 harness 是底座模型之外的运行逻辑，包括提示词、工具、记忆、上下文管理和控制流。判断递归程度时，可以沿着一次版本更新找证据：**被接受的版本，是否负责下一轮改进？**

| 项目 | 改了哪一层 | 复核入口 |
| --- | --- | --- |
| RRSI | 冻结模型权重，迭代 Agent harness。限制候选变化的范围与复杂度，并检查迁移和 token 用量。 | [代码](https://github.com/google-research/rrsi) · [论文](https://arxiv.org/abs/2609.24972) |
| Darwin Gödel Machine | 改写编码 Agent 源码与工具，保留不同版本供后续代继续选择。 | [代码](https://github.com/jennyzzt/dgm) · [论文](https://arxiv.org/abs/2505.22954) |
| Mendel Gödel Machine | 先比较档案中不同 Agent 在多项任务上的表现，再修改或组合各谱系可复用的组件。 | [代码](https://github.com/RealLcz/MGM) · [论文](https://arxiv.org/abs/2608.07645) |
| SICA | 同一个编码 Agent 执行任务并编辑自己的 Python 实现，用基准验证候选。 | [代码](https://github.com/MaximeRobeyns/self_improving_coding_agent) · [论文](https://arxiv.org/abs/2504.15228) |

## 模型与 harness 联动

| 项目 | 改了哪一层 | 复核入口 |
| --- | --- | --- |
| OpenRSI / OpenMLE / Frontis-MA1 | 用机器学习工程的可执行反馈组织搜索与训练轨迹，再让训练后的模型参与搜索。论文成绩对应模型与搜索系统的组合。 | [仓库](https://github.com/FrontisAI/OpenRSI) · [论文](https://arxiv.org/abs/2607.28568) · [许可说明](https://github.com/FrontisAI/OpenRSI/blob/71ae803a035d5e3b78c19fa49ed9f67d0550cbaa/LICENSE) |

## 工程工具与自动实验

| 项目 | 改进对象 | 复核入口 |
| --- | --- | --- |
| Karpathy autoresearch | 小型语言模型的训练脚本。在固定时间窗运行单 GPU 实验，并按验证指标取舍。 | [代码与实验说明](https://github.com/karpathy/autoresearch) |
| Prime Agent | 从轨迹细化补充提示、记忆、技能和子 Agent 规格，保留可回退的状态版本。 | [功能说明](https://github.com/PrimeIntellect-ai/prime-agent) |
| pi-autoresearch | 用户指定的代码及指标。适合对照怎样把实验、检查和留档串起来。 | [代码](https://github.com/davebcn87/pi-autoresearch) · [v2.4.0](https://github.com/davebcn87/pi-autoresearch/releases/tag/v2.4.0) |
| GEPA | 用执行轨迹和文字反馈迭代提示词或其他候选产物，可以单独接进现有 Agent。 | [代码](https://github.com/gepa-ai/gepa) · [论文](https://arxiv.org/abs/2507.19457) |
| ShinkaEvolve | 对有评分器的目标程序做多候选进化搜索。 | [代码](https://github.com/SakanaAI/ShinkaEvolve) · [论文](https://arxiv.org/abs/2509.19349) |

## 评测与环境

[网页版 RSI 评测专题](https://pyramiding.github.io/awesome-rsi/?q=RSI%20%E8%AF%84%E6%B5%8B%E4%B8%93%E9%A2%98#library) · [四个评测对照](PROJECT_GUIDE.md#四个-rsi-评测对照) · [复跑说明](BENCHMARK_RUNS.md)

| 浏览器实验 | 改哪个条件 | 到验收页看什么 |
| --- | --- | --- |
| [图书馆回归演示](https://pyramiding.github.io/awesome-rsi/demo/library-regression/) | 是否要求原本通过的题继续通过 | 同一套候选规则如何走出不同的采纳路径，以及哪条借阅记录暴露了退化。[演示与复跑](demo/library-regression/README.md) |
| [火星采样实验](https://pyramiding.github.io/awesome-rsi/demo/mars-rover/) | 每组可评估几条候选规则 | 两种搜索在 1–10 次预算下的留出分数，以及同一场景里实际采了哪些样点。[演示与复跑](demo/mars-rover/README.md) |

| 项目 | 测什么 | 复核入口 |
| --- | --- | --- |
| Codar-Bio-Bench | 开放式研究报告的证据能否支撑结论。可借鉴其验收方法，未直接评测递归自改进。 | [论文](https://arxiv.org/abs/2612.25928) · [评测协议](https://github.com/SpeedAI-Lab/Codar-Bio-Bench/blob/main/docs/evaluation.md) |
| RSI-Audit | 找出会误判合格解的测试，基准材料及衍生轨迹禁止用于模型训练。 | [论文](https://arxiv.org/abs/2612.22670) · [代码](https://github.com/Scalable-Worlds/rsi-audit) · [许可](https://github.com/Scalable-Worlds/rsi-audit/blob/main/LICENSE) |
| RSI-Drift | 从同一检查点分别在稳定和静默变化的环境里运行，用最终状态核对任务成败。 | [论文](https://arxiv.org/abs/2612.21771) · [代码](https://github.com/SAIL-Research-Lab/RSI-Drift) |
| RSI-Compass | 测研究能力、更新后的近域迁移，另给出检验递归能力的双分支对照方案。 | [论文](https://arxiv.org/abs/2612.18769) · [代码](https://github.com/hypervolve-ai/rsi-compass) |
| RecurSciBench | 科研经验能否迁移到独立任务，覆盖同类、跨类、跨领域与单题退化。 | [论文与评测协议](https://arxiv.org/abs/2611.32508) |
| Flex-RSI | 固定预算下改进任务解和 Agent harness 的能力，覆盖视觉、推理和机器人等任务。 | [项目页](https://flex-rsi.github.io/) · [公开源码](https://github.com/flex-rsi/rsi-bench) |
| SEAGym | 分开测运行框架更新后的近域迁移、跨域迁移、旧题遗忘和运行成本。 | [论文](https://arxiv.org/abs/2606.17546) · [官方仓库](https://github.com/antropy-research/SEAGym) |
| Singularity-Bench | 六个端到端系统任务分别对照同硬件人类基线。 | [论文](https://arxiv.org/abs/2611.16591) · [项目页](https://infini-ai-lab.github.io/singularity-bench/) |
| SelfImprove-Bench | 从同场景到更陌生任务的迁移，主要考察探索、规划和推理。 | [代码](https://github.com/theseus-labs-rsi/SelfImprove-Bench) · [论文](https://arxiv.org/abs/2611.02797) |
| RSI-Env | 由独立控制器管理实验和版本。Self 设置让被接受的模型与 harness 接手下一轮。 | [论文与环境协议](https://arxiv.org/abs/2611.01736) |
| RSI-Exam 1.0 | 用 80 个研究任务对照可见输入和隐藏输入上的改进，35 个任务公开。 | [论文](https://arxiv.org/abs/2612.12838) · [代码](https://github.com/aiming-lab/RSI-Exam) · [项目页](https://rsi-exam.ai/) |

## 研究论文

[浏览 72 篇论文](PAPERS.md) · [打开网页论文筛选](https://pyramiding.github.io/awesome-rsi/?category=research#library) · [筛选 46 篇主会论文](https://pyramiding.github.io/awesome-rsi/?category=research&track=main#library)

本期新增 [8 篇改进器与裁判研究](PAPERS.md#改进器与裁判)，包括 3 篇主会论文。另见 [2026 RSI 精选的 10 篇论文与开篇综述](PAPERS.md#2026-rsi-精选)。

| 想了解什么 | 从这里开始 |
| --- | --- |
| 自训练与纠错用什么反馈 | [STaR、Self-Rewarding 与 SCoRe](PAPERS.md#模型自训练与推理纠错) |
| Agent 如何更新工作流、记忆与运行框架 | [从 STOP、Gödel Agent 到 MemEvolve 与 AutoSaddler](PAPERS.md#agent-工作流记忆与-harness) |
| 怎样检验改进效果和迁移 | [SWE-bench、MLE-bench、InnovatorBench 与 SHOR](PAPERS.md#自动科研评测与负面对照) |
| 最近在研究什么 | [AIDE²、RHI、MASS 与 RSI-Forge](PAPERS.md#近期预印本) |
| 查看 @omarsar0 的年度推荐 | [在网页筛选这 11 篇导读与论文](https://pyramiding.github.io/awesome-rsi/?category=research&q=2026%20RSI%20%E7%B2%BE%E9%80%89#library) |

本合集沿用 [Awesome Data Agents](https://github.com/Pyramiding/awesome-data-agents) 的一手资料索引和工程导读形式。本仓库的原创注释与索引采用 [CC BY 4.0](LICENSE)。链接所指论文、代码、权重与数据各自遵循原作者的条款。

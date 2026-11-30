# Awesome RSI · 2026

**[打开网页版 →](https://pyramiding.github.io/awesome-rsi/)** · 搜索和分类筛选 · [网页维护说明](WEB.md)

> 递归式自我改进（Recursive Self-Improvement）的项目与评测索引。看清每个项目改了哪一层、谁接手下一轮，以及改进能否迁移。

A source-checked guide to recursive self-improvement, automated research, and agent evaluation. Chinese notes with original-language sources.

**39 条资料** · **19 个公开代码入口** · 核对截至 **2026-11-30（Asia/Shanghai）**

| 你的目标 | 从这里开始 |
| --- | --- |
| 看最近有什么值得跟 | [近期发布与社区关注](#近期发布与社区关注) |
| 理解 Agent 怎样改进自身 | [Agent 自改写](#agent-自改写) → [模型与 harness 联动](#模型与-harness-联动) |
| 找可借鉴的实验工具 | [工程工具与自动实验](#工程工具与自动实验) |
| 找能按示例试用的实现 | [落地项目](#落地项目) → [项目试用路线](PROJECT_GUIDE.md#从示例开始) |
| 看公开实录和工程方案 | [公开分享与技术方案](TALKS.md) |
| 评估改进是否能迁移 | [评测与环境](#评测与环境) → [项目试读路线](PROJECT_GUIDE.md#评估改进能不能迁移) |
| 给 DataAgent 做一个小实验 | [DataAgent 试用路线](PROJECT_GUIDE.md#给-dataagent-做一个小实验) |

[收录规则](METHODOLOGY.md) · [更新记录](UPDATES.md) · [机器可读索引](resources.json) · [贡献指南](CONTRIBUTING.md)

## 落地项目

| 项目 | 从哪里开始 | 可对照的变化 |
| --- | --- | --- |
| [Agent Lightning](https://github.com/microsoft/agent-lightning) | [v1.0.3 快速开始](https://github.com/microsoft/agent-lightning/blob/v1.0.3/docs/01-quick-start.md) · [旧版 v0.3.0 Spider 示例](https://github.com/microsoft/agent-lightning/blob/v0.3.0/examples/spider/README.md) | 读 Agent 轨迹怎样进入训练。问数场景沿旧版示例检查 SQL 执行结果与奖励。 |
| [Hermes Agent](https://github.com/NousResearch/hermes-agent) | [技能系统文档](https://hermes-agent.nousresearch.com/docs/user-guide/features/skills) | 复做同类任务，观察技能怎样被创建、更新、再加载。 |
| [Agentic Context Engine](https://github.com/kayba-ai/agentic-context-engine) | [Quick Start](https://kayba-ai.github.io/agentic-context-engine/latest/getting-started/quick-start/) | 将任务反馈沉淀到 playbook，在新任务里检查可复用性。 |
| [AIDE ML](https://github.com/WecoAI/aideml) | [v0.2.2 房价预测示例](https://github.com/WecoAI/aideml/tree/v0.2.2) | 从候选代码树追到验证指标、分支扩展与调试。 |
| [AgentEvolver](https://github.com/modelscope/AgentEvolver) | [AppWorld 基础配置](https://github.com/modelscope/AgentEvolver/blob/a5a8db8689d6493b028107dcb4c27415441581dc/examples/basic.yaml) | 对照基础版与带经验复用版怎样产生任务和奖励。 |
| [OpenEvolve](https://github.com/algorithmicsuperintelligence/openevolve) | [v0.4.1 函数最小化示例](https://github.com/algorithmicsuperintelligence/openevolve/blob/v0.4.1/examples/function_minimization/config.yaml) | 对比初始程序、评分器和迭代后的候选。 |

公开分享里可以从 [Karpathy 的 AutoResearch 实录](https://www.youtube.com/watch?v=kwSVtQ7dziU) 开始，工程方案里可以先读 [OpenAI 内部 Data Agent 的记忆与标准 SQL 评测](https://openai.com/index/inside-our-in-house-data-agent/) 与 [Performance Factory 上线后的回验](https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/)。 [完整导航](TALKS.md)

## 近期发布与社区关注

| 近期信号 | 入口 | 看什么 |
| --- | --- | --- |
| 2026-11-28 · v2.0.0 | [pi-autoresearch](https://github.com/davebcn87/pi-autoresearch/releases/tag/v2.0.0) | 一次实验操作串起评分、回归检查、保留或回退与记录。 |
| 2026-11-24 · 预印本 | [RecurSciBench](https://arxiv.org/abs/2611.32508) | 用独立的科研数据任务测跨类和跨域迁移，同时记录单项退化。 |
| 2026-11-18 · v0.10.5 | [Prime Agent](https://github.com/PrimeIntellect-ai/prime-agent/releases/tag/v0.10.5) | 结合[项目文档](https://github.com/PrimeIntellect-ai/prime-agent)看记忆、技能与子 Agent 规格怎样长期沉淀。 |
| 2026-11-06 · 预印本 | [Flex-RSI](https://arxiv.org/abs/2611.08946) | 固定预算下，任务执行器与改进器分别如何演化。 |
| 2026-11-02 · 预印本 | [SelfImprove-Bench](https://arxiv.org/abs/2611.02797) | 用 G0–G4 区分同类拟合与向更远场景迁移。 |
| 2026-09-21 · 预印本 | [Google Research RRSI](https://arxiv.org/abs/2609.24972) | 为候选修改加约束，用外部任务看泛化，用 token 用量看代价。 |

部分仓库的累计 Star 快照（2026-11-30）。近期信号取自发布或论文日期，累计 Star 反映截至当天的社区关注。

| 仓库 | GitHub Stars | 主要类别 |
| --- | ---: | --- |
| [karpathy/autoresearch](https://github.com/karpathy/autoresearch) | 100,801 | 自动实验 |
| [PrimeIntellect-ai/prime-agent](https://github.com/PrimeIntellect-ai/prime-agent) | 22,958 | Agent 运行时与持久状态 |
| [davebcn87/pi-autoresearch](https://github.com/davebcn87/pi-autoresearch) | 8,279 | 通用实验循环 |
| [gepa-ai/gepa](https://github.com/gepa-ai/gepa) | 7,641 | 反思式优化 |
| [jennyzzt/dgm](https://github.com/jennyzzt/dgm) | 2,557 | Agent 自改写 |
| [google-research/rrsi](https://github.com/google-research/rrsi) | 1,842 | Agent harness 自改写 |
| [SakanaAI/ShinkaEvolve](https://github.com/SakanaAI/ShinkaEvolve) | 1,556 | 进化式程序搜索 |
| [FrontisAI/OpenRSI](https://github.com/FrontisAI/OpenRSI) | 932 | 模型训练与搜索联动 |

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
| pi-autoresearch | 用户指定的代码及指标。适合对照怎样把实验、检查和留档串起来。 | [代码](https://github.com/davebcn87/pi-autoresearch) · [v2.0.0](https://github.com/davebcn87/pi-autoresearch/releases/tag/v2.0.0) |
| GEPA | 用执行轨迹和文字反馈迭代提示词或其他候选产物，可以单独接进现有 Agent。 | [代码](https://github.com/gepa-ai/gepa) · [论文](https://arxiv.org/abs/2507.19457) |
| ShinkaEvolve | 对有评分器的目标程序做多候选进化搜索。 | [代码](https://github.com/SakanaAI/ShinkaEvolve) · [论文](https://arxiv.org/abs/2509.19349) |

## 评测与环境

| 项目 | 测什么 | 复核入口 |
| --- | --- | --- |
| RecurSciBench | 科研经验能否迁移到独立任务，覆盖同类、跨类、跨领域与单题退化。 | [论文与评测协议](https://arxiv.org/abs/2611.32508) |
| Flex-RSI | 固定预算下改进任务解和 Agent harness 的能力，覆盖视觉、推理和机器人等任务。 | [项目页](https://flex-rsi.github.io/) · [公开源码](https://github.com/flex-rsi/rsi-bench) |
| SelfImprove-Bench | 从同场景到更陌生任务的迁移，主要考察探索、规划和推理。 | [代码](https://github.com/theseus-labs-rsi/SelfImprove-Bench) · [论文](https://arxiv.org/abs/2611.02797) |
| RSI-Env | 由独立控制器管理实验和版本。Self 设置让被接受的模型与 harness 接手下一轮。 | [论文与环境协议](https://arxiv.org/abs/2611.01736) |
| RSI-Exam | 用可执行的长程机器学习研究任务比较基线、预算和 harness 演化方案。 | [代码](https://github.com/aiming-lab/RSI-Exam) · [评测说明](https://rsi-exam.ai/blog.html) |

## 研究论文

[在网页筛选研究论文](https://pyramiding.github.io/awesome-rsi/?category=research#library)

新增 9 篇论文。先看改进对象和比较基线，再确认哪一版系统参与了后续轮次。日期取 arXiv 首次提交日。

| 论文 | 首次提交 | 阅读重点 |
| --- | --- | --- |
| [MULTILOOP](https://arxiv.org/abs/2611.15754) | 2026-11-11 | 自动改写多 Agent 编排后，任务成绩上升，哪些协作失败仍存在？ |
| [Agent Self-Improvement with Frozen Weights](https://arxiv.org/abs/2611.11342) | 2026-11-08 | 在同样的搜索流程下，看到失败轨迹能额外带来多少收益？ |
| [Infinity Machine](https://arxiv.org/abs/2610.35579) | 2026-10-26 | 留出评测和成本门槛怎样筛掉候选？论文逐项报告了未通过的尝试。 |
| [MASS](https://arxiv.org/abs/2610.12176) | 2026-10-08 | 工作流搜索生成的轨迹怎样训练下一轮模型？看两轮实验的每 token 表现。 |
| [RSI-Forge](https://arxiv.org/abs/2610.09426) | 2026-10-07 | 怎样把论文变成可运行、可打分的科研任务？重点看复现基线与专家对评分器的复核。 |
| [Huxley-Gödel Machine](https://arxiv.org/abs/2510.21614) | 2025-10-24 | 当下做题表现与未来改进潜力怎样分开衡量？可对照 DGM 的候选档案。 |
| [Agentic Context Engineering](https://arxiv.org/abs/2510.04618) | 2025-10-06 | 如何用执行反馈增量更新策略手册，并保留可复用的细节？ |
| [Gödel Agent](https://arxiv.org/abs/2410.04444) | 2024-10-06 | Agent 可以修改哪些运行逻辑？ [ACL 2025 正式版](https://aclanthology.org/2025.acl-long.1354/) |
| [Self-Taught Optimizer (STOP)](https://arxiv.org/abs/2310.02304) | 2023-10-03 | 把改进器本身作为搜索输入，比较原版与改写后的版本在下游任务上的表现。 |

- **AIDE²** 让被接受的研究 Agent 改写接手下一轮研究，在保留任务上检查搜索策略和记忆改进是否迁移。 [论文](https://arxiv.org/abs/2609.26457)
- **Recursive Harness Self-Improvement (RHI)** 将 Agent 运行循环写成提示词描述，用历史修订和执行轨迹的成对反馈进行迭代。 [论文](https://arxiv.org/abs/2607.15524)

本合集沿用 [Awesome Data Agents](https://github.com/Pyramiding/awesome-data-agents) 的一手资料索引和工程导读形式。本仓库的原创注释与索引采用 [CC BY 4.0](LICENSE)。链接所指论文、代码、权重与数据各自遵循原作者的条款。

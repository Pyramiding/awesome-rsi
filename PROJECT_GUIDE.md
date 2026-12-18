# 项目试读路线

## 理解自我改进的循环

1. **DGM** 从候选档案入手，沿一版 Agent 的父代、改动和基准分数追到后续候选。 [项目介绍](https://sakana.ai/dgm/) · [代码](https://github.com/jennyzzt/dgm)
2. **RRSI** 在固定底座模型条件下比较有约束与无约束的 harness 更新。关注允许修改的组件、候选选择规则，以及不同任务上的迁移与 token 开销。 [项目页](https://regularized-rsi.com/) · [论文](https://arxiv.org/abs/2609.24972)
3. **AIDE²** 对照研究任务的内循环和 Agent 版本的外循环，核对外循环如何验收版本，再看留出任务是怎样设置的。 [论文](https://arxiv.org/abs/2609.26457)
4. **OpenRSI 与 RSI-Env** 用来对照权重和运行逻辑同时变化时，如何确认收益来自模型、搜索预算、经验积累还是二者交互。 [OpenRSI](https://github.com/FrontisAI/OpenRSI) · [RSI-Env](https://arxiv.org/abs/2611.01736)

## 了解自动实验

- **Karpathy autoresearch** 从固定训练时限和一个验证指标入手，读实验如何记录和筛选。 [README](https://github.com/karpathy/autoresearch)
- **pi-autoresearch** 先读 [v2.0.0 实验接口](https://github.com/davebcn87/pi-autoresearch/releases/tag/v2.0.0)，再看 [v2.4.0 多目标看板](https://github.com/davebcn87/pi-autoresearch/releases/tag/v2.4.0)。核对指标是否来自同一轮实验，以及重启后目标权重是否保留。
- **GEPA** 看评测器怎样把失败原因变成候选修改的反馈。先读快速示例，再对照论文的候选选择。 [仓库](https://github.com/gepa-ai/gepa) · [论文](https://arxiv.org/abs/2507.19457)
- **Prime Agent** 看运行中的状态如何累积，以及哪些补充指令和技能可以更新并回退。 [仓库](https://github.com/PrimeIntellect-ai/prime-agent)

## 评估改进能不能迁移

| 问题 | 材料 | 检查方式 |
| --- | --- | --- |
| 是否适应了更陌生的任务？ | [SelfImprove-Bench](https://arxiv.org/abs/2611.02797) | 按场景、难度和任务族分层报分。 |
| 是否只是换来更高的平均分？ | [RecurSciBench](https://arxiv.org/abs/2611.32508) | 保留题级前后结果，单列退化与跨领域迁移。 |
| 是否来自更高的工具或推理预算？ | [Flex-RSI](https://arxiv.org/abs/2611.08946) · [RSI-Exam 1.0](https://arxiv.org/abs/2612.12838) | 固定预算与评分器，对照没有更新的原版本。 |
| 下一版会更擅长改进吗？ | [Waiting for Gödel](https://arxiv.org/abs/2612.06167) · [RSI-Compass](https://arxiv.org/abs/2612.18769) | 让两代改进器处理相同目标，比较各自产生的留出收益。 |
| 如果换一位裁判，分差还在吗？ | [裁判偏差复核](RSI_VALIDATION.md#怎样复核同系列偏好) | 同一批匿名产物交叉盲评，按任务对照专家分差。 |
| 失败轨迹有没有额外帮助？ | [Agent Self-Improvement with Frozen Weights](https://arxiv.org/abs/2611.11342) | 用相同搜索流程对比可见与不可见的失败轨迹，分别检查单步任务和完整对话。 |

## 四个 RSI 评测对照

预算按一次运行记录。SEAGym 使用论文主实验配置，Flex-RSI 列出两个任务的预算示例。[四项复跑说明](BENCHMARK_RUNS.md)

| 评测 | 测什么 | 允许改什么 | 给多少预算 | 怎么选候选 | 最终怎么验收 |
| --- | --- | --- | --- | --- | --- |
| **SEAGym** | 测 Agent 随任务批次更新运行框架后，能否迁移到新题并维持旧任务表现。主实验使用 Terminal-Bench 2.0 和 HLE 文本题。 | 按方法更新提示、上下文、记忆、工具或运行逻辑。基座权重、任务与验证器固定。 | 主实验 5 个 epoch，每批 20 题，每批尝试更新 1 次，共 20 次。通常单题 30 分钟，并发 16，另记录实际 token 和时间。 | 训练轨迹驱动各方法自己的更新规则。每个 epoch 冻结快照做验证，论文主结果表选验证分最高的快照。 | 用独立同分布题、跨领域题测迁移，用旧题重放定位回归和遗忘，同时记录成本。[论文 §3–4、附录 B](https://arxiv.org/html/2606.17546v1#S3) · [官方仓库](https://github.com/antropy-research/SEAGym) |
| **Singularity-Bench**（论文 v2） | 各做一个端到端系统，覆盖预训练、中训练、RL 后训练、推理引擎、编码 Agent 运行框架和集群调度。 | 从最小起点自行实现和优化核心系统。任务各有约束，例如中训练的模型架构和分词器固定，后训练限定使用 RL。 | 前四项各 4×GB300、12 小时。编码 Agent 运行框架 1×GB300、6 小时，开发限 500 万聊天 token 和 2,000 万嵌入 token。集群调度为四节点共 16×GB300、4 小时。时限为优化阶段。 | Agent 在预算内用各题允许的开发反馈做实验，自选提交模型或实现。 | 独立验证器按各任务指标打分，例如中训练追加固定 RL 后测隐藏任务。每项与同硬件人类基线归一后等权平均，基线为 1，有效成绩缺失的项记 0。[论文 §3、表 2](https://arxiv.org/html/2611.16591v2#S3) |
| **PostTrainBench**（v1.2） | 给 CLI Agent 一个指定基座和一个目标，测它能否自主完成模型后训练。v1.2 为 4 个基座 × 6 个目标，论文初版为 7 个目标。 | 自选数据、训练代码、方法和超参，更新指定基座的权重。评测程序和模板固定，测试题独立于训练。 | 每个基座与目标组合各给 1×H100、10 小时。 | Agent 自行迭代，用合规数据和中间评估比较候选，最后提交一个模型 checkpoint。 | 审计模型身份和数据污染，对最终模型按目标以 1、3 或 5 个种子测分并取均值，再按目标加权汇总。[论文 §2](https://arxiv.org/html/2603.08640v2#S2) · [v1.2 官方说明](https://posttrainbench.com/blog/posttrainbench-1-2/) |
| **Flex-RSI** | 测 Agent 能否同时改善任务解法和自己的运行框架。论文覆盖机器人操作、推理、生成、3D 重建、感知和基础设施等 24 个任务。 | 执行器改解法，改进器可改执行器的提示、工具和流程，也可改自身指令与接纳规则。受测模型权重、评分器、数据划分和预算计量固定。 | 按任务限制时间、GPU 小时、token、费用、验证次数和轮数。例如 ARC-AGI 为 10 小时、0 GPU·h，RoboDojo 每个子任务为 24 小时、256 GPU·h。 | 由独立验证集决定去留。默认要求候选分数较当前版本的增量严格大于起始解重复评估所得的两倍标准差。改进器可调门槛。 | 运行结束后在隐藏测试集上给最终解打分，并报告相对起始解的提升。[论文 §3](https://arxiv.org/html/2611.08946v1#S3) · [逐任务预算表](https://arxiv.org/html/2611.08946v1#A2.T10) |

## 从示例开始

- 先用[图书馆回归演示](https://pyramiding.github.io/awesome-rsi/demo/library-regression/)比较两种采纳规则。验收页会显示两组同样修对优化题时，哪一组丢了原来答对的题。
- 再用[火星采样实验](https://pyramiding.github.io/awesome-rsi/demo/mars-rover/)比较两种搜索顺序。把每组预算从 2 次改到 8 次，观察留出场景分差何时缩小，以及路线为何随保留规则变化。

| 可试的问题 | 起点 | 先核对的输出 |
| --- | --- | --- |
| SQL 结果怎样成为训练奖励？ | [Agent Lightning v0.3.0 · Spider](https://github.com/microsoft/agent-lightning/blob/v0.3.0/examples/spider/README.md) | 对照模型 SQL、实际执行结果和评分逻辑。新版 [v1.0.4 Quick Start](https://github.com/microsoft/agent-lightning/blob/v1.0.4/docs/01-quick-start.md) 使用 Calc-X 和 GPU 环境。 |
| 一次经验能否帮到下一次？ | [ACE Quick Start](https://kayba-ai.github.io/agentic-context-engine/latest/getting-started/quick-start/) · [Hermes 技能](https://hermes-agent.nousresearch.com/docs/user-guide/features/skills) | 比较更新前后的上下文或技能内容，复跑相似任务和留出任务。 |
| 如何用单一指标筛选程序变体？ | [AIDE ML 房价预测](https://github.com/WecoAI/aideml/tree/v0.2.2) · [OpenEvolve 函数最小化](https://github.com/algorithmicsuperintelligence/openevolve/blob/v0.4.1/examples/function_minimization/config.yaml) | 保存初始指标、候选、选中版本和迭代预算。 |
| 如何把任务生成与轨迹归因接入训练？ | [AgentEvolver AppWorld](https://github.com/modelscope/AgentEvolver/blob/a5a8db8689d6493b028107dcb4c27415441581dc/examples/basic.yaml) | 用基础配置和完整配置对照采样、经验和奖励。 |

## 给 DataAgent 做一个小实验

以“减少业务指标口径错误”为目标。先用 GEPA 比较外置提示词的候选版本，再用 SelfImprove-Bench 和 RecurSciBench 的思路检查迁移。

1. **冻结基线。** 记录模型版本、只读数据快照、指标定义、评分器和每题工具预算。样例覆盖口径选择、日期窗口、JOIN 重复计数、权限与无答案场景。
2. **划分优化题和留出题。** 用历史失败轨迹和优化题产生候选提示。留出题按业务主题或模式划分，例如将售后指标或不同的数据表结构保留给验收。
3. **记录可解释的收益。** 主指标可用结果正确率和口径命中率。同步记录原有通过题的退化、越权与误拒答、工具调用次数和延迟。
4. **用同样条件比较。** 给基线与候选相同的快照、预算和评分器。保留数据查询证据、失败样例和版本差异，便于审核与复测。

继续向 RSI 推进时，可以把改进对象从提示扩展到候选生成或实验调度策略。为改进器本身保留独立的版本和评测记录，检验换用它后下一轮是否更省成本或更容易发现有效改动。

可对照 [OpenAI 内部 Data Agent 的工程案例](https://openai.com/index/inside-our-in-house-data-agent/)。把会话外可复用的纠正整理成经确认的记忆，再用人工维护的标准 SQL 和实际结果集做回归。

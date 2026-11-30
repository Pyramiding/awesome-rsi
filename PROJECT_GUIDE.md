# 项目试读路线

## 理解自我改进的循环

1. **DGM** 从候选档案入手，沿一版 Agent 的父代、改动和基准分数追到后续候选。 [项目介绍](https://sakana.ai/dgm/) · [代码](https://github.com/jennyzzt/dgm)
2. **RRSI** 在固定底座模型条件下比较有约束与无约束的 harness 更新。关注允许修改的组件、候选选择规则，以及不同任务上的迁移与 token 开销。 [项目页](https://regularized-rsi.com/) · [论文](https://arxiv.org/abs/2609.24972)
3. **AIDE²** 对照研究任务的内循环和 Agent 版本的外循环，核对外循环如何验收版本，再看留出任务是怎样设置的。 [论文](https://arxiv.org/abs/2609.26457)
4. **OpenRSI 与 RSI-Env** 用来对照权重和运行逻辑同时变化时，如何确认收益来自模型、搜索预算、经验积累还是二者交互。 [OpenRSI](https://github.com/FrontisAI/OpenRSI) · [RSI-Env](https://arxiv.org/abs/2611.01736)

## 了解自动实验

- **Karpathy autoresearch** 从固定训练时限和一个验证指标入手，读实验如何记录和筛选。 [README](https://github.com/karpathy/autoresearch)
- **pi-autoresearch v2.0.0** 看通用实验的指标、必过检查、回退和日志如何从同一次执行产生。适合读已有代码库的实验接入方式。 [版本说明](https://github.com/davebcn87/pi-autoresearch/releases/tag/v2.0.0)
- **GEPA** 看评测器怎样把失败原因变成候选修改的反馈。先读快速示例，再对照论文的候选选择。 [仓库](https://github.com/gepa-ai/gepa) · [论文](https://arxiv.org/abs/2507.19457)
- **Prime Agent** 看运行中的状态如何累积，以及哪些补充指令和技能可以更新并回退。 [仓库](https://github.com/PrimeIntellect-ai/prime-agent)

## 评估改进能不能迁移

| 问题 | 材料 | 检查方式 |
| --- | --- | --- |
| 是否适应了更陌生的任务？ | [SelfImprove-Bench](https://arxiv.org/abs/2611.02797) | 按场景、难度和任务族分层报分。 |
| 是否只是换来更高的平均分？ | [RecurSciBench](https://arxiv.org/abs/2611.32508) | 保留题级前后结果，单列退化与跨领域迁移。 |
| 是否来自更高的工具或推理预算？ | [Flex-RSI](https://arxiv.org/abs/2611.08946) · [RSI-Exam](https://rsi-exam.ai/blog.html) | 固定预算与评分器，对照没有更新的原版本。 |

## 给 DataAgent 做一个小实验

以“减少业务指标口径错误”为目标。先用 GEPA 比较外置提示词的候选版本，再用 SelfImprove-Bench 和 RecurSciBench 的思路检查迁移。

1. **冻结基线。** 记录模型版本、只读数据快照、指标定义、评分器和每题工具预算。样例覆盖口径选择、日期窗口、JOIN 重复计数、权限与无答案场景。
2. **划分优化题和留出题。** 用历史失败轨迹和优化题产生候选提示。留出题按业务主题或模式划分，例如将售后指标或不同的数据表结构保留给验收。
3. **记录可解释的收益。** 主指标可用结果正确率和口径命中率。同步记录原有通过题的退化、越权与误拒答、工具调用次数和延迟。
4. **用同样条件比较。** 给基线与候选相同的快照、预算和评分器。保留数据查询证据、失败样例和版本差异，便于审核与复测。

继续向 RSI 推进时，可以把改进对象从提示扩展到候选生成或实验调度策略。为改进器本身保留独立的版本和评测记录，检验换用它后下一轮是否更省成本或更容易发现有效改动。

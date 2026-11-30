# 公开分享与技术方案

[在网页筛选公开分享](https://pyramiding.github.io/awesome-rsi/?category=sharing#library) · [在网页筛选技术方案](https://pyramiding.github.io/awesome-rsi/?category=technical-guide#library)

## 公开视频与逐字稿

| 日期 | 材料 | 阅读重点 |
| --- | --- | --- |
| 2026-11-12 · 场次 | [Armin Ronacher · The Software Atelier](https://ai.engineer/code/2026/talks/armin-ronacher) | 约 42:11 讨论 pi-autoresearch。结合自己的固定目标和预算，比较通用 Agent 与专门实验组件的成本。主办方页有分段回放和机器转写。 |
| 2026-07-30 · 讲者团队发布 | [Richard Socher · First Steps Toward Automated AI Research](https://about.you.com/resources/richard-socher-ai-engineer-eureka-machine-recursive-self-improvement) | 对照 nanochat 的单轮时限、总搜索时长和多随机种子评测。 [大会回放](https://ai.engineer/talks/pWXUkLP9uWM-first-steps-toward-automated-ai-research) |
| 2026-03-20 · 视频发布 | [Andrej Karpathy 与 Sarah Guo · AutoResearch and the Loopy Era of AI](https://www.youtube.com/watch?v=kwSVtQ7dziU) | 从作者解释看怎样把研究拆成可执行的迭代步骤，再读 [仓库实验说明](https://github.com/karpathy/autoresearch)。 |

## 技术方案与工程案例

| 日期 | 材料 | 可以复用的设计 |
| --- | --- | --- |
| 2026-11-19 · 发布 | [OpenAI · Performance Factory](https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/) | 用同一个任务记录性能告警、Agent 的诊断、人工审核与上线后的回验。 |
| 2026-05-26 · 工作坊 | [Autonomous Agent Learning in Production](https://bauplanlabs.github.io/SAO-workshop/papers/86.pdf) | 从生产流量冻结评测快照，用分数、成本和延迟等目标比较候选。对照历史回归、热点问题和常见流量的采样。 [工作坊](https://bauplanlabs.github.io/SAO-workshop/) |
| 2026-01-29 · 发布 | [OpenAI · Inside our in-house data agent](https://openai.com/index/inside-our-in-house-data-agent/) | 保存用户确认的业务口径，分开个人与全局记忆。用标准 SQL 和真实结果集检验问数改动。 |
| 2026-01-09 · 发布 | [Anthropic · Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) | 从失败轨迹建题，区分执行轨迹与最终环境结果，组合代码、模型和人工判分。 |

找具体代码和示例，见 [项目试用路线](PROJECT_GUIDE.md#从示例开始)。

# 国内外社区资料

收录 **30 条**公开讨论、实操教程、源码导读和团队复盘。每条提供原文、发布日期、中文导读与证据范围。

[全部社区资料](https://pyramiding.github.io/awesome-rsi/?category=community#library) · [国内](https://pyramiding.github.io/awesome-rsi/?category=community&region=domestic#library) · [海外](https://pyramiding.github.io/awesome-rsi/?category=community&region=overseas#library) · [知乎](https://pyramiding.github.io/awesome-rsi/?category=community&platform=zhihu#library) · [CSDN](https://pyramiding.github.io/awesome-rsi/?category=community&platform=csdn#library) · [掘金](https://pyramiding.github.io/awesome-rsi/?category=community&platform=juejin#library) · [SegmentFault 思否](https://pyramiding.github.io/awesome-rsi/?category=community&platform=segmentfault#library) · [Hacker News](https://pyramiding.github.io/awesome-rsi/?category=community&platform=hacker-news#library) · [Reddit](https://pyramiding.github.io/awesome-rsi/?category=community&platform=reddit#library) · [Hugging Face](https://pyramiding.github.io/awesome-rsi/?category=community&platform=hugging-face#library)

按内容类型浏览 [实测](https://pyramiding.github.io/awesome-rsi/?category=community&type=experiment#library) · [教程](https://pyramiding.github.io/awesome-rsi/?category=community&type=tutorial#library) · [源码导读](https://pyramiding.github.io/awesome-rsi/?category=community&type=source-guide#library) · [团队复盘](https://pyramiding.github.io/awesome-rsi/?category=community&type=retrospective#library) · [讨论](https://pyramiding.github.io/awesome-rsi/?category=community&type=discussion#library)

按发布时间浏览 [最近一个月](https://pyramiding.github.io/awesome-rsi/?category=community&period=1m#library) · [最近三个月](https://pyramiding.github.io/awesome-rsi/?category=community&period=3m#library) · [最近半年](https://pyramiding.github.io/awesome-rsi/?category=community&period=6m#library) · [从最早发布看起](https://pyramiding.github.io/awesome-rsi/?category=community&sort=oldest#library)

部分知乎文章会限制自动化访问，本索引从可见的知乎原文索引核对标题、署名、日期和内容。社区体验与案例的结果按文中环境理解。

## 中文社区

| 原文 | 平台与作者 | 发布日期 | 阅读重点 |
| --- | --- | --- | --- |
| [不换模型，只改 Agent 外壳：多考 11.5 分](https://juejin.cn/post/7703594131280789544) | 掘金 · 高调的涵涵 | 2026-11-03 | 梳理 Harness² 的框架候选生成、反馈归因、改进复用和预算检查。 中文论文导读。标题中的分数为上游作者结果，阅读时按原论文的设置理解。 |
| [Agent 评测满分，为什么还不能上线？Python 实战：拦住越权与回归的发布门禁](https://www.langchain.cn/t/topic/1065) | LangChain 中文社区 · admin | 2026-10-28 | 用 Python 标准库样例分别校验回答、行动和终态，并通过硬条件拦截回归。 样例使用 12 条合成记录，在本地演示如何拆分验收条件。 |
| [从 LOOP 到图探索 —— 算法模型的 AutoResearch 自进化系统架构演进之路](https://segmentfault.com/a/1190000048367287) | SegmentFault 思否 · 美团技术团队 | 2026-10-22 | 用显式状态机协调候选分支、实验与汇总，用持久化状态衔接长时间训练。 团队公布两个建模项目的使用经验。对比结果取决于文章所列任务和实验资源。 |
| [〖hermes-agent〗Hermes Agent 自我进化系统 — 完整讲解](https://blog.csdn.net/zhonglinzhang/article/details/165239935) | CSDN · 张忠琳 | 2026-09-21 | 分别追踪 Background Review、空闲技能维护和 /learn 三条写入路径。 源码导读可用来核对触发时机和写入位置。没有独立的效果评测。 |
| [Harness-Bench 论文解析：为什么 Agent 能力不能只看模型](https://blog.csdn.net/weixin_36893273/article/details/165743017) | CSDN · 添财小哥 | 2026-09-17 | 介绍如何固定底座模型，比较不同 harness 在同一组任务中的运行结果，并检查成本。 中文论文导读，实验数据由原始研究报告。 |
| [LlamaFactory 团队最新发布 PenguinHarness，在 AMD GPU 上本地跑通一个自我进化的 Agent](https://zhuanlan.zhihu.com/p/2077096802185131646) | 知乎 · AMD中国 · 张宁、高钰洋、郑耀威 | 2026-08-30 | 固定本地模型，按失分轨迹改写 AGENTS.md，使用同一评分规则保留或回滚改动。 团队在 AMD GPU 和 Ollama 上的单任务多次试验。可核对改进来自哪条指令和对应评分。 |
| [DeepSeek Harness 是自进化 Agent 的基石](https://zhuanlan.zhihu.com/p/2073839461658636357) | 知乎 · 海外独角兽 | 2026-08-20 | 从 Cordis 的插件化和热重载设计出发，讨论怎样替换和回退 Agent 运行组件。 社区技术解读和初步试用。文中指出学习闭环和独立评测仍需补齐。 |
| [LangSmith全链路追踪与评估体系实战](https://deepseek.csdn.net/6a7db52510ee7a33f29aa2b6.html) | CSDN · 大模型启示录 | 2026-08-13 | 教程介绍采集调用轨迹、组织用例并分别评估最终回答与中间行动的做法。 示例代码和架构建议，可用于搭建评测入口。 |
| [从超级个体到超级组织：1688 数据中心 Multi-Agent 研发小队实录](https://zhuanlan.zhihu.com/p/2062894829776924859) | 知乎 · 阿里云开发者 · 1688 数据中心 | 2026-07-29 | 以统一工作流、人工审批和定期冒烟测试跟踪问题，把 SQL 口径修正与失败轨迹回写到团队规范。 团队实践复盘。原文指出复杂任务仍需人工介入，知识过时检测待完善。 |
| [[Agent] ACE（Agentic Context Engineering）和Dynamic Cheatsheet学习笔记](https://blog.csdn.net/ZDO0S9l3S/article/details/163166826) | CSDN · 黄河123长江 | 2026-07-24 | Python 小样例按关键词加载相关速查条目，再根据用户纠正改写条目。 样例用模拟回答和手写规则，适合看数据流和更新边界。 |
| [DEV.to上一个陌生人让我跑实验。600次API调用后，他说："这个分析你提前注册了吗？"](https://juejin.cn/post/7662632306675138594) | 掘金 · YuhaoLin2005 | 2026-07-15 | 用 2×2 实验分别比较规则表达和外部验收门。作者记录先写假设和评分方式、再执行 600 次调用的过程。 社区作者自定义评分、单模型和单环境实验。重点看假设如何被实际结果修订。 |
| [从Vibe Coding到Harness—— 一套大仓AI工程化实战](https://zhuanlan.zhihu.com/p/2057861765526991750) | 知乎 · 腾讯技术工程 · fitchzheng、leoshli | 2026-07-07 | 团队用脚本检查和基线比较跟踪重复失败，将可复用修正写回 Skill 和文档，再由人工审核关键改动。 团队对 TAB 开发场景的复盘。重点看约束如何进入下一轮，结果限于该工作流。 |
| [今日开源[第18期]karpathy/autoresearch](https://www.cnblogs.com/zhang-yd/p/20525035) | 博客园 · zhang-yd | 2026-06-15 | 沿开源项目结构梳理数据准备、训练与结果记录，并讨论反复用同一验证集筛候选的局限。 社区源码导读，文章以可查的实现为依据。 |
| [如何更科学、方向可控的实现 Skill 的“自进化”?](https://developer.aliyun.com/article/1740824) | 阿里云开发者社区 · 飞樰 | 2026-06-11 | 并排比较 Trace2Skill、EvoSkill 和 SkillOpt 使用的轨迹来源、反馈信号和验证方式。 社区论文导读。对照结果、任务分割及具体配置见各上游论文与项目。 |
| [深入源码：Hermes Agent 如何实现 "Self-Improving"](https://zhuanlan.zhihu.com/p/2035359235941384999) | 知乎 · 千问云 | 2026-05-12 | 追踪会话记忆快照、技能写入和超限反馈，解释模型怎样根据容量限制挑选或缩减条目。 按作者检查的源码版本解读实现。对实际效果的独立验证仍需另做。 |
| [我把 Karpathy 的 AutoResearch 搬到了软件开发领域，效果炸了](https://segmentfault.com/a/1190000047721666) | SegmentFault 思否 · 百度Geek说 | 2026-04-21 | 把保留或回退的试验流程用到功能开发，加入测试与交叉审核，并附一次完整操作回放。 团队公开案例，回放可读。耗时和效果限于文中场景。 |
| [从“越用越好用”的 AI Agent 说起：测试开发如何打造自己的专属智能体？](https://juejin.cn/post/7628906010455441443) | 掘金 · 测试人 | 2026-04-16 | 用 OpenClaw 工作区的 Markdown 记忆回写说明如何保留用户纠错和复用用例模板。 源码学习和示例教程。文章没有量化对照结果。 |
| [Hermes Agent 24k star，跑一周值不值得切换？](https://www.v2ex.com/t/1205463) | V2EX · Kaeser | 2026-04-13 | 作者记录一周试用，并举例说明自动生成的技能遗漏了分支前置条件。 单人试用帖，发布在 V2EX 推广板块。原文没有受控对照。 |
| [智能体四大设计模式之 Reflection（反思模式）：迭代优化的艺术](https://mcp.csdn.net/6a2e2d70662f9a54cb7eb340.html) | CSDN · 大靠山 | 2026-04-12 | 用 LangGraph 演示生成和评审节点交替，上一轮反馈进入下一轮生成，到达迭代上限时结束。 教学示例覆盖任务内修订。可检查退出条件和每轮携带的状态。 |
| [你睡一觉，AI 帮你试了一百种方案——Karpathy 的 AutoResearch 是怎么回事](https://gitcode.csdn.net/69d223a60a2f6a37c59d22e5.html) | CSDN · AtomGit 社区 · qq_41862844 | 2026-04-05 | 从项目文件分工理清固定预算、可修改的训练代码和冻结的评估逻辑，说明候选如何保留或回退。 社区项目导读。模型训练的实验结果以作者仓库和日志为准。 |

## 海外社区

| 原文 | 平台与作者 | 发布日期 | 阅读重点 |
| --- | --- | --- | --- |
| [My Mnemosyne benchmark results, and why I'm looking at alternatives](https://www.reddit.com/r/hermesagent/comments/1xer2wi/my_mnemosyne_benchmark_results_and_why_im_looking/) | Reddit · u/Ch0sen84 | 2026-10-25 | 用个人记忆库副本和 24 道改写问题，比较几种检索设置与纯向量基线的召回与延迟。 小题集和特定版本的个人实验。跟帖指出会话作用域可能解释部分问题，归因尚未定论。 |
| [Beyond Model Weights: What Can We Actually Improve in AI Agent Harnesses?](https://huggingface.co/blog/lucas1026/beyond-model-weights-what-can-we-actually-improve) | Hugging Face · Xin lucas-Yu | 2026-10-23 | 综述作者讨论如何跟踪失败、改动、证据和适用条件，以及怎样用同预算比较保留经验与重置。 既有研究的综述和实验设计建议，提供可浏览的研究图谱。 |
| [Benchmarked my agent's memory against its own live corpus — and caught my shipped hybrid ranker at 0.275 recall@5 while its own BM25 leg scored 0.925](https://www.reddit.com/r/OpenSourceAI/comments/1vrmz07/benchmarked_my_agents_memory_against_its_own_live/) | Reddit · u/Alexender_Grebeshok | 2026-08-18 | 用 40 道标注查询及应排除的近重复文档检查记忆检索回归，再分别检查 BM25、向量和融合结果。 项目作者在自有语料上的实验。代码和改动记录可阅读，结果尚未跨语料复核。 |
| [PhysicsIntern: from an Autonomous Benchmark-runner to a Research Sidekick](https://huggingface.co/blog/dlouapre/physics-intern) | Hugging Face · David Louapre | 2026-06-11 | 把固定多角色流程改成研究员可介入的技能组合，用 Git 文件保存推导、审阅与数值验算，独立检查通过后更新记录。 早期系统报告 CritPt 对照分数，新系统主要通过作者的实际研究案例展示工作流。 |
| [When does autoresearch need a human?](https://huggingface.co/blog/ProlificAI/autoresearch-hitl-experiment) | Hugging Face · Nora Petrova、Viviana Márquez | 2026-05-21 | 安排 50 次自主尝试，再由研究者介入探索新配方，并为五种模型收集约 1500 条盲评。 单个小模型与偏好数据集的团队实验，公开人工标注。自动指标与人工偏好部分吻合。 |
| [Show HN: Autocrit – an agent loop that builds and tests web prototypes](https://news.ycombinator.com/item?id=47650173) | Hacker News · 4di | 2026-04-05 | 角色 Agent 在浏览器里执行任务，再把评分与反馈交给编码 Agent。系统保留评分改善，回退失败尝试。 作者原型与开源实现。角色为模拟用户，原帖没有真实用户研究。 |
| [I raced two DGX Sparks against each other using autoresearch. They independently converged on the same solution.](https://www.reddit.com/r/LocalLLaMA/comments/1s0ag7d/i_raced_two_dgx_sparks_against_each_other_using/) | Reddit · u/Cinergy2050 | 2026-03-22 | 两台相同设备从共同基线按同一预算独立优化验证指标，作者报告两次搜索都转向较浅模型和较小批量。 发帖人单次对照。讨论区指出验证指标与泛化需要分别检查，原帖未附完整复现包。 |
| [autoresearch on CIFAR-10](https://www.reddit.com/r/computervision/comments/1rwjpk7/autoresearch_on_cifar10/) | Reddit · u/ABIWIN | 2026-03-17 | 作者移植到 CIFAR-10，比较 1 分钟与 5 分钟预算以及不同实验说明，公开搜索日志和代码。 首轮实验反复使用测试集选优，作者在讨论后补做多个随机种子的复跑。 |
| [Show HN: Autoresearch@home](https://news.ycombinator.com/item?id=47343935) | Hacker News · austinbaggio | 2026-03-11 | 参与者各自执行固定预算的训练并回传结果。更优验证损失更新共享基线，成功和失败记录可供他人读取。 作者公布协作设计与代码。帖子讨论验证与共享搜索，尚无受控的单 Agent 对照。 |
| [GEPA on Observable Notebook coding](https://news.ycombinator.com/item?id=44885139) | Hacker News · tlarkworthy | 2025-08-13 | 发帖人用公开 Notebook 展示如何根据任务执行轨迹补充原提示缺失的语法和标准库规则。 标题是对 HN 评论内容的简述。实验覆盖作者的 Observable 编程任务集。 |

[返回项目首页](README.md) · [收录规则](METHODOLOGY.md) · [更新记录](UPDATES.md)

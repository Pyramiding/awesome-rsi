# 更新记录

## 2026-12-18 · 改进器验证与裁判偏差

- 新收录 RSI-Compass、RSI-Drift、RSI-Audit 和 Codar-Bio-Bench，原 RSI-Exam 条目更新至 1.0。[五项评测对照与复核示例](RSI_VALIDATION.md)
- 增加 [8 篇论文](PAPERS.md#改进器与裁判)，其中 3 篇来自 ICML、NeurIPS 和 ACL 主会。当前 **136 条资料**，包括 **72 篇论文**、**11 项评测与环境**。评测条目所附论文不再重复计数。
- 在网页搜索 [改进器验证](https://pyramiding.github.io/awesome-rsi/?q=%E6%94%B9%E8%BF%9B%E5%99%A8%E9%AA%8C%E8%AF%81#library) 或 [裁判与奖励](https://pyramiding.github.io/awesome-rsi/?q=%E8%A3%81%E5%88%A4%E4%B8%8E%E5%A5%96%E5%8A%B1#library)，各条详情可跳到专题里的其他原文。
- 更新 pi-autoresearch v2.4.0、Prime Agent v0.10.8、Agent Lightning v1.0.4 和 Hermes Agent v1.0.7 的发布入口，核对全部 23 个代码入口的 Star 数及默认分支提交。

## 2026-12-01 · 两个浏览器实验

- [图书馆回归演示](https://pyramiding.github.io/awesome-rsi/demo/library-regression/)加入仅按优化题选候选的对照，展示采纳路径、退化题及留出成绩。[演示与复跑](demo/library-regression/README.md)
- [火星采样实验](https://pyramiding.github.io/awesome-rsi/demo/mars-rover/)支持为两组设定相同的候选预算，验收时展示 1–10 次预算的结果及留出场景路线图。[演示与复跑](demo/mars-rover/README.md)

## 2026-12-01 · 火星采样实验

- 新增 [火星采样实验](https://pyramiding.github.io/awesome-rsi/demo/mars-rover/)。在相同候选预算下对比固定顺序和自适应搜索，逐轮记录路线规划规则、回归检查和采纳决定，最后打开独立场景的路线、科学分和耗电对照。[实验设计与复跑](demo/mars-rover/README.md)
- 首页可直达实验。逐轮页面突出候选的去留依据，验收页补充完整预算下的复跑结果，实验说明新增 3–5 分钟演示流程。

## 2026-12-01 · RSI 评测专题

- 收录 SEAGym 和 Singularity-Bench，与已收录的 PostTrainBench、Flex-RSI 整合为 [网页版 RSI 评测专题](https://pyramiding.github.io/awesome-rsi/?q=RSI%20%E8%AF%84%E6%B5%8B%E4%B8%93%E9%A2%98#library)。全站共 **124 条资料**。
- 四项详情均链接到原始论文和 [评测对照表](PROJECT_GUIDE.md#四个-rsi-评测对照)。
- 增加 [四项复跑说明](BENCHMARK_RUNS.md)，按版本标注可执行入口、环境和输出，区分作者报告与本站运行记录。
- 发布 [图书馆回归演示](https://pyramiding.github.io/awesome-rsi/demo/library-regression/)。浏览器根据虚构借阅记录计算每轮候选的结果，展示 1 次回退、2 次保留以及留出题从 1/3 到 3/3。

## 2026-12-01 · 2026 RSI 精选论文

- 补录 @omarsar0 年度推荐中的 10 篇论文和 1 篇综述。论文分类增至 **64 篇**，全站共 **122 条资料**。[论文索引](PAPERS.md#2026-rsi-精选) · [网页版筛选](https://pyramiding.github.io/awesome-rsi/?category=research&q=2026%20RSI%20%E7%B2%BE%E9%80%89#library)
- 核对了 4 篇的会议去向，包括 COLM 主会、NeurIPS 主会与工作坊、RecSys 行业赛道。

## 2026-11-30 · 资料索引卡片

- [论文](https://pyramiding.github.io/awesome-rsi/?category=research#library)使用带会议信息栏的单列列表，同时标出研究主题和预印本首发日期。
- [落地项目](https://pyramiding.github.io/awesome-rsi/?category=implementation#library)卡片增加改进对象、GitHub 直达入口、许可证和已收录版本。
- [社区资料](https://pyramiding.github.io/awesome-rsi/?category=community#library)卡片把平台、地区、作者和时间提到标题前，并标出内容类型。

## 2026-11-30 · 首页与资料库布局

- [首页](https://pyramiding.github.io/awesome-rsi/)增加可点击的分类概览，推荐阅读采用 AutoResearch 主卡和三张补充阅读卡片。
- [资料库](https://pyramiding.github.io/awesome-rsi/#library)在宽屏增加带条目数的分类侧栏，窄屏使用分类下拉框。

## 2026-11-30 · 筛选体验与专题关联

- 结果数下方显示可单独移除的筛选标签。手机端可以按需展开细筛选，零结果时可查看单项移除建议。
- AutoResearch 专题串联项目、CSDN 中文导读、CIFAR-10 复跑和 Hacker News 协作实验。在各条资料的详情中可以查看其他原文及证据说明。 [打开项目卡片](https://pyramiding.github.io/awesome-rsi/?category=engineering&q=karpathy%2Fautoresearch#library)

## 2026-11-30 · 社区资料与分页

- 新增 **30 条**[国内外社区资料](COMMUNITY.md)，全站共 **111 条资料**。覆盖知乎、CSDN、掘金、思否、V2EX、Hacker News、Reddit 和 Hugging Face 等。
- [网页版](https://pyramiding.github.io/awesome-rsi/#library)每页展示 12 条。页码可与关键词和筛选条件一起分享。
- [网页版社区资料](https://pyramiding.github.io/awesome-rsi/?category=community#library)新增地区和平台筛选，可与关键词及分页一起使用。
- 社区卡片标明内容类型，可在地区、平台和关键词筛选中叠加实测、教程、源码导读、团队复盘或讨论。
- 社区资料可按最近一个月、三个月或半年筛选，并按发布时间从最新或最早浏览。筛选、排序和页码可一并分享。

## 2026-11-30 · 网页视觉更新

- [网页版](https://pyramiding.github.io/awesome-rsi/) 使用深色版式，首屏新增渐变光晕和动态网格。背景动效可暂停，系统选择减弱动态效果时显示静态封面。
- [论文卡片](https://pyramiding.github.io/awesome-rsi/?category=research#library) 改为双层底板，分开标题、摘要和发表信息。鼠标悬停时卡片会轻微上浮。
- [资料卡片](https://pyramiding.github.io/awesome-rsi/#library) 和推荐阅读沿用双层底板及悬停上浮，八个分类各用一种强调色，并保留分类标签。

## 2026-11-30 · 网页论文筛选

- [网页版论文区](https://pyramiding.github.io/awesome-rsi/?category=research#library) 新增会议、会议年份与赛道下拉筛选，可与关键词叠加。链接会保留筛选条件。
- 增加自训练与纠错、Agent 工作流与记忆、自动科研与评测三个主题，可与会议筛选组合。

## 2026-11-30 · 学术会议论文扩充

- 新增 **42 篇论文**，论文分类增至 **53 篇**，全站共 **81 条资料**。新增 37 篇主会论文（含已录用），以及 2 篇 Findings、1 篇基准赛道、1 篇行业赛道和 1 篇工作坊论文。
- 更新 5 篇已有论文的会议去向。新建 [按主题浏览的论文索引](PAPERS.md)，网页版支持按会议名、年份或赛道检索。

## 2026-11-30 · 论文补录

- 新增 **9 篇论文**，总计 **39 条资料**。包括 5 篇 2026 年 10–11 月论文，以及 4 篇较早的基础与对照工作。
- 每篇记录初次预印本日期、改进对象、实验结论和证据范围。新增材料可从 [README 研究论文](README.md#研究论文) 和 [网页论文筛选](https://pyramiding.github.io/awesome-rsi/?category=research#library) 查阅。

## 2026-11-30 · 网页版和落地资料

- 发布 [网页版](https://pyramiding.github.io/awesome-rsi/)，支持组合搜索与分类筛选、链接分享，以及直接打开一手材料。
- 新增 **13 条**，总计 **30 条资料**、**19 个公开代码入口**。
- 新增 **6 个落地项目**。Agent Lightning（含旧版 Spider 示例）、Hermes Agent、Agentic Context Engine、AIDE ML、AgentEvolver 和 OpenEvolve。
- 新增 **3 场公开分享和 4 份技术方案**。实录、原始日期与阅读重点见 [公开分享和技术方案](TALKS.md)。

## 2026-11-30 · 初版

首批收录 **17 条资料**，其中 **13 条**含公开代码入口。用 2026 年 9–11 月发布作为近期观察窗口，同时保留对照所需的早期资料。

- 核对了近期版本 pi-autoresearch v2.0.0、Prime Agent v0.10.5 和 ShinkaEvolve v0.0.8 的 GitHub 发布记录。
- 纳入 RRSI 与 AIDE² 的自改进实验，以及 11 月的 RSI-Env、SelfImprove-Bench、Flex-RSI 和 RecurSciBench。
- 用 DGM、SICA、MGM、RHI 和 OpenRSI 补齐代码改写、运行逻辑改写及权重训练联动的对照。
- 记录 13 个公共仓库的累计 Star、所见许可证和默认分支版本。快照字段见 [resources.json](resources.json)。
- 结合 [Awesome Data Agents](https://github.com/Pyramiding/awesome-data-agents) 的工程视角，增加 [现有 DataAgent 的试用路线](PROJECT_GUIDE.md#给-dataagent-做一个小实验)。

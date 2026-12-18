# 收录规则

当前快照为 **2026-12-18（Asia/Shanghai）**。每条记录都以作者、项目、代码仓库或论文原页为主，保留原始项目名和中文注释。条目说明改进对象、反馈来源和可核对的证据。

| 分类 | 收录标准 |
| --- | --- |
| `agent-rsi` | 有公开实现的 Agent 自改写实验，验证过的 Agent 或 harness 版本可继续参与下一轮。 |
| `model-harness` | 有公开实现或产物入口的模型训练、经验与 Agent 运行逻辑联动。 |
| `engineering` | 自动跑实验、优化程序、提示、技能或状态的工程组件，对照其默认改进对象。 |
| `implementation` | 有公开代码和可查示例或使用文档的实践入口，标明版本、启动条件与可以观察的结果。 |
| `evaluation` | 公开说明任务、反馈、干预条件或版本选择规则的评测和环境。 |
| `sharing` | 有作者或主办方公开实录、逐字稿或讲义的技术分享。 |
| `technical-guide` | 第一方工程案例、技术方案或可复用的评测设计，标明它验证的范围。 |
| `research` | 以论文为入口的自改进方法、实验及其评测对照。 [论文索引](PAPERS.md) |
| `community` | 国内外社区的公开讨论、实测、教程和源码导读。记录平台、作者、原帖日期及证据范围。 [社区索引](COMMUNITY.md) |

社区条目的 `community.region` 按刊载平台分为国内（`domestic`）或海外（`overseas`），`community.platform` 记录可用于筛选的平台标识。CSDN 的 AtomGit、MCP 和 DeepSeek 子社区与 CSDN 博客统一归于 `csdn`。

社区条目按主要内容填写一个 `community.type`。可选实测（`experiment`）、教程（`tutorial`）、源码导读（`source-guide`）、团队复盘（`retrospective`）和讨论（`discussion`）。

## 日期与热度

`date_basis` 解释 `date` 的来源。 `paper_v1` 取首次预印本提交日，`released` 取官方版本发布日期，`repo_created` 记录 GitHub 建库日期，`published` 取材料公开日，`event` 取主办方标注的活动日期。精确的 GitHub 时间保留 UTC 原值。

`github.stars` 是 `github.stars_as_of` 当天的累计 Star 快照。README 只摘录代表项目。版本公告、预印本首发与默认分支提交分别表示不同的近期信号。发布说明优先用于判断具体变化，日常提交用来定位上游核对点。

## 证据与访问

- 每条记录只计一次。附带的论文、项目页、版本、许可证和提交链接用于核验。
- `publisher` 和 `tags` 提供检索线索，`language` 标明原始标题的语言。实录与示例链接标为 `sources.recording` 和 `sources.example`。只有文档公开的生产项目保留在技术方案。
- 论文的发表去向以会议论文集、官方议程或录用信息为准。`publisher` 标明会议与赛道，`tags` 支持检索「会议主会」「Findings」「会议工作坊」「会议基准赛道」和「会议行业赛道」。网页版日期旁的「预印本」表示日期源自 arXiv v1。已有主会去向的工作以主会分类，工作坊报告可同时写在证据说明中。
- 论文的 `conference` 字段记录已核实的会议简称（`name`）、会议年份（`year`）和赛道（`track`）。网页版用这些字段筛选。以预印本为唯一发表记录的论文省略此字段。
- 研究论文按核心贡献填写一个 `topic`。可选自训练与纠错（`training`）、Agent 工作流与记忆（`agents`）、自动科研与评测（`evaluation`）。预印本同样按主题归类。
- `github` 字段标识收录的公开代码入口。使用前按 `github.license_evidence` 核对许可。Flex-RSI 标为 `pending`，OpenRSI 的原创材料标为 `CC-BY-NC-4.0`。上游单独分发的权重和数据可能适用其他条款。
- [RSI-Audit 许可](https://github.com/Scalable-Worlds/rsi-audit/blob/main/LICENSE)限基准材料用于评测与研究分析，不得将这些材料或衍生轨迹用于模型训练。转发任务片段或轨迹前须核对原始许可的保留标记等条件。本索引仅链接原文。
- 关注改进前后的同一模型、任务、预算和评分规则。区分用来选择候选的题、最终留出题和跨域迁移。论文中的结果按作者实验条件解读。
- [改进器与裁判](RSI_VALIDATION.md)的阅读范围包括可借鉴的独立评测。跨代改进需要交代下一轮由谁产生改动。只有一轮得分、不同裁判排名或固定任务的表现时，按对应的证据范围描述。
- 首轮核对范围为一手材料、代码入口及仓库元数据。复现结果应另记运行版本、环境、预算、配置和结果附件。

## 维护

一份发布更新保留原条目 ID，把最新版本和证据补在原记录。新增、事实修订和核对日期写入 [UPDATES.md](UPDATES.md) 与 `resources.json` 的 `refresh_history`，并同步 README 的条目计数和代表项目星数。

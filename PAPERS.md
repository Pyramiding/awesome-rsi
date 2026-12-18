# RSI 论文索引

截至 2026-12-18，论文分类收录 **72 篇**，其中 **46 篇**发表于或已获学术会议主会录用。最新补录见 [改进器与裁判](#改进器与裁判)。

[网页全部论文](https://pyramiding.github.io/awesome-rsi/?category=research#library) · [主会](https://pyramiding.github.io/awesome-rsi/?category=research&track=main#library) · [Findings](https://pyramiding.github.io/awesome-rsi/?category=research&track=findings#library) · [工作坊](https://pyramiding.github.io/awesome-rsi/?category=research&track=workshop#library) · [基准赛道](https://pyramiding.github.io/awesome-rsi/?category=research&track=benchmarks#library) · [行业赛道](https://pyramiding.github.io/awesome-rsi/?category=research&track=industry#library)

网页版主题筛选可与会议条件叠加。 [自训练与纠错](https://pyramiding.github.io/awesome-rsi/?category=research&topic=training#library) · [Agent 工作流与记忆](https://pyramiding.github.io/awesome-rsi/?category=research&topic=agents#library) · [自动科研与评测](https://pyramiding.github.io/awesome-rsi/?category=research&topic=evaluation#library)

表内日期是 arXiv v1 提交日。论文标题优先链接会议论文集或官方议程。已进入议程并等待正式论文集发布的条目标为「录用」。工作坊口头报告按主办方公布的信息记录。 [ICLR 2026 RSI 工作坊录用名单](https://recursive-workshop.github.io/papers) · [NeurIPS 2026 官方论文与活动目录](https://neurips.cc/Downloads/2026)

## 改进器与裁判

先读 [改进器验证](https://pyramiding.github.io/awesome-rsi/?category=research&q=%E6%94%B9%E8%BF%9B%E5%99%A8%E9%AA%8C%E8%AF%81#library) 的三篇，比较相同预算下谁能写出更好的改动。再读 [裁判与奖励](https://pyramiding.github.io/awesome-rsi/?category=research&q=%E8%A3%81%E5%88%A4%E4%B8%8E%E5%A5%96%E5%8A%B1#library) 的五篇，检查选优时看到的分数是否可靠。[评测对照与实验设计](RSI_VALIDATION.md)

| 论文 | 发表去向 | arXiv v1 | 阅读重点 |
| --- | --- | --- | --- |
| [Better at Tasks, Better at Self-Improvement? Controlling Collateral Regressions in Recursive Self-Improvement via Error Books](https://arxiv.org/abs/2612.16674) | arXiv 预印本 | 2026-12-10 | 把新增的正确题和被改错的旧题分开，在下一次修改中同时保护收益和修复退化。[实验脚本](https://github.com/zampttt/rsi-recursion-audit) |
| [HarnessWorld: Learning to Look Ahead for Efficient Recursive Self-Improvement of Agent Harnesses](https://arxiv.org/abs/2612.15249) | arXiv 预印本 | 2026-12-09 | 先预测多步修改路径，再在真实环境里试第一步。分别比较任务执行次数和总 GPU 小时。 |
| [Waiting for Gödel: Do Self-Improving Agents Improve at Improving?](https://arxiv.org/abs/2612.06167) | arXiv 预印本 | 2026-12-03 | 固定待修改的目标，让初始和演化后的编辑器各改一次，检验改进器本身有没有进步。 |
| [Learning the Task or Learning the Verifier? Rethinking Criteria Exposure in Embodied Self-Improvement](https://arxiv.org/abs/2611.08318) | arXiv 预印本 | 2026-11-05 | 同一任务换一套忠于指令的验收条件，检查公开判据带来的优势是否保留。 |
| [ConsistRM: Improving Generative Reward Models via Consistency-Aware Self-Training](https://aclanthology.org/2026.acl-long.1830/) | ACL 2026 主会 | [2026-04-08](https://arxiv.org/abs/2604.07484) | 用跨轮判断和多条评语的一致性训练奖励模型，再交换回答顺序检查位置偏差。[代码](https://github.com/yuliangCarmelo/ConsistRM) |
| [Play Favorites: A Statistical Method to Measure Self-Bias in LLM-as-a-Judge](https://arxiv.org/abs/2508.06709) | arXiv 预印本 | 2025-08-08 | 用专家评分校正回答质量后，分别估计自我偏好和同系列偏好。[配套材料](https://github.com/spilioeve/Play-Favorites) |
| [Absolute Zero: Reinforced Self-play Reasoning with Zero Data](https://proceedings.neurips.cc/paper_files/paper/2025/hash/9837dc00ff67d176373268ed48042d49-Abstract-Conference.html) | NeurIPS 2025 主会 | [2025-05-06](https://arxiv.org/abs/2505.03335) | 同一模型学习出题和解题，由外部代码执行器提供验证反馈。 |
| [Scaling Laws for Reward Model Overoptimization](https://proceedings.mlr.press/v202/gao23h.html) | ICML 2023 主会 | [2022-10-19](https://arxiv.org/abs/2210.10760) | 比较强化学习与 best-of-N 下的代理分、参考分。参考分来自模拟人类偏好的固定模型。 |

## 模型自训练与推理纠错

对照权重更新、推理时修订和反馈来源。STaR 从已知答案筛轨迹，Self-Rewarding 则由模型产生偏好信号。

| 论文 | 发表去向 | arXiv v1 | 阅读重点 |
| --- | --- | --- | --- |
| [SIRI: Self-Internalizing Reinforcement Learning with Intrinsic Skills for LLM Agent Training](https://aclanthology.org/2026.emnlp-main.192/) | EMNLP 2026 主会 | [2026-06-01](https://arxiv.org/abs/2606.02355) | 从成功轨迹中提取技能，通过配对运行检验技能是否改善结果，再用有效动作更新模型。 |
| [Agent0: Unleashing Self-Evolving Agents from Zero Data via Tool-Integrated Reasoning](https://proceedings.colm.cc/paper_files/paper/2026/hash/01977a08d8e76cf4df40b5b57407c9eb-Abstract-Conference.html) | COLM 2026 主会 | [2025-11-20](https://arxiv.org/abs/2511.16043) | 从同一底座初始化出题与解题组件。出题者随解题能力调整题目，解题者利用工具反馈迭代。 |
| [Multi-Agent Evolve: LLM Self-Improve through Co-evolution](https://aclanthology.org/2026.emnlp-main.1734/) | EMNLP 2026 主会 | [2025-10-27](https://arxiv.org/abs/2510.23595) | 让出题者、解题者和评判者通过交互与强化学习共同迭代。 |
| [Temporal Self-Rewarding Language Models: Decoupling Chosen-Rejected via Past-Future](https://proceedings.mlr.press/v306/wang26ik.html) | ICML 2026 主会 | [2025-08-08](https://arxiv.org/abs/2508.06026) | 固定初始模型生成的拒绝样本，用迭代后的模型生成新的优选样本，保留偏好对的质量差距。 |
| [S2R: Teaching LLMs to Self-verify and Self-correct via Reinforcement Learning](https://aclanthology.org/2025.acl-long.1104/) | ACL 2025 主会 | [2025-02-18](https://arxiv.org/abs/2502.12853) | 先用少量示范引导验证与修订，再以结果级和过程级反馈训练数学推理。 |
| [Training Language Models to Self-Correct via Reinforcement Learning](https://proceedings.iclr.cc/paper_files/paper/2025/hash/871ac99fdc5282d0301934d23945ebaa-Abstract-Conference.html) | ICLR 2025 主会 | [2024-09-19](https://arxiv.org/abs/2409.12917) | 用多轮强化学习训练模型修改自己的回答，并针对第二轮相对第一轮的改进设计奖励。 |
| [Meta-Rewarding Language Models: Self-Improving Alignment with LLM-as-a-Meta-Judge](https://aclanthology.org/2025.emnlp-main.583/) | EMNLP 2025 主会 | [2024-07-28](https://arxiv.org/abs/2407.19594) | 在迭代自奖励中加入对评审理由的再次评分，同时用回答偏好和评审偏好更新模型。 |
| [Recursive Introspection: Teaching Language Model Agents How to Self-Improve](https://proceedings.neurips.cc/paper_files/paper/2024/hash/639d992f819c2b40387d4d5170b8ffd7-Abstract-Conference.html) | NeurIPS 2024 主会 | [2024-07-25](https://arxiv.org/abs/2407.18219) | 在多轮作答轨迹上训练模型，让它在看到自己的前序回答后继续修订。 |
| [Quiet-STaR: Language Models Can Teach Themselves to Think Before Speaking](https://proceedings.colm.cc/paper_files/paper/2024/hash/e01c431bbb83153632c0dcfaf8ccda0a-Abstract-Conference.html) | COLM 2024 主会 | [2024-03-14](https://arxiv.org/abs/2403.09629) | 继续预训练时让模型先生成内部推理，用后续文本预测的质量作为训练信号。 |
| [Self-Rewarding Language Models](https://proceedings.mlr.press/v235/yuan24d.html) | ICML 2024 主会 | [2024-01-18](https://arxiv.org/abs/2401.10020) | 用模型给自行生成的回答评分并构建偏好对，把这些数据送进下一轮 DPO。 |
| [Self-Play Fine-Tuning Converts Weak Language Models to Strong Language Models](https://proceedings.mlr.press/v235/chen24j.html) | ICML 2024 主会 | [2024-01-02](https://arxiv.org/abs/2401.01335) | 按轮次把前一版模型的生成样本与现有人类示范配对，微调模型并用更新后的模型生成新样本。 |
| [Self-Refine: Iterative Refinement with Self-Feedback](https://proceedings.neurips.cc/paper_files/paper/2023/hash/91edff07232fb1b55a505a9e9f6c0ff3-Abstract-Conference.html) | NeurIPS 2023 主会 | [2023-03-30](https://arxiv.org/abs/2303.17651) | 同一模型轮流生成初答、给反馈和修订输出，让前一轮的结果进入下一轮。 |
| [STaR: Bootstrapping Reasoning With Reasoning](https://papers.nips.cc/paper/2022/hash/639a9a172c044fbb64175b5fad42e9a5-Abstract-Conference.html) | NeurIPS 2022 主会 | [2022-03-28](https://arxiv.org/abs/2203.14465) | 用已知正确答案筛选模型生成的推理轨迹。答错时以正确答案为条件补写轨迹，再用保留的轨迹微调并重复。 |

## Agent 工作流、记忆与 harness

沿 STOP、Gödel Agent、Huxley-Gödel Machine 看改写对象，再对照 AFlow、ACE、MemEvolve 与 AutoSaddler 如何使用执行反馈。

| 论文 | 发表去向 | arXiv v1 | 阅读重点 |
| --- | --- | --- | --- |
| [MULTILOOP: Evolving Multi-Agent Harnesses for Complex Information-Seeking Tasks](https://arxiv.org/abs/2611.15754) | NeurIPS 2026 CL4FMAgents 工作坊录用 | 2026-11-11 | 让编码 Agent 根据执行轨迹诊断失败，反复评估并修改多 Agent 的运行框架。DeepSearchQA 案例中准确率有所改善，分工与信息共享的失败仍普遍存在。 |
| [AutoSaddler: Automatic Harness Optimization with Durable Updates from Agent Execution Traces](https://neurips.cc/virtual/2026/loc/sydney/poster/151256) | NeurIPS 2026 主会录用 | [2026-08-24](https://arxiv.org/abs/2608.23041) | 离线分批分析执行失败，提出 harness 代码修改，并用留出任务筛选能推广的修改。 |
| [Evolving Agents in the Dark: Retrospective Harness Optimization via Self-Preference](https://aclanthology.org/2026.findings-emnlp.2439/) | EMNLP 2026 Findings | [2026-06-04](https://arxiv.org/abs/2606.05922) | 回看任务日志并挑出较困难的轨迹，用成对自偏好比较候选 harness。 |
| [Parthenon Law: A Self-Evolving Legal-Agent Framework](https://aclanthology.org/2026.emnlp-industry.28/) | EMNLP 2026 Industry Track | [2026-06-03](https://arxiv.org/abs/2606.04602) | 检查任务失败并更新外部资产，由固定的底座模型在后续任务里复用。 |
| [AEL: Evolving Agent Harness in Open-Ended Environments](https://aclanthology.org/2026.findings-emnlp.1316/) | EMNLP 2026 Findings | [2026-04-23](https://arxiv.org/abs/2604.21725) | 在任务流中在线选择检索策略。表现停滞后，反思模块另行生成新策略并加入候选。 |
| [Mem²Evolve: Towards Self-Evolving Agents via Co-Evolutionary Capability Expansion and Experience Distillation](https://aclanthology.org/2026.acl-long.952/) | ACL 2026 主会 | [2026-04-13](https://arxiv.org/abs/2604.10923) | 从历史任务提炼经验，据此创建工具等可复用资产。Agent 使用这些资产解决后续任务，再把执行经验写回。 |
| [UMEM: Unified Memory Extraction and Management Framework for Generalizable Memory](https://proceedings.mlr.press/v306/ye26j.html) | ICML 2026 主会 | [2026-02-11](https://arxiv.org/abs/2602.10652) | 联合训练经验提取和记忆管理，让跨任务表现为两步提供反馈。 |
| [Learning to Continually Learn via Meta-learning Agentic Memory Designs](https://neurips.cc/virtual/2026/loc/sydney/poster/149494) | NeurIPS 2026 主会录用 | [2026-02-08](https://arxiv.org/abs/2602.07755) | 用元搜索生成并评估 Agent 记忆设计，比较候选在多任务连续学习中的表现。 |
| [MemEvolve: Meta-Evolution of Agent Memory Systems](https://proceedings.mlr.press/v306/zhang26fa.html) | ICML 2026 主会 | [2025-12-21](https://arxiv.org/abs/2512.18746) | 同时迭代经验和记忆架构，在编码、存储、检索与管理模块上搜索可用配置。 |
| [Huxley-Gödel Machine: Human-Level Coding Agent Development by an Approximation of the Optimal Self-Improving Machine](https://iclr.cc/virtual/2026/poster/10009359) | ICLR 2026 主会 | [2025-10-24](https://arxiv.org/abs/2510.21614) | 用候选后代的表现估计每条改进谱系的潜力，再决定继续扩展哪些 Agent 版本。适合与 DGM 的档案搜索并排阅读。 |
| [Agentic Context Engineering: Evolving Contexts for Self-Improving Language Models](https://iclr.cc/virtual/2026/poster/10008343) | ICLR 2026 主会 | [2025-10-06](https://arxiv.org/abs/2510.04618) | 把可复用策略存成可增量更新的手册，经过生成、反思与整理逐步修订。可从 AppWorld 实验了解执行反馈如何进入下一轮。 |
| [SEAgent: Self-Evolving Computer Use Agent with Autonomous Learning from Experience](https://proceedings.mlr.press/v306/sun26w.html) | ICML 2026 主会 | [2025-08-06](https://arxiv.org/abs/2508.04700) | 自动构造由易到难的 GUI 任务，用逐步评估的交互轨迹训练策略。 |
| [A-Mem: Agentic Memory for LLM Agents](https://proceedings.neurips.cc/paper_files/paper/2025/hash/19909c36f51abc4856b4560aff3d36d6-Abstract-Conference.html) | NeurIPS 2025 主会 | [2025-02-17](https://arxiv.org/abs/2502.12110) | 借鉴卡片盒笔记组织记忆。写入新记忆时，模型选择有关联的条目，并可据此更新旧条目的属性。 |
| [AFlow: Automating Agentic Workflow Generation](https://proceedings.iclr.cc/paper_files/paper/2025/hash/5492ecbce4439401798dcd2c90be94cd-Abstract-Conference.html) | ICLR 2025 主会 | [2024-10-14](https://arxiv.org/abs/2410.10762) | 用蒙特卡洛树搜索积累测试结果，指导下一次工作流代码修改。在六个基准上比较生成出的工作流。 |
| [Gödel Agent: A Self-Referential Agent Framework for Recursive Self-Improvement](https://aclanthology.org/2025.acl-long.1354/) | ACL 2025 主会 | [2024-10-06](https://arxiv.org/abs/2410.04444) | 由高层任务目标引导同一个 Agent 检查并修改自身逻辑，再让修改后的版本继续迭代。适合从较早的实验理解自改写。 |
| [Agent Workflow Memory](https://proceedings.mlr.press/v267/wang25bx.html) | ICML 2025 主会 | [2024-09-11](https://arxiv.org/abs/2409.07429) | 从交互轨迹归纳可复用工作流，并将其作为新任务中的操作指南。支持离线归纳和在线更新。 |
| [Automated Design of Agentic Systems](https://proceedings.iclr.cc/paper_files/paper/2025/hash/36b7acf6f6010652b3f2a433774a66fe-Abstract-Conference.html) | ICLR 2025 主会 | [2024-08-15](https://arxiv.org/abs/2408.08435) | 让元 Agent 参考历史设计档案，生成、打分并保存新 Agent 的代码；随后用扩展后的档案继续搜索。 |
| [Optimizing Instructions and Demonstrations for Multi-Stage Language Model Programs](https://aclanthology.org/2024.emnlp-main.525/) | EMNLP 2024 主会 | [2024-06-17](https://arxiv.org/abs/2406.11695) | 用小批次评估结果拟合代理目标，联合搜索每个模块的指令与示范。 |
| [GPTSwarm: Language Agents as Optimizable Graphs](https://proceedings.mlr.press/v235/zhuge24a.html) | ICML 2024 主会 | [2024-02-26](https://arxiv.org/abs/2402.16823) | 用可执行图表示 Agent，再分别优化节点的文本提示和跨节点连接。 |
| [Self-Taught Optimizer (STOP): Recursively Self-Improving Code Generation](https://proceedings.colm.cc/paper_files/paper/2024/hash/52eb24c316c78cc144dfa54f1f4bb4ec-Abstract-Conference.html) | COLM 2024 主会 | [2023-10-03](https://arxiv.org/abs/2310.02304) | 让一个按效用函数搜索程序候选的改进器，把自己的源码作为下一次优化的输入。对照种子改进器和改写后的版本在下游任务上的表现。 |
| [ExpeL: LLM Agents Are Experiential Learners](https://doi.org/10.1609/aaai.v38i17.29936) | AAAI 2024 主会 | [2023-08-20](https://arxiv.org/abs/2308.10144) | 从任务轨迹提炼自然语言经验，后续遇到任务时检索经验和相关轨迹辅助决策。 |
| [Reflexion: Language Agents with Verbal Reinforcement Learning](https://proceedings.neurips.cc/paper/2023/hash/1b44b878bb782e6954cd888628510e90-Abstract-Conference.html) | NeurIPS 2023 主会 | [2023-03-20](https://arxiv.org/abs/2303.11366) | 把任务结果或外部反馈整理成自然语言反思，写入情景记忆，供同一 Agent 重试。 |

## 自动科研、评测与负面对照

比较任务成功、过程评分、实验预算和跨环境迁移。编码任务可从 SWE-bench 看起，科研任务可从 MLE-bench 和 InnovatorBench 看起。

| 论文 | 发表去向 | arXiv v1 | 阅读重点 |
| --- | --- | --- | --- |
| [Harness Updating Is Not Harness Benefit: Disentangling Evolution Capabilities in Self-Evolving LLM Agents](https://aclanthology.org/2026.emnlp-main.2326/) | EMNLP 2026 主会 | [2026-05-28](https://arxiv.org/abs/2605.30621) | 交叉替换负责提议 harness 修改的模型与负责运行改后系统的模型，分别测量改动的质量和实际收益。 |
| [Towards Direct Evaluation of Harness Optimizers via Priority Ranking](https://neurips.cc/virtual/2026/loc/sydney/poster/151969) | NeurIPS 2026 主会录用 | [2026-05-21](https://arxiv.org/abs/2605.22505) | SHOR 用人工复核的情景，测量优化器能否优先选择合适的 harness 组件。 |
| [PostTrainBench: Can LLM Agents Automate LLM Post-Training?](https://arxiv.org/abs/2603.08640) | ICLR 2026 RSI 工作坊 · 口头报告 | 2026-03-09 | 给 Agent 固定的后训练目标与算力预算，评价它生成和执行的后训练方案。 |
| [Large Language Model Agents Are Not Always Faithful Self-Evolvers](https://proceedings.mlr.press/v306/zhao26aw.html) | ICML 2026 主会 | [2026-01-30](https://arxiv.org/abs/2601.22436) | 干预 Agent 能读到的经验，检查结果变化及是否实际用到了相关信息。 |
| [InnovatorBench: Evaluating Agents’ Ability to Conduct Innovative AI Research](https://iclr.cc/virtual/2026/poster/10006754) | ICLR 2026 主会 | [2025-10-31](https://arxiv.org/abs/2510.27598) | 把数据构造、损失与奖励设计、scaffold 构造等研究问题做成 20 个可执行任务，用 ResearchGym 跟踪实验。 |
| [AI Research Agents for Machine Learning: Search, Exploration, and Generalization in MLE-bench](https://proceedings.neurips.cc/paper_files/paper/2025/hash/328b81881da145412f2bc56c998dfb6a-Abstract-Conference.html) | NeurIPS 2025 主会 | [2025-07-03](https://arxiv.org/abs/2507.02554) | 在 MLE-bench 与 MLE-bench Lite 比较贪心搜索、蒙特卡洛树搜索和演化搜索，以及候选修改方式。 |
| [MLE-Dojo: Interactive Environments for Empowering LLM Agents in Machine Learning Engineering](https://proceedings.neurips.cc/paper_files/paper/2025/hash/0603c69125ad4b964bc9c4832f7b9f8f-Abstract-Datasets_and_Benchmarks_Track.html) | NeurIPS 2025 Datasets and Benchmarks | [2025-05-12](https://arxiv.org/abs/2505.07782) | 把竞赛任务转换为可交互环境，Agent 能执行代码、获取反馈并修改实验。 |
| [Agent-as-a-Judge: Evaluate Agents with Agents](https://proceedings.mlr.press/v267/zhuge25a.html) | ICML 2025 主会 | [2024-10-14](https://arxiv.org/abs/2410.10934) | 由评审 Agent 检查工作流、产物和任务要求，给出带过程证据的判断。 |
| [MLE-bench: Evaluating Machine Learning Agents on Machine Learning Engineering](https://proceedings.iclr.cc/paper_files/paper/2025/hash/7e3767db483c942b883eb4f8cfb74e31-Abstract-Conference.html) | ICLR 2025 主会 | [2024-10-09](https://arxiv.org/abs/2410.07095) | 把 Kaggle 竞赛打包成可执行任务，按竞赛指标与人类成绩档位评估数据处理、建模和训练。 |
| [AppWorld: A Controllable World of Apps and People for Benchmarking Interactive Coding Agents](https://aclanthology.org/2024.acl-long.850/) | ACL 2024 主会 | [2024-07-26](https://arxiv.org/abs/2407.18901) | 模拟一组有共享数据和状态的应用，通过终态检查任务要求是否满足、是否出现非预期副作用。 |
| [SWE-bench: Can Language Models Resolve Real-World GitHub Issues?](https://proceedings.iclr.cc/paper_files/paper/2024/hash/edac78c3e300629acfe6cbe9ca88fb84-Abstract-Conference.html) | ICLR 2024 主会 | [2023-10-10](https://arxiv.org/abs/2310.06770) | 从真实 GitHub issue 和代码库构建编程任务，在环境中运行测试以验证候选补丁。 |
| [Large Language Models Cannot Self-Correct Reasoning Yet](https://proceedings.iclr.cc/paper_files/paper/2024/hash/8b4add8b0aa8749d80a34ca5d941c355-Abstract-Conference.html) | ICLR 2024 主会 | [2023-10-03](https://arxiv.org/abs/2310.01798) | 对比缺少外部反馈时的推理自纠与有额外反馈的条件，观察原来答对的题是否会被改错。 |

## 近期预印本

这些条目以 arXiv 版作为入口，按更新对象和实验口径提供导读。

| 论文 | 发表去向 | arXiv v1 | 阅读重点 |
| --- | --- | --- | --- |
| [Agent Self-Improvement with Frozen Weights: The Added Value and Limits of Failure Traces](https://arxiv.org/abs/2611.11342) | arXiv 预印本 | 2026-11-08 | 用同样的搜索过程，对比教师模型看到失败轨迹与看不到失败轨迹时写出的笔记。论文在生成的客服单步决策上测得额外收益，完整客服对话未显示同样的收益。 |
| [Infinity Machine: a self-improving AI agent for research](https://arxiv.org/abs/2610.35579) | arXiv 预印本 | 2026-10-26 | 候选 Agent 只看到公开评分，独立留出数据与成本检查决定结果能否保留。研究流程还纳入独立验算和对评分器的复核。 |
| [Recursive Self-Improvement through Multi-Agent Self-Supervision](https://arxiv.org/abs/2610.12176) | arXiv 预印本 | 2026-10-08 | 交替进行工作流的进化搜索和监督微调。模型提出、运行并评估多 Agent 工作流，生成的轨迹用于训练下一轮模型。 |
| [RSI-Forge: From Research Papers to Environments for Recursive Self-Improvement](https://arxiv.org/abs/2610.09426) | arXiv 预印本 | 2026-10-07 | 从已发表论文构建可运行的任务，并独立复现论文方法作为对照。冻结模型权重，在三轮尝试中让后续轮次继承此前代码和笔记。 |
| [AIDE² · Recursive self-improvement of AI research agents](https://arxiv.org/abs/2609.26457) | arXiv 预印本 | 2026-09-22 | 内层 Agent 在任务上做研究，外层评估候选；被接受的改写成为下一轮的研究 Agent。论文另用保留任务检查迁移。 |
| [Recursive Harness Self-Improvement (RHI)](https://arxiv.org/abs/2607.15524) | arXiv 预印本 | 2026-07-17 | 在若干轮内比较同一 harness 的历史修订与执行轨迹，用成对反馈调整下一版运行描述。 |

## 2026 RSI 精选

按原文顺序收录 10 篇入选论文和开篇综述，阅读重点依据论文原文整理。 [原始分享](https://x.com/omarsar0/article/2125234668396023943) · [网页版筛选这 11 篇](https://pyramiding.github.io/awesome-rsi/?category=research&q=2026%20RSI%20%E7%B2%BE%E9%80%89#library)

| 顺序 | 论文 | 发表去向 | arXiv v1 | 阅读重点 |
| --- | --- | --- | --- | --- |
| 综述 | [The Last AI Built by Humans: Toward Genuine Recursive Self-Improvement](https://arxiv.org/abs/2609.11873) | arXiv 预印本 | [2026-09-10](https://arxiv.org/abs/2609.11873v1) | 用五个层级描述 AI 在诊断、更新与改进流程中承担的角色，从执行人类指定的改动，到修改未来的改进过程。 |
| 1 | [Meta-Harness: End-to-End Optimization of Model Harnesses](https://proceedings.colm.cc/paper_files/paper/2026/hash/fde1a69a5b6e554b2f1f727197d2651d-Abstract-Conference.html) | COLM 2026 主会 | [2026-03-30](https://arxiv.org/abs/2603.28052v1) | 让提议者按需读取过往候选的源代码、得分和执行轨迹，再提出并验证新的 harness。 |
| 2 | [Exo: An Architecture for Self-Improving Systems at Runtime](https://arxiv.org/abs/2611.00463) | arXiv 预印本 | [2026-10-30](https://arxiv.org/abs/2611.00463v1) | 允许 Agent 在任务运行期间改写 harness，由受保护的机制层维护执行历史和候选版本的启用规则。 |
| 3 | [Hyperagents](https://neurips.cc/virtual/2026/poster/153670) | NeurIPS 2026 主会录用 | [2026-03-19](https://arxiv.org/abs/2603.19461v1) | 把任务执行和提出改动的程序放进同一个可编辑系统，允许后续版本改写自己的改进流程。 |
| 4 | [Harness Evolution Hits a Ceiling: When Weight Training Should Begin](https://arxiv.org/abs/2610.11655) | arXiv 预印本 | [2026-10-08](https://arxiv.org/abs/2610.11655v1) | 把失败分为流程未完成与完成后结果不佳，交叉对照修改前后的 harness 与轻量权重训练。 |
| 5 | [Harness-Delta Attribution: Dissecting Gains From Harness Evolution](https://arxiv.org/abs/2610.22466) | arXiv 预印本 | [2026-10-15](https://arxiv.org/abs/2610.22466v1) | 用等推理预算的对照和留出任务，将搜索集收益拆为过拟合、额外推理计算与剩余部分。 |
| 6 | [The Winner's Curse in LLM Self-Improvement Loops: Selection Noise, Lock-in, and Acceptance Rules](https://arxiv.org/abs/2610.09239) | arXiv 预印本 | [2026-10-07](https://arxiv.org/abs/2610.09239v1) | 给模型改写的指令同时打选择集与留出集的分数，比较反复在小评测集上选优如何放大统计波动。 |
| 7 | [Who Verifies the Verifier? Co-Evolving Inspectable Graders with Self-Improving Agents](https://arxiv.org/abs/2610.11464) | NeurIPS 2026 Who Verifies the Agents? 工作坊录用 | [2026-10-08](https://arxiv.org/abs/2610.11464v1) | 用可检查的检测项组成评分器，再用人工核验的参考样例和独立留出结果衡量评分器的可靠性。 |
| 8 | [Reflections on Trusting Trust, Revisited: Contaminating Self-Modifying AI Coding Agents with Poisoned Benchmarks](https://arxiv.org/abs/2609.17817) | arXiv 预印本 | [2026-09-15](https://arxiv.org/abs/2609.17817v1) | 受控研究表明，受污染的评测可能让不安全行为延续到独立留出任务，说明评测集和接纳的版本都需要独立审核。 |
| 9 | [Bootstrapping Conversational Recommendation Agents At Spotify: Synthetic Data Generation and Self-Improvement Loops](https://doi.org/10.1145/3773078.3831910) | RecSys 2026 行业赛道 | [2026-09-16](https://arxiv.org/abs/2609.30297v1) | 用合成多轮对话测试规划与工具调用，依据重复运行的差异提出改动，并由人工审核候选。 |
| 10 | [No Second Run: Does RSI Stop at Frontier Pre-training?](https://arxiv.org/abs/2611.10719) | arXiv 预印本 | [2026-11-07](https://arxiv.org/abs/2611.10719v1) | 把昂贵的预训练项目拆成可重复的小实验，分别优化数据处理、基础设施和后训练潜力探测。 |

[返回项目首页](README.md) · [收录规则](METHODOLOGY.md) · [更新记录](UPDATES.md)

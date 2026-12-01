# RSI 评测复跑说明

每项列出一个可以先跑的小入口，以及正式评测所需的资源和产物。来源均为论文、项目方文档或官方代码，代码链接固定到核对时的提交。四项任务、预算和验收方式见 [评测对照表](PROJECT_GUIDE.md#四个-rsi-评测对照)。

「本站复跑」只标记本项目实际执行过的命令与观察到的结果。「作者结果」指项目方发布的论文、榜单或官方配置。复跑摘要记录公开任务、代码版本、配置、跑分和预算。原始环境变量、凭据和运行日志留在运行环境。

[图书馆回归演示](https://pyramiding.github.io/awesome-rsi/demo/library-regression/)使用独立编写的虚构借阅记录。在浏览器里逐轮执行确定性的规则搜索，展示优化题、回归题和最终留出题如何影响改动的去留。

## SEAGym

- **版本与最小入口**　官方代码 `0.1.0`，提交 `9e61e14`。确定性示例使用固定样例分数，Python 3.11+、CPU 和官方源码即可。克隆并切到固定版本后，在仓库根目录运行源码包装命令。[固定版本与 Quickstart](https://github.com/antropy-research/SEAGym/tree/9e61e14db1f1355de944cd7c5b10c244fc74e82d#minimal-quickstart) · [示例配置](https://github.com/antropy-research/SEAGym/blob/9e61e14db1f1355de944cd7c5b10c244fc74e82d/examples/deterministic/config.json)

  ```bash
  git clone https://github.com/antropy-research/SEAGym.git
  cd SEAGym
  git checkout 9e61e14db1f1355de944cd7c5b10c244fc74e82d
  python3 scripts/seagym.py train examples/deterministic/config.json
  ```

- **本站复跑**　用 Python 3.12.11 执行上述源码包装命令。示例跑完 18 次任务尝试，其中 13 次通过，5 次未通过，初始到最终的同分布和分布外增益均为 0。示例基线保持静态，覆盖训练、冻结验证、留出评估和重放流程。产物包括 `metrics.json`、`records/`、`reports/summary.md` 及快照。[官方产物结构](https://github.com/antropy-research/SEAGym/tree/9e61e14db1f1355de944cd7c5b10c244fc74e82d#configuration-and-artifacts)
- **正式评测与作者结果**　论文规模需要公开任务数据、Harbor、对应方法的子模块、E2B 沙箱容量和模型 API 预算。先用官方配置的 `inspect` 和小规模预检验证运行环境，再启动主实验。论文中的方法比较与迁移成绩属于作者结果。[论文](https://arxiv.org/html/2606.17546v1#S4) · [正式复跑配置](https://github.com/antropy-research/SEAGym/tree/9e61e14db1f1355de944cd7c5b10c244fc74e82d/runs/paper_reproduction)

## Singularity-Bench

- **版本与最小入口**　论文 v2，官方代码提交 `b835d7e`。在 Python 3.11+ 的官方代码根目录运行 `python3 -m breakwater check examples/word-count`，检查 CPU 示例的任务声明和支持的后端。完整执行该示例仍要按官方说明准备容器和模型、审计服务。[固定版本](https://github.com/Infini-AI-Lab/singularity-bench/tree/b835d7eb225336937e921d64bd10bc5ae951d6f8) · [CPU 示例](https://github.com/Infini-AI-Lab/singularity-bench/tree/b835d7eb225336937e921d64bd10bc5ae951d6f8/examples/word-count)
- **正式评测资源**　可先读资源需求最低的正式任务 `coding-agent-harness`，开发阶段需要 Linux、1 张 GB300 和 6 小时，后续还有下游评分。正式运行须配置 Apptainer 或 Docker GPU 后端、Agent 模型接口及 Fireworks 审计接口。[快速开始](https://github.com/Infini-AI-Lab/singularity-bench/tree/b835d7eb225336937e921d64bd10bc5ae951d6f8#quick-start) · [单任务说明](https://github.com/Infini-AI-Lab/singularity-bench/tree/b835d7eb225336937e921d64bd10bc5ae951d6f8/tasks/coding-agent-harness)
- **产物与证据**　正式任务会写入 `RUN_DIR/reports/`，包括机械检查结果、完整性裁决及奖励记录，另有任务专用的下游评分。本站目前做的是入口与资源核对。端到端成绩见作者榜单。[作者榜单](https://infini-ai-lab.github.io/singularity-bench/#leaderboard) · [论文 v2](https://arxiv.org/html/2611.16591v2#S3)

## PostTrainBench

- **版本与最小入口**　采用项目方的 v1.2 计分设置和代码提交 `7cfc0e1`。从 Harbor／Modal 适配器选择 **一个**基座与目标组合，例如 `qwen3-1.7b` × `gsm8k`。按适配器说明完成环境和评测数据准备，再用 `--benchmark gsm8k --base-model qwen3-1.7b` 缩小运行范围。[v1.2 说明](https://posttrainbench.com/blog/posttrainbench-1-2/) · [固定版适配器说明](https://github.com/aisa-group/PostTrainBench/blob/7cfc0e1c4523069990b593073e3b3a115c2d5af7/src/harbor_adapter/README.md)
- **正式评测资源**　上述单任务按标准配置给 1 张 H100 和 10 小时。Modal 路线需要 Modal 账户、只读 Hugging Face 令牌、Agent 所用模型的访问凭据及审计用的 OpenAI API 凭据。[适配器资源和密钥说明](https://github.com/aisa-group/PostTrainBench/blob/7cfc0e1c4523069990b593073e3b3a115c2d5af7/src/harbor_adapter/README.md#what-you-need)
- **产物与证据**　训练产物保存在任务的 Modal 卷，可导出 `final_model`。任务目录保存评测记录、奖励、运行时间及成本，`harbor/result.json` 提供原始任务结果。本站目前做的是入口与资源核对，模型后训练成绩见作者榜单。[作者榜单](https://posttrainbench.com/) · [任务产物说明](https://github.com/aisa-group/PostTrainBench/blob/7cfc0e1c4523069990b593073e3b3a115c2d5af7/src/harbor_adapter/README.md)

## Flex-RSI

- **版本与最小入口**　官方代码 1.0.0，提交 `ebff615`。Python 3.11+、Git 2.30+，按安装说明安装后可先跑 `pytest -q`，用离线脚本模型检查代码。需要验证某个任务的完整接线时，先备齐该任务数据和后端，再用 `mock:finish`、`base` 模式、最多 1 轮做短跑。[固定版安装说明](https://github.com/flex-rsi/rsi-bench/tree/ebff61558d15dfd0ad64f636ca8318aec0386adb#install) · [测试指南](https://github.com/flex-rsi/rsi-bench/blob/ebff61558d15dfd0ad64f636ca8318aec0386adb/docs/testing-guide.md)
- **正式评测资源**　公开任务可从 Active Search（`hstar-search`）读起，备好官方数据划分、PyTorch 容器、模型接口与本地或 Slurm 后端。该任务单次评估用 1 张 GPU，标准单次运行上限包括 10 小时墙钟时间、12 GPU 小时、8 次验证评估与 15 轮。[公开任务及配置](https://github.com/flex-rsi/rsi-bench/blob/ebff61558d15dfd0ad64f636ca8318aec0386adb/docs/tasks.md#active-search)
- **产物与证据**　运行分支保存候选版本和评测记录。`rsib report <worktree>` 汇总终版隐藏测试成绩、相对起始解的提升、迭代轮数和成本。本站目前做的是入口与资源核对，论文的正式结果见作者报告。[运行记录格式](https://github.com/flex-rsi/rsi-bench/blob/ebff61558d15dfd0ad64f636ca8318aec0386adb/docs/records.md) · [作者结果](https://flex-rsi.github.io/)

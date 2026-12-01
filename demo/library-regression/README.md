# 图书馆借阅回归实验

[在线运行](https://pyramiding.github.io/awesome-rsi/demo/library-regression/) · [火星采样实验](https://pyramiding.github.io/awesome-rsi/demo/mars-rover/)

实验用虚构的图书馆记录统计指定日期内新增了几单借阅。借出计入新增，续借和归还不计入。同一位读者可以有多张借阅单。两组从同一个错误规则出发，共用题目、标准答案与确定性候选生成器。一组要提高优化分并守住已通过的题，另一组只要求优化分提高。

## 三分钟演示

1. 点「运行下一轮」。按读者去重修复了优化题的一次重复计数，但把同一读者的两张借阅单合成一单。回归门槛拦下了这个改动。
2. 点「运行到验收」。在「如果只看优化分」展开两组的候选记录。守门槛的一组改试按借阅单去重。另一组已经采纳按读者去重，沿自己的新规则继续搜索。
3. 将留出题切到「同一读者借了两次」的场景。标准值是 2。守门槛的一组给出 2，只看优化分的一组给出 1。可以用页面下方的借阅事件逐条核对。

| 最终通过数 | 守住回归门槛 | 只看优化分 |
| --- | ---: | ---: |
| 优化题 | 2 / 2 | 2 / 2 |
| 回归题 | 2 / 2 | 1 / 2 |
| 留出题 | 3 / 3 | 2 / 3 |

两组只在候选采纳条件上有差异。第一次采纳结果不同后，后续候选从各自当前版本生成。留出题在候选搜索结束后才计分。表中结果来自这套固定的虚构题目。

## 本地复跑

在仓库根目录启动静态服务器，打开 [本地实验](http://127.0.0.1:4173/demo/library-regression/)。

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

也可以用 Node.js 检查两组的每次判定、最终规则和逐题结果。[实验引擎](experiment.mjs)

```sh
node --input-type=module <<'JS'
import { runExperiment } from './demo/library-regression/experiment.mjs';
for (const regressionGate of [true, false]) {
  console.log(JSON.stringify({ regressionGate, steps: [...runExperiment({ regressionGate })] }, null, 2));
}
JS
```

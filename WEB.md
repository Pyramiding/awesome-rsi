# 网页版维护

[打开网页版](https://pyramiding.github.io/awesome-rsi/) · [返回仓库索引](README.md)

站点直接读取 `resources.json`。新增或编辑资料时同步更新索引、README 和更新记录，搜索与分类数量随索引变化。关键词匹配项目名、机构、分类、标签和导读。URL 中的 `q` 与 `category` 保存浏览条件，可直接分享。

结果按筛选后的排序每页展示 12 条。页码写入 URL 的 `page`，可与关键词和筛选条件一起分享。调整筛选后从第一页浏览。 [试试国内社区第 2 页](https://pyramiding.github.io/awesome-rsi/?category=community&region=domestic&page=2#library)

结果数下方显示可单独移除的筛选条件。零结果时，如果移除某一项就有匹配，会显示可恢复的结果数。窄屏上的论文和社区筛选默认收起，可从「筛选选项」展开。

选择「研究论文」后，可组合主题、会议、会议年份、赛道和关键词。URL 用 `topic` 保存主题，`conference`、`year`、`track` 对应论文会议字段中的 `name`、`year`、`track`。会议年份按发表或录用的会议届次填写。尚无会议去向的预印本可以按主题筛选。 [查看 EMNLP 2026 Findings 的 Agent 工作流与记忆论文](https://pyramiding.github.io/awesome-rsi/?category=research&topic=agents&conference=EMNLP&year=2026&track=findings#library)

选择「社区资料」后，可组合地区、平台、内容类型与关键词。选择地区时，平台选项随之调整。链接用 `region`、`platform` 和 `type` 保存筛选条件。 [查看国内 CSDN 教程](https://pyramiding.github.io/awesome-rsi/?category=community&region=domestic&platform=csdn&type=tutorial#library)

社区发布时间以站点时区（Asia/Shanghai）的当天为基准，向前计算 1、3 或 6 个日历月。遇到较短的月份取月末，起止日期都计入。筛选后按发布日期排序，再分页。链接用 `period`（`1m`、`3m`、`6m`）保存相对范围，用 `sort=oldest` 保存从最早开始的排序。 [最近三个月，按最早排序](https://pyramiding.github.io/awesome-rsi/?category=community&period=3m&sort=oldest#library)

- `index.html` 提供封面、推荐阅读、分类筛选和资料详情模板。
- `assets/catalog.js` 读取索引并生成推荐条目，处理搜索、筛选、分页、资料详情和首屏动效开关。
- `assets/styles.css` 提供深色版式、响应式取景、键盘焦点和首屏背景动画。
- `assets/cover-night.webp` 与 `assets/cover-night-small.webp` 是同一封面图的两种尺寸。
- `.nojekyll` 让 GitHub Pages 直接发布静态内容。

首页概览提供全部资料、论文、评测和社区的数量与入口。推荐阅读以 AutoResearch 为主卡，配三条补充阅读。资料索引在宽屏显示分类侧栏，在窄屏使用分类下拉框。论文卡突出会议、赛道和研究主题，项目卡展示改进对象、代码仓库和许可证，社区卡呈现平台、作者、发布时间和内容类型。点击标题可打开原生阅读窗口，查看阅读重点、证据边界和原始链接。

`resources.json` 的 `related_topics` 使用现有资料 ID 维护专题及证据说明。同专题成员的详情会链接到其他成员的原文。 [打开 AutoResearch 项目卡片](https://pyramiding.github.io/awesome-rsi/?category=engineering&q=karpathy%2Fautoresearch#library)

## 封面素材

用内置 ImageGen 生成封面，并导出为 1600 × 900 和 800 × 450 的 WebP。网格和光晕由 CSS 动画驱动。首屏开关可以暂停或继续背景动画，系统选择减弱动态效果时显示静态背景。

```text
Wide cinematic website masthead for a research index about recursive self-improvement. Photorealistic product photograph of a sculptural open torus formed from three nested loops of brushed titanium and smoked glass, thin icy-cyan fiber-optic rails and a few pale mint point lights tracing each loop, subtle perspective depth, fine machined detail. Deep midnight navy-black laboratory-studio background (#080F1A), restrained glows, quiet precision, refined editorial research aesthetic. Place the whole main sculpture in the right half, centered around 69% across and 49% down, with generous headroom and footroom for a wide crop. Left 44% stays nearly black, quiet unobstructed negative space where live site typography will sit. Slightly lighter blue-black floor reflection, tiny sparse circuit-like dust only near the object. Wide landscape 16:9. No text, letters, numbers, logos, interface elements, or watermark.
```

## 推荐阅读配图

AutoResearch 主卡的配图由内置 ImageGen 生成，导出为 `assets/feature-autoresearch.webp`。

```text
Wide cinematic editorial photograph for an AutoResearch project card. Macro view of a single precision dark-silicon compute module on a slate laboratory bench, repeating fine copper traces and a few carefully routed fiber-optic threads, subtle amber reflections between brushed titanium fins, black graphite shadows and restrained honey-orange points of light. Clean realistic materials, product photography, strong dimensionality and an understated scientific aesthetic. Place the module center-right and keep the left side subdued for cropping. Wide 16:10 landscape, dark navy-black borders that blend into a deep graphite web card. No text, logos, numbers, UI graphics or watermark.
```

从仓库根目录校验并预览：

```sh
python3 scripts/check_catalog.py
python3 -m http.server 4173 --bind 127.0.0.1
```

打开 [本地预览](http://127.0.0.1:4173/)。检查桌面与手机的封面取景、分类入口、主卡配图、动效开关、组合筛选和资料详情。

GitHub Pages 的发布来源为 **Deploy from a branch → main → /(root)**。推送 `main` 后由 GitHub 发布。

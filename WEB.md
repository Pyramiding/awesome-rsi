# 网页版维护

[打开网页版](https://pyramiding.github.io/awesome-rsi/) · [返回仓库索引](README.md)

站点直接读取 `resources.json`。新增或编辑资料时同步更新索引、README 和更新记录，搜索与分类数量随索引变化。关键词匹配项目名、机构、分类、标签和导读。URL 中的 `q` 与 `category` 保存浏览条件，可直接分享。

选择「研究论文」后，可组合主题、会议、会议年份、赛道和关键词。URL 用 `topic` 保存主题，`conference`、`year`、`track` 对应论文会议字段中的 `name`、`year`、`track`。会议年份按发表或录用的会议届次填写。尚无会议去向的预印本可以按主题筛选。 [查看 EMNLP 2026 Findings 的 Agent 工作流与记忆论文](https://pyramiding.github.io/awesome-rsi/?category=research&topic=agents&conference=EMNLP&year=2026&track=findings#library)

- `index.html` 提供封面、推荐阅读、分类筛选和资料详情模板。
- `assets/catalog.js` 读取同一份索引并生成推荐条目，处理搜索、筛选与资料详情。
- `assets/styles.css` 提供版式、手机封面取景和键盘焦点。
- `assets/cover.jpg` 与 `assets/cover-small.jpg` 是同一封面图的两种尺寸。
- `.nojekyll` 让 GitHub Pages 直接发布静态内容。

首页展示三条推荐阅读。资料索引以卡片呈现分类、日期、摘要和来源，可按关键词和分类浏览。点击标题可打开原生阅读窗口，查看阅读重点、证据边界和原始链接。

## 封面素材

用内置 ImageGen 生成原创封面，转码为 1600 × 900 与 800 × 450 的 JPEG。

```text
Use case: photorealistic-natural
Asset type: wide website cover for a contemporary research journal.
Photograph a single sculptural loop made from a broad ribbon of brushed, dark oxblood metal curling back through itself in two nested turns. Its rolled edges catch muted copper highlights. It rests on a seamless warm ivory plaster studio surface, with sparse shadows and subtle real material grain.
Wide 16:9 composition. Keep the left 48 percent calm and pale for live website typography. Put the complete sculpture in the right half, centered vertically, with breathing room above and below for a panoramic crop. Use soft side daylight and the feel of an architectural gallery photograph.
Restrained palette of ivory, stone, and burgundy. No text, graphics, logos, people, or watermark.
```

从仓库根目录校验并预览：

```sh
python3 scripts/check_catalog.py
python3 -m http.server 4173 --bind 127.0.0.1
```

打开 [本地预览](http://127.0.0.1:4173/)。检查封面取景、推荐阅读、中英文检索、分类叠加、清除筛选与详情开关。

GitHub Pages 的发布来源为 **Deploy from a branch → main → /(root)**。推送 `main` 后由 GitHub 发布。

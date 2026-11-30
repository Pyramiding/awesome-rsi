# 网页版维护

[打开网页版](https://pyramiding.github.io/awesome-rsi/) · [返回仓库索引](README.md)

站点直接读取 `resources.json`。新增或编辑资料时同步更新索引、README 和更新记录，搜索与分类数量随索引变化。关键词匹配项目名、机构、分类、标签和导读。URL 中的 `q` 与 `category` 保存浏览条件，可直接分享。

- `index.html` 提供横向筛选、索引条目与资料详情模板。
- `assets/catalog.js` 加载与筛选资料，同步桌面详情，并打开手机端的原生阅读窗口。
- `assets/styles.css` 提供版式、分类状态与键盘焦点。
- `.nojekyll` 让 GitHub Pages 直接发布静态内容。

浏览方式参考 [DevDocs](https://github.com/freeCodeCamp/devdocs) 和 [Zotero](https://github.com/zotero/zotero) 的索引与阅读区。桌面选择条目后，右侧更新摘要、阅读重点、证据和原始链接。窄屏选择条目后打开原生对话框。切换筛选时，只要已选条目仍在结果中，右侧就继续显示它。

从仓库根目录校验并预览：

```sh
python3 scripts/check_catalog.py
python3 -m http.server 4173 --bind 127.0.0.1
```

打开 [本地预览](http://127.0.0.1:4173/)。检查中英文检索、分类叠加、清除筛选、左右栏联动与手机详情开关。

GitHub Pages 的发布来源为 **Deploy from a branch → main → /(root)**。推送 `main` 后由 GitHub 发布。

# 网页版维护

[打开网页版](https://pyramiding.github.io/awesome-rsi/) · [返回仓库索引](README.md)

站点直接读取 `resources.json`。新增或编辑资料时同步更新索引、README 和更新记录，搜索与分类数量随索引变化。关键词匹配项目名、机构、分类、标签和导读。URL 中的 `q` 与 `category` 保存浏览条件，可直接分享。

- `index.html` 提供站点结构、分类目录和索引条目模板。
- `assets/catalog.js` 加载、搜索、筛选和渲染资料。
- `assets/styles.css` 提供版式、分类状态与键盘焦点。
- `.nojekyll` 让 GitHub Pages 直接发布静态内容。

版式参考 [Awesome Selfhosted](https://github.com/awesome-selfhosted/awesome-selfhosted) 的分类目录与 [Track Awesome List](https://github.com/trackawesomelist/trackawesomelist) 的日期索引。每条资料把日期、类别和已知发布方放在一起；窄栏将这些信息放在标题上方。

从仓库根目录校验并预览：

```sh
python3 scripts/check_catalog.py
python3 -m http.server 4173 --bind 127.0.0.1
```

打开 [本地预览](http://127.0.0.1:4173/)。检查中英文检索、分类叠加、清除筛选与手机布局。

GitHub Pages 的发布来源为 **Deploy from a branch → main → /(root)**。推送 `main` 后由 GitHub 发布。

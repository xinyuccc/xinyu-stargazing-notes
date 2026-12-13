# xinyu的观测笔记 · Xinyu's Observation Notes

这是一个纯静态的个人天文观星与摄影归档主页，按**观测日期**分组记录每一次抬头仰望夜空的土星、月球与深空作品。可直接双击本地预览，也可零配置部署到 **GitHub Pages**。

在线访问：https://xinyuccc.github.io/xinyu-stargazing-notes/

## 目录结构

```
xinyu-stargazing-notes/
├── index.html            # 网站主页面
├── css/style.css         # 深空暗色天文台排版与响应式样式
├── js/app.js             # 星空背景、日期与天体筛选、前后对比滑块、全屏放大灯箱
├── data/observations.js  # 按日期归档的观测日志数据
├── assets/2026-12-13/    # 当日精选成片与对比素材
└── .nojekyll              # 确保 GitHub Pages 直接托管静态资源
```

## 一、本地预览

1. **最简方式**：直接双击打开 `index.html`（已避免 `fetch` 本地跨域限制，浏览器直接打开即可完整浏览）。
2. **本地服务器预览**：在当前目录运行：
   ```bash
   python -m http.server 8000
   ```
   然后访问 `http://localhost:8000`。

## 二、如何添加新的一天的观星照片

1. 在 `assets/` 下新建当天日期文件夹，例如 `assets/2026-12-20/`，放入精选成片。
2. 打开 `data/observations.js`，在 `window.OBSERVATION_LOGS` 数组最前面复制粘贴一个日期对象，填入日期、标题、器材、日记文字与照片列表。
3. 刷新页面即可看到新的一天自动出现在顶部日期轴中。

## 三、部署到 GitHub Pages（三步上线）

在 `xinyu-stargazing-notes` 目录内初始化并推送仓库（不要在上级目录初始化）：

```bash
cd xinyu-stargazing-notes
git init
git add .
git commit -m "init: xinyu的观测笔记"
git branch -M main
git remote add origin https://github.com/xinyuccc/xinyu-stargazing-notes.git
git push -u origin main
```

随后在 GitHub 仓库页面点击 **Settings → Pages**：
- **Source**：选择 `Deploy from a branch`
- **Branch**：选择 `main` 与 `/ (root)`，点击 **Save**
等待约 1 分钟即可通过 https://xinyuccc.github.io/xinyu-stargazing-notes/ 访问。

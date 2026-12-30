# twitter画像原寸ボタン（修正版）

在 X / Twitter 的图片推文上添加 **Original** 按钮，点击后在新标签页打开原图。
基于 [hogashi/twitterOpenOriginalImage](https://github.com/hogashi/twitterOpenOriginalImage)（MIT）修改，版本号 `7.1.1.1`。

## 修正了什么

原版在时间线上会给一条推文上的**所有**图片链接（包括引用推文、线程内相邻推文里的图片）都挂上按钮，
点「Original」会把不属于这条推文的图片也一起打开。修正版只收集**这条推文自己的 status id** 对应的图片链接：

1. 从推文里 `<time>` 所在的链接 `/status/<id>` 取出 `ownStatusId`（`_setButtonOnReactLayoutTimeline` 开头）
2. 新布局没有 `<time>` 元素时，从永久链接（形如 `/user/status/<id>` 的 `a[href]`）取 `ownStatusId`
3. 只保留 `href` 匹配 `/status/<ownStatusId>/photo/` 的图片链接
4. 实在取不到 `ownStatusId` 时的兜底：排除引用推文卡片 `div[role="link"]` 内的图片链接

对应代码在 `js/main.bundle.js` 中搜索 `引用ツイート(やスレッド内の別ツイート)` 即可定位。

## 安装

- 直接下载安装包：<https://github.com/vc68/twitter-original-button-fixed/releases/latest/download/twitter-original-button-fixed.zip>
- 解压后打开 `chrome://extensions` → 开启「开发者模式」→「加载已解压的扩展程序」→ 选择解压出的目录

## 文件说明

| 文件 | 说明 |
|---|---|
| `manifest.json` | MV3 清单；权限 `tabs`、`storage`；content script 匹配 `twitter.com` / `x.com` / `mobile.*` / `tweetdeck` / `pro.*` / `pbs.twimg.com` |
| `js/main.bundle.js` | 内容脚本（webpack 产物，约 35 KB），按钮注入与图片链接筛选逻辑在这里 |
| `js/background.bundle.js` | Service Worker（webpack 产物） |
| `js/popup.bundle.js` | 设置页/弹窗脚本（webpack 产物，约 620 KB） |
| `html/popup.html`、`css/popup.css` | 设置界面（`options_page` 与弹窗共用） |
| `icons/icon.png` | 图标 |

## 维护说明（重要）

- **本仓库没有 TypeScript 源码，也没有构建配置**，`js/*.bundle.js` 是 webpack 打包后的产物（保留了 `// ./src/xxx.ts` 注释，可按注释定位）。
- 小改动：直接在 bundle 对应函数里改，注意不要破坏压缩后的语法；改完在扩展页点「重新加载」并在 X 页面上实测。
- 大改动 / 同步上游：从上游仓库拉源码重新构建，再把上面 4 条修正重新打补丁。
- 许可证见 [LICENSE](LICENSE)（上游 MIT，保留原作者版权声明）。

更详细的维护与发版约定见 [AGENTS.md](AGENTS.md)。

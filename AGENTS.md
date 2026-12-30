# AGENTS.md — 给 AI 维护者的说明

本仓库是一个 **Chrome / Chromium Manifest V3 浏览器扩展**（`twitter画像原寸ボタン` 修正版），
基于 [hogashi/twitterOpenOriginalImage](https://github.com/hogashi/twitterOpenOriginalImage)（MIT）修改。

## 重要前提

- **仓库里没有 TypeScript 源码和构建配置**：`js/main.bundle.js`、`js/background.bundle.js`、`js/popup.bundle.js`
  都是 webpack 打包产物（保留了 `// ./src/xxx.ts` 路径注释，可据此定位模块）。
- 修改方式二选一：
  1. 小改动：直接改 `js/*.bundle.js` 对应片段（不要破坏压缩后的语法）
  2. 大改动：从上游仓库取源码重新构建后，再把修正补丁打回去
- 本仓库相对上游的修正（不要弄丢）：
  - 只收集**这条推文自己的 status id** 对应的图片链接（`/status/<ownStatusId>/photo/`），
    引用推文 / 线程内其他推文的图片不再一起打开
  - `ownStatusId` 优先取 `<time>` 链接，新布局无 `<time>` 时取永久链接 `/user/status/<id>`
  - 取不到 status id 时兜底排除引用卡片 `div[role="link"]` 内的图片
  - 定位关键字：`main.bundle.js` 中 `引用ツイート(やスレッド内の別ツイート)`

## 本地加载 / 调试

1. 打开 `chrome://extensions`，开启「开发者模式」
2. 「加载已解压的扩展程序」选择仓库根目录
3. 改完在扩展页点「重新加载」，并刷新 X 页面后实测：时间线、推文详情、引用推文、多图、视频推文

## 发版流程（发布 zip 安装包）

下载链接固定为：

```
https://github.com/vc68/twitter-original-button-fixed/releases/latest/download/twitter-original-button-fixed.zip
```

1. 修改 `manifest.json` 的 `version`
2. 提交并 push 到 `main`
3. 打包 zip：**根目录即 `manifest.json`**（排除 `.git/`、`.gitignore`），**文件名必须是 `twitter-original-button-fixed.zip`**
4. 发布 Release：
   ```bash
   gh release create v<版本> twitter-original-button-fixed.zip --repo vc68/twitter-original-button-fixed --title "v<版本>" --notes "更新说明"
   ```
5. 验证 `https://github.com/vc68/twitter-original-button-fixed/releases/latest/download/twitter-original-button-fixed.zip` 可下载且解压后根目录有 `manifest.json`

## 约束

- 不要改仓库名、zip 文件名、`latest/download` 链接格式
- 保留 `LICENSE` 中的上游版权声明（MIT，原作者 hogashi）
- 修改后至少验证：单图、多图、引用推文、线程四种场景下「Original」只打开当前推文的图片

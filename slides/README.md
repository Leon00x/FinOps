# Huawei Cloud FinOps with CodeArts Agent

四页中英双语 HTML 演示。用浏览器打开 `index.html`，将鼠标移到页面底部可显示控制栏，点击 **EN / 中文** 切换语言。左右方向键翻页，**G** 打开目录，**F** 切换全屏。P2 的三个场景可独立切换，复制按钮使用当前语言的提示词。

## 编辑与构建

- `content/deck.json` 定义封面、页面顺序和双语标题。
- `content/overview.html`、`content/practice.html` 和 `content/recording.html` 保存三页的自定义内容。
- `npm run build` 重新生成 `index.html`，`npm test` 运行模板测试。
- `npm run export:html` 可选导出单文件 HTML 到 `dist/exports/presentation.html`。

## 接入录屏

1. 将录屏 MP4 和可选封面图放到 `assets/`。
2. 在 `content/recording.html` 中填写 `data-recording-src` 和 `data-recording-poster`，例如 `assets/demo.mp4` 和 `assets/demo-cover.jpg`。
3. 填入三个章节的 `data-recording-time`，单位为秒，按从小到大排列。第一个章节通常从 `0` 开始。
4. 运行 `npm run build`，打开第 4 页。视频手动播放，章节会随进度高亮，也可以点击跳转。离开页面时视频暂停。

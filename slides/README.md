# Huawei Cloud FinOps with CodeArts Agent

四页中英双语 HTML 演示。用浏览器打开 `index.html`，将鼠标移到页面底部可显示控制栏，点击 **EN / 中文** 切换语言。左右方向键翻页，**G** 打开目录，**F** 切换全屏。P2 的三个场景可独立切换，复制按钮使用当前语言的提示词。

## 编辑与构建

- `content/deck.json` 定义封面、页面顺序和双语标题。
- `content/overview.html`、`content/practice.html` 和 `content/results.html` 保存三页的自定义内容。
- `npm run build` 重新生成 `index.html`，`npm test` 运行模板测试。
- `npm run export:html` 可选导出单文件 HTML 到 `dist/exports/presentation.html`。

## 更新实践效果

在 `assets/` 中替换对应的结果截图。两页共用 `content/finops-prompts.json` 中的双语提示词。第 4 页点击场景标签后，提示词先展开，再移到顶部并显示截图。

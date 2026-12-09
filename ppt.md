# Huawei Cloud FinOps with CodeArts Agent

## 项目背景（辅助Agent 理解本次制作 不需要展示在ppt中）

这是一个展会 live demo 演示用的ppt 。 demo 内容是使用 codearts agent 配合 华为云 huawei-cloud-billing-scout  等 skills 和 KooCLI工具 做 账单查询，分析，优化建议等 finops 工作。 我们要做一个 ppt （html 格式） 来说明这个 demo 并在用户实践时提供示例提示词供用户复制。


## P0  封面 
- 标题  Huawei Cloud FinOps with CodeArts Agent  / 使用 CodeArts 码道进行华为云账单 FinOps
- 金沙封面
- eyebrow  HUAWEI CLOUD · LIVE DEMO
- 副标题  用自然语言完成账单查询、异常分析与成本优化建议 / Query bills, find anomalies and get cost optimization advice in natural language 

## P1 Live Demo 说明 

左右结构 ，左侧架构图 ， 右侧要点说明。 
架构图（自上而下）：  
```
FinOps 任务：账单异常分析 · ECS 成本优化 · 成本报告
        ↓ 自然语言
CodeArts 码道（Agent，配图标）：规划 · 调用工具 · 汇总结论
        ↓
Agent Skills：huawei-cloud-billing-scout、huawei-cloud-ces-ecs-monitoring
        ↓
KooCLI（hcloud）
        ↓ 只读查询
华为云：BSS / ECS / Cloud Eye，配资源图标
```

要点说明： 
先说明本次 Live Demo 是做什么：  通过 CodeArts Agent 实现华为云账单的 finops 自动化分析，以实现账单节省。 

再说明这样做的优势：  
（我主要想体现 这样做 agent 能快速实现不需要自己再导出数据，再 excel 分析。 用 agent 也可以看很多数据实现复杂的场景，比如同步去查 ecs 的利用率 。   ）

- 高效：一句话出结论，原来导账单、做透视表要几小时，现在几分钟；结果按「结论 → 事实 → 缺口」直接可读。
- 可复用：提示词即经验，一次沉淀的分析思路（查什么、怎么比、关注哪些异常），团队任何人随时重跑，不依赖某个熟手。
- 可扩展：同一个 Agent 加不同 Skill 就能延伸到新的 FinOps 场景（资源包、优惠券、企业多账号），不需要重新搭工具。


## P2  FinOps 实践 

左右结构，左边四个场景模块，右边是具体内容和提示词。客户可以把提示词复制到 CodeArts 码道体验。

**版式** · 左栏四个场景切换（00 Quick Task / 01 账单异常 / 02 ECS 优化 / 03 可视化报告），右栏展示当前场景的说明和提示词卡片。入页默认选中 01，点击切换，不做自动轮播。

**交互** · 提示词卡片右上角「复制」按钮，点击后提示「已复制，可粘贴到 CodeArts 码道」。

**语言** · 提示词跟随页面语言切换：中文模式显示中文提示词，英文模式显示英文提示词，复制走的是当前语言版本。

### 00. Quick Task

> 用 /huawei-cloud-billing-scout 查 2026 年 10 月的华为云账单，告诉我一共应付多少，用表格呈现数据。

> 用 /huawei-cloud-billing-scout 查 2026 年 10 月华为云账单，告诉我 Web 应用防火墙（WAF）一共应付多少。

### 01. 账单突变与异常分析
**Cost Anomaly Detection**

对比 9、10 月账单，找出并解释云服务费用的异常变化。

**示例问题：**

> 请用 /huawei-cloud-billing-scout 按云服务对比 2026 年 9 月和 10 月的账单，找出值得关注的费用变化，包括明显的上涨、下降、新增计费或负值归零。最终用表格呈现，列出云服务、9 月费用、10 月费用、差额和异常说明。原因不明确或数据有缺口时，请在表中注明。
>
> （只读查询已出账的原始成本应付金额。国际站账号用 BSSINTL。优先一次查询两个月的服务级月度汇总，每页 100 条，结果截断时再补页。）

### 02. ECS 资源成本优化
**Cloud Cost Optimization**

先看 ECS 整体费用和实例状态，再为最多 3 台高成本实例给出优化建议。

**示例问题：**

> 用 /huawei-cloud-billing-scout 查账单，用 /huawei-cloud-ces-ecs-monitoring 查监控。全程只读。
>
> 汇总当前账号最近已出账月的 ECS 总费用和实例费用（原始成本应付金额），对照当前实例状态和规格。从仍存在的实例中按费用挑出最多 3 台。对其中运行中的实例，批量查询最近 7 天的 CPU 利用率，按小时统计平均值和峰值。
>
> 先给整体概览，再列出优先优化项（如降配、调整计费方式或清理闲置资源）及依据。有依据时估算月节省额，注明数据缺口。


### 03. 云成本可视化报告
**Cloud Cost Executive Report**

自动汇总云账单和成本分析结果，生成专业的可视化成本管理报告。

**示例问题：**

> 帮我生成一份 2026 年 10 月的华为云成本分析报告，生成独立的 HTML 可视化报告页面，而不是 Markdown 文本。报告包含整体消费 KPI、服务费用分布、月度消费趋势、异常费用分析、高成本资源排行、成本优化建议和下月行动计划。请使用专业的企业级 Dashboard 风格，包含折线图、环形图、柱状图和数据表格。报告生成完成后，直接在浏览器中打开该页面。


## P3  Demo录屏 

**版式** · 在 1600 × 900 画布中使用约 1040 像素宽的 16:9 播放区，录屏完成后嵌入本地 MP4。用录屏的真实画面做封面，播放器下方放三个可点击的章节，为以上三个场景。 

**动画** · 入页时封面短暂淡入，视频由演示者点击播放。播放到对应时间点时，华为红高亮依次切换到当前章节。点击章节可以跳到该片段，离开页面时暂停播放。章节时间点按最终录屏标记。



# VISUAL QA — 实际渲染验收

> 工具：Playwright 1.66 + 本机 Google Chrome（headless），本地 GitHub Markdown 渲染（marked + github-markdown-css），并用 GitHub Markdown API 复核清洗结果。
> 预览不是“看源码”，每一轮都实际截图并检查。

---

## 1. 测试矩阵与结果

| 场景 | 视口 | 主题 | 页面高度 | 横向溢出 | 图片 | 破图 |
|---|---|---:|---:|---:|---:|---:|
| desktop-1920 | 1920 × 1080 | Light | 2770 px | 否 | 7 | 0 |
| desktop-1440 | 1440 × 900 | Light | 2770 px | 否 | 7 | 0 |
| desktop-1366 | 1366 × 768 | Light | 2770 px | 否 | 7 | 0 |
| desktop-1440 | 1440 × 900 | Dark | 2770 px | 否 | 7 | 0 |
| mobile-390 | 390 × 844 | Light | 3258 px | 否 | 7 | 0 |
| mobile-430 | 430 × 932 | Dark | 3171 px | 否 | 7 | 0 |

截图文件：

- `preview/desktop-1920-light.png`
- `preview/desktop-1440-light.png`
- `preview/desktop-1366-light.png`
- `preview/desktop-1440-dark.png`
- `preview/mobile-390-light.png`
- `preview/mobile-430-dark.png`
- `preview/desktop.png` / `preview/mobile.png`（交付用代表图）

---

## 2. 第一轮发现的问题

| 问题 | 证据 | 修复 |
|---|---|---|
| LOADOUT 使用无表头 Markdown 表格，GitHub 渲染出空白表头与边框 | 第一轮 1440 截图 | 改为 6 行列表 + 行内 code chip，移动端自然换行 |
| 英文主句与中文副句之间出现两条换行 | GitHub Markdown API 返回 `<br><br>` | 删除手写 `<br>`，利用 GitHub 的单换行硬断行；本地预览同步 `breaks:true` |
| 页面中段只有文字，缺少视觉锚点 | 第一轮 1440 截图 | 新增 `assets/system-map.svg`：四个项目的输入 → 系统 → 输出 |
| 头图条码只占票据一半，右侧偏空 | 头图原始尺寸渲染 | 延长条码至票据虚线前，补齐视觉重量 |
| 头像 A 的头顶贴近圆形边缘 | `avatar-preview.png` 第一版 | 裁切框下移并扩大，头顶留出空间 |

## 3. 第二轮 / 第三轮检查

- 头图在 860 / 620 / 350 px 下均不溢出；`JAVA KING 84` 在 350 px 仍可读。
- 系统地图在 860 px 下文字约 12 px，可读；在 350 px 下作为装饰纹理，关键信息全部在正文中。
- 4 个 CASE 标签在桌面与手机均与项目标题同行或自然换行，无重叠。
- 深色主题下 code chip、引用块、分隔线与图片边缘均清晰；无“黑块融进背景”的问题。
- 页脚与头图同宽同色，形成完整书挡。
- 手机端无横向滚动条，技术栈与项目链接均可点击。

---

## 4. GitHub 真实渲染复核

使用 `POST https://api.github.com/markdown`（`mode=gfm`, `context=JavaKing84/JavaKing84`）渲染整份 README：

| 检查项 | 结果 |
|---|---|
| `<img>` 数量 | 7（头图 / 地图 / 4 个 CASE / 页脚） |
| 链接数量 | 16 |
| 引用块 | 5（1 个当前状态 + 4 条项目证据） |
| 表格 | 0（避免 GitHub 表格在窄屏的横向滚动） |
| `<script>` | 无 |
| 图片属性 | `src`、`alt`、`width="100%"`、`height="28"` 均保留 |
| 换行 | 英文主句与中文副句之间恰好 1 个 `<br>` |

---

## 5. 链接与资源检查

- README 内 9 个外部 URL 全部返回 HTTP 200（GitHub API 验证）。
- 7 个 SVG 全部通过 XML 解析，单文件 0.5–6.7 KB。
- 7 张 README 图片在本地渲染中 `naturalWidth > 0`，无破图。
- 无第三方统计卡片、无 shields.io 动态徽章、无外部字体，因此不存在服务失效导致页面难看的问题。

---

## 6. 已知限制

1. 本地预览与 GitHub 真实页面仍有细微差异（GitHub 的系统字体、行高、侧栏宽度），因此额外用 GitHub Markdown API 做了结构复核。
2. 头图票据内的小字在 620 px 列宽下约 9–10 px，属于氛围信息；关键信息已放在大字号与正文中。
3. 移动端系统地图基本不可读，这是单张宽图的物理限制；正文完整覆盖了同样的信息。
4. 未上传真实 GitHub 账户做线上截图（未获推送授权），线上验收需在发布后执行 `docs/PUBLISH_GUIDE.md` 第 6 节。

---

## 7. 线上验收（已发布）

发布地址：https://github.com/JavaKing84

| 检查项 | 结果 |
|---|---|
| README 头图 / 系统地图 / 4 个 CASE / 页脚 | 7 张图全部加载，naturalWidth 分别为 1280×400、1280×340、140×40、1280×300 |
| 头像 | 已变为 Spike Spiegel（`avatars.githubusercontent.com/u/327952395`） |
| Bio | `Python / Go / Java · AI agents, automation and backend systems. Evidence-first builder.` |
| Pinned | 6 个：00_skiill_ku、ai_hr_robot、clothing、JobPulse、TechRadar_Digest、fasthttps |
| 桌面 1440 × 900 | 页面高 4022 px，无横向溢出 |
| 移动 390 × 844 | 页面高 5476 px，无横向溢出 |
| 贡献图 | GitHub 原生贡献图正常显示 |

线上截图：`preview/live-desktop.png`、`preview/live-mobile.png`。

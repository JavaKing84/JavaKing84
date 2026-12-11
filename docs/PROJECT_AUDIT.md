# PROJECT AUDIT — JavaKing84

> 审计时间：2026-12-11 · 数据来源：GitHub REST API（`users/JavaKing84`、`users/JavaKing84/repos`、`repos/{owner}/{repo}/commits`）、各仓库 `README.md` 原文。
> 本文件只记录可复核事实。名称相似不等于功能，所有项目结论都来自 README 或提交记录。

---

## 1. 账号概况

| 字段 | 值 |
|---|---|
| login | JavaKing84 |
| 公开仓库 | 7 |
| Followers / Following | 0 / 2 |
| 账号创建 | 2026-09-11 |
| 资料完整度 | 无 name、bio、company、blog、location、social links |
| Profile README 仓库 | **不存在**（`GET /repos/JavaKing84/JavaKing84` 返回 404） |
| 最近一年贡献 | 128（截至截图时） |
| 所属组织 | 无 |

结论：账号处于“有项目、无门面”的状态。改造重点是补 Profile README、头像、Bio 与 Pin，而不是再造项目。

---

## 2. 仓库清单

| 仓库 | 语言 | Stars | Fork | 最近推送 | License | 结论 |
|---|---|---:|---:|---|---|---|
| [00_skiill_ku](https://github.com/JavaKing84/00_skiill_ku) | Python | 12 | 0 | 2026-12-11 | 无 | **重点展示**：Agent 插件运行时 + 视频导演 + 双 QC |
| [ai_hr_robot](https://github.com/JavaKing84/ai_hr_robot) | Python | 4 | 0 | 2026-12-10 | MIT | **重点展示**：AI 招聘协调后端，完整闭环 |
| [clothing](https://github.com/JavaKing84/clothing) | Java | 2 | 0 | 2026-11-09 | MulanPSL-2.0 | **重点展示**：并发正确的扫码库存系统 |
| [TechRadar_Digest](https://github.com/JavaKing84/TechRadar_Digest) | Python | 2 | 0 | 2026-11-15 | MulanPSL-2.0 | **重点展示**：抓取 → 摘要 → 飞书卡片 |
| [JobPulse](https://github.com/JavaKing84/JobPulse) | Python | 2 | 0 | 2026-11-09 | MIT | 可展示：Boss 直聘 AI 岗位日报；与 TechRadar 同构，放入 “Also on GitHub” |
| [fasthttps](https://github.com/JavaKing84/fasthttps) | Go | 0 | 0 | 2026-12-08 | GPL-2.0 | 谨慎：提交者为 `JFeng2048` / `ajax-honor`，不是本账号作者；只在 “Also on GitHub” 列出 |
| [go_basic_study](https://github.com/JavaKing84/go_basic_study) | Go | 0 | 0 | 2026-12-05 | 无 | 学习资料：提交者为 `Jackiex`；不进入 Selected Work |

参与但不拥有：

| 仓库 | 关系 | 证据 |
|---|---|---|
| [ncepu-iDealStudio/ai-hr-robot](https://github.com/ncepu-iDealStudio/ai-hr-robot) | 组织仓库，本账号有推送记录 | 公开事件 `PushEvent`；组织仓库最近推送 2026-12-11 |

---

## 3. 项目证据（来自 README，不是名称推断）

### 00_skiill_ku — Agent 插件平台 + 四核能力

- 定位：可被 Trae / MCP 客户端调用的插件运行时；能力注册 → 意图识别 → DAG 调度 → 任务状态 → 插件管理 → 模型路由 → 视频导演 → 双重 QC。
- MCP server：stdio JSON-RPC，15 tools。
- 调度：SQLite 持久化，状态含 `PENDING/READY/RUNNING/WAITING_APPROVAL/PAUSED/RETRYING/SUCCEEDED/PARTIAL_SUCCESS/FAILED/CANCELLED/BLOCKED`；DAG 校验环、并发、优先级、依赖、超时、有限重试、降级、审批、暂停/恢复/取消。
- 视频链路：素材理解 → Story Brief → 音乐分析 → 可解释选镜 → Storyboard/EDL → 粗剪门禁 → 渲染 → 技术 QC → Editorial QC → 发布前授权检查。
- 实测：3 类 30s 竖屏（promo / interview / narrative），技术 QC PASS，Editorial 93.0 / 92.3 / 92.4；全量测试 PASS 15 / PENDING 1 / BLOCKED 7 / FAIL 0（BLOCKED 明确不冒充 PASS）。
- 关键工程点：注册表被代码读取；状态可恢复；模型路由只把图片发给声明 `supports_vision` 的模型；授权与创作解耦。

### ai_hr_robot — AI 招聘协调系统

- 闭环：收简历（IMAP / Resend 入站 / 飞书 / 钉钉 / 本地脚本）→ PDF/DOCX/TXT 解析 → 大模型 + 规则双路筛选 → 按部门打包分发 → 主管自然语言反馈 → HR 审批闸门 → 候选人确认/改期/放弃。
- 技术：Python 3.11–3.13、FastAPI + asyncio、SQLAlchemy 2.x async、PostgreSQL 16、Alembic、Jinja2、litellm、飞书 lark-oapi、钉钉 Stream、SMTP/IMAP、Resend HTTP API。
- 三种模式：`IM_CHANNEL=feishu` / `dingtalk` / `email`。
- 工程边界：不替代 ATS；面试通知必须先过 HR 草稿闸门；配置台 `/admin` 覆盖公司、部门、岗位、办公软件、邮箱、模型与体检。

### clothing — 衣恋女装扫码出入库

- 场景：2 家门店、3–5 人、500–2000 件库存。
- 技术：Java 21、Spring Boot 3.3.5、DDD 四层、MySQL 8.0.36（JdbcTemplate + Flyway）、Redis 7.2（Lettuce + Lua + Caffeine）、RabbitMQ 3.13（事务性发件箱）、JWT + RBAC、Vue 3.5 + Vite 6、Docker Compose。
- 并发正确性：行锁 + 原子算术 + 幂等令牌；24 线程并发扫码零丢失（测试断言）。
- 金额：全程 `DECIMAL` + 整数分域残差求解；出库流水合计 = 实收金额。
- 断网：本地队列 + `deviceSeq` 单调序号，联网后逐条裁决 `ACCEPTED / DUPLICATED / CONFLICTED / REJECTED`。
- 权限：字段级，查询 SQL 不 `SELECT` 成本列。
- 规模：27 项测试、48 个 REST 端点、76 题需求追踪矩阵。

### TechRadar_Digest — 技术情报日报

- 链路：抓科技媒体正文 → 大模型生成中文摘要 → 飞书图文卡片推群。
- 技术：Python 3.11+、Camoufox 0.5.8（指纹浏览器）、BeautifulSoup/lxml、DeepSeek/OpenAI 兼容接口、飞书 webhook + 应用上传、SQLite 去重队列、Docker。
- 实修记录：等待策略改为 commit + 正文轮询后，TechCrunch 从 0 篇恢复到 3/3。
- 运维：`--once` / `--dry-run` / `--no-push` / `--push-only` / `--stats`；Linux、Windows、Docker 三种部署说明。

### 其他仓库

- **JobPulse**：Boss 直聘抓 AI 岗位 → LLM 抽“职责 / 要求 / 薪资与福利” → 飞书 2.0 卡片；23 个离线单测；Docker 内 Xvfb 解决 `headless:false` 反爬。
- **fasthttps**：Go Web 服务器 / 反向代理，单二进制、JSON 配置、HTTP/2、自动 HTTPS、ACME、GuardianWAF、四路 JSON 日志、Vue/TS 管理端、Wails 桌面端；GPL-2.0。**提交记录显示作者为 JFeng2048 / ajax-honor，本账号只是托管仓库**。
- **go_basic_study**：Go 基础到微服务的教学示例集合；提交者为 Jackiex，属于学习资料。

---

## 4. 展示策略

### Selected Work（4 个）

1. `00_skiill_ku` — 代表 Agent / 调度 / 媒体处理能力，也是最高 Stars 项目。
2. `ai_hr_robot` — 代表后端工程、异步、数据库、IM 集成与人工审批边界。
3. `clothing` — 代表 Java 生态与并发正确性，补齐语言维度。
4. `TechRadar_Digest` — 代表爬虫、反爬、LLM 摘要与消息推送。

选择标准：作者本人提交、README 能支撑功能描述、技术栈互补、至少有一个可验证的工程难点。

### 不进入 Selected Work

- `fasthttps`：代码与提交来自其他作者，放进 Selected Work 会构成误归属。仅在 “Also on GitHub” 以仓库名与 GPL-2.0 列出。
- `go_basic_study`：学习资料，不包装成产品。
- `JobPulse`：与 TechRadar 同构，避免重复占位；放在 “Also on GitHub”。

### 推荐 Pin（6 个）

`00_skiill_ku` · `ai_hr_robot` · `clothing` · `TechRadar_Digest` · `JobPulse` · `fasthttps`

理由：前四个与 Selected Work 一致；JobPulse 补充“岗位情报”场景；fasthttps 展示 Go 系统代码（不声称作者身份）。`go_basic_study` 作为教程仓库优先级最低。

---

## 5. 不应写入主页的信息

以下内容在仓库中**没有可靠证据**，主页文案全部回避：

- 公司、职位、工作年限、教育背景
- 用户量、营收、融资、排名、获奖
- “专家 / 资深 / 架构师”等自评头衔
- 未公开的邮箱、电话、住址、时区
- 对 `fasthttps`、`go_basic_study` 的作者身份声明
- 任何未经测试验证的“生产可用 / 高并发 / 企业级”形容词

---

## 6. 审计结论

账号的真实资产是 **4 个有完整 README、测试与交付说明的原创建库**，技术覆盖 Python / Java、Agent、后端、爬虫与自动化。改造后的主页应把“证据链”作为个人品牌：不是“我会很多”，而是“我交付的东西能被检查”。

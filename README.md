<img src="assets/header.svg" alt="JavaKing84 — Bebop Noir personal manifest: AI systems, automation, developer tools" width="100%">

**Building AI systems that survive contact with real work.**
把 Agent、爬虫与后端工程做成能验收的系统，而不是演示。

Python / Go / Java · AI agents, automation pipelines, backend services.

> 目前在维护 **00_skiill_ku** 的 Agent 运行时与视频导演链路，并把 **ai_hr_robot** 的招聘闭环补齐到可部署状态。

---

## 01 / LOADOUT

- **Languages** — `Python` `Go` `Java`
- **Backend** — `FastAPI` `SQLAlchemy` `Spring Boot` `PostgreSQL` `MySQL`
- **AI & Agents** — `LLM APIs` `MCP` `litellm` `workflow orchestration`
- **Automation** — `Playwright` `Camoufox` `FFmpeg` `SQLite`
- **Infrastructure** — `Docker Compose` `Redis` `RabbitMQ` `Alembic` `Flyway` `Linux`
- **Frontend** — `Vue 3` `Vite` `Jinja2`

只列仓库里真实用过的技术。

---

## 02 / SYSTEM MAP

四个项目，同一种结构：输入 → 系统 → 可验收的输出。

<img src="assets/system-map.svg" alt="System map: clips to agent runtime to cut and QC; resumes to recruiting loop to shortlist; barcode scans to inventory core to stock ledger; tech articles to news pipeline to Feishu card" width="100%">

---

## 03 / SELECTED WORK

<img src="assets/case-01.svg" alt="Case 01" height="28"> &nbsp;**[00_skiill_ku](https://github.com/JavaKing84/00_skiill_ku)** · `Python` · Agent runtime

一句话做视频只是入口，底下是可调度、可恢复、可验收的 DAG：素材理解 → Story Brief → 可解释选镜 → Storyboard/EDL → 粗剪 → 渲染 → 技术 QC + Editorial QC。MCP server 暴露 15 个工具，任务状态持久化在 SQLite，危险操作等待人工批准。

`MCP` `DAG scheduler` `SQLite` `FFmpeg` `dual QC`

> 3 类 30s 竖屏端到端实测：技术 QC PASS，Editorial 92.3–93.0；未执行的能力标记 BLOCKED，不写成 PASS。

<img src="assets/case-02.svg" alt="Case 02" height="28"> &nbsp;**[ai_hr_robot](https://github.com/JavaKing84/ai_hr_robot)** · `Python` · MIT

把招聘收简历、模型筛选、按部门分发、主管反馈、候选人确认串成闭环。面试通知先生成草稿，HR 确认后才发给候选人；飞书、钉钉、纯邮件三种模式共用一套业务内核。

`FastAPI` `PostgreSQL` `SQLAlchemy` `litellm` `Feishu / DingTalk` `Resend`

> 配置台覆盖公司、部门、岗位、邮箱与模型设置；仓库内含部署手册、API 文档与非技术版操作指南。

<img src="assets/case-03.svg" alt="Case 03" height="28"> &nbsp;**[clothing](https://github.com/JavaKing84/clothing)** · `Java` · MulanPSL-2.0

给 2 家门店、500–2000 件库存做的扫码出入库系统。重点不是 CRUD，而是两个人同时扫码时账不能错：行锁 + 原子算术 + 幂等令牌三重防御，断网后逐条裁决本地队列。

`Java 21` `Spring Boot` `MySQL` `Redis` `RabbitMQ` `Vue 3` `Docker`

> 24 线程并发扫码零丢失、金额整数分域残差求解、字段级权限（查询层不 SELECT 成本列），均有测试断言。

<img src="assets/case-04.svg" alt="Case 04" height="28"> &nbsp;**[TechRadar_Digest](https://github.com/JavaKing84/TechRadar_Digest)** · `Python` · MulanPSL-2.0

抓科技媒体正文 → 大模型生成中文摘要 → 飞书图文卡片推群。Camoufox 指纹浏览器处理反爬，SQLite 去重队列避免重复推送，卡片配图走飞书应用上传。

`Camoufox` `BeautifulSoup` `LLM` `Feishu webhook` `Docker`

> 抓取等待策略改为 commit + 正文轮询后，TechCrunch 从 0 篇恢复到 3/3。

---

## 04 / HOW I BUILD

1. **Evidence over adjectives.** 每个仓库尽量带安装步骤、测试和交付说明；没真实执行过的能力标 `BLOCKED`，不写 `PASS`。
2. **Correctness is a feature.** 库存写入走行锁、原子算术与幂等令牌；并发测试用 24 个线程验证，而不是靠肉眼。
3. **Keep the human gate.** 招聘邮件等 HR 批准，视频发布前查授权；自动化负责效率，人负责最后的决定。

---

## 05 / UPSTREAM

不只写自己的仓库。向上游提交的改动，按真实状态标注：

**[kingcharleslzy-ai/dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge)** · `17.6k ★` · 5.7k forks · DeepSeek Harness 社区维护版

- [#421](https://github.com/kingcharleslzy-ai/dsh-purge/pull/421) — 重启不再打断在跑的轮次。定位到 `lib/web.js` 的 `spawnRestartHelper()` 在 spawn 后 250ms 直接 `process.exit(0)`，与一轮对话撞上就必然把那一轮杀掉。补 `lib/idle-guard.js`（会话库 mtime 窗口 + 以本进程启动时刻为下界）、`/dsh-purge/restart` 的 deferred 语义与 `force` 逃逸，19 项回归用例。维护者 review 已通过，**待合并**。

全部提交记录：[github.com/pulls?q=author:JavaKing84](https://github.com/pulls?q=is%3Apr+author%3AJavaKing84)

> 状态不美化：未合并就写「待合并」，不提前用 merged 的口吻。

---

## 06 / SIGNAL

- GitHub — [github.com/JavaKing84](https://github.com/JavaKing84)
- All repositories — [public repositories](https://github.com/JavaKing84?tab=repositories)
- Also on GitHub — [JobPulse](https://github.com/JavaKing84/JobPulse)（Boss 直聘 AI 岗位日报）· [fasthttps](https://github.com/JavaKing84/fasthttps)（Go Web 服务器 / 反向代理，GPL-2.0）· [go_basic_study](https://github.com/JavaKing84/go_basic_study)（Go 学习示例）

合作、提问或指出问题，直接在对应仓库开 issue。

<img src="assets/footer.svg" alt="JavaKing84 — Make it work. Prove it works." width="100%">

# 发布指南 — JavaKing84 Profile

> 当前状态：**只完成本地交付，没有推送、没有改远程、没有改账户设置。**
> 发布前请在本地 `JavaKing84/` 目录确认 `README.md`、`assets/`、`avatar/`、`preview/`、`docs/` 都在。

---

## 1. 前置条件

| 项目 | 要求 |
|---|---|
| Git | 已安装（本机 2.43.0） |
| GitHub CLI | 已安装（本机 2.45.0），或使用网页 |
| 权限 | 能创建 `JavaKing84/JavaKing84` 公开仓库 |
| Profile 仓库 | 当前不存在（API 404 已确认） |

GitHub 个人主页 README 的硬性规则：

1. 仓库必须 **public**；
2. 仓库名必须与用户名完全一致：`JavaKing84`；
3. 根目录有 `README.md`；
4. 默认分支上的 README 才会展示。

---

## 2. 首次发布（本地 → 远程）

在 `JavaKing84/` 目录执行：

```bash
cd "/home/user/文档/Trae-CN/temp_20261211_04/JavaKing84"

git init -b main
git add .
git commit -m "feat(profile): launch Bebop Noir profile README, SVG assets and avatar candidates"

# 方式 A：GitHub CLI（需要 repo 权限）
gh repo create JavaKing84/JavaKing84 --public --source=. --remote=origin --push

# 方式 B：网页建仓后手动推送
# 1) 打开 https://github.com/new
# 2) Repository name 填 JavaKing84，选择 Public，不要勾 README / .gitignore / license
# 3) 然后：
git remote add origin https://github.com/JavaKing84/JavaKing84.git
git push -u origin main
```

如果默认分支不是 `main`，在仓库 Settings → Branches 改为 `main`，或把推送分支改成 `master`。

---

## 3. 头像上传（账户级，README 无法代劳）

1. 打开 https://github.com/settings/profile
2. Public profile → **Change avatar**
3. 上传 `avatar/candidate-a.jpg`（推荐，兼容性最好）或 `avatar/candidate-a.webp`
4. 调整圆形裁切，确认面部居中 → Save
5. 回到主页确认 32px 小头像仍能辨认

候选预览见 `avatar/avatar-preview.png`；素材来源与授权边界见 `avatar/SOURCE.md`。

---

## 4. Profile 设置建议

在 https://github.com/settings/profile 填写：

| 字段 | 建议值 | 说明 |
|---|---|---|
| Name | 留空，或填 `JavaKing84` | 不要填未经确认的真实姓名 |
| Bio | `Python / Go / Java · AI agents, automation and backend systems. Evidence-first builder.` | 92 字符，低于 160 限制 |
| Company | 留空 | 无可靠证据 |
| Location | 留空 | 任务要求不确定就不填 |
| Website | 留空 | 没有已验证的个人站点 |
| Social links | 只加 GitHub | 不添加未验证的 Gitee / X / 邮箱 |
| Profile status | 可选：`Building the agent runtime · shipping evidence` | 账户级状态，按需设置 |

---

## 5. Pin 仓库（6 个）

主页 → Customize your pins → 按顺序选择：

1. `00_skiill_ku`
2. `ai_hr_robot`
3. `clothing`
4. `TechRadar_Digest`
5. `JobPulse`
6. `fasthttps`

不建议 Pin：`go_basic_study`（学习资料，会稀释项目密度）。

---

## 6. 发布后验收

- [ ] `https://github.com/JavaKing84` 首屏出现头图与一句话定位
- [ ] 头像为圆形裁切后的 Spike Spiegel
- [ ] 技术栈、4 个 CASE、系统地图、Footer 全部显示
- [ ] 6 个 Pin 仓库出现
- [ ] 深色 / 浅色主题下图片块正常
- [ ] 390px 宽手机浏览器无横向滚动
- [ ] 所有项目链接跳到正确仓库
- [ ] 贡献图（GitHub 原生）正常显示

---

## 7. 回滚

- README 出问题：在仓库提交历史中 Revert 对应 commit，或删除 `README.md` 后提交。
- 头像出问题：Settings → Public profile → Change avatar 重新上传。
- Pin 出问题：主页 Customize your pins 重新选择。
- 不要删除仓库来“重置”，会丢失 commit 历史与 Stars。

---

## 8. 关于本机 Token

本机环境存在 `GH_TOKEN`，`gh auth status` 显示已登录 `JavaKing84`。本次任务**没有**使用它执行任何写操作（未建仓、未推送、未改设置）。发布时如需 CLI 建仓，请确认该 Token 具备创建仓库的权限；没有就用网页方式。

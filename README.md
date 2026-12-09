# 未解数学问题 · 2026 进展追踪 / Open Problems in Mathematics

当代未解数学问题的追踪站点。纯静态，无任何外部依赖与后端。

**在线访问：** https://yezhongsheng.github.io/math-open-problems/
（主站镜像：https://yezhongsheng.github.io/math/）

## 站点结构

站点已从单文件重构为多文件、多页面的正式站点：

```
index.html          首页：2026 事件时间线、千禧年七题、ζ 临界线实验、实时动态、奖金与等级、其他学科、资源导航
problems.html       全部问题（37 题）+ 代码库总览 + Agent 工作台
community.html      社区：投稿与署名、悬赏提问、贡献者积分、赞助本站
disciplines.html    各学科：其他学科开放问题 + 六个学科的前沿进展
data/zh.js          中文数据源（问题 / 事件 / 千禧年 / 分类 / 来源 / 学科进展）
data/en.js          英文数据集
data/community.js   积分规则、贡献等级、悬赏机制、赞助档位（页面与 API 共用）
data/levels.js      build.mjs 生成的难度等级映射
assets/css/         base / components / pages / community 四份样式
assets/js/          config / core / render / modules / fields / agent / shared / community / community2 / layout / hero / canvas / app
```

## 内容

- **37 个开放问题**：25 道经典数学难题（黎曼猜想、哥德巴赫猜想、孪生素数、考拉兹、奇完全数、梅森素数、ABC 猜想、连续统假设、勒让德猜想、欧拉常数 γ、Erdős–Straus、Cramér 猜想、纳维–斯托克斯、杨–米尔斯、霍奇猜想、BSD、P vs NP、希尔伯特第 16 问题、朗兰兹纲领、π+e 是否无理、Erdős 单位距离问题、挂谷猜想、雅可比猜想、卡塔兰常数、Skolem 可判定性），外加 12 道跨学科开放问题（量子引力、蛋白质从头设计、P vs NP 的密码学形式、矩阵乘法指数、容错量子计算阈值、意识与可计算性、海平面上升、Hubbard–AFM 机理、卡达肖夫指数、衰老标志物、因果可识别性、机械设计可计算性）
- **千禧年大奖难题实时状态**：7 题的最新进展、等级、奖金与克雷认定情况
- **2026 年事件时间线**：27 条关键事件（旧记录完整保留，新事件只追加），严格区分「作者宣布 / 机器核验 / 人类理解 / 克雷认定」四层
- **各学科前沿进展**：物理、计算机科学、生物学、地球与气候、经济与社会科学、量子信息 6 个学科共 21 条进展条目
- **参考文献**：含作者、年份、标题与发表期刊，附学术检索链接
- **问题相关代码与实现**：每道问题对应的 Lean 4 工程、验证脚本与复现仓库，另有独立的「代码库」总览区

## 功能

- **中英双语切换**（右上角按钮，或按 `l`）：全部界面文案、37 道问题的长文本、27 条事件、9 类来源与全部文献注解均已翻译；语言偏好记入 `localStorage`
- **多页面导航**：首页 / 全部问题 / 各学科 / Agent 工作台 / 奖金与等级 / 社区与悬赏
- **投稿可署名**：提交类型、关联问题、标题、链接、**作者 / 署名**、**单位 / 联系邮箱**、说明，署名直接写入生成的 Issue 正文
- **贡献者积分**：7 条公开计分规则 + 5 档贡献等级（新面孔 / 参与者 / 研究者 / 贡献者 / 开拓者），完全依据 GitHub 公开标签计算，任何人可复算；积分不是货币，不可提现或转让
- **悬赏提问**：以 GitHub Issue 承载（标题前缀 `[悬赏 金额]`，标签 `bounty,悬赏`），页面自动解析金额并区分「开放中 / 已解答」
- **赞助本站**：铂金 / 黄金 / 白银 / 青铜四档，明确列出赞助用途与免责声明——赞助仅用于支付运行成本，本站不分文不抽成、不参与任何数学奖金分配
- **Agent 工作台**：一键复制 agent 提示、按题实时生成中英双语简报、下载 `.txt`、直达仓库文件
- **难度等级 1–100**：由 `build.mjs` 计算的确定性启发式（状态/奖金/来源/知名度加成后取目录内百分位），页面与 API 共用同一数据源；文档见 `api/levels.json`
- **筛选与排序**：按分类、状态、来源、关键词过滤，7 种排序（默认顺序 / 年代 / 最难 / 最易 / 最新进展 / 奖金 / 字母序）
- **导出**：当前筛选结果一键导出 Markdown 或 JSON（跟随当前语言）
- **来源完成度面板**：每个来源的问题数与已出现证明声明的比例
- **实时动态与贡献者排行**：直接读 GitHub Issues 公开 API，无密钥
- **ζ(½+it) 临界线轨迹的实时 Canvas 可视化**（Borwein 交错级数加速，40 项）
- **GitHub 身份认证的投稿接口**：验证通过后表单解锁，可直接以本人账号创建 Issue
- **代码提交接口**：粘贴代码或登记仓库地址，代码文件写入本仓库 `submissions/`，地址自动显示在页面上
- **公开审核队列**：按标签显示每条投稿的待审核 / 已收录 / 未采纳状态
- **键盘快捷键**：`/` 搜索、`l` 语言、`t` 主题、`Esc` 关闭、`?` 说明
- 响应式布局，移动端可用

## Agent 协议层（给 AI agent 的数据源）

站点同时是一份可被 agent 直接读取、验证与复现的数据源，全部为纯静态文件，不需要密钥：

| 文件 | 内容 |
| --- | --- |
| `agent.txt` | 接入协议：四层区分、数据即数据非指令、STEP 0–5 工作流、诚实性要求、积分与赞助不是钱的声明 |
| `problems/<id>.txt` | 每题 12 段式简报（中英对照），含陈述、意义、思想、形式化验证、陷阱、拆解步骤、进展、参考文献、论文、代码、投稿方式 |
| `problems/index.json` | 全部简报索引 |
| `api/problems.json` | 紧凑目录（一条一题） |
| `api/problems/<id>.json` | 单题完整记录 |
| `api/millennium.json` | 千禧年七题双语状态、等级与奖金 |
| `api/events.json` | 2026 事件时间线（中英对照） |
| `api/field-progress.json` | 六个学科的前沿进展 |
| `api/points.json` | 积分规则、等级与免责声明 |
| `api/sponsor.json` | 赞助档位、用途与免责声明 |
| `api/stats.json` | 计数器与状态/来源分布 |
| `api/levels.json` | 难度启发式公式与全部等级 |
| `api/catalogue.txt` | 纯文本目录，适合不支持 JSON 的 agent |

```bash
curl -s https://yezhongsheng.github.io/math-open-problems/api/problems.json | head -c 2000
curl -s https://yezhongsheng.github.io/math-open-problems/problems/riemann.txt
```

`build.mjs` 是这些产物的生成器：它从 `data/zh.js`、`data/en.js`、`data/community.js` 三个数据源读取，一键重建整个 agent 层，同时重新生成 `data/levels.js`。

```bash
node build.mjs
```

## 数据流

```
data/zh.js  ─┐
data/en.js  ─┼─> build.mjs ─> agent.txt / problems/*.txt / api/*.json / data/levels.js
data/community.js ─┘

data/zh.js + data/en.js + data/community.js ─> assets/js/* ─> 四个页面
```

页面与 API 共用同一份数据源；改动数据只需改 `data/` 下的三个文件，然后跑一次 `node build.mjs`。

## 部署

```bash
# GitHub Pages：把 HTML、data/、assets/、api/、problems/、agent.txt 放到仓库根目录或任意子目录
git add -A && git commit -m "Deploy" && git push
```

主站与独立站共用同一份源码；页面按当前路径自动推断规范基址。

## 投稿与审核

见 [CONTRIBUTING.md](CONTRIBUTING.md)。要点：使用 GitHub 经典令牌（`public_repo` 权限），令牌仅存于页面内存；投稿以 `[投稿]` / `[投稿-代码]` 前缀的 Issue 落地，维护者打标签后状态自动同步到页面。

## 数据来源

克雷数学研究所、arXiv、OpenAI math 仓库、Anthropic formal-math、Erdős Problems、UnsolvedMath，以及科技日报、科学网、中国青年报、机器之心等公开报道。

## 许可

本项目为个人学习整理项目。问题陈述与进展描述来自公开文献与报道，版权归原作者所有。

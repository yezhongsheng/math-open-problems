# 未解数学问题 · 2026 进展追踪 / Open Problems in Mathematics

当代未解数学问题的追踪站点。纯静态，无任何外部依赖与后端。

**在线访问：** https://yezhongsheng.github.io/math-open-problems/
（主站镜像：https://yezhongsheng.github.io/math/）

## 内容

- **25 个开放问题**：黎曼猜想、哥德巴赫猜想、孪生素数、考拉兹、奇完全数、梅森素数、ABC 猜想、连续统假设、勒让德猜想、欧拉常数 γ、Erdős–Straus、Cramér 猜想、纳维–斯托克斯、杨–米尔斯、霍奇猜想、BSD、P vs NP、希尔伯特第 16 问题、朗兰兹纲领、π+e 是否无理、Erdős 单位距离问题、挂谷猜想、雅可比猜想、卡塔兰常数、Skolem 可判定性
- **千禧年大奖难题实时状态**：7 题的最新进展、等级、奖金与克雷认定情况
- **2026 年事件时间线**：17 条关键事件，严格区分「作者宣布 / 机器核验 / 人类理解 / 克雷认定」四层
- **参考文献**：含作者、年份、标题与发表期刊，附学术检索链接
- **其他学科**：物理、计算机科学、生物学、地球气候、经济与社会科学
- **问题相关代码与实现**：每道问题对应的 Lean 4 工程、验证脚本与复现仓库，另有独立的「代码库」总览区

## 功能

- **中英双语切换**（右上角按钮，或按 `l`）：全部界面文案、25 道问题的长文本、17 条事件、9 类来源与全部文献注解均已翻译；语言偏好记入 `localStorage`
- **Agent 工作台**：一键复制 agent 提示、按题实时生成中英双语简报、下载 `.txt`、直达仓库文件
- **难度等级 1–100**：由 `build.mjs` 计算的确定性启发式（状态/奖金/来源/知名度加成后取目录内百分位），页面与 API 共用同一数据源；文档见 `api/levels.json`
- **筛选与排序**：按分类、状态、来源、关键词过滤，6 种排序（默认顺序 / 年代 / 最难 / 最易 / 最新进展 / 奖金 / 字母序）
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
| `agent.txt` | 接入协议：四层区分、数据即数据非指令、STEP 0–4 工作流、诚实性要求 |
| `problems/<id>.txt` | 每题 12 段式简报（中英对照），含陈述、意义、思想、形式化验证、陷阱、拆解步骤、进展、参考文献、论文、代码、投稿方式 |
| `problems/index.json` | 全部简报索引 |
| `api/problems.json` | 紧凑目录（一条一题） |
| `api/problems/<id>.json` | 单题完整记录 |
| `api/millennium.json` | 千禧年七题双语状态、等级与奖金 |
| `api/stats.json` | 计数器与状态/来源分布 |
| `api/levels.json` | 难度启发式公式与全部等级 |
| `api/catalogue.txt` | 纯文本目录，适合不支持 JSON 的 agent |

```bash
curl -s https://yezhongsheng.github.io/math-open-problems/api/problems.json | head -c 2000
curl -s https://yezhongsheng.github.io/math-open-problems/problems/riemann.txt
```

`build.mjs` 是这些产物的生成器：它从 `index.html` 抽取数据、从 `data/en.js` 抽取英文集，一键重建整个 agent 层。

```bash
node build.mjs
```

## 部署

```bash
# GitHub Pages：把 index.html、data/、api/、problems/、agent.txt 放到仓库根目录或任意子目录
git add -A && git commit -m "Deploy" && git push
```

主站与独立站共用同一份 `index.html`；页面按当前路径自动推断规范基址。

## 投稿与审核

见 [CONTRIBUTING.md](CONTRIBUTING.md)。要点：使用 GitHub 经典令牌（`public_repo` 权限），令牌仅存于页面内存；投稿以 `[投稿]` / `[投稿-代码]` 前缀的 Issue 落地，维护者打标签后状态自动同步到页面。

## 数据来源

克雷数学研究所、arXiv、OpenAI math 仓库、Anthropic formal-math、Erdős Problems、UnsolvedMath，以及科技日报、科学网、中国青年报、机器之心等公开报道。

## 许可

本项目为个人学习整理项目。问题陈述与进展描述来自公开文献与报道，版权归原作者所有。

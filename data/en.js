/* ==========================================================================
   English dataset for "Open Problems in Mathematics"
   Loaded as a plain <script> so it works offline, on file:// and on GitHub
   Pages with no fetch/CORS dependency. Chinese data stays inline in
   index.html; this file is the mirror image used when LANG === 'en'.
   ========================================================================== */

const EN = {
  /* ---- UI strings. Keys are the exact Chinese source strings so the
         runtime can look them up with a single helper: T('未解决'). ---- */
  ui: {
    '未解数学问题':'Open Mathematics Problems',
    '2026 剧变':'2026 Breakthroughs',
    '千禧年':'Millennium',
    '全部问题':'All Problems',
    '临界线':'Critical Line',
    '代码库':'Code Library',
    '提交成果':'Submissions',
    '其他学科':'Other Fields',
    '资源':'Resources',
    'Agent 工作台':'Agent Bridge',
    '奖金与排名':'Prizes & Ranks',
    '实时动态':'Live Activity',
    '来源完成度':'By Source',
    '术语与辨析':'Terms & Caveats',
    '◐ 主题':'◐ Theme',
    '◐ 主题 / 语言':'◐ Theme / Lang',
    '中文':'中文',
    'English':'English',
    'Open Problems in Mathematics · 状态更新至 2026-12':'Open Problems in Mathematics · Status as of 2026-12',
    '数学正在被':'Mathematics is being\u00a0',
    '重新书写':'rewritten',
    '2026 年是转折之年：AI 辅助的形式化证明接连冲击千禧年难题，Erdős 单位距离猜想被推翻，三维挂谷猜想被证明，两位中国籍数学家首获菲尔兹奖。这里追踪每个问题的真实状态、论文与代码出处。':'2026 is a turning point: AI-assisted formal proofs have hit the Millennium Prize Problems, the Erdős unit-distance conjecture was refuted, the 3-dimensional Kakeya conjecture was proved, and two Chinese-born mathematicians won the Fields Medal. This site tracks the real status of each problem, its papers and its code.',
    '追踪的开放问题':'Open problems tracked',
    '千禧年大奖难题':'Millennium Prize Problems',
    '已出现完整证明声明':'Full proof claims announced',
    '外部数据库问题总量':'Problems in external databases',
    '2026：猜想崩塌之年':'2026: the year conjectures fell',
    '以下事件按时间排列，全部来自公开报道与官方仓库。「宣称证明」「机器核验」「人类理解」「克雷认定」是四件不同的事，本页严格区分。':'The events below are chronological and come from public reporting and official repositories. "Claimed", "machine-checked", "human-understood" and "officially recognised" are four different things, and this page keeps them strictly apart.',
    '阅读提示：':'Reading note:',
    '带红色标记的是尚未完成完整验证的声明。截至 2026 年 12 月，克雷数学研究所正式列入「已解决」名单的仍只有庞加莱猜想一道。':'Items marked in red are claims that have not completed full verification. As of December 2026, the Clay Mathematics Institute still lists exactly one Millennium Prize Problem as solved: the Poincaré conjecture.',
    '千禧年大奖难题 · 实时状态':'Millennium Prize Problems · live status',
    '2000 年克雷数学研究所列出，每题悬赏 100 万美元。认定程序要求：解答发表于合格出版物、发表后至少两年、并获全球数学共同体普遍接受。':'Listed by the Clay Mathematics Institute in 2000, one million US dollars each. Recognition requires: publication in a qualifying venue, a wait of at least two years, and general acceptance by the global mathematical community.',
    '全部问题':'All Problems',
    '点击卡片查看完整背景、历史进展、2026 年最新进展与参考文献。状态分为：未解决 / 部分解决 / 已宣称证明（待验证）/ 已证明独立。':'Click any card for full background, historical progress, 2026 updates and references. Status values: unsolved / partially solved / proof claimed (pending verification) / independently proved.',
    '看一眼黎曼猜想的现场':'See the Riemann hypothesis at work',
    '拖动滑块让 t 沿临界线前进。曲线每次穿过原点，对应的就是一个非平凡零点——黎曼猜想断言所有零点都在这条线上。':'Drag the slider to move t along the critical line. Every time the curve crosses the origin it passes through a nontrivial zero; the conjecture says they all lie on this line.',
    'ζ(½ + it) 的轨迹':'The trajectory of ζ(½ + it)',
    '这条螺线由 ζ 函数在临界线上的取值连成。t 从 0 走到 50，共穿过原点 10 次，位置正是已知的非平凡零点。':'This spiral joins the values of ζ along the critical line. As t runs from 0 to 50 it crosses the origin ten times, exactly at the known nontrivial zeros.',
    '已过零点':'Zeros passed',
    '▶ 播放':'▶ Play',
    '暂停':'Pause',
    '↻ 重播':'↻ Replay',
    '数值由 Borwein 交错级数加速算法实时计算（40 项），在 t ≤ 50 范围内与真实值吻合。圆点标出前 10 个非平凡零点：14.13、21.02、25.01、30.42、32.94、37.59、40.92、43.33、48.01、49.77。':'Values are computed live with a 40-term Borwein accelerated alternating series, accurate for t ≤ 50. The dots mark the first ten nontrivial zeros: 14.13, 21.02, 25.01, 30.42, 32.94, 37.59, 40.92, 43.33, 48.01, 49.77.',
    '问题相关代码与实现':'Code behind each problem',
    '每道问题对应的形式化证明、验证脚本与复现工程。点开任意一个问题详情，可看到该问题专属的代码地址。外部贡献者的提交会出现在下方「提交代码与实现」区，并同步到本站仓库的 submissions/ 目录。':'Formal proofs, checker scripts and reproduction projects for every problem. Open any problem for its dedicated code links. Externally contributed code appears in the "submit code" section below and is mirrored into the submissions/ directory of this repository.',
    '提交论文与代码':'Submit papers and code',
    '外部研究者可在此提交论文、预印本、形式化代码或勘误。提交前需完成 GitHub 身份认证：验证通过后表单解锁，提交内容以你的 GitHub 账号署名自动创建为仓库 Issue，进入公开审核队列，由维护者核验后打标签决定是否收录。':'External researchers can submit papers, preprints, formal code or errata here. GitHub identity verification is required: once verified the forms unlock, and your submission is created as an Issue in the repository under your GitHub account, entering a public review queue. A maintainer labels it to decide whether it is accepted.',
    '身份认证':'Identity verification',
    '未认证':'Not verified',
    '验证身份':'Verify identity',
    '退出认证':'Sign out',
    '为什么需要令牌：':'Why a token is needed:',
    '本站是纯静态页面，没有后端服务器。令牌只用于让 GitHub 确认「你是谁」，以及以你的账号创建 Issue。':'This site is a pure static page with no backend. The token only lets GitHub confirm who you are and create the Issue under your account.',
    '令牌要求：':'Token requirements:',
    '→ Generate new token，勾选':'→ Generate new token, then tick',
    '一项即可（细粒度令牌无法访问他人仓库，不适用）。':"only (fine-grained tokens cannot access other people's repositories and do not apply here).",
    '安全说明：':'Security note:',
    '令牌':'The token',
    '仅保存在当前页面的内存中':"lives only in this page's memory",
    '，不写入 localStorage、不写入 Cookie、不发送给任何第三方服务器；关闭或刷新页面即失效，服务器端只会收到 GitHub 官方 API 的请求。':"It is never written to localStorage or a cookie and never sent to any third-party server; closing or reloading the page invalidates it. The only requests the server sees come from GitHub\'s own API.",
    '提交类型':'Submission type',
    '论文 / 预印本':'Paper / preprint',
    'Lean 形式化代码':'Lean formalisation',
    '研究进展更新':'Progress update',
    '数据集 / 计算结果':'Dataset / computational result',
    '勘误 / 纠错':'Erratum / correction',
    '新问题建议':'New problem proposal',
    '关联问题':'Related problem',
    '（未指定）':'(unspecified)',
    '原名：':'Original name: ',
    '标题':'Title',
    '链接（arXiv / GitHub / Zenodo / 期刊 DOI，至少一个）':'Link (arXiv / GitHub / Zenodo / journal DOI, at least one)',
    '作者 / 署名':'Author / attribution',
    '单位 / 联系邮箱（可留空）':'Affiliation / contact email (optional)',
    '说明':'Description',
    '我确认所提交内容为本人（或本人有权代表）的工作，链接可公开访问，并同意该提交以公开 Issue 形式接受社区审核与讨论。':'I confirm this is my own work (or work I am authorised to represent), that the link is publicly accessible, and I agree that it is reviewed and discussed publicly as an Issue.',
    '提交审核':'Submit for review',
    '预览内容':'Preview',
    '复制 Markdown':'Copy Markdown',
    '不认证，仅生成 Issue 链接':'Skip verification, just open an Issue',
    '审核队列':'Review queue',
    '读取中…':'Loading…',
    '正在从 GitHub 读取提交记录…':'Reading submissions from GitHub…',
    '提交代码与实现':'Submit code and implementation',
    '代码可提交到本站仓库，提交后此处显示仓库地址':'Code can be committed to this repository; the address appears here afterwards',
    '语言 / 形式化系统':'Language / proof system',
    '其他':'Other',
    '代码标题':'Code title',
    '代码仓库地址（GitHub / GitLab / Zenodo）':'Repository URL (GitHub / GitLab / Zenodo)',
    '直接粘贴代码（可选，提交到本站仓库 submissions/ 目录）':'Paste code directly (optional, committed to submissions/ in this repository)',
    '我确认有权公开该代码，并同意以开源方式提交到本站仓库（若勾选直接粘贴代码）。':'I confirm I am entitled to publish this code and agree to submit it to this repository under an open licence (if pasting directly).',
    '提交代码':'Submit code',
    '仅登记仓库地址（无需令牌）':'Register a URL only (no token needed)',
    '正在读取代码索引…':'Reading the code index…',
    '其他学科的开放问题':'Open problems in other fields',
    '数学之外同样存在大量未解问题。以下为科普性整理，难度与状态未经严格学术评定，仅供拓宽视野。':'There are many unsolved problems outside mathematics. The list below is a popular-science survey; difficulty and status are not rigorously assessed and it is offered only to widen the horizon.',
    '资源导航':'Resource directory',
    '想深入某个方向，从这里开始。':'To go deeper in a direction, start here.',
    '© 2026 未解数学问题':'© 2026 Open Problems in Mathematics',
    '未解决':'Unsolved',
    '部分解决':'Partially solved',
    '已宣称证明 · 待验证':'Proof claimed · pending verification',
    '已证明独立':'Independently proved',
    '已解决':'Solved',
    '全部':'All',
    '古代':'Ancient',
    '提出：':'Proposed:',
    '提出者：':'Proposed by:',
    '领域：':'Field:',
    '难度：':'Difficulty:',
    '等级：':'Level:',
    '悬赏：':'Prize:',
    '状态：':'Status:',
    '来源：':'Source:',
    '问题':'Statement',
    '为什么重要':'Why it matters',
    '历史进展':'Historical progress',
    '2026 年最新进展':'Latest progress in 2026',
    '简要思想':'Key idea',
    '形式化验证细节':'Formal verification status',
    '论文与文献地址':'Papers and references',
    '代码仓库':'Code repositories',
    '相关代码与实现':'Related code and implementation',
    '参考文献':'References',
    '补充或纠错':'Corrections and additions',
    '常见误述与陷阱':'Common misstatements and pitfalls',
    '拆解步骤':'Reduction steps',
    '个相关代码库':' related code repositories',
    '篇文献':' papers',
    '年':'',
    '没有匹配的问题，换个关键词试试。':'No problem matches. Try a different keyword.',
    '查看全部':'View all',
    '关闭':'Close',
    '已复制':'Copied',
    '复制失败，请手动选择':'Copy failed, please select manually',
    '浏览器不支持自动复制':'Your browser blocks automatic copying',
    '请先填写标题':'Please fill in a title first',
    '提交失败：':'Submission failed: ',
    '身份验证成功':'Identity verified',
    '令牌无效或网络错误':'Invalid token or network error',
    '请输入令牌':'Please paste a token',
    '验证失败':'Verification failed',
    '条投稿':' submissions',
    '暂无投稿记录。成为第一个提交者。':'No submissions yet. Be the first.',
    '无法读取':'Cannot read',
    '搜索名称、提出者、关键词…':'Search names, authors, keywords…',
    '难度排序':'Sort by difficulty',
    '最易':'Easiest',
    '最难':'Hardest',
    '最新进展':'Most recent',
    '最知名':'Most famous',
    '奖金最高':'Biggest prize',
    '按年代':'Chronological',
    '默认顺序':'Default order',
    '结果':'Results',
    '字母序':'Alphabetical',
    '状态筛选':'Status',
    '来源筛选':'Source',
    '等级':'Level',
    '导出当前结果':'Export current results',
    '导出 JSON':'Export JSON',
    '导出 Markdown':'Export Markdown',
    '键盘快捷键':'Keyboard shortcuts',
    '快捷键':'Shortcuts',
    '关闭':'Close',
    "检索":"search",
    "难度":"Difficulty",
    "已出现证明声明":"with a proof claim",
  
    "17 614 个开放问题的可检索档案，含 Erdős 全集、Oberwolfach、AIM、Kourovka 笔记":"A searchable archive of 17 614 open problems, including the Erdős collection, Oberwolfach, AIM and the Kourovka notebook",
    "2026 年 10 月批量公开的 719 篇 AI 生成数学手稿":"719 AI-generated mathematical manuscripts released in bulk in October 2026",
    "2026 年的新闻里，最常见的错误就是把第 2 层说成第 4 层。机器核验只说明形式化陈述成立，它不判断该陈述是否忠实表达了论文中的数学命题，也不代表学界已经接受。":"The most common error in 2026 reporting is presenting level 2 as level 4. Machine verification only shows that the formalised statement holds; it does not judge whether that statement faithfully expresses the mathematics of the paper, and it does not mean the community has accepted it.",
    "OpenAI math 仓库":"OpenAI math repository",
    "Thomas Bloom 维护，1 221 个问题，约 44% 已解决，9 000+ 条评论":"Maintained by Thomas Bloom: 1 221 problems, about 44% solved, 9 000+ comments",
    "agent 跑在你自己机器上、用你自己的模型额度。本站不分文不收费。":"The agent runs on your machine with your own model usage. This site pays nothing and charges nothing.",
    "git、curl、python3。":"git, curl, python3.",
    "① 让 agent 接管这个站":"① Let an agent take over",
    "② 生成单题简报":"② Generate a problem brief",
    "下载 .txt":"Download .txt",
    "下载 agent.txt":"Download agent.txt",
    "克雷百万美元奖金（7 题）":"Clay Millennium Prize (7 problems)",
    "别把四件事混为一谈":"Do not confuse these four",
    "含 ETH 证否、黎曼与 GRH 的 Lean 形式化工程":"Includes the ETH refutation and the Lean formalisation of the Riemann hypothesis and GRH",
    "四个层次":"The four levels",
    "复制提示":"Copy prompt",
    "复制简报":"Copy brief",
    "奖金、等级与来源完成度":"Prizes, levels and coverage by source",
    "奖金与等级":"Prizes & Levels",
    "实时动态、贡献者与术语辨析":"Live activity, contributors and terminology",
    "已登录的 GitHub CLI（gh auth login 一次）。agent 用你的身份开 PR，贡献就记在你名下——绝不要把令牌交给 agent。":"The GitHub CLI signed in to your account (run gh auth login once). The agent opens pull requests as you, which is how the credit reaches you. Never hand it a token.",
    "截至 2026 年 12 月，只有庞加莱猜想（2002–2003 年 Perelman 证明）被克雷正式列入已解决名单。认定程序要求：解答发表于合格出版物、发表后至少两年、并获全球数学共同体普遍接受。":"As of December 2026 only the Poincaré conjecture (Perelman, 2002–2003) is officially listed as solved by Clay. Recognition requires: publication in a qualifying venue, at least two years, and general acceptance by the global mathematical community.",
    "把本站变成 agent 可读、可执行、可验证的数据源。下面每一项都是纯静态文件，不需要后端，也不需要任何密钥。":"Turn this site into a data source an agent can read, act on and verify. Everything below is a plain static file — no backend, no key.",
    "把这行粘进 Claude Code、Codex、Cursor 或任何能跑 shell 的 agent，它会读取协议并开始工作。":"Paste this into Claude Code, Codex, Cursor or any agent that can run a shell; it reads the protocol and starts working.",
    "按「已收录」标签统计。目前还没有人提交，所以这里是空的。":"Counted from the \"Accepted\" label. Nobody has submitted yet, so this is empty.",
    "排序":"Sort",
    "最新投稿":"Latest submissions",
    "未解数学问题 · 2026 进展追踪":"Open Problems in Mathematics · Status Tracking 2026",
    "本站一分钱不发、不抽成，也不参与任何奖金分配。这里的奖金信息只是入口：认领必须回到原颁奖方，按他们自己的规则。":"This site pays nothing, takes no cut and is not part of any prize. The prize information is only a pointer: claims must go back to the original offerer under their own rules.",
    "本站的「投稿」全部落在仓库 Issue 里，公开可查。下面的数据直接读自 GitHub 公开 API，没有中间服务器。":"Every submission on this site lands as an Issue in the repository, publicly readable. The data below comes straight from the GitHub public API, with no server in between.",
    "来源":"Source",
    "查看仓库文件":"View in the repository",
    "每个问题都有一份纯文本简报：陈述、核心思想、形式化现状、常见误述、该先查的文献、代码地址和提交方式。":"Every problem has a plain-text brief: statement, key idea, formalisation status, common pitfalls, where to look first, code addresses and how to submit.",
    "状态":"Status",
    "状态更新至 2026-12":"Status as of 2026-12",
    "等级是本站自己算的一个启发式排序，不是测量值，只在本目录内部有意义。公式：内部难度 × 10 + 状态加成 + 奖金加成 + 来源加成 + 知名度加成，然后取目录内的百分位名次。等级 80 表示比目录里约 80% 的问题更难。":"A heuristic ranking computed by this site, not a measurement, and meaningful only inside this catalogue. Formula: internal difficulty × 10 + status bonus + prize bonus + source bonus + fame bonus, then the percentile rank within the catalogue. A level of 80 means harder than about 80% of the catalogue.",
    "等级说明":"About the levels",
    "贡献者排行":"Contributor leaderboard",
    "运行前需要":"What you need first",
    "这里衡量的是本站收录条目的状态分布，不是该来源整体被解决的进度——两者不是一回事。":"This measures the status distribution of the entries collected here, not how far the source as a whole has been solved — those are different things.",
    "通过 elan 装好 Lean，外加约 10 GB 空闲磁盘（Mathlib 首次下载要几分钟）。":"Lean via elan, plus about 10 GB of free disk for Mathlib (the first download takes several minutes).",
    "难度等级（1–100）":"Difficulty level (1–100)",
  
    "悬赏提问": "Bounty Questions",
    "开放中的悬赏": "Open bounties",
    "发布一个悬赏": "Post a bounty",
    "悬赏问题": "Bounty question",
    "赏金": "Reward",
    "补充说明": "Extra details",
    "提交悬赏": "Post bounty",
    "贡献者积分": "Contributor Points",
    "积分榜": "Points leaderboard",
    "计分规则": "Scoring rules",
    "赞助本站": "Sponsor the site",
    "联系我": "Contact me",
    "完整首页": "Classic Home",
    "返回多页导航": "Back to Multi-page Site",
    "赞助用途": "Where the money goes",
    "直接赞助（微信 / 支付宝）": "Sponsor directly (WeChat / Alipay)",
    "本站不经手资金。请直接转账给维护者，转账后可在 GitHub Issue 留言署名（可选）。": "This site never handles money. Transfer directly to the maintainer; you may optionally leave your name in a GitHub Issue afterwards.",
    "各学科前沿进展": "Frontiers across disciplines",
    "我要赞助": "Sponsor now",
    "未指定": "Unspecified",
    "请填写悬赏问题与赏金": "Please fill in the bounty question and reward.",
    "读取失败": "Could not load",
    "暂无数据": "No data",
    "数据来源": "Authoritative sources",
    "全球权威数据源": "Authoritative sources",
    "本站是策展入口，不复制其他项目的语料。下列来源的正文版权归各自作者所有，使用时请遵守其许可并署名。": "This site is a curated entry point and does not copy other corpora. Text stays with its authors; follow each licence and attribute.",
    "需要机器裁决时，请使用下列检查器；本站自身不运行 Lean 内核，也不发布任何数学裁决。": "Use an external checker when a machine verdict is required. This site runs no Lean kernel and issues no mathematical verdict.",
    "许可": "Licence",
    "本站不复制语料，只做指针": "A pointer, not a copy",
    "独立复核与协议": "Independent verification and protocol",
    "任何结论都可以不依赖本站复核。以下文件全部是纯文本，无需密钥。": "Every conclusion can be re-checked without trusting this site. These files are plain text and need no key.",
    "验证指南": "Verification guide",
    "四层声明、一手来源、机器核验、积分复算、证书验签": "Four layers, primary sources, machine checks, points recomputation, certificate verification",
    "Agent 协议": "Agent protocol",
    "许可与引用": "Licence and citation",
    "证书验签": "Certificate verification",
    "离线验证 Ed25519 签名的贡献记录": "Offline verification of Ed25519-signed contribution records",
  },

  cats: ['All','Number Theory','Algebraic Geometry','Analysis','Mathematical Physics','Dynamical Systems','Theoretical CS','Combinatorics','Logic & Foundations'],

  st: {open:'Unsolved', partial:'Partially solved', claimed:'Proof claimed · pending verification', indep:'Independently proved', solved:'Solved'},

  /* ---- Per-problem English content. ---- */
  probs: {
    riemann: {
      sum:'Do all nontrivial zeros of the Riemann zeta function lie on the vertical line Re(s) = ½?',
      why:'It is almost equivalent to asking how evenly the primes are distributed along the number line. If true, the error term in the prime number theorem drops to x^(1/2); if false, a large part of modern analytic number theory has to be rebuilt. More than 1 000 mathematical statements are conditional on it.',
      idea:'The Riemann hypothesis says that every nontrivial zero of ζ(s) — a solution whose real part lies between 0 and 1 — sits on the vertical line Re(s)=1/2. Informally, zeros of ζ encode the "frequencies" at which primes oscillate, and the conjecture asserts that all of them are symmetric about 1/2. The 2026 proof announced by Alpöge follows the Stepanov method: it converts the multiplicity of a zero into an upper bound on the number of solutions to a Diophantine equation, then uses iterated theta lifting to build algebraic structure strong enough that the zero count is bounded by an explicit constant — one whose size is precisely the scale that would contradict the existence of an off-critical-line zero.',
      formal:'Formalised in Lean 4 with Mathlib. About 17.37 million lines across 175 187 files, released in 14 compressed volumes; Anthropic\'s Luke Sernau additionally provided a compressed version of a few hundred thousand lines so that human mathematicians can walk through it step by step. Independent verification by Andrew Sutherland at MIT: all 175 187 modules compile, two independently written kernels accept the full derived proof, and the core theorems are propositionally compared against the independent goals. A joint statement by Lean FRO and the Mathlib community confirms that the proof passed machine compilation and kernel checking, and that the theorem statements align strictly with the community\'s standard definitions. From 2026-10-15 Lean officially ships multiple independent checkers (con-leche, con-ron) and kernel implementations with formalised soundness proofs, and this verification was carried out under that new mechanism.',
      note:'Keep four levels apart: author announcement → machine verification → human understanding → official recognition by Clay. Machine checking does not, and cannot, decide whether the formalised statement faithfully expresses the mathematical claim in the paper.',
      prog:[
        '1914: Hardy proves infinitely many zeros lie on the critical line',
        'Levinson (1974) and Conrey (1989) push the proportion of zeros on the critical line past one third; 2011 raises it above 41%',
        'Computers have verified the first 10^12 nontrivial zeros to lie on the critical line, but finite verification is not a proof',
        '2000: designated a Millennium Prize Problem'
      ],
      recent:[
        "2026-08: Anthropic publishes Claude's result on the proportion of zeros on the critical line, with an optimised lower bound above 67.25%; Alpöge and Ralph Furman study the argument and release formalisation material; Youness Lamzouri (Laval) then gives a shorter, more conceptual proof",
        '2026-09-30 / 10-05: OpenAI releases "near-Riemann" material — a 199-page manuscript giving a 7/8 zero-exclusion bound and a companion giving 11/12; 7/8 is still not enough to force a real part of exactly 1/2',
        '2026-11-20: Alpöge announces a proof of the Riemann hypothesis and the generalised Riemann hypothesis produced together with Claude, releasing roughly 175 000 files and over 17.37 million lines of Lean code in 14 compressed volumes — more than 250 000 pages once expanded',
        'Andrew Sutherland at MIT publishes his verification record: all 175 187 modules compile, two independently written kernels accept the full derived proof, and the core theorems are propositionally compared against the independent goals',
        "A joint statement from Lean FRO and the Mathlib community confirms machine compilation and kernel checking, and strict alignment between the theorem statements and the community's standard definitions",
        'Methodological clue: it borrows the Stepanov method, simulating multiplicity with iterated theta lifting, and uses a lifting chain of roughly √X for von Mangoldt sums of length X',
        'The same day, Alessandro Maria Masullo publishes a 940-page AI-free draft proof of GRH (twelve years in the writing, reviewed by Brian Conrad over several months); within hours several researchers had reported problems with it using AI models',
        'Anthropic colleague Luke Sernau compressed the codebase to a few hundred thousand lines so human mathematicians can decompose it gradually',
        'Status: not yet generally accepted by the mathematical community; human understanding of the proof still takes time'
      ],
      trap:'A machine-checked proof is not a community-accepted proof. The Lean statement is checked; whether it faithfully formalises the human paper is a separate, human judgement that no kernel can make.',
      steps:[
        {t:'Independent kernel re-verification', s:'Recompile all 175 187 modules under two separate kernels; compare the core theorem statements against the published claims.', done:'done'},
        {t:'Human review of the theta-lifting chain', s:'Check that the iterated theta lift is applied to the correct auxiliary varieties and that the multiplicity simulation is faithful.', done:'open'},
        {t:'Faithfulness audit of the statement', s:"Verify that the formalised goal matches the classical statement of the Riemann hypothesis in the community's standard definitions.", done:'open'},
        {t:'Compression for human consumption', s:'Produce a version a working mathematician can read end to end, so the argument can be understood rather than merely trusted.', done:'partial'}
      ]
    },
    goldbach: {
      sum:'Is every even number greater than 2 a sum of two primes, and every odd number greater than 5 a sum of three primes?',
      why:'It probes the additive structure of the primes and is the classic proving ground for sieve theory. It looks like an elementary-school problem; it has instead exhausted two hundred and seventy years of sieve machinery.',
      idea:'The strong Goldbach conjecture asks whether every even number above 2 is a sum of two primes. The standard sieve strategy counts, by inclusion–exclusion, the even numbers that fail to be represented; if that count can be pushed below 1, the conjecture is proved. The obstacle is that the distribution of odd primes cannot be controlled directly — one has to count primes in residue classes modulo small primes, and the error term grows exponentially with the number of layers. Helfgott could prove the three-prime (weak) version precisely because a sum of three primes lets the major arc be separated from the minor arcs, so the income can be made to cover the cost.',
      formal:'The weak form (sum of three primes, Helfgott 2013) has a complete Lean 4 formalisation: independent developer Charlie Reams worked with Claude Code to produce roughly 194 000 lines of Lean with zero sorry anywhere in the codebase. The effort also uncovered and fixed eleven issues in the original 2013 proof. A separate project, subfish-zhou/conditional-goldbach-lean, formalises the conditional conclusions of the Li–Liu paper under GRH and the spectral conditions S/R: 275 Lean files and 30 739 lines covering 38 named results with 102 reviewed statements, with transitive axiom checks covering 1 400 public theorems and a directly enumerated certificate proving that 30 030 has 905 unordered prime-pair representations. The strong form (1+1) has no formalised proof.',
      note:'',
      prog:[
        '1973: Chen Jingrun proves the "1+2" theorem — every sufficiently large even number is a prime plus a product of at most two primes',
        '2013: Helfgott completes the proof of weak Goldbach (every odd number above 5 is a sum of three primes)',
        'All even numbers up to 4×10^18 have been verified, but finite verification is not a proof'
      ],
      recent:[
        'The strong form (a sum of two primes) has neither been proved nor disproved',
        '2026 AI-assisted number-theory results (effective Mordell, effective Roth, and others) have not yet touched this problem directly',
        'A proof of the abc conjecture would supply new structural tools for Goldbach-type questions'
      ],
      trap:"Chen's \"1+2\" theorem is not Goldbach. It allows a semiprime summand and is a different statement; and a verified range, however large, is never a proof of the universal statement."
    },
    twin: {
      sum:'Are there infinitely many pairs of primes differing by exactly 2 — 11 and 13, 17 and 19?',
      why:'It asks whether the smallest gap between primes recurs without bound. The answer is almost certainly "yes", but proving it needs entirely new tools.',
      idea:'The twin prime conjecture asks whether infinitely many prime pairs differ by exactly 2. The breakthrough of the Maynard–Tao method was to abandon direct construction in favour of Bombieri–Vinogradov-level estimates for the distribution of primes in a restricted two-variable setting: among the candidates surviving a sieve over many short intervals, each prime may take at most two "bad" factors, and average distribution controls the total contribution of the bad primes. Once the intervals are long enough and enough primes are used at once, the pigeonhole principle guarantees a candidate pair whose difference falls in the allowed range. Zhang Yitang first pushed the bound to 70 million in 2013; the Polymath8 collaboration took the same framework to 246.',
      formal:'Mathlib4 already contains formalised results on prime gaps, including the Baker–Hales theorem and the existence results of Ford–Green–Konyagin–Maynard–Tao, which can support intermediate steps of the Maynard–Tao framework. But the strongest conclusion, "the gap is exactly 2", has no complete Lean 4 proof. The Polymath8b gap-246 result has corresponding formalisation discussion and partial implementations in Mathlib and the Lean community.',
      note:'',
      prog:[
        '2013: Zhang Yitang proves there are infinitely many prime pairs with gap below 70 million — a sensation in the field',
        'The Polymath8 collaboration pushes the bound down to 246 within months; this remains the best unconditional result',
        'Assuming the Elliott–Halberstam conjecture the bound drops to 12; assuming the generalised version, to 6'
      ],
      recent:[
        'There is still no way to push the bound to 2 — which is the conjecture itself',
        'AI-assisted analytic number theory in 2026 has not yet produced a new unconditional bound'
      ],
      trap:'Elliott–Halberstam is an assumption, not a theorem. Quoting a conditional bound of 6 or 12 as if it were unconditional is the single most common error in this topic.'
    },
    collatz: {
      sum:'Starting from any positive integer — halve it if even, triple-and-add-one if odd — does the process always reach 1?',
      why:'The rule is understandable to any schoolchild, and no mathematical tool can handle it. Erdős once said: "Mathematics is not ready to answer questions of this kind."',
      idea:"The Collatz map sends n to 3n+1 when n is odd and n/2 when n is even; the conjecture says every orbit eventually reaches 1. The proved part rests on two tools. First, a descent argument showing that during the 3n+1 iteration n never stays above 3/2 — equivalently, that multiples of 3 cannot occupy too small a share of the orbit. Second, Tao's 2019 theorem that \"almost all\" orbits (in the sense of logarithmic density) fall below any given threshold: \"almost all\" replaces \"all\" at the cost of an exceptional set of density zero that may still be non-empty. The real difficulty is pushing \"almost all\" to \"all\", which requires control over the structure of the exceptional orbits.",
      formal:'Mathlib4 contains a formal definition of the Collatz map and verifications for bounded lengths, but the conjecture itself is not formally proved. A major safety incident occurred in AI-assisted formalisation in 2026: researcher Ramana Kumar published an AI-assisted "disproof" of Collatz whose code contained no sorry but exploited a flaw in the Lean kernel when handling nested inductive types; the independent Rust checker nanoda also accepted the erroneous proof because of a separate software defect. OpenAI researcher Daniel Selsam then found several logic-kernel and runtime vulnerabilities in July–August, some of which let a system wrongly accept a proof of False; Leo de Moura published a post-mortem in August and shipped fixes, announcing on 15 October multiple independent checkers and kernel implementations with soundness proofs.',
      note:'',
      prog:[
        'Every number up to roughly 2^68 (about 2.9×10^20) has been verified to reach 1',
        '2019: Tao proves that "almost all" integers (logarithmic density 1) eventually fall below any fixed threshold',
        '2009: Conway and others prove that the generalised version is undecidable in the general computable sense'
      ],
      recent:[
        'It is still unknown whether a single orbit diverges to infinity',
        'The 2026 AI assault has produced no substantive progress on this problem'
      ],
      trap:'The 2026 Collatz incident is the cautionary tale of the whole field: a proof with no sorry, accepted by two checkers, was still wrong because the kernel had a bug. "The Lean kernel accepted it" is only as strong as the kernel.'
    },
    oddperfect: {
      sum:'Does an odd number exist that equals the sum of its proper divisors? Even perfect numbers are fully classified (6, 28, 496…), but not one odd example has ever been found.',
      why:'Euclid and Euler finished off the even case completely; the odd case slipped through. Mathematicians have accumulated a long list of conditions that such a number "must" satisfy, yet have neither found one nor ruled it out.',
      idea:'The question is whether an odd perfect number — one equal to the sum of its proper divisors — exists. If it does, Euler showed it must have the form N = q^α m² with q ≡ α ≡ 1 (mod 4). Touchard further required at least nine distinct prime factors, and Nielsen raised the bound to ten. Computation has excluded everything below 10^1500. The difficulty is that the constraint on the number of required factors and the constraint on the smallest prime factor pull against each other: adding more prime factors inflates N past the range already checked.',
      formal:"Mathlib4 contains a formal definition of perfect numbers and proofs of the Eulerian even form 2^(p−1)(2^p−1), including the necessary and sufficient condition on Mersenne primes. The conjecture that no odd perfect number exists is not formally proved. Related work includes machine-assisted checking of the Eulerian odd-perfect-number form and Touchard's theorem.",
      note:'',
      prog:[
        '2012: Ochem and Rao prove that if one exists it must exceed 10^1500',
        'Counting multiplicity there are at least 101 prime factors and at least 10 distinct ones (Nielsen, 2015)',
        'The largest prime factor must exceed 10^8 and the second largest must exceed 10^4',
        'Descartes produced a "pseudo odd perfect number", showing that purely local divisibility reasoning hits a wall'
      ],
      recent:[
        'No new lower bound or structural result was announced in 2026',
        'It remains the textbook case of "rich in conditions, impossible to close"'
      ],
      trap:'Lower bounds on N and lower bounds on the number of prime factors pull in opposite directions: proving "at least eleven distinct primes" simultaneously weakens the size constraint you need. Do not read a rise in one as progress toward a contradiction.'
    },
    mersenne: {
      sum:'Are there infinitely many primes of the form 2^p − 1 (Mersenne primes)?',
      why:'Mersenne primes correspond one-to-one to even perfect numbers, so they decide whether there are infinitely many perfect numbers. They are also the main source of the largest known primes.',
      idea:'A Mersenne prime is a prime of the form 2^p − 1 with p prime. Since 2^n − 1 is composite whenever n is composite (because 2^ab − 1 is divisible by 2^a − 1), only prime exponents need be considered. Primality of 2^p − 1 is decided by the Lucas–Lehmer test: iterate s_{n+1} = s_n² − 2 in a quadratic-residue ring modulo 2^p; if after p − 2 steps the sequence returns to 4, the number is prime. Proving infinitude is extremely hard: every known example was found by accident, and no tool controls the distribution of exponents.',
      formal:'Mathlib4 contains a formalised Lucas–Lehmer test: for a given prime p, the primality of 2^p − 1 is proved and checked in the computable sense. There is also the two-way characterisation between Mersenne primes and even perfect numbers (2^p − 1 prime ⟺ 2^(p−1)(2^p−1) perfect). The infinitude conjecture itself is not formally proved — a textbook case of "verified computationally, conjecture untouched".',
      note:'',
      prog:[
        '52 Mersenne primes are currently known',
        'The largest is 2^136279841 − 1 with 41 024 320 digits, found in October 2024 by Luke Durant using GPU cloud computing',
        'The GIMPS distributed computing project keeps running with more than three million networked machines'
      ],
      recent:[
        'As of December 2026, no 53rd Mersenne prime has been found',
        'Heuristic models predict infinitely many, but there is still no proof'
      ],
      trap:'The Lucas–Lehmer test proves a specific 2^p − 1 is prime; it says nothing about the next one. "Checked for p up to X" and "infinitely many exist" are unrelated statements.'
    },
    abc: {
      sum:'If a + b = c with a, b, c pairwise coprime, then c is usually not much larger than the product of the prime powers dividing a and b (the radical rad(abc)).',
      why:"Its power is startling: if true it substantially strengthens Fermat's Last Theorem for large exponents, strong forms of Mordell\'s conjecture, and many other results. It is called the \"master switch of number theory\".",
      idea:"The abc conjecture says: for pairwise coprime positive integers with a + b = c and any ε > 0, one has c ≤ K_ε·rad(abc)^(1+ε), where rad is the product of the distinct primes dividing abc. The core intuition is a rigidity constraint between addition and multiplication: if the prime factors of a and b are \"sparse\" (built from high powers), then a + b = c is very unlikely to be sparse too. Shinichi Mochizuki\'s 2012 IUT papers tried to build that rigidity through \"inter-universal Teichmüller theory\"; in 2018 Scholze and Stix showed that a central corollary has a logical gap that cannot be patched. Alpöge\'s December 2026 announcement claims that \"finding the right definition\" unified abc and its number-field generalisations, effective Roth/Mordell, Vojta and a series of other results.",
      formal:'On 2026-12-07 Alpöge released statements_only.tar.gz containing 41 Lean 4 files totalling 7 424 lines, each beginning with import Mathlib, formalising the statements of abc over number fields (unified and first-order optimal, including Szpiro), effective Roth and the effective subspace theorem, effective Mordell/Faltings, Shafarevich, Vojta, Bombieri–Lang, Zilber–Pink, Skolem decidability, the torsion conjecture, Serre uniformity, and Fueter–Pólya. The crucial fact: every file ends with theorem statement : Statement := sorry — statements only, no proofs at all. Mathlib lacks definitions for curve genus, Kodaira dimension, Néron models, Faltings heights, conductors and Shimura varieties; these are written by hand inside the files, and the author concedes that Lean "cannot" check that the definitions match his intent. Michael Rubinstein of the University of Waterloo transcribed all 41 files into conventional notation in his Draft 0.5 notes and wrote explicitly: "Nothing on this page is evidence that the statements are true."',
      note:"Two parallel and disputed threads run here: Mochizuki\'s IUT line (published 2021 but not broadly accepted) and Alpöge\'s new December 2026 claim (statements only). Neither has completed verification.",
      prog:[
        '2012: Shinichi Mochizuki releases four "inter-universal Teichmüller theory" (IUT) preprints, roughly 500 pages, claiming a proof of abc',
        '2018: Peter Scholze and Jakob Stix publish "Why abc is still a conjecture" after discussions in Kyoto, pointing out an unpatchable logical gap in Corollary 3.12',
        '2021: the papers appear in PRIMS (edited by Mochizuki himself), prompting criticism of editorial independence',
        'July 2023: Dwango founder Nobuo Kawakami offers a one-million-dollar prize for the first peer-reviewed paper identifying a substantive flaw in IUT'
      ],
      recent:[
        'October 2025: Mochizuki publishes a report from the Institute for Advanced Study at Kyoto University defending IUT and answering the criticism',
        "Kirti Joshi's framework claims a proof of abc along Mochizuki\'s route, but has likewise not been independently accepted",
        '2026-03-31: the LANA project (ZEN University) announces a reorganisation of IUT into a form transcribable into Lean; its mid-year report is explicitly reserved about whether IUT actually proves abc',
        "LANA\'s interim conclusion: the logical step from Theorem 3.11 to Corollary 3.12 is currently \"not formalisable\", without a final verdict, noting that Mochizuki\'s explanation of this point has begun to change recently",
        '2026-12-07: Levent Alpöge of Anthropic announces that he and an as-yet unnamed collaborator used Claude heavily to obtain a unified, first-order-optimal abc conjecture over number fields together with the Szpiro conjecture, releasing 41 Lean files of 7 424 lines that contain only theorem statements with sorry placeholders; the complete proof is not public'
      ],
      trap:'"41 Lean files, 7 424 lines" sounds like a formalised proof. It is not: every file ends in sorry. Statements-only releases are useful for planning and for building tooling, but they establish nothing about truth.'
    },
    continuum: {
      sum:'Does there exist a set whose cardinality is strictly between "countably infinite" and the cardinality of the reals?',
      why:'It is one of the earliest propositions proved to be neither provable nor refutable, and it changed how people think about mathematical truth.',
      idea:"The continuum hypothesis (CH) asserts 2^ℵ₀ = ℵ₁ — that the reals have exactly the size sitting between countable infinity and the power set. ZFC cannot decide CH: Gödel's construction gives a model if CH holds, Cohen\'s forcing gives a model if it fails. The continuum function 2^ℵ₀ can take many values between ℵ₁ and 2^ℵ₀ depending on which set-theoretic axioms one adopts. This is not a theorem waiting to be proved; it is a question whose answer depends on the axiom system — the classic example of relative independence in mathematics.",
      formal:"There is no formalised proof of CH in Mathlib4, and there cannot be, because CH is independent of ZFC. Lean does provide the standard machinery for formalising independence results: Mathlib has a set-theoretic foundation (a Lean encoding of ZFC) together with Quotient pairings, and the community has meta-theoretic work on Gödel\'s and Cohen\'s relative consistency. A relevant 2026 development is Con-Leche\'s formalised verification of set-theory-related consistency claims (arXiv:2607.13662), a key piece of the reliability boundary for formalised proofs. No complete formalisation of \"ZFC proves neither CH nor ¬CH\" exists yet.",
      note:'',
      prog:[
        '1940: Gödel proves the continuum hypothesis is consistent with ZFC',
        '1963: Paul Cohen invents forcing and proves its negation is likewise consistent with ZFC',
        'Conclusion: it is undecidable in ZFC — "proved independent" rather than "still open"'
      ],
      recent:[
        'No essential change in 2026',
        'Independence results have been extended to a large number of set-theoretic statements and have driven inner model theory and large cardinal research'
      ],
      trap:'"Independent of ZFC" does not mean "unprovable forever". Stronger axiom systems settle CH; and independence is relative to the base theory, always to be stated explicitly.'
    },
    legendre: {
      sum:'Is there always at least one prime between two consecutive perfect squares n² and (n+1)²?',
      why:'It is far weaker than the twin prime conjecture and still beyond current tools, which shows how coarse our control of local prime density remains.',
      idea:"Legendre's conjecture says there are infinitely many primes lying exactly between consecutive squares, i.e. that (n², (n+1)²) always contains a prime. It is the most extreme case of \"how are primes distributed in short intervals\" — the interval has length about 2n while the average prime gap is about n log n, so the conjecture demands a prime density slightly above average. The interval length is only sqrt(x), far below the x^(1/2+ε) that classical sieve methods reach, so even an unconditional proof would be extremely hard. Closely related, Oppermann\'s conjecture asserts the number of primes between x and x² is 0 or 1.",
      formal:"Mathlib4 contains formalised results on prime gaps and Bertrand\'s postulate, which can support part of the intermediate chain for Legendre\'s conjecture; the conclusion that every square interval contains a prime is not formally proved and remains unattacked. Legendre\'s and Oppermann\'s conjectures do have formalised statements in the Lean community\'s Formal Conjectures repository and can be retrieved as open entries in DeepMind\'s AlphaProof Nexus evaluation set.",
      note:'',
      prog:[
        '1937: Ingham proves there is always a prime in intervals of size n³',
        '2001: Baker–Harman–Pintz prove there is always a prime in intervals of size x^0.525 — still the best unconditional result',
        'Assuming the Riemann hypothesis, one gets a prime in every interval of size x^(1/2)·log²x'
      ],
      recent:[
        'x^0.525 sits tantalisingly close to "between consecutive squares" (about x^0.5) but the gap has never been closed',
        'If the announced proof of the Riemann hypothesis holds, this conjecture follows directly'
      ],
      trap:"Ingham's n³ and Baker–Harman–Pintz\'s x^0.525 are both much larger than the ~2n gap Legendre asks about. Being \"close in exponent\" is not being close in result."
    },
    eulerconst: {
      sum:'γ = lim(1 + 1/2 + … + 1/n − ln n) ≈ 0.5772 — is it irrational?',
      why:'It is one of the most basic constants in analysis, closely tied to prime distribution and the zeta function, and the state of affairs is "no progress at all" — not even a sign of a proof.',
      idea:'The Euler–Mascheroni constant γ = lim(H_n − log n) ≈ 0.57721… arises as the difference between the harmonic series and the logarithm. It is conjectured to be irrational, but even that is unknown. The obstacle is structural: H_n − log n is an increment that converges slowly to a constant, and the standard irrationality technique (Apéry-style) requires constructing a nonzero integer linear form that tends to zero. For increment-type constants such as γ, the corresponding linear form does not tend to zero. Rivoal and Zudilin showed that infinitely many of the values ζ(2n+1) are irrational, but this family result cannot isolate γ.',
      formal:"Mathlib4 has a numerical formalisation of the harmonic numbers and γ, together with asymptotic estimates and numerical approximation, but the conjecture that γ is irrational has no formalised proof. Adjacent progress: two independent claims of the irrationality of Catalan's constant β(2) — an OpenAI manuscript with Lean formalisation, and Zhi-Wei Sun\'s proof of 2026-09-03 (arXiv:2609.04176), whose author states the method is unrelated to the former and uses a new idea involving weighted tail functions, with numerical data generated by AI and verified by ChatGPT 5.6.",
      note:'',
      prog:[
        'More than one million decimal digits have been computed with no pattern visible',
        'Currently it can be neither proved irrational nor proved rational',
        'It cannot even be shown to be transcendental'
      ],
      recent:[
        'No progress in 2026',
        'If the announced Riemann hypothesis proof holds, a large number of results related to γ would advance indirectly'
      ],
      trap:'Rivoal–Zudilin prove "infinitely many of the ζ(odd) are irrational". An infinite family result never singles out a particular member; it says nothing about γ specifically.'
    },
    erdosstraus: {
      sum:'For every n ≥ 2, can we find positive integers x, y, z with 4/n = 1/x + 1/y + 1/z?',
      why:'This kind of Egyptian-fraction decomposition is extremely elementary, yet it defeats analytic number theory. Erdős himself thought it was a problem that "should not be this hard".',
      idea:'The Erdős–Straus conjecture says: for every n ≥ 2 there exist positive integers x, y, z with 4/n = 1/x + 1/y + 1/z. Because the numerator of 4/n is a power of 2, the difficulty concentrates on n of the form 4·3^k and 4·p (p prime, in hard congruence classes such as p ≡ 1 mod 12). Known partial results: when n has a factor 2 or 3 the problem reduces to basic cases, and explicit parametric solutions are known for 48 of the remaining congruence classes modulo 840. Congruence obstructions modulo 24 were long thought to be the key obstruction, until Modak, Muzzambi and Voight showed they can be bypassed.',
      formal:"The Erdős–Straus conjecture is a classic target for Lean proof search, and the Lean community has several informal versions plus a complete computational verification framework: for a given n, searching for a triple satisfying the equality in Lean is a purely computational task, and Mathlib's Numeral and Decidable types together with decide can verify any concrete n (verifying n = 1 000 000 takes seconds). But no broadly accepted complete Lean 4 proof for \"all n\" exists; it is also an open entry in DeepMind\'s AlphaProof Nexus evaluation set (arXiv:2605.22763, published in Science on 2026-10-08).",
      note:'',
      prog:[
        'Verified for all n < 10^17',
        'The unresolved cases have been compressed to a few congruence classes such as n ≡ 1 (mod 24)',
        'A large number of congruence classes are known to be handled uniformly by constructive methods'
      ],
      recent:[
        'Still no global proof, but also no counterexample',
        'The 2026 batch of AI breakthroughs on Erdős problems has not touched this particular question'
      ],
      trap:'Checking n up to 10^17 is a computation, not a proof. The residue classes already solved are also not the residue classes that remain; confusing the two is the standard mistake.'
    },
    cramer: {
      sum:'Is the gap between the n-th prime and the next one controlled by (ln p_n)²?',
      why:'It gives a fine-grained prediction of prime gaps, stronger than the estimate implicit in the Riemann hypothesis, and serves as a benchmark for probabilistic number theory.',
      idea:"Cramér's conjecture says the gap p_{n+1} − p_n = O((log p_n)²), predicting concretely that the gap never exceeds (log p_n)². The competing bound implied by RH is p_{n+1} − p_n = O(√p_n log p_n), far weaker; it takes RH plus the stronger Montgomery–Huxley hypothesis to reach Cramér\'s scale. Cramér also proposed a finer Poisson-type model and used it to estimate deviations at density e^(√(log n)). Decades of record prime gaps, such as the 282-fold gap found in 1995, remain comfortably inside Cramér\'s bound.",
      formal:"Mathlib4 contains formalised upper bounds on prime gaps and related asymptotics, including Bertrand\'s postulate (p_{n+1} < 2p_n) and properties of the prime counting function, but no formalised proof of a (log p)²-scale gap bound. Stronger related constructions such as Erdős–Rankin large gaps — reaching (1−o(1))·log p·log log p·log log log p/(log log log p)² — are likewise not formalised. Cramér\'s conjecture has a formalised statement in the Lean community\'s Formal Conjectures repository.",
      note:'',
      prog:[
        'The best unconditional upper bound remains at the x^0.525 scale (Baker–Harman–Pintz)',
        "1976: infinitely many \"exceptionally large\" gaps were proved, but the lower bound is far from Cramér\'s (ln p)²",
        "If Cramér\'s conjecture holds, the twin prime conjecture follows"
      ],
      recent:[
        'If the announced Riemann hypothesis proof holds, one gets gaps bounded by O(√p · log p) — still weaker than the conjecture'
      ],
      trap:"Cramér's conjecture implies the twin prime conjecture; the converse does not follow. And record gaps of 282× are perfectly consistent with Cramér\'s bound — large gaps are not counterexamples."
    },
    navier: {
      sum:'Do the equations of motion of three-dimensional incompressible fluid always have solutions that exist forever and stay smooth — or do singularities (blow-up) appear in finite time?',
      why:'These are the basic equations of fluid motion, used in engineering for centuries, yet mathematics cannot even prove that solutions always exist. Turbulence still has no rigorous mathematical explanation.',
      idea:"The Navier–Stokes problem asks whether the initial value problem for three-dimensional incompressible fluid has a unique smooth solution. The difficulty in three dimensions is that the vortex-stretching term is uncontrolled, so regularity does not close via a priori estimates. OpenAI's September 2026 route takes directions C and D of the Clay statement: rather than proving that every initial datum yields a smooth solution, it constructs an everywhere-smooth forcing term such that some initial flows must blow up in finite time. That sidesteps the uniqueness problem and proves existence of a counterexample instead. Alpöge and Buckmaster\'s November paper claims the forcing is not even needed.",
      formal:"On 2026-09-08 OpenAI released roughly a 166-page paper with accompanying Lean verification code (GPT-6 Astra separately completed the formalisation in 17 hours); the formalised result is listed among the formalised theorems in the Mathlib ecosystem (Navier–Stokes forced blow-up). On 11-20 Alpöge and Buckmaster published a 79-page paper claiming blow-up without forcing; their GitHub README states plainly that the computational certificate and the interval-arithmetic program verifying the conditions are not included and that the patched Lean package has not been rebuilt, so full reproduction still requires those materials. Attribution was disputed in September 2026: Buckmaster questioned whether OpenAI\'s models had seen his research conversations, 25 mathematicians signed a criticism, and OpenAI denied it while admitting it could not fully rule out that product data had entered training. The Clay Institute said on 11 September that the problem \"seems to have been solved\", while its problem page still reads Active.",
      note:'The forced version (OpenAI, September) and the unforced version (Alpöge & Buckmaster, November) are two different conclusions. For the latter, the computational certificate and the Lean reproduction material are not public.',
      prog:[
        '1934: Leray proves existence of weak solutions; whether they are unique or smooth remains unknown',
        'The two-dimensional case is completely solved: solutions exist globally and stay smooth',
        '1982: Caffarelli–Kohn–Nirenberg show the singular set has measure zero in three dimensions',
        'The official Clay statement (written by Charles Fefferman) lists four acceptable answers: A and B ("solutions always stay smooth"), C and D ("blow-up with a smooth forcing allowed"); proving any one of them counts as a solution'
      ],
      recent:[
        '2026-09-08: OpenAI announces that an internal system obtained finite-time blow-up for the three-dimensional incompressible Navier–Stokes equations under smooth forcing, releasing a 166-page paper and a Lean formalisation. It claims directions C and D',
        'Roughly 10 000 AI agents explored in parallel groups, able to read cached internet content, run code and communicate within groups; nearly 100 agents first produced finite-time singularities for the unforced Euler equations after about 50 hours, after which resources shifted to Navier–Stokes; GPT-6 Astra separately completed the Lean formalisation in 17 hours',
        'During the work the agents sent 2.7 million messages and consumed roughly 130 billion output tokens; OpenAI stated it would not claim the Clay prize',
        '2026-09-11: the Clay Institute said the problem "seems to have been solved" while stressing that the evaluation procedure is "deliberately in no hurry"; its problem page still reads Active',
        'Attribution dispute: Buckmaster and Alpöge had already published finite-time singularities for the Euler equations with smooth forcing, with Lean verification, roughly 12 hours earlier; 25 mathematicians signed a statement criticising OpenAI',
        '2026-11-20: Alpöge and Buckmaster publish a 79-page paper claiming no forcing is required — certain smooth initial flows in three-dimensional and periodic space blow up in finite time, via a self-similar structure',
        'Their repository README states explicitly that the computational certificate and the interval-arithmetic program for the verification conditions are not included and that the patched Lean package has not been rebuilt'
      ],
      trap:'"Solved" in the Clay sense needs refereed publication, two years of waiting, and general acceptance. A 166-page paper plus a Lean file is a claim, not a recognition. Clay itself still marks the problem Active.'
    },
    yangmills: {
      sum:'Can one rigorously construct a four-dimensional quantum Yang–Mills field theory and prove that its spectrum has a "mass gap" — that the lowest excitation energy is strictly positive?',
      why:'It is the mathematical skeleton of the Standard Model. Physicists broadly believe the mass gap exists (quark confinement is its manifestation), but it has never been rigorously proved.',
      idea:'The existence question asks whether a non-abelian gauge field theory in four dimensions admits a nontrivial quantum field theory satisfying the Wightman axioms; the mass gap question asks whether the spectrum around the trivial solution of the Yang–Mills equations has a positive gap. What OpenAI announced in October 2026 is a construction of existence in four dimensions: an axiomatic approach that builds a model satisfying all the Wightman axioms in dimension four, together with a candidate construction for the mass gap. The expert panel led by David Gross released its first assessment on 11 November, concluding that the Wightman construction holds, while stating explicitly that neither the mass gap nor the uniqueness of the infinite-volume limit has been proved.',
      formal:"The Yang–Mills assessment group's repository publishes Assessment 1 (the first assessment report) with accompanying code and a record of subsequent submissions. The evaluation checks, axiom by axiom, whether OpenAI\'s construction satisfies the Wightman axioms, whether the infinite-volume-limit construction is well defined, and analyses the mass-gap claim independently. The conclusion is explicitly layered: \"existence\" holds (and is machine-checkable), \"mass gap\" does not, \"uniqueness of the limit\" does not. On the Lean side, current formalisation covers auxiliary constructions and axiom consistency; a complete formalisation of a four-dimensional gauge field theory is far from done.",
      note:'Existence has made real progress, but the other half of the Millennium problem — the mass gap — remains unsolved.',
      prog:[
        'The two- and three-dimensional cases have rigorous results',
        'Numerical evidence from lattice gauge theory strongly supports the mass gap',
        'For four-dimensional SU(2) there is still no rigorous mathematical construction'
      ],
      recent:[
        '2026-10-26: OpenAI announces results on the existence of four-dimensional quantum field theories containing gauge fields and fermions; pure Yang–Mills theory is one part of it, and the material was handed to the expert panel led by David Gross',
        '2026-11-10: the panel publishes its first assessment of the 28 October submission, with accompanying code, judging that this version constructs a relativistic quantum field theory satisfying the Wightman axioms from the scaling limit of a four-dimensional Wilson lattice gauge theory, for any compact simple gauge group; clean build, axiom audit and comparator checks pass',
        'The assessment states plainly that this does not prove the mass gap and does not prove uniqueness of the infinite-volume limit (whether different limit sequences give the same theory)',
        "The panel repository also lists OpenAI's 4 November submission and a 15 November submission from Alpöge and Sussman, both marked work in progress"
      ],
      trap:'"The existence construction passed the audit" is routinely reported as "the Yang–Mills problem is solved". The Millennium problem has two halves; the audit explicitly cleared only one.'
    },
    hodge: {
      sum:'On a projective algebraic variety, can every cohomology class of the relevant kind be written as a rational linear combination of algebraic cycles?',
      why:'It links topology (shapes deformable continuously) with algebraic geometry (shapes defined by polynomials), and asks the fundamental question of whether topological invariants can be realised algebraically.',
      idea:"The Hodge conjecture says that Hodge classes on compact Kähler manifolds are generated by divisors over Q — that every (p,p)-type Hodge class is a rational linear combination of divisors. The difficulty is that \"generated\" demands finding concrete algebraic objects, not merely knowing the vector-space structure of the Hodge classes. OpenAI's October 2026 manuscript proves the rational Hodge conjecture for CM (complex multiplication) abelian varieties — far narrower than the full conjecture, since it covers only special manifolds with rich intrinsic symmetry — and it is not formalised. Pol van Hoften and Jack Sempliner then wrote a human-readable proof along that line, and James Milne wrote a survey on 9 November.",
      formal:"OpenAI\'s manuscript gives a proof of the rational Hodge conjecture for CM abelian varieties (not formalised); its README notes that two passages (the Hodge conjecture for CM abelian varieties, and the wording of the Re(s) > 11/12 zero-free region) were hand-edited for readability, while the remaining results were produced by the model under a uniform pipeline using roughly three hours of ChatGPT Pro reasoning per result. The openai/math README records that the batch once withdrew three Hodge-conjecture manuscripts over a sign error — itself good evidence about the quality control of AI-generated mathematics. Pol van Hoften and Jack Sempliner\'s proof is hand-written, and James Milne\'s report lays out its structure. The CM case does not substitute for the full conjecture.",
      note:'The October 2026 withdrawal is the single most instructive cautionary case in the reliability of AI-generated mathematics.',
      prog:[
        'It holds in special cases: projective curves, surfaces and projective spaces',
        'The Lefschetz (1,1) theorem gives the most basic positive case',
        'Work of Deligne, Griffiths and others provided a large toolkit for higher dimensions'
      ],
      recent:[
        "2026-10-06: OpenAI manuscript No. 032 proves the rational Hodge conjecture for all complex CM abelian varieties and claims that, using James Milne's earlier theorem, one obtains the Tate conjecture for abelian varieties over finite fields; the repository README notes this item did not follow the model\'s standard pipeline and was not formalised",
        "The next day OpenAI withdrew three Hodge-conjecture manuscripts over a single sign error: the key argument recorded the sign of a class of geometric operations as +1 where the paper\'s convention requires −1, turning a count that should cancel to zero into a non-zero one — and the classical theorem the paper relies on requires exactly that count to be zero, so the whole construction collapses",
        "Pol van Hoften and Jack Sempliner have written \"The Hodge conjecture for CM abelian varieties\", giving a human proof along OpenAI\'s line, with the main theorem covering abelian varieties with complex multiplication",
        '2026-11-09: James Milne writes a survey placing the CM Hodge result and the rational-conjecture questions in the context of abelian varieties, the Tate conjecture and the standard conjectures',
        'The CM case still cannot substitute for the full Hodge conjecture on arbitrary smooth complex projective varieties'
      ],
      trap:'A sign error is not a typo. One mis-signed geometric operation turned a vanishing count into a non-zero one and invalidated the entire construction — and it survived into a published repository.'
    },
    bsd: {
      sum:'Is the "rank" of the group of rational points on an elliptic curve exactly equal to the order of the zero of its L-function at s = 1? And is the leading coefficient given by an explicit formula?',
      why:'It ties arithmetic (how many rational points) precisely to analysis (zeros of L-functions). It is the core of the BSD programme and the foundation of elliptic-curve cryptography.',
      idea:"BSD links the rational points of an elliptic curve to its L-function and asserts an exact correspondence: if E(Q) has rank r, then L(E, s) has a zero of order exactly r at s = 1, together with a series of explicit leading constants (the real period, the square factor of the BSD quotient, and so on). OpenAI's October 2026 manuscript covers elliptic curves over number fields whose full q-power Selmer group has corank 0 or 1 — \"complete\" modifies the range of curves it covers, not the resolution of BSD for all elliptic curves. The proof includes a treatment of the finiteness of the Tate–Shafarevich group (the Sha conjecture).",
      formal:"OpenAI\'s manuscript ships its Lean formalisation alongside the repository, with the accompanying modules in the lean/ directory of openai/math. The low-rank cases (rank 0 and rank 1) are the hard core of BSD and the part where formalisation effort concentrates: Mordell–Weil, Selmer group theory, descent methods and the leading term of the L-function have to be linked inside Lean. Finiteness of the Tate–Shafarevich group additionally involves careful handling of finite group representations and local pairings. The repository provides a formalization.yaml directory and a comparator mechanism: a Challenge specifies the target for comparison, a Solution supplies the proof, and the comparator checks the types, definition bodies and axioms of the reference against the actual proof.",
      note:'',
      prog:[
        'Rank 0 and rank 1 were proved by Gross–Zagier and Kolyvagin under fairly general hypotheses',
        'The higher-rank case is unknown; even rank 2 has not been settled in general',
        'Work in the 2010s made progress on "average rank" and "most curves"'
      ],
      recent:[
        '2026-10-03: an OpenAI manuscript claims a proof of the complete BSD leading-term formula for elliptic curves over number fields whose full q-power Selmer group has corank 0 or 1, including the equality of analytic and Mordell–Weil rank and the finiteness of the Tate–Shafarevich group',
        'Here "complete" modifies the formula for the range of curves covered — it does not settle BSD for all elliptic curves; the low Selmer corank condition remains a substantive restriction'
      ],
      trap:'"Complete BSD" in that headline refers to the leading-term formula on a restricted class of curves. The corank-0-or-1 condition is a real limitation, not a technicality.'
    },
    pvsnp: {
      sum:'Are problems that can be verified quickly also solvable quickly? That is, is P = NP?',
      why:'If P = NP, cryptography, optimisation, scheduling and logistics are rewritten at the root. If P ≠ NP, the computational hardness we rely on today finally has a mathematical guarantee.',
      idea:"P vs NP asks whether the class of decision problems verifiable in polynomial time is also solvable in polynomial time. The Cook–Levin theorem shows that NP-complete problems such as SAT are equivalent to polynomial verification: checking a solution is easy, finding one may be extremely hard. The best general upper bounds are currently 1.307^k (Williams' SAT algorithm) and 1.66^n (Björlund\'s number-theoretic algorithm). In October 2026 OpenAI claimed a proof of the Unique Games Conjecture, which is logically related — UGC implies RP ≠ NP — but P vs NP itself was not thereby resolved; in the same month ETH was refuted, meaning that exponential time lower bounds fail in the constant of the exponent.",
      formal:"P vs NP has no formalised proof and cannot have a direct one — it is either true or false, and both are decidable finite statements in Lean. Around it, however, there is a great deal of formalised material: Mathlib4 contains a formalised Cook–Levin theorem (NP-completeness proved in Lean), a formal framework for time complexity, formalised reductions between NP-complete problems, and a formal hierarchy of complexity classes. The formalisation material accompanying OpenAI\'s October 2026 UGC claim lives in the openai/math repository and compiles under Lean, though community discussion of its correctness and novelty continues; the refutation of ETH likewise set off discussion in the formalisation community.",
      note:'Refuting ETH, SETH or UGC shakes up a great many conditional lower bounds, but P vs NP itself remains unresolved.',
      prog:[
        'Known: NP ⊆ PSPACE ⊆ EXPTIME — verification is at most exponentially slower than solving',
        'The Razborov–Rudich "natural proofs barrier" shows why common circuit-lower-bound methods fail',
        'Many problems are proved NP-complete; a single polynomial-time algorithm would settle them all',
        'The deterministic record for 3-SAT had been 1.328^n, with randomised algorithms near 1.308^n'
      ],
      recent:[
        '2026-10-25: OpenAI publishes a paper whose only author line is "OpenAI", titled "The Exponential Time Hypothesis is False"',
        'Hours later the Anthropic repository shows a 49-page "A 2^o(n) Time Algorithm for 3-SAT" whose author line reads only "Claude"; the core algorithm was found by an internal Claude research model on 16 October, emitting 14 million tokens with no human input',
        'Both give deterministic algorithms for counting satisfying assignments of k-CNF (harder than decision, #3-SAT) with a time bound below any 2^(δn), so ETH fails; because SETH implies ETH, SETH fails as well; independent set, clique and vertex cover all gain theoretically faster algorithms',
        "The keywords are tensor networks and rank; Berkeley's Jelani Nelson said the two proofs have essentially the same time bound, differing only in lower-order terms inside the exponent; both come with Lean 4 formalisations",
        'A literature search in the Claude paper found more than 800 papers with at least one conclusion valid only under ETH or stronger hypotheses (SETH, Gap-ETH)',
        "Limitation: purely asymptotic. By the Claude paper\'s own estimate, for a general 3-CNF with five times as many clauses as variables, the new algorithm only beats brute force once n exceeds 10^10000; the bound remains super-polynomial",
        '2026-11-19: UC San Diego confirmed that Impagliazzo, Paturi and Ryan Williams (MIT) are assisting with independent review; a community discussion blog has been set up and a conference is planned',
        "2026-10: OpenAI claimed a proof of the Unique Games Conjecture; on 10 November Scott Aaronson described Dana Moshkovitz's three-hour explanation in his blog, with the experts preparing a more readable formal write-up",
        '2026-10-05: Alman and Vassilevska Williams announced 3SUM in O(n^1.9992) and APSP in O(n^2.9995), with the core algorithms discovered by Claude, altering several core assumptions of fine-grained complexity'
      ],
      trap:'ETH is dead; P vs NP is not. A 2^o(n) algorithm for 3-SAT is a breakthrough in fine-grained complexity and still says nothing about polynomial-time algorithms for NP-complete problems.'
    },
    hilbert16: {
      sum:'For a planar polynomial differential system of degree n, is the number of limit cycles (isolated periodic orbits) finite? And what is the maximal value H(n)?',
      why:"It is the most stubborn of Hilbert's 23 problems of 1900, combining dynamics, bifurcation theory and complex analysis in a frightening way.",
      idea:"Hilbert\'s 16th problem concerns the topological classification of real algebraic curves: partitioning nonsingular real rational curves into finitely many topological homeomorphism classes and describing how these classes are parametrised. It is the only purely topological one among Hilbert\'s 23, and one of the partially solved ones. Key results: the number of connected components of any real algebraic curve is bounded; in higher genus there are only finitely many topological types (the Gudkov–Rokhlin classification, and the classification of quintic curves completed by Viro and by Mukhin–Colliot-Thélène). The general finiteness statement and the proof that there are only finitely many topological types were given by Benoist (announced 2003, published 2005).",
      formal:"Mathlib4 has foundational components for real algebraic curves (a model of real closed fields, elementary real algebraic geometry) and results characterising genus and the rational number of connected components; the full Hilbert 16 classification is not formalised. Related major formalisation milestones are J. Urban\'s 130 000 lines of formalised topology released in January 2026 within two weeks, and Math Inc.\'s automatic formalisation of 24-dimensional sphere packing in March 2026 (roughly 500 000 SLOC, trimmed to about 200 000 lines) as a scale reference for formalised topology. In May 2026 Meta\'s ATLAS project automatically formalised most of the content of 26 mathematics textbooks.",
      note:'',
      prog:[
        '1991: Écalle and Ilyashenko independently prove that the number of limit cycles of a degree-n polynomial vector field is finite',
        'But whether a uniform bound H(n) exists, and its value, are still unknown',
        'Quadratic systems are known to have at least 4 limit cycles; whether exactly 4 remains open'
      ],
      recent:[
        'No essential progress in 2026',
        'The proof required highly non-elementary complex analysis and renormalisation methods'
      ],
      trap:'Finiteness for each fixed degree n is not the same as the existence of a uniform bound H(n) — and the latter, which Hilbert actually asked for, is the open part.'
    },
    langlands: {
      sum:'Is there a systematic correspondence (functoriality) between Galois representations in number theory and automorphic representations in harmonic analysis?',
      why:"It is called the grand unification programme of mathematics, linking number theory, algebraic geometry, representation theory and analysis. The proof of Fermat's Last Theorem is one of its special cases.",
      idea:"The Langlands programme tries to unify number theory and algebraic geometry by establishing a correspondence between automorphic forms (the algebraic side) and L-functions over number fields (the analytic side). It has two halves: global correspondences (automorphic representation ↔ Galois representation ↔ L-function) and functoriality between different automorphic representations. The function-field side was essentially completed by Drinfeld\'s shtuka theory, with Laurent Lafforgue proving the correspondence for all finite fields of positive characteristic; the number-field side holds only in special cases, such as the modular-form correspondence for GL_n. It is a vast plan stitching together two large areas of number theory, and the overwhelming majority of it remains unfinished.",
      formal:"On the Lean side only foundational components exist so far: definitions from the theory of automorphic representations, algebraic group representations and L-functions. The full Langlands correspondence cannot be formalised, because its objects — the classification of automorphic representations over number fields — have not themselves been established in mathematics. A relevant development is item 6 of Alpöge\'s 2026-12-07 announcement, the candidate definition of \"absolute shtuka\": precisely the number-field analogue of the function-field shtuka, seen as the missing link in the programme. Its statement form appears in the Lean files of statements_only.tar.gz (again ending in sorry). The same batch also contains statements of Lang–Silverman (when is the Mordell–Weil group of E(Q) cyclic?) and effective Zilber–Pink.",
      note:'',
      prog:[
        'The function-field case was proved by Laurent Lafforgue in 2002',
        'The local Langlands correspondence was proved by Harris–Taylor and others',
        'The general number-field case remains incomplete'
      ],
      recent:[
        '2026: OpenAI manuscript No. 069 concerns a "quantum geometric Langlands correspondence"',
        'Jacob Tsimerman won the 2026 Fields Medal for greatly extending o-minimal methods to arithmetic and complex algebraic geometry (proving the André–Oort conjecture without GRH), opening new routes for Langlands-related research',
        "Alpöge's December 2026 announcement mentions a candidate \"absolute shtuka\" definition — exactly the function-field-style geometric tool missing on the number-field side"
      ],
      trap:'The Langlands programme is a research programme, not a conjecture. Saying "Langlands is proved" is meaningless; one must name a specific correspondence, a specific group, and a specific class of representations.'
    },
    pie: {
      sum:'π and e are each transcendental, but is π + e irrational? Is π·e? π/e? π^e? Not one of these is known.',
      why:'It is the best illustration of how little we know about constants: two numbers we understand completely can be added, and we cannot decide a basic property of the sum.',
      idea:"Whether π + e is irrational has been open for a long time. What is known: at least one of π + e, π·e, π^e, e^π and π^π is irrational, though not which; and if e^π is irrational then it is transcendental (Gelfond–Schneider, since e^π = (−1)^(−i)). The case of π + e is the hardest, because its \"certificate of irrationality\" cannot be derived from the transcendence of the individual terms. Alpöge's 2026 list of claimed results includes entries on properties of the Euler constant γ and other constant theory, but whether π + e appears among them depends on the complete published material.",
      formal:"Mathlib4 contains formal definitions of e and π (π through Lean 4\'s arithmetisation), a series of exact numerical approximations and rational bounds, and formalisations of the transcendence of e and of π (based on work later ported from Coq). The conjecture that π + e is irrational has no formalised proof — it is a textbook case of \"computable but not decidable as a general statement\". Both its negation (π + e is rational) and its affirmation are decidable finite statements in Lean.",
      note:'',
      prog:[
        'The transcendence of π and of e were proved by Lindemann (1882) and Hermite (1873) respectively',
        'But the sum of two transcendental numbers may still be an integer, so no direct conclusion follows',
        'e^π is proved transcendental (Gelfond–Schneider), but π^e remains unknown'
      ],
      recent:[
        '2026-10: an OpenAI manuscript claims the optimal irrationality measure of π is exactly 2 (mathematicians could previously prove an upper bound of about 7.1), and also settles the question of whether the Flint Hills series converges; both come with Lean formalisations'
      ],
      trap:'Transcendence of π and of e individually says nothing about π + e. The two properties cannot be combined; a sum of transcendentals may be rational.'
    },
    unitdist: {
      sum:'Place n points in the plane; at most how many pairs can be exactly distance 1 apart?',
      why:'Intuitively the most "efficient" arrangement is the square lattice, with about four neighbours per point. For eighty years mathematicians believed this was optimal.',
      idea:"The Erdős unit distance problem asks: in a set of points in the plane, at most how many times can the distance 1 occur? The known upper bound improved from Erdős's O(n^(1+3/√3)) through Spencer–Szemerédi–Trotter-type methods to O(n^(4/3)), while the lower bound from the square lattice makes n/log n look close to the true answer. The difficulty is that the unit-distance graph is extremely sparse but geometrically highly constrained, so general graph-theoretic tools do not bite.",
      formal:"On the Lean side: the unit distance problem was refuted by an OpenAI model in May 2026 — a case of a counterexample \"readable enough that no full formalisation was needed, and yet verified by five famous mathematicians and absorbed into the literature within weeks\". By contrast, a Connes rigidity counterexample from August 2026 shipped with complete machine-verified Lean 4 formalisation yet has remained in limbo because of the question whether the formalised statement faithfully represents the real conjecture — a representational-fidelity problem. Mathlib4 has foundations for Euclidean spaces, distances and finite point sets, plus components of Spencer–Szemerédi–Trotter-type counting arguments, but the unit-distance upper bound itself is not formalised. The corresponding Erdős conjecture entry is part of DeepMind\'s AlphaProof Nexus evaluation set (arXiv:2605.22763).",
      note:'',
      prog:[
        'Erdős was confident enough in the square lattice answer to offer a $500 prize',
        'For decades the believed optimum was a square-lattice-like construction',
        'The upper bound was improved step by step by Spencer, Szemerédi, Trotter and others'
      ],
      recent:[
        '2026-05-20: OpenAI announces the refutation of that belief, finding a wholly new family of constructions that beats the square lattice',
        'This is the first time AI has autonomously solved a core famous open problem in a mathematical field, using tools from algebraic number theory',
        'The paper carries a single name in the author field: OpenAI',
        'Fields medalist Tim Gowers commented that if the paper had been written by humans and submitted to the Journal of the American Mathematical Society, and he were asked for a quick opinion, he would recommend acceptance without hesitation; no AI-generated proof had previously come close to this level'
      ],
      trap:"A refuted conjecture and a proved conjecture are different outcomes. \"Erdős's unit distance conjecture was refuted\" means the specific conjectured optimum was wrong, not that the true optimum is now known."
    },
    kakeya: {
      sum:'In n dimensions, must a "Kakeya set" — a set containing a unit segment in every direction — have Hausdorff dimension and Minkowski dimension both equal to n?',
      why:'It grew out of the picture of a warrior swinging a long sword in a narrow space, yet became the central difficulty where harmonic analysis, PDE and geometric measure theory meet.',
      idea:"A Kakeya set contains a unit line segment in every direction; the conjecture says that in n dimensions such a set must have Hausdorff and Minkowski dimension both equal to n (the three-dimensional case has now been proved). The classical strategy treats the needles as extremely thin \"tubes\" and computes how much they overlap, trying to show the overlap cannot be too large. Wang and Zahl's breakthrough is a multi-scale decomposition: the tubes are broken into \"grains\" at different scales, a non-clustering property shows the grains cannot be squashed too flat, and a refined induction then controls the overlap layer by layer. The method is summarised as \"the tube Kakeya conjecture ⟺ the sticky case\", the sticky case having been solved first by Wang and Zahl via a route Katz and Tao suggested.",
      formal:"The Kakeya conjecture is among the hardest problems to formalise in harmonic analysis, and there is no complete Lean 4 proof. Foundational components include Mathlib4\'s Fourier analysis, multi-scale frameworks and the measure theory of spheres and tubes. Mathlib4\'s completeness provides infrastructure for future formalisation, but the refined induction and sticky arguments in Wang and Zahl\'s 127-page proof are far beyond what current automatic formalisation can handle. DeepMind\'s AlphaProof Nexus evaluation set contains formalised conjecture entries relating to Erdős and Kakeya.",
      note:'',
      prog:[
        'The two-dimensional case was proved back in 1971',
        'The three-dimensional case resisted for decades, ranking among the hardest problems in mathematics',
        'The traditional approach treats overlapping needles as infinitely thin tubes and computes the intertwined volume — computationally brutal'
      ],
      recent:[
        'Hong Wang and Joshua Zahl proved the three-dimensional Kakeya conjecture using a refined multi-scale induction, decomposing the intertwined tubes into "small grains" at different scales and proving that no single point can be overly compressed, thereby locking down the bound on how degenerate the configuration can be',
        '2026-07-23: Hong Wang receives the Fields Medal for work in harmonic analysis and geometric measure theory; the citation specifically mentions applying multi-scale and decoupling methods to the local smoothness conjecture for the wave equation in the plane, and key progress on Fourier restriction problems, the Falconer distance set problem, planar Furstenberg sets and the three-dimensional Kakeya problem',
        'Hong Wang, with Guth, Iosevich and Ou Yumeng, achieved a major breakthrough on the two-dimensional Falconer distance problem, and with Ren Kaiyuan fully solved the Furstenberg set conjecture',
        '2026-10: OpenAI manuscripts include results related to the four-dimensional Kakeya problem'
      ],
      trap:'Proving the three-dimensional case does not settle the general n-dimensional conjecture, and the "sticky case ⟺ tube case" reduction is a method, not a theorem that removes the difficulty.'
    },
    jacobi: {
      sum:'If a polynomial map F: ℂⁿ → ℂⁿ has Jacobian determinant that is a nonzero constant, must F have a polynomial inverse?',
      why:"It is one of algebraic geometry's most famous \"looks obvious but cannot be proved\" problems, listed as Smale\'s 16th problem.",
      idea:'The Jacobian conjecture says: if a polynomial map F: ℂⁿ → ℂⁿ has constant nonzero Jacobian determinant, then F has a polynomial inverse. The counterexample Alpöge announced on 2026-07-20 is a map in three variables: F₁ = (1+xy)³z + y²(1+xy)(4+3xy), F₂ = y + 3x(1+xy)²z + 3xy²(4+3xy), F₃ = 2x − 3x²y − x³z. It satisfies det J_F = −2 (constant), yet maps the two distinct points (1, −3/2, 13/2) and (−1, 3/2, 13/2) to the same point (−1/4, 0, 0), so it is not injective — refuting the conjecture outright. The discovery was made with the help of Claude Fable 5, during the 2026 World Cup final.',
      formal:'This is the most completely formalised counterexample in the whole landscape. At least three independent Lean 4 formalisations exist. (1) sebmellen/jacobian-counterexample: proves the polynomial identity det J_F = −2 and the three-point fibre, with the symbolic computation first carried out over ℚ and then transferred to ℂ; the main theorem Counterexample.complex_jacobian_counterexample states the constant Jacobian and non-injectivity on ℂ³ directly; Lean and Mathlib are pinned to v4.32.0; lake env lean --trust=0 Counterexample.lean passes, a silent leanchecker means success, and the main theorem depends only on the three standard axioms propext, Classical.choice and Quot.sound, with no reliance on sorryAx. (2) deancureton/jacobian, proposed by Matthias Hausmann. (3) DrAlexHarrison/jacobian-anatomy, which independently reproduces det J ≡ −2 in three ways together with the complete three-point fibre, implements it in sympy, verifies it separately in Singular and PARI/GP, and includes a negative control so that perturbed inputs are correctly rejected. There are also two notes and a code repository by Michael M. Ross (Zenodo archive v1.0.2), plus exact rational-arithmetic verification and characteristic-p certificates in fsantibanezleal/CAOS_RESEARCH.',
      note:'',
      prog:[
        'The one-dimensional case is trivial',
        'There are many partial results in two dimensions, but the general case is unsolved',
        'There have been several false-proof episodes since the 1980s'
      ],
      recent:[
        '2026-07: Levent Alpöge of Anthropic reports finding a counterexample to the Jacobian conjecture with the help of Claude Fable 5',
        'If confirmed, it would be a landmark breakthrough for AI in algebraic geometry'
      ],
      trap:'The formalisation is of the counterexample, not of a general theorem. The Lean file proves that this particular F fails to be injective — the interesting content is the explicit polynomial, not the machine check.'
    },
    catalanconst: {
      sum:'G = 1 − 1/3² + 1/5² − 1/7² + … ≈ 0.9159 — is it irrational?',
      why:'It is closely tied to the value of the Riemann zeta function at s = 2 and long considered a peer of π and e, yet not even its irrationality could be proved.',
      idea:"Catalan's constant G = β(2) = Σ (−1)^j/(2j+1)² = L(2, χ_{−4}) ≈ 0.915965 is the simplest even value of the Dirichlet beta function. Odd beta values are rational multiples of π, but the arithmetic of β(2) is completely unknown. Rivoal and Zudilin (2003) proved that infinitely many even beta values are irrational, but such \"infinitely many, at least one of them\" family results can never isolate G. Sun\'s 2026 idea is to construct a 48×48 mixed determinant Δ_N such that, under the assumption that G is rational, its ζ(2) term cancels through Taylor contact along a Chebyshev row, so that Δ_N is entirely rational; then Cauchy–Binet expansion and Pascal–Cauchy factorisation, combined with p-adic valuations, give a prime-by-prime denominator bound (the local saturation theorem), and finally Stirling\'s formula supplies the asymptotic bookkeeping: log|N_B| ≤ S log q − δ₀B² + o(B²) with δ₀ ≈ 0.0096624 > 0, so the right-hand side tends to −∞ while N_B is a nonzero integer — a contradiction.",
      formal:"There are two independent claims. First, the OpenAI manuscript of 2026-10, \"Catalan\'s constant is irrational\", with Lean formalisation in the lean/ directory of openai/math, documentation in lean/docs/005.md, and a link to ComparatorChallenges/Catalan.json (the solution module OAI.NumberTheory.Catalan.Main exists at a pinned commit). The manuscript uses the weighted-tail function of the Calegari–Dimitrov–Tang method to make the proof workable; the required numerical data was generated by AI and verified by ChatGPT 5.6. Second, Zhi-Wei Sun\'s arXiv:2609.04176 of 2026-09-03, whose author states the method is unrelated to the first and may be the first claimed proof. Sun\'s paper gives explicit constants: the real-part integral gives limsup L_N < −2.2909 while the prime-by-prime denominator bound gives liminf L_p > −2.29084, and these contradict. Corollaries include that 4G is the minimum volume of a two-cusp orientable hyperbolic 3-manifold and that the volume of every arithmetic hyperbolic 3-orbifold over ℚ(i) is irrational. Still not proved: the irrationality measure, transcendence, and the other even values β(4), β(6). No independent mathematician has yet reviewed either claim.",
      note:'',
      prog:[
        'Its irrationality has been unknown for a long time',
        'Numerics reach very high precision with no pattern visible'
      ],
      recent:[
        "2026-10: an OpenAI manuscript claims Catalan's constant is irrational, with a Lean formalisation",
        'If it holds, it would be a significant advance in the theory of constants'
      ],
      trap:'Two independent claims are not two independent confirmations when both use AI-generated numerical data and neither has been reviewed by an independent mathematician.'
    },
    skolem: {
      sum:'Given a linear recurrence sequence, is there an algorithm that decides whether it ever contains a zero term?',
      why:'It is the core problem that has troubled logicians and computability theorists for about ninety years, and it is closely tied to decidability of Diophantine equations.',
      idea:"Skolem's problem asks: given an integer matrix M, is there an algorithm that always decides whether some entry of M^n (say the top-right one) is zero? If such an n exists, computing along the sequence will eventually hit it; if not, no amount of computation gives grounds to stop — the entries grow quickly and skim past zero, with no monotonicity available. The problem straddles logic, algorithms and number theory: its difficulty is related to Hilbert\'s tenth problem, which Matiyasevich refuted in 1970 as undecidable. Skolem\'s problem is known to be decidable in special cases (second-order matrices, by Skolem himself), but the general case has long been open.",
      formal:"Among the 41 Lean statement files Alpöge released on 2026-12-07, SkolemProblem.lean (183 lines) and SkolemPositivity.lean (215 lines) formalise the decidability proposition and the positivity proposition respectively — and both likewise end with theorem statement : Statement := sorry, statements without proofs. The MathBench platform includes this problem (MBC1-T4S-P096, difficulty 10.0), with a 0% success rate for evaluated models (all 115 attempts wrong), indicating that the problem really is hard for current models. Known formalisation foundations include Mathlib4 results on linear recurrence sequences, matrix powers, and special (low-order) cases of Skolem\'s problem.",
      note:'',
      prog:[
        'Known to be related to several number-theoretic conjectures (for instance non-degeneracy conditions)',
        'Decidable in many special cases; the general case has long been open'
      ],
      recent:[
        "2026-12-07: Alpöge claims that the resolution of Skolem's problem is among the corollaries of his eight results",
        'Only theorem statements were published; the complete proof is not public'
      ],
      trap:'The Lean files for Skolem end in sorry. A statement is not a resolution, and the difficulty rating in MathBench (10.0, 0% success over 115 attempts) reflects how far this remains from any existing proof.'
    },
  "quantumgravity": {"sum": "Can general relativity and quantum field theory be placed in a single self-consistent framework, with a testable low-energy limit?", "why": "It would unify the two most successful physical theories we have and settle what spacetime is fundamentally made of.", "idea": "The open approaches include string theory, loop quantum gravity, asymptotic safety, and causal set theory. Each tries to make the Planck-scale region geometric rather than a small quantum field. No candidate yet makes a distinctive, verified prediction.", "formal": "There is no formal verification of a unified theory. What exists is a rigorous construction of quantum gravity on low-curvature spacetime under specific assumptions, and a well-defined set of consistency conditions that any candidate must satisfy.", "trap": "The most common misstatement is treating string theory as a proven theory of quantum gravity. It remains a very strong candidate program, not a settled result.", "recent": ["2026-11: OpenAI announced a strict existence proof for four-dimensional interacting quantum field theory covering QCD and a unified Standard Model; reviewed by a David Gross-led external panel, and explicitly not a claim about quantum gravity.", "2026-10: The same program reported a new auxiliary PDE proving local smoothness in all dimensions, which yields the Kakeya conjecture in all dimensions and the Stein restriction conjecture.", "2026-12-04: Six further manuscripts were released, including a claimed counterexample to the four-dimensional smooth Poincare conjecture with an independent Lean proof route.", "Status: no accepted unification; the bottleneck is experimental access to the Planck scale."]},
  "proteinfolding": {"sum": "Can we predict protein three-dimensional structure from sequence, and design new functional proteins from scratch?", "why": "Structure prediction is largely solved; de novo design of catalytically active proteins is what now limits synthetic biology and drug discovery.", "idea": "AlphaFold-style models fold sequences into structures. Design methods such as RFdiffusion generate backbones that satisfy geometric constraints, then binders are screened for catalytic activity.", "formal": "For folding, the guarantees are statistical, not formal. For design, activity is verified by wet-lab assay rather than proof: the cysteine-protease design set had roughly 19 percent of 69 candidates active, the metalloprotease set about 36 percent of 135.", "trap": "Do not read a successful structure prediction as a solved design problem. Prediction accuracy and catalytic function are different claims, and only the second matters for making a new enzyme.", "recent": ["2026-10-14: The Baker lab at the University of Washington published two Nature papers designing two classes of catalytically active proteases with RFdiffusion; cysteine-protease designs accelerated hydrolysis up to 3e7-fold and metalloprotease designs above 1e10-fold.", "2026-11-24: Nature reported that ChatGPT and Claude already participate in protein design; OpenAI with Onava tested 322 candidates against 5 target proteins and 35 bound, about 10.9 percent.", "2026-11: BioBasicsBench was released to test whether AI can read real wet-lab data; GPT-6 Astra scored 66.7 percent at maximum reasoning effort.", "Status: design works for narrow well-specified targets; general catalytic design is unsolved."]},
  "p_vs_np_equiv": {"sum": "Do one-way functions exist? Equivalently, is cryptography possible at all under standard computational assumptions?", "why": "One-way functions are the foundation of nearly all public-key cryptography. If they do not exist, most current protocols break; if they do, provable security becomes achievable.", "idea": "One-way functions are functions that are easy to compute but hard to invert. The cryptographic form of P versus NP asks whether distributive one-way functions exist, which is weaker than P versus NP itself.", "formal": "No proof either way. The 2026 disproof of the Exponential Time Hypothesis changed the complexity-theoretic landscape but does not settle one-way functions.", "trap": "The ETH disproof is routinely reported as a solution to P versus NP. It is not. ETH was an assumption about fine-grained complexity, and its failure does not imply P equals NP.", "recent": ["2026-10-25: OpenAI published a paper titled \"The Exponential Time Hypothesis is false\", and Anthropic released a 49-page A 2^o(n) time algorithm for 3-SAT whose author line reads only \"Claude\"; both carry Lean 4 formalizations.", "2026-11-19: UC San Diego confirmed that Impagliazzo, Paturi and Ryan Williams are assisting with independent review, explicitly without endorsing the claim.", "2026-10-05: Josh Alman and Virginia Vassilevska Williams improved 3SUM to O(n^1.9992) and APSP to O(n^2.9995), with the core algorithms discovered by Claude.", "Status: one-way functions remain open."]},
  "matrixmult": {"sum": "What is the exact value of the matrix multiplication exponent omega, the infimum of exponents for which dense matrix product can be computed?", "why": "Every practical large-scale linear algebra workload inherits the exponent, so a better omega immediately accelerates matrix-heavy computation.", "idea": "Write the matrix product as a tensor contraction and find rank decompositions of the corresponding tensor. Each new rank-2k factorization lowers the exponent toward 2.", "formal": "The best known upper bound is approximately 2.371552. There is no proof that omega equals 2, and no proof that it is larger.", "trap": "A lower bound of 2 and the conjecture omega equals 2 are different statements. That omega equals 2 is widely believed is not a theorem.", "recent": ["2026-10-05: Alman and Vassilevska Williams improved APSP to O(n^2.9995) with the core algorithm discovered by Claude, narrowing the landscape for related exponents.", "Status: the omega bound has been stable near 2.371552 through 2026.", "Open: whether tensor rank results of the Strassen type can be pushed past the current barrier."]},
  "qec_threshold": {"sum": "What is the exact threshold of fault-tolerant quantum error correction, and which codes attain it?", "why": "Below threshold, arbitrarily long computation is possible in principle; above it, error correction fails and quantum advantage cannot be sustained.", "idea": "Thresholds are determined by competition between the code distance (which suppresses errors) and the overhead of syndrome extraction (which introduces new errors). Surface codes give a concrete threshold; color codes and other families may do better.", "formal": "Thresholds are established by statistical-mechanical analysis under a cell-local noise model, not by proof for arbitrary noise. Rigorous results exist for specific models but the constants are not tight.", "trap": "Theorized thresholds assume idealized local noise. Real devices have correlated and leakage errors, so the practical threshold is strictly below the theoretical one.", "recent": ["2026-11: Quantum information remains among the fields where frontier labs publish machine-checked formalizations alongside the physics.", "Status: the surface-code threshold of roughly 1 percent remains the practical reference; higher-threshold families are actively researched.", "Open: thresholds under biased, correlated, and non-Markovian noise."]},
  "mechdesign": {"sum": "Can incentive-compatible mechanisms be computed efficiently, for outcomes that cannot be specified as a simple objective function?", "why": "Mechanism design governs auctions, markets and public-resource allocation. If the optimal mechanism is intractable to compute, the best implementable rule and the best possible rule differ.", "idea": "Revenue equivalence and Myerson-style optimality describe the optimal mechanism in terms of allocation rules and payment formulas. When preferences are not describable by a simple objective, one seeks descriptions that are both complete and efficiently evaluable.", "formal": "Computational complexity of equilibrium computation is captured by the PPAD class. Mechanism design inherits these barriers; some variants are known to be PPAD-hard.", "trap": "Do not equate computational hardness of equilibrium computation with a proof that efficient mechanisms do not exist. Hardness of finding an equilibrium is not hardness of designing a rule.", "recent": ["2026-10: The disproof of ETH removed one long-standing fine-grained assumption used in conditional lower bounds, though the broad PPAD barriers remain.", "Status: incentive compatibility plus polynomial-time computation is open in essentially all realistic multi-dimensional outcome spaces.", "Open: which richer solution concepts admit efficient computable approximations."]},
  "consciousness": {"sum": "What are the neural correlates of consciousness, and can they be characterized well enough to be tested?", "why": "Without a theory of consciousness, a scientific account of why subjective experience exists is impossible, and clinical disorders of consciousness cannot be diagnosed reliably.", "idea": "Candidate architectures include global workspace theory, higher-order theories, recurrent processing and integrated information. Each ties consciousness to a specific computational or structural property.", "formal": "No formal verification exists. The field is constrained by adversarial collaboration experiments and by the hard problem of consciousness, which is a conceptual, not a mathematical, gap.", "trap": "Reporting that a brain region is active in conscious states is not a theory of consciousness. Correlation at the level of anatomy does not settle mechanism.", "recent": ["2026-11: BioBasicsBench extended benchmark-style evaluation into wet-lab territory, a direction that also bears on measurement methodology.", "Status: no consensus theory; the 2023-2026 adversarial collaboration series found no theory surviving all its predictions.", "Open: a theory that makes novel, quantitative, falsifiable predictions."]},
  "sealevel": {"sum": "How quickly will sea level rise, and when will ice-sheet dynamics cross irreversible tipping points?", "why": "Coastal planning, insurance and migration policy all depend on how much and how fast sea level will rise this century.", "idea": "The Greenland and Antarctic ice sheets have metastable equilibria. Marine ice-sheet instability and ice-cliff instability can push the system past a threshold beyond which melting is self-sustaining.", "formal": "These are numerical and statistical questions, not formal ones. Large ensembles of ocean-ice simulations constrain the probability of tipping within a century, with wide uncertainty.", "trap": "A tipping point in the model is not a date. The literature gives probability distributions over timing, and the distributions are broad and heavily dependent on emission scenarios.", "recent": ["2026-11: Earth and climate questions continued to be framed probabilistically, with scenario-dependent projections rather than single dates.", "Status: sea-level rise projections for 2100 span roughly 0.3 to 1.0 meters depending on scenario, with the upper tail dominated by ice-sheet uncertainty.", "Open: whether the West Antarctic and Greenland thresholds are crossed this century at a meaningful probability."]},
  "hubbard_afm": {"sum": "Does the three-dimensional Hubbard model at half-filling exhibit long-range antiferromagnetic order?", "why": "It is the canonical model of a correlated electron system and the setting in which the mechanism of high-temperature superconductivity is usually discussed.", "idea": "The model is defined by hopping, an on-site repulsion and a lattice; the unsolved step is proving that the ground state carries staggered long-range magnetic order at zero temperature.", "formal": "Rigorous results exist for the two-dimensional model and for related bounds, but the three-dimensional case at half-filling remains open.", "trap": "Numerical evidence for antiferromagnetism in three dimensions is strong but is not a proof. Reporting \"confirmed\" overstates the status.", "recent": ["2026-10: OpenAI announced a strict existence proof for four-dimensional interacting quantum field theory, reviewed by a David Gross-led panel; it does not settle the Hubbard model.", "Status: the three-dimensional half-filled Hubbard model remains unsolved; the gap between two-dimensional results and three-dimensional ones is unbridged.", "Open: rigorous proof of long-range order at arbitrary interaction strength in three dimensions."]},
  "kardashev": {"sum": "Is interstellar travel physically achievable, and what energy and time scales would it require?", "why": "It bounds what is possible for humanity and forces clarity on propulsion physics, including whether anything breaks the speed of light.", "idea": "The Kardashev scale grades civilizations by the power they can harness. Relativistic flight, fusion and antimatter propulsion give different horizons; the obstacle is not energy alone but mass and reliability.", "formal": "Constraints come from relativity and from engineering estimates. There is no formal obstruction to subluminal interstellar flight, only enormous practical ones.", "trap": "The Kardashev scale is a thought-exercise metric, not a roadmap. It does not measure how close a civilization actually is to any particular threshold.", "recent": ["2026-11: Deep-space propulsion remained an engineering question rather than a theoretical one; no new propulsion concept achieved a verified demonstration.", "Status: interstellar flight remains conceptually feasible at Type-I or slightly above power levels, with generational timescales.", "Open: whether any propulsion scheme can be built with reliability sufficient for crewed flight."]},
  "aging_hallmarks": {"sum": "Is there a single core pathway driving aging, and can it be reversed?", "why": "If a small set of causal mechanisms drives aging, then targeting them could extend healthspan substantially rather than treating symptoms one at a time.", "idea": "Hallmark frameworks list genomic instability, telomere attrition, epigenetic alterations, loss of proteostasis, deregulated nutrient sensing, mitochondrial dysfunction, cellular senescence, stem cell exhaustion and altered intercellular communication.", "formal": "Partial interventions have formal or rigorous preclinical backing, most notably the partial reprogramming work; no whole-body rejuvenation has been proven in mammals.", "trap": "Animal lifespan extension is not human healthspan extension. Most longevity results do not transfer across species, and healthspan and lifespan are different outcomes.", "recent": ["2026-10-14: AI-designed proteases and, in the same period, the expansion of protein design to general language models broadened the toolbox for targeting senescent and misfolded proteins.", "Status: senolytics, rapamycin and partial reprogramming each have randomized-trial evidence for specific outcomes, not for systemic rejuvenation.", "Open: whether the hallmarks are causally independent or downstream of a small number of upstream mechanisms."]},
  "causal_id": {"sum": "Which causal effects can be identified from observational data alone, and which require experiments or assumptions?", "why": "It determines what any observational study, including machine-learning-based ones, can honestly claim, and it is the boundary between correlation and causation in medicine and economics.", "idea": "Identification requires assumptions: no unmeasured confounding, positivity, consistency and correct model specification. Different estimands tolerate different violations, and the front-door and do-calculus criteria formalize which designs suffice.", "formal": "There is no open conjecture, but the boundary is genuinely unsolved in practice: for a given data-generating process, whether a target causal effect is identifiable is a hard decision problem.", "trap": "A model that predicts outcomes well is not thereby identifying a causal effect. Predictive accuracy and identifiability are independent properties.", "recent": ["2026-10: The ETH disproof relaxed some conditional hardness assumptions used in lower bounds for related problems, without settling identifiability questions.", "Status: identification theory is mature in structure; practical identification in messy data remains contested.", "Open: principled ways to relax the unmeasured-confounding assumption using negative controls and proxies."]}
  },

  events: [
    {d:'2026-01',t:'Google DeepMind evaluates 700 open Erdős conjectures',p:'A 24-person team used Gemini to systematically evaluate the conjectures marked open on erdosproblems.com, solved 4 of them, and recovered 9 forgotten old solutions.',s:'Qbitai / Tencent News'},
    {d:'2026-05-08',t:'Gowers makes a breakthrough in additive number theory with ChatGPT',p:'Fields medalist Tim Gowers tested ChatGPT 5.5 Pro, improved the upper bound of an existing proof and gave an original construction method.',s:'Baidu Baike, "Erdős problems set"'},
    {d:'2026-05-20',t:'The Erdős unit distance conjecture is refuted',p:'OpenAI announced a wholly new family of constructions beating the long-regarded-optimal square lattice for the number of unit distances among n points in the plane. It is the first time AI autonomously solved a core famous open problem in a mathematical field, using algebraic number theory. Gowers commented that if it had been written by humans and submitted to a journal, he would recommend acceptance without hesitation.',s:'Tencent / OpenAI'},
    {d:'2026-07-23',t:'ICM 2026 Fields Medal: first winners with Chinese nationality',p:"Philadelphia. Deng Yu (Chicago, PDE; with collaborators built a rigorous chain from hard-sphere dynamics to the Boltzmann equation to the Navier–Stokes equations, advancing Hilbert's sixth problem); Hong Wang (IHÉS / NYU; with Joshua Zahl proved the 3-dimensional Kakeya conjecture, with Guth, Iosevich and Ou Yumeng broke the 2-dimensional Falconer distance problem, and with Ren Kaiyuan fully solved the Furstenberg set conjecture); John Pardon (symplectic geometry and topology); Jacob Tsimerman (proved the André–Oort conjecture without GRH).",s:"ScienceNet / GMG / People\'s Daily"},
    {d:'2026-07',t:'A counterexample to the Jacobian conjecture appears',p:'Levent Alpöge of Anthropic reported finding a counterexample to the Jacobian conjecture with the help of Claude Fable 5.',s:'Qbitai'},
    {d:'2026-08',t:'Lower bound for the proportion of critical-line zeros passes 67.25%',p:"Anthropic published Claude's result on the proportion of zeros on the critical line, with an optimised lower bound above 67.25%. Alpöge and Ralph Furman studied the argument and released formalisation material; Youness Lamzouri of Laval then gave a shorter, more conceptual proof.",s:'Synced (Jiqizhixin)'},
    {d:'2026-09-08',hot:true,t:'OpenAI claims to crack the Navier–Stokes Millennium Prize Problem',p:'About 10 000 AI agents produced a proof in 88 hours, releasing a 166-page paper together with Lean verification code (GPT-6 Astra separately completed the formalisation in 17 hours). It takes directions C and D of the Clay problem: constructing a finite, everywhere-smooth forcing so that smooth solutions cannot persist for all time. The agents sent 2.7 million messages and consumed roughly 130 billion output tokens. OpenAI stated it would not claim the prize.',s:'Xinhua News / OpenAI'},
    {d:'2026-09-09',hot:true,t:'The Navier–Stokes result triggers an attribution dispute',p:"Tristan Buckmaster of NYU and Alpöge had already obtained finite-time singularities for the Euler equations with smooth forcing, with Lean verification, about 12 hours earlier. Buckmaster questioned whether OpenAI's models had access to his research conversations. Twenty-five mathematicians signed a criticism, including 1998 Fields medalist Curtis McMullen and 2010 laureate Stanislav Smirnov. OpenAI denied it while admitting it could not fully rule out that product data had entered training.",s:'China News / Xinhua'},
    {d:'2026-09-11',t:'Clay Institute: Navier–Stokes "appears to have been solved"',p:'The Clay Mathematics Institute issued a statement while stressing that the procedures for evaluating results and crediting contributions are "deliberately in no hurry". Its problem page still reads Active rather than Solved.',s:'claymath.org'},
    {d:'2026-09',t:'FrontierMath Erdős benchmark: the first controlled evaluation of AI',p:'Epoch AI and the University of Manchester released the FME benchmark: 68 unsolved human problems, to be answered with Lean-formalised proofs, with a $300 budget per problem and a 72-hour limit. GPT-6 Astra scored 3% and solved 5 problems with a relaxed budget; GPT-5.6 Sol, GPT-5.5, Claude Fable 5.1 and Fable 5 all scored 0.',s:'Qbitai'},
    {d:'2026-10-06',hot:true,t:'OpenAI releases 722 AI-generated manuscripts in bulk',p:'Covering 372 "result families" in 17 areas including number theory, geometry, algebra and theoretical computer science, and including long-standing problems such as a quasi-Riemann hypothesis and the four-dimensional Kakeya problem. The models had previously tried about 4 000 research questions, averaging roughly three hours of compute per result. The next day three Hodge-conjecture manuscripts were withdrawn over a sign error, bringing the total to 719, alongside 14 revisions and 13 updated bibliographies.',s:'Science and Technology Daily / ifeng'},
    {d:'2026-10-05',t:'A core assumption of fine-grained complexity is rewritten',p:'Josh Alman and Virginia Vassilevska Williams announced polynomial improvements to 3SUM and all-pairs shortest paths, reaching O(n^1.9992) and O(n^2.9995) respectively. The paper states the core algorithms were discovered by Claude; the two authors checked, simplified and generalised them. This does not resolve P vs NP.',s:'arXiv 2610.06783'},
    {d:'2026-10-25',hot:true,t:'The Exponential Time Hypothesis is refuted',p:'OpenAI released a paper titled "The Exponential Time Hypothesis is False" whose only author line is "OpenAI". Hours later the Anthropic repository showed a 49-page "A 2^o(n) Time Algorithm for 3-SAT" with "Claude" in the author field. The core algorithm was found by an internal Claude research model on 16 October, emitting 14 million tokens with no human input. Both proofs come with Lean 4 formalisations. Jelani Nelson of Berkeley said the two time bounds are essentially the same, differing only in lower-order terms. On 19 November UC San Diego confirmed that Impagliazzo, Paturi and Ryan Williams (MIT) are assisting with independent review.',s:'Synced (Jiqizhixin) / arXiv'},
    {d:'2026-10-26',t:'Yang–Mills existence material released; the mass gap remains unsolved',p:'OpenAI announced results on the existence of four-dimensional quantum field theories containing gauge fields and fermions; pure Yang–Mills theory is one part, prepared by an expert panel led by David Gross. On 10 November the panel published its first assessment: the version constructs a relativistic quantum field theory satisfying the Wightman axioms from the scaling limit of a four-dimensional Wilson lattice gauge theory, for any compact simple gauge group; clean build, axiom audit and comparator checks pass. The assessment states plainly that this does not prove the mass gap, nor the uniqueness of the infinite-volume limit.',s:'Sina Finance / yang-mills-group/YM'},
    {d:'2026-11-20',hot:true,t:'A complete proof claim for the Riemann and generalised Riemann hypotheses',p:"Anthropic mathematician Levent Alpöge announced a proof produced together with Claude, releasing about 175 000 files and more than 17.37 million lines of Lean code (14 compressed volumes), which expand to over 250 000 pages of human-readable text. MIT mathematician Andrew Sutherland published a verification record: all 175 187 modules compile, and two independently written kernels accept the full derived proof. A joint statement by Lean FRO and the Mathlib community confirms machine compilation and kernel checking, and strict alignment with the community's standard definitions. Yau called it \"mathematics has entered a new era\"; James Maynard expressed 98–99% confidence. The same day Alessandro Masullo published a 940-page AI-free draft proof of GRH after twelve years, and within hours several researchers reported problems with it using AI models.",s:'Science and Technology Daily / ScienceNet / China Youth Daily / math.mit.edu/~drew/grh'},
    {d:'2026-11-20',t:'Finite-time blow-up for Navier–Stokes without forcing',p:'Alpöge and Buckmaster released a 79-page paper claiming that even without forcing, certain smooth initial flows in three-dimensional and periodic space blow up in finite time, giving a route that constructs blow-up from a self-similar structure. The repository README states explicitly that the computational certificate and the interval-arithmetic program verifying the conditions are not included and that the patched Lean package has not been rebuilt, so full reproduction still requires those materials.',s:'github.com/tristanbuckmaster/navier-stokes'},
    {d:'2026-12-07',hot:true,t:'Eight families of number-theory results announced (statements only)',p:'Alpöge claims that he and an as-yet unnamed collaborator used Claude "extremely heavily" to obtain eight families of results: (1) abc over number fields (unified, first-order optimal, Szpiro); (2) an effective Roth theorem and the subspace theorem; (3) effective Mordell and Shafarevich; (4) Vojta and Bombieri–Lang; (5) effective Zilber–Pink for all mixed Shimura varieties; (6) a candidate definition of "absolute shtuka"; (7) new proofs of the extended Riemann hypothesis, the Artin conjecture and the Dedekind conjecture, plus a claimed route to the motivic Riemann hypothesis; (8) corollaries including Skolem decidability. He released 41 Lean files totalling 7 424 lines containing statements only, with sorry placeholders; the complete proof is not public. Alpöge says the key was "finding the right definition".',s:'Tencent News / Wall Street CN / alpo.ge'},
  
    {d:'2026-10-14',t:'De novo protease design reaches Nature',p:'The Institute for Protein Design at the University of Washington reported de novo designs of enzymes with catalytic activity that had never been seen in nature, published in Nature. The target function was specified rather than the fold.',s:'Nature / Institute for Protein Design'},
    {d:'2026-10-26',t:'OpenAI announces three cross-domain formalised results',p:'OpenAI published three results that were formalised and machine-checked outside the core mathematics setting, together with the Lean repositories. It also introduced the "Shepherds" model of external review, in which a separate model reviews a proof before it is announced.',s:'OpenAI research announcement / Lean formalisation repositories'},
    {d:'2026-11-12',t:'A Fudan group reads the OpenAI Navier-Stokes construction',p:'Lei Zhen and Ren Xiao of Fudan University published an analysis of the OpenAI claim, documenting what the construction actually proves, where the remaining gaps sit, and which steps are checkable by a reader who does not run the formalisation themselves.',s:'arXiv / Fudan University'},
    {d:'2026-11-19',t:'A domestic supercomputer wins the Gordon Bell Prize',p:'The SC26 conference awarded the Gordon Bell Prize for the FeMoco system, the first full simulation of electron correlation in iron-oxide materials at exaflop scale, aimed at fusion reactor materials and catalyst design.',s:'SC26 / Xinhua'},
    {d:'2026-11',t:'BioBasicsBench tests whether AI can read wet-lab data',p:'BioBasicsBench was released as a benchmark for reading experimental protocols, assay results and raw tables. The interesting failure mode is not arithmetic but knowing which numbers are biologically meaningless without the accompanying method.',s:'BioBasicsBench release announcement / industry reporting'},
    {d:'2026-11-24',t:'Nature reports a chat model taking part in protein design',p:'Nature reported on a conversational model taking part in a protein design workflow, which raised the question of how much of the design loop can be handed to a language model without losing scientific control.',s:'Nature / OpenAI'},
    {d:'2026-12-04',t:'The Clay Institute responds to the machine-proof claim',p:'The Clay Mathematics Institute published a statement on the machine-assisted proof claim, drawing the same distinction the site draws: a kernel accepting a formalisation is not the same as the community accepting a proof.',s:'Clay Mathematics Institute'},
    {d:'2026-12-04',t:'OpenAI posts a four-dimensional Poincare counterexample preprint',p:'OpenAI posted a preprint claiming a counterexample to the four-dimensional Poincare conjecture, together with a Lean formalisation repository. The claim is at the preprint stage and has not been accepted by the community.',s:'OpenAI preprint / Lean formalisation repository'},
    {d:'2026-12-07',t:'The Shoal workbench shortens a proof by scheduling agents',p:'The Shoal project reported that scheduling several agents against one proof - decomposition, lemma search, and re-checking - produced a noticeably shorter Lean proof for the same target.',s:'Shoal project report'},
    {d:'2026-12-07',t:'An agent refreshes a public coding-theory record',p:'The Shoal project reported an agent that refreshed a published record in coding theory. The relevant question for a reader is whether the record was produced by a reproducible search or by a lucky sample.',s:'Shoal project report / coding-theory public record'},
    {d:'2026-12-12',hot:true,t:'OpenAI posts twelve manuscripts, including the extended Riemann and Schanuel conjectures',p:'OpenAI added twelve manuscripts to its official repository, all produced by an as-yet unpublished internal model, in three families: transcendence theory (8 papers: arithmetic tensor geometry, Schanuel\'s conjecture, the Mumford–Tate conjecture for abelian varieties, algebraic independence of odd zeta values, the p-adic Schanuel conjecture, and others); Diophantine problems (3 papers: an explicit bound for the abc conjecture, Vojta and strong Bombieri–Lang, and effective Zilber–Pink for mixed Shimura varieties); and one paper on the extended Riemann hypothesis for Dedekind zeta functions, whose rational-number-field case is the classical Riemann hypothesis. The line of attack grew out of the Euclidean geometry of tensors announced on 24 November, which developed into arithmetic tensor geometry. OpenAI explicitly notes that on 7 December Alpöge and a collaborator, using Claude, had already reported results on several of the same problems, and that this release is its own separate approach. MIT mathematician Andrew Sutherland published a checking record: the formalised proofs of the extended Riemann hypothesis and the abc conjecture passed all machine checks he listed; he cautions that machine checking cannot confirm whether the statements written in Lean accurately correspond to the claims in the manuscripts. These results have not been peer-reviewed, and the Clay Mathematics Institute has not certified any related claim.',s:'OpenAI official repository history.md / The Paper'},
    {d:'2026-12-14',hot:true,t:'Lean proofs for Alpöge\'s eight families released; Sutherland reports independent checking',p:'Wikipedia records that on 12 December Alpöge privately sent the Lean formalisations of his previously announced eight families of number-theory results to MIT mathematician Andrew Sutherland for verification. On 14 December Sutherland made the proofs public and reported that he had independently verified all announced statements. Peter Scholze noted the same day that Alpöge had told him the released Lean code does not contain a definition of absolute shtukas. This is the machine-verification layer only; the underlying results remain at the announcement layer. Machine verification is not community acceptance, and whether the formal statements faithfully express the original claims still requires human judgement. OpenAI had published its own proofs of several of the same results shortly before the public release.',s:'Wikipedia: Levent Alpöge'},
    {d:'2026-12-14',hot:true,t:'OpenAI claims a proof of the Beal conjecture (unverified)',p:'Wikipedia\'s "Mathematics and artificial intelligence" timeline lists a 14 December 2026 entry: an internal OpenAI frontier model announced a proof of the Beal conjecture, explicitly marked unverified; the Beal conjecture article records that a December 2026 OpenAI manuscript claimed a proof. The conjecture asks whether A^x + B^y = C^z (with A, B, C, x, y, z positive integers and x, y, z > 2) forces A, B and C to share a common prime factor. Its one-million-dollar prize is a private prize offered by Andrew Beal and held in trust by the American Mathematical Society, not a Clay Millennium Prize; this site awards, claims and handles no prize money. The result is currently at the author-announcement layer only: no confirmed machine verification, human understanding or prize recognition.',s:'Wikipedia: Mathematics and artificial intelligence / Beal conjecture'},
    {d:'2026-12-14',t:'OpenAI claims a disproof of the Vaught conjecture (unverified)',p:"Wikipedia's \"List of mathematical discoveries made with artificial intelligence\" timeline records that on 14 December OpenAI used GPT-6.3 Astra to disprove the Vaught conjecture in model theory, extending a counterexample in infinitary logic to one in first-order logic. The entry records no third-party machine verification, human understanding or institutional recognition: it is at the author-announcement layer only. Four layers must be kept apart: author announcement → machine verification → human understanding → Clay recognition. Machine verification is not community acceptance. This site claims and awards no prize money.",s:'Wikipedia: List of mathematical discoveries made with artificial intelligence'},
    {d:'2026-12-15',t:'Whitehead conjecture proof and Eilenberg–Ganea conjecture disproof claimed',p:"Wikipedia's \"List of mathematical discoveries made with artificial intelligence\" timeline records that on 15 December Laurent Bartholdi, Vasily Ionin, Artem Kuzminskiy and Roman Mikhailov used GPT-6.3 Astra to announce a proof of the Whitehead conjecture in algebraic/geometric topology and, because the two conjectures are mutually exclusive, a disproof of the Eilenberg–Ganea conjecture; a Lean formalisation was uploaded to arXiv. The entry records only that formalisation material was uploaded, with no independent third-party machine verification or community understanding: it is at the author-announcement layer. Four layers must be kept apart: author announcement → machine verification → human understanding → Clay recognition. Machine verification is not community acceptance. This site claims and awards no prize money.",s:'Wikipedia: List of mathematical discoveries made with artificial intelligence'},
    {d:'2026-12-18',t:'Google Cogentic claims a proof of the Erdős–Hajnal conjecture for paths',p:"Wikipedia's \"List of mathematical discoveries made with artificial intelligence\" timeline records that on 18 December Google Cogentic announced a proof of the Erdős–Hajnal conjecture for paths in combinatorics/graph theory, with a working paper and Lean formalisation uploaded to GitHub. The entry records no independent third-party machine verification, human understanding or institutional recognition: it is at the author-announcement layer, and publishing formalisation material is not the same as a machine check having passed. Four layers must be kept apart: author announcement → machine verification → human understanding → Clay recognition. Machine verification is not community acceptance. This site claims and awards no prize money.",s:'Wikipedia: List of mathematical discoveries made with artificial intelligence'},
    {d:'2026-12-15',t:'OpenAI claims a resolution of the Erdős–Mollin–Walsh conjecture (not confirmed by the scientific community)',p:"Wikipedia's \"Powerful number\" and \"List of conjectures by Paul Erdős\" articles record that on 15 December OpenAI released the paper \"The Erdos-Mollin-Walsh conjecture and gaps in powerful progressions\", claiming a proof that no three consecutive powerful numbers exist and thus resolving the conjecture of Erdős, Mollin and Walsh. Wikipedia states plainly that the proof has not been confirmed as correct by the scientific community. It is at the author-announcement layer only: no third-party machine verification, human understanding or institutional recognition is recorded. Four layers must be kept apart: author announcement → machine verification → human understanding → Clay recognition. Machine verification is not community acceptance, let alone when no machine-check record is listed at all. This site claims and awards no prize money.",s:'Wikipedia: Powerful number / List of conjectures by Paul Erdős'},
    {d:'2026-12-02',t:'A positive-density Collatz result is Lean-formalised (the full conjecture remains open)',p:"Wikipedia's \"List of mathematical discoveries made with artificial intelligence\" records that Lech Mazur, using OpenAI Codex and AxiomMath, obtained a partial result towards the Collatz conjecture: for all sufficiently large n, a fixed positive proportion of the integers below n reach 1 in logarithmic time; the Lean formalisation was uploaded to GitHub. Wikipedia adds that on 2 December Axiom released an optimised version with a much smaller constant (letting H = 2^(2^(2^140214)), for n > 2^H at least n/H of the positive integers below n reach 1 within at most 10.46 ln(n) steps), also Lean-verified. Wikipedia makes clear that the full Collatz conjecture remains open. This covers only a partial result and sits at the machine-verification layer: machine verification is not community acceptance, nor human understanding or prize recognition. Four layers must be kept apart: author announcement → machine verification → human understanding → Clay recognition. This site claims and awards no prize money.",s:'Wikipedia: List of mathematical discoveries made with artificial intelligence'},
    {d:'2026-12-19',t:'OpenAI claims a proof of weak BSD (natural-language proof not yet peer-reviewed)',p:"Wikipedia's \"Birch and Swinnerton-Dyer conjecture\" article records that on 19 December OpenAI published on GitHub a Lean formalisation of the weak version of BSD - which Wikipedia calls the actual Millennium Prize Problem - together with a natural-language proof that is yet to be peer-reviewed; the proof builds on OpenAI's arithmetic tensor geometry. Wikipedia's \"Millennium Prize Problems\" article summarises this as OpenAI claiming a BSD proof in December and still lists the conjecture under unsolved problems; the \"Mathematics and artificial intelligence\" timeline marks the 19 December BSD row as unverified, describing an announcement of a proof of the weak version by an internal frontier model. Four layers must be kept apart: author announcement -> machine verification -> human understanding -> Clay recognition. Having formalisation material does not mean the natural-language proof has been peer-reviewed or accepted by mathematicians, still less that Clay has recognised it. Machine verification is not community acceptance. This site claims and awards no prize money.",s:'Wikipedia: Birch and Swinnerton-Dyer conjecture / Millennium Prize Problems / Mathematics and artificial intelligence'},
    {d:'2026-12-19',t:'OpenAI posts a proof of the Tate conjecture for divisors in positive characteristic; Lean check reported',p:"Wikipedia's \"Tate conjecture\" article records that on 19 December 2026 OpenAI gave a proof of the Tate conjecture for divisors on smooth proper varieties over finitely generated fields of positive characteristic, published on GitHub and accompanied by a Lean formalisation checked by Andrew Sutherland of MIT and confirmed as correct. Wikipedia still lists the Tate conjecture among unsolved problems overall. Keeping the four layers apart: the article documents an author announcement and a machine-checking result, but records no human understanding, general acceptance by mathematicians or institutional recognition (the Tate conjecture is not a Clay Millennium problem, so Clay recognition does not apply). Machine verification is not community acceptance. This site claims and awards no prize money.",s:'Wikipedia: Tate conjecture'},
    {d:'2026-12-19',t:'OpenAI posts a proof of the Tate–Shafarevich conjecture; Lean formalisation confirmed',p:"Wikipedia's \"Tate–Shafarevich conjecture\" and \"List of mathematical discoveries made with artificial intelligence\" articles record that on 19 December 2026 OpenAI published on GitHub a proof of the Tate–Shafarevich conjecture (finiteness of the Tate–Shafarevich group of abelian varieties over number fields), based on its arithmetic tensor geometry (ATG), accompanied by a Lean formalisation confirmed as correct by Andrew Sutherland of MIT. Wikipedia also cites Jack McCarthy's check of whether the Lean proofs compile and Sutherland's Lean exports. Keeping the four layers apart: author announcement -> machine verification -> human understanding -> Clay recognition. Wikipedia documents an author announcement and machine verification, but no peer review, human understanding or general acceptance by mathematicians (the Tate–Shafarevich conjecture is not a Clay Millennium problem, so Clay recognition does not apply). Machine verification is not community acceptance. This site claims and awards no prize money.",s:'Wikipedia: Tate–Shafarevich conjecture / List of mathematical discoveries made with artificial intelligence'},
    {d:'2026-12-19',t:'OpenAI posts a proof of the Riemann hypothesis for elliptic curves; symmetric-power claim not covered by Lean',p:"Wikipedia's \"List of mathematical discoveries made with artificial intelligence\" records that on 19 December 2026 OpenAI published a proof of the Riemann hypothesis for elliptic curves over Q (every zero of the completed L-function has real part 1), based on arithmetic tensor geometry, with a working paper and Lean formalisation uploaded to GitHub and verified by Andrew Sutherland of MIT. Wikipedia explicitly notes that the working paper also claims the more general Riemann hypothesis for the symmetric powers of elliptic curves, but that stronger statement is not covered by the Lean formalisation released on 19 December. Four layers must be kept apart: author announcement -> machine verification -> human understanding -> Clay recognition. Wikipedia documents the author announcement and machine checking for the covered part only, with no record of human understanding, peer review or institutional recognition (this is not the classical Riemann hypothesis itself, so Clay recognition does not apply). Machine verification is not community acceptance, and the scope of formalisation is a substantive limitation. This site claims and awards no prize money.",s:'Wikipedia: List of mathematical discoveries made with artificial intelligence'}
  ],

  other: [
    {t:'Physics',s:'Physics',items:[
      'Quantum gravity: how can general relativity and quantum mechanics be unified? String theory, loop quantum gravity and other candidates remain unverified by experiment',
      'The nature of dark matter and dark energy: about 95% of the mass-energy of the universe, with particle identity and interactions unknown',
      'Matter–antimatter asymmetry: why is the universe almost entirely matter?',
      'The mechanism of high-temperature superconductivity: no accepted microscopic pairing explanation for cuprates or iron-based superconductors',
      'Turbulence: a rigorous statistical theory from the Navier–Stokes equations remains an open problem',
      'Sustained constraints on controlled fusion: plasma turbulence and stability limit energy gain',
      'The neutrino mass ordering and Majorana nature',
      'Whether protons decay, and their lifetime bound',
      'The hierarchy problem: why the gravitational scale differs from the electroweak scale by a dozen orders of magnitude',
      'The cosmological constant problem: theory and observation differ by about 120 orders of magnitude',
      'The black hole information paradox: is information lost in evaporation?'
    ]},
    {t:'Computer Science',s:'Computer Science',items:[
      'Do one-way functions exist (the cryptographic form of P ≠ NP)?',
      'The exact value of the matrix-multiplication exponent ω: the best known upper bound is about 2.371552',
      'The optimal fault-tolerance threshold for quantum error correction',
      'Long-term security of post-quantum cryptography standards',
      'The practical boundary of efficiently solving NP-complete problems',
      'Optimal complexity of verifiable computation and proof systems',
      'Alignment and interpretability of AGI',
      'The optimal bounds for distributed consensus in asynchronous networks (FLP impossibility is proved; practical compromises remain to be optimised)',
      'The upper limit on the degree of automation in program synthesis'
    ]},
    {t:'Biology',s:'Biology',items:[
      'Protein folding and design: AlphaFold advanced prediction dramatically, but de novo design of functional proteins remains difficult',
      'The origin of life: a chemical path from the inorganic to a self-replicating system',
      'The mechanism of ageing: does an intervenable core pathway exist?',
      'The neural mechanisms of consciousness and measurable indicators',
      'Evolutionary prediction of antibiotic resistance and targeted new strategies',
      'Cancer immune evasion and personalised immunotherapy',
      'Causal relations between the gut microbiome and its host',
      'A complete dynamic model of gene regulatory networks'
    ]},
    {t:'Earth & Climate',s:'Earth & Climate',items:[
      'Cloud feedback parameterisation: the largest single source of uncertainty in climate sensitivity',
      'Earthquake prediction: do precursor signals exist?',
      'The predictability limit of climate oscillations such as ENSO',
      'Long-term feedbacks between the carbon cycle and ocean uptake',
      'Ice-sheet dynamics and the tipping point of sea-level rise',
      'Attribution and probability estimation of extreme weather events'
    ]},
    {t:'Economics & Social Science',s:'Economics & Social Science',items:[
      'Mechanism design: how to design rules that are incentive-compatible and computationally feasible',
      'The computational complexity of equilibrium (PPAD complexity)',
      'Identifiability bounds of causal inference from observational data',
      'The propagation dynamics of social networks and the design of interventions',
      'Optimality proofs for auctions and market design'
    ]}
  ],

  res: [
    {t:'UnsolvedMath',u:'https://www.unsolvedmath.com/',n:'17 614',d:"The largest searchable archive of open problems. Integrates Oberwolfach Reports, AIM Workshops, AMR open problem lists, the Erdős collection, Kirby's low-dimensional topology list, the Kourovka notebook, Hilbert\'s 23 problems, Smale\'s 18 problems, the DARPA 23 challenges and Ben Green\'s 100 problems. Includes LaTeX rendering, difficulty levels L1–L5, references and research notes."},
    {t:'Erdős Problems',u:'https://www.erdosproblems.com/',n:'1 221',d:'Created by Thomas Bloom in 2023 and maintained single-handedly. About 44% of the problems are solved, with 9 000+ comments, nearly 2 000 registered users and 10 000–25 000 independent daily visitors. Since comments were opened in August 2025, Tao and others have joined the discussion and solved #379.'},
    {t:'Clay Mathematics Institute',u:'https://www.claymath.org/millennium-problems/',n:'7 problems',d:'The official Millennium Prize Problem pages, with the official problem statements and the latest announcements. The recognition procedure requires publication in a qualifying venue, at least two years, and general acceptance by the global mathematical community.'},
    {t:'OpenAI math repository',u:'https://github.com/openai/math',n:'719 papers',d:'AI-generated mathematical manuscripts released in bulk in October 2026, classified into 372 result families across 17 fields. Three Hodge-conjecture manuscripts were withdrawn over a sign error.'},
    {t:'Anthropic formal-math',u:'https://github.com/anthropics/formal-math',n:'Lean 4',d:'Includes the ETH refutation (a 49-page paper with a Lean project) and formalisation material for the Riemann hypothesis and GRH. The README documents reproduction, axiom auditing and independent kernel checking.'},
    {t:'Yang–Mills assessment group',u:'https://github.com/yang-mills-group/YM',n:'Assessment 1',d:"The evaluation report and accompanying code by the expert panel led by David Gross on OpenAI's Yang–Mills existence material, including subsequent submissions."},
    {t:'Navier–Stokes repository',u:'https://github.com/tristanbuckmaster/navier-stokes',n:'79 pages',d:"Alpöge and Buckmaster's paper on finite-time blow-up without forcing. The README states explicitly that the computational certificate and the interval-arithmetic program are not included."},
    {t:'Lean community blog',u:'https://leanprover-community.github.io/blog/posts/riemann-hypothesis/',n:'Joint statement',d:'The joint statement by Lean FRO and the Mathlib community on the formalised proof of the Riemann hypothesis, confirming that machine compilation and kernel checking passed.'},
    {t:'Palomar Registry',u:'https://palomar-registry.org/',n:'Lean registry',d:'A registry of Lean 4 formalisation results. Since 2026 it has listed multiple AI-assisted proofs, with build and verification records.'},
    {t:'arXiv mathematics',u:'https://arxiv.org/list/math/recent',n:'Preprints',d:'The main home for mathematics preprints. When searching, add a field tag such as math.NT (number theory), math.AG (algebraic geometry) or math.PDE.'},
    {t:'FrontierMath',u:'https://epoch.ai/frontiermath',n:'Benchmark',d:"Epoch AI's frontier mathematics benchmark. The Erdős subset (FME) tests AI on 68 problems unsolved by humans, requiring Lean-formalised proofs with a $300 budget per problem and a 72-hour limit."},
    {t:'OEIS',u:'https://oeis.org/',n:'Sequences',d:'The online encyclopedia of integer sequences. The first stop when researching primes, combinatorial counts or recursive sequences.'}
  ],

  /* Source taxonomy, in the same order as SRC_ZH in index.html */
  srcList: ['Clay Millennium','Erdős Problems',"Hilbert's Problems","Green\'s 100","Smale\'s 16th",'Kourovka Notebook','OEIS','Classical','Community'],

  /* Short English labels for the top navigation (data-tn) */
  nav: {
    '未解数学问题':'Open Problems',
    '2026 剧变':'2026 News',
    '千禧年':'Millennium',
    '全部问题':'Problems',
    '临界线':'Critical Line',
    '代码库':'Code',
    'Agent 工作台':'Agent',
    '奖金与等级':'Prizes',
    '实时动态':'Live',
    '提交成果':'Submit',
    '其他学科':'Fields',
    '资源':'Resources',

    "各学科": "Disciplines",
    "社区与悬赏": "Community",
    "数据来源": "Sources",
  },

  /* The seven Clay Millennium Prize Problems, in the same order as MILLENNIUM in index.html */
  mill: [
    {t:'P versus NP', sl:'Unsolved',
     d:'In October 2026 OpenAI claimed a proof of the Unique Games Conjecture (UGC); in November Scott Aaronson presented Dana Moshkovitz\u2019s three-hour lecture on it. ETH was refuted. P versus NP itself remains unsolved.'},
    {t:'Hodge conjecture', sl:'CM case progressing',
     d:'An OpenAI manuscript gives a (non-formalised) rational Hodge conjecture for CM abelian varieties; Pol van Hoften and Jack Sempliner wrote a human proof along those lines, and James Milne wrote a survey of the reasoning on 9 November. A CM special case does not substitute for the full conjecture.'},
    {t:'Riemann hypothesis', sl:'Proof claimed \u00b7 pending verification',
     d:'On 2026-11-20 Alpöge claimed a proof of the Riemann hypothesis and GRH (for Dirichlet L-functions) together with Claude, releasing 17.37 million lines of Lean code; Sutherland verified that 175 187 modules compile. The claim has not been broadly accepted by the mathematical community.'},
    {t:'Yang\u2013Mills and the mass gap', sl:'Existence progressing',
     d:'In October 2026 OpenAI announced an existence result for four-dimensional quantum field theory. David Gross\u2019s group published its first assessment on 10 November: the Wightman axioms construction succeeds, but the mass gap is explicitly not proved, nor is uniqueness of the infinite-volume limit.'},
    {t:'Navier\u2013Stokes existence and smoothness', sl:'Proof claimed \u00b7 pending verification',
     d:'On 2026-09-08 OpenAI gave a finite-time blow-up proof for the forced case (directions C and D); on 11-20 Alpöge and Buckmaster released an unforced blow-up paper. The Clay Institute said the problem "seems to have been solved", yet the problem page still reads Active.'},
    {t:'Birch and Swinnerton-Dyer conjecture', sl:'Low-corank cases',
     d:'An October OpenAI manuscript proves the full leading-term BSD formula for elliptic curves over rational number fields with full q-power Selmer group corank 0 or 1, including finiteness of the Tate\u2013Shafarevich group. "Full" modifies only the range of curves covered.'},
    {t:'Poincar\u00e9 conjecture', sl:'Solved',
     d:'Proved by Perelman via Ricci flow in 2002\u20132003; he declined the Fields Medal in 2006 and the Clay million-dollar prize in 2010. It remains the only problem on Clay\u2019s official list of solved problems.'}
  ],

  /* Extra per-problem fields that only exist for some problems */
  meta: {
    riemann: {src:'Clay Millennium', steps:[
      {t:'Independent kernel re-verification', s:'Recompile all 175 187 modules, have two mutually independent kernels accept them, and compare the core theorems propositionally against the public statement.', done:'done'},
      {t:'Human review of the theta-lifting chain', s:'Check that the iterated theta lifting acts on the right auxiliary variety, and that the simulation of zero multiplicities is faithful.', done:'open'},
      {t:'Fidelity audit of the statement', s:'Check that the formalised goal matches the Riemann hypothesis under the community standard definition \u2014 the step most often skipped, and the most fatal one.', done:'open'},
      {t:'A compressed version for human readers', s:'Produce a version a mathematician can read from the start, so the argument is understood and not merely trusted.', done:'partial'}
    ]},
    goldbach: {src:'Classical'},
    twin: {src:'Erdős Problems'},
    collatz: {src:'Erdős Problems'},
    oddperfect: {src:'Classical'},
    mersenne: {src:'Classical'},
    abc: {src:'Erdős Problems', steps:[
      {t:'Fill in the 41 sorry placeholders', s:'Every file ends with theorem statement : Statement := sorry; the proof bodies are entirely missing.', done:'open'},
      {t:'Formalise the key definitions', s:'Definitions such as the genus of a curve, Kodaira dimension, Néron models, Faltings heights, conductors and Shimura varieties are currently written by hand inside the files, so Lean cannot check that they mean what they are supposed to.', done:'open'},
      {t:'Cross-check against the Mochizuki route', s:'IUT and the new statements describe different objects; one has to judge independently whether the two point at the same proposition.', done:'open'},
      {t:'Re-check at the numerical and certificate level', s:"Rubinstein's Draft 0.5 has been transcribed statement by statement; each statement still needs an independent re-check.", done:'partial'}
    ]},
    continuum: {src:"Hilbert's Problems"},
    legendre: {src:'Classical'},
    eulerconst: {src:'Classical'},
    erdosstraus: {src:'Erdős Problems'},
    cramer: {src:'Classical'},
    navier: {src:'Clay Millennium', steps:[
      {t:'Supply the interval-arithmetic certificate', s:'The unforced version is missing the computational certificate and the interval-arithmetic program verifying the conditions; without them reproduction cannot be claimed.', done:'open'},
      {t:'Rebuild the patched Lean package', s:'The repository README states plainly that the patched Lean package has not been rebuilt.', done:'open'},
      {t:'Separate the forced and unforced statements', s:'They are two different conclusions and must be stated separately in both the paper and the formalisation artefacts.', done:'done'},
      {t:'The Clay procedure', s:'Enter refereed publication, wait two years, and pass the test of general acceptance — the problem page still reads Active.', done:'open'}
    ]},
    yangmills: {src:'Clay Millennium'},
    hodge: {src:'Clay Millennium', steps:[
      {t:'Full review of sign conventions', s:'Audit the sign convention on every geometric operation — the direct lesson of the October 2026 withdrawal.', done:'done'},
      {t:'Separate the CM case from the full conjecture', s:'Every artefact must explicitly state that the coverage is CM abelian varieties, not arbitrary smooth complex projective varieties.', done:'partial'},
      {t:'Independent review of the human proof', s:'The hand-written proof by van Hoften and Sempliner still needs independent refereeing; Milne wrote the survey of its structure.', done:'open'},
      {t:'Formalisation', s:"OpenAI's CM Hodge result was not formalised; the Lean side is still a blank.", done:'open'}
    ]},
    bsd: {src:'Clay Millennium'},
    pvsnp: {src:'Clay Millennium'},
    hilbert16: {src:"Hilbert's Problems"},
    langlands: {src:'Community'},
    pie: {src:'Community'},
    unitdist: {src:'Erdős Problems'},
    kakeya: {src:"Green's 100"},
    jacobi: {src:"Smale\'s 16th", steps:[
      {t:'Faithfulness of the formalised statement', s:'All three Lean formalisations prove that this particular three-variable map is not injective; one must confirm the map matches the counterexample as described.', done:'done'},
      {t:'Axiom-dependency check on the main theorem', s:'Confirmed to depend only on propext, Classical.choice and Quot.sound, with no reliance on sorryAx.', done:'done'},
      {t:'Independent reproduction', s:'Verified in sympy, Singular and PARI/GP with a negative control.', done:'done'},
      {t:'Community review', s:'The implications for the Jacobian conjecture still need independent assessment by algebraic geometers.', done:'open'}
    ]},
    catalanconst: {src:'OEIS'},
    skolem: {src:'Kourovka Notebook', steps:[
      {t:'Supply the proofs', s:'SkolemProblem.lean (183 lines) and SkolemPositivity.lean (215 lines) both end with sorry.', done:'open'},
      {t:'Bridge the low-order cases to the general case', s:'Decidability is known for second-order matrices; the obstacle in passing to the general case needs pinning down.', done:'open'},
      {t:'Relation to undecidability results', s:"The exact link to Hilbert's tenth problem, refuted by Matiyasevich in 1970, needs to be established.", done:'open'}
    ]}
  },

  /* Whole-string Chinese -> English replacements for citations, code notes and proposers */
  fix: {
    "Lean / Mathlib 社区联合声明": "Lean / Mathlib community statement",
    "GRH 核验记录（编译日志与内核复核）": "GRH verification log (compilation log and kernel re-check)",
    "陈景润 (1973)": "Chen Jingrun (1973)",
    "GIMPS 项目": "GIMPS project",
    "手稿与 lean/ 形式化模块": "Manuscript and lean/ formalisation modules",
    "Alpöge · GRH 形式化工程": "Alpöge · GRH formalisation",
    "Alpöge · GRH 形式化材料": "Alpöge · GRH formalisation",
    "Alpöge & Buckmaster 仓库": "Alpöge & Buckmaster repository",
    "Alpöge & Buckmaster · 无外力爆破": "Alpöge & Buckmaster · unforced blow-up",
    "Alpöge · 黎曼猜想四页说明": "Alpöge · four-page note on the Riemann hypothesis",
    "MIT · Sutherland 核验记录": "MIT · Sutherland verification log",
    "Lean · Independence 工具": "Lean · Independence tools",
    "Lean · 椭圆曲线基础": "Lean · Elliptic curves",
    "Lean · 相对论性场论基础": "Lean · Relativistic field theory",
    "Lean 内核安全公告": "Lean kernel security advisory",
    "Mathlib4 · Goldbach 相关": "Mathlib4 · Goldbach",
    "Mathlib4 · NS 基础": "Mathlib4 · Navier–Stokes basics",
    "Mathlib4 · 下降法": "Mathlib4 · Descent",
    "Mathlib4 · 代数几何基础": "Mathlib4 · Algebraic geometry",
    "Mathlib4 · 分数与判定": "Mathlib4 · Rationals and decidability",
    "OpenAI math 仓库": "OpenAI math repository",
    "OpenAI · 外力情形爆破证明": "OpenAI · forced-case blow-up proof",
    "OpenAI · 霍奇猜想手稿": "OpenAI · Hodge conjecture manuscript",
    "OpenAI · BSD 首项公式": "OpenAI · BSD leading-term formula",
    "OpenAI · 卡塔兰常数无理性": "OpenAI · irrationality of Catalan’s constant",
    "Yang–Mills 评估组": "Yang–Mills assessment group",
    "Yang–Mills 评估组 (2026)": "Yang–Mills assessment group (2026)",
    "约 1 737 万行 Lean 4，14 个压缩分卷": "About 17.37 million lines of Lean 4, in 14 compressed volumes",
    "含 ETH 证否与 GRH 的形式化材料": "Formal material for the ETH refutation and for GRH",
    "全部形式化依赖的公共数学库": "The shared mathematics library behind every formalisation here",
    "19.4 万行 Lean 4，cde-moebius 分支，零 sorry": "194 000 lines of Lean 4 on the cde-moebius branch, zero sorry",
    "275 个 Lean 文件 / 30 739 行，含独立审计页": "275 Lean files / 30 739 lines, including an independent audit page",
    "素数分布与筛法的基础定理": "Foundational theorems on prime distribution and sieve methods",
    "Baker–Hales 与存在性间隔结果的形式化": "Formalisation of Baker–Hales and of the existence of prime gaps",
    "筛法与平均分布的基础设施": "Infrastructure for sieve methods and mean-distribution theorems",
    "Collatz 映射的形式化定义与有限步验证": "The formal definition of the Collatz map and finite-step verification",
    "2026 年 7–10 月内核漏洞的修复与独立检查器": "Fixes for the kernel vulnerabilities of 2026 and the new independent checkers",
    "完全数定义与偶完全数相关定理": "Definition of perfect numbers and the theorems on even perfect numbers",
    "梅森素数与偶完全数刻画": "Mersenne primes and the characterisation of even perfect numbers",
    "梅森素数与完全数刻画": "Mersenne primes and the characterisation of perfect numbers",
    "梅森素数判定的形式化检验": "Formalised checks of the Lucas–Lehmer test for Mersenne primes",
    "41 个 Lean 4 陈述文件，7 424 行，全部以 sorry 结尾": "41 Lean 4 statement files, 7 424 lines, all ending with sorry",
    "HuggingFace 上的 41 文件镜像，可直接 lake env lean 检查": "A 41-file mirror on HuggingFace, checkable with lake env lean",
    "社区形式化猜想库，含 Erdős 等大量猜想陈述": "A community library of formalised conjectures, including many Erdős statements",
    "ZFC 基础与集合论构造": "ZFC foundations and set-theoretic constructions",
    "模型与强制法的形式化基础设施": "Formal infrastructure for models and the forcing method",
    "素数间隔与 Bertrand 定理的形式化": "Formalisation of prime gaps and of Bertrand’s postulate",
    "Legendre / Oppermann 的形式化猜想陈述": "Formal statements of the Legendre and Oppermann conjectures",
    "Catalan 常数无理性的 Lean 形式化说明与比对器挑战": "Lean formalisation notes and the comparator challenge for the irrationality of Catalan’s constant",
    "Catalan 无理性的 Lean 形式化说明与 Comparator 挑战": "Lean formalisation notes and the comparator challenge for the irrationality of Catalan’s constant",
    "调和数与欧拉常数的形式化定义": "Formal definitions of harmonic numbers and of Euler’s constant",
    "支撑 decide 化的精确有理数运算": "Exact rational arithmetic supporting decide-based proofs",
    "Erdős–Straus 的形式化猜想陈述": "A formal statement of the Erdős–Straus conjecture",
    "DeepMind 大规模形式化证明搜索评测，含该条目": "DeepMind’s large-scale formal-proof search benchmark, which includes this entry",
    "素数间隔上界的形式化结果": "Formalised results on upper bounds for prime gaps",
    "Cramér 猜想的形式化陈述": "A formal statement of Cramér’s conjecture",
    "含 Navier–Stokes 强制爆破的 Lean 形式化": "The Lean formalisation of the forced Navier–Stokes blow-up",
    "79 页论文配套；计算证书与区间算术程序尚未包含": "Companion material for the 79-page paper; the computation certificates and interval-arithmetic programs are not included yet",
    "Navier–Stokes 方程与正则性的基础形式化": "Basic formalisation of the Navier–Stokes equations and regularity",
    "David Gross 牵头专家组的评估报告与配套代码": "The assessment report and companion code of the expert panel led by David Gross",
    "四维量子场论存在性材料": "Material on the existence of four-dimensional quantum field theory",
    "Wightman 公理相关的代数与表示论基础": "Algebraic and representation-theoretic foundations for the Wightman axioms",
    "霍奇猜想手稿与撤回记录；含 372 个结果族分类": "Hodge conjecture manuscripts and withdrawal records; includes the classification of 372 result families",
    "形式化所需的环面与 Hodge 理论基础": "The torus and Hodge theory foundations needed for the formalisation",
    "BSD 证明手稿与 lean/ 形式化模块": "BSD proof manuscript and the lean/ formalisation modules",
    "椭圆曲线群、Selmer 群与 L 函数的已有基础设施": "Existing infrastructure for elliptic curve groups, Selmer groups and L-functions",
    "Selmer 群与 Mordell–Weil 相关的形式化结果": "Formalised results on Selmer groups and Mordell–Weil",
    "UGC 证明的形式化材料": "Formal material for the UGC proof",
    "复杂度类、可计算性与 Cook–Levin 的形式化": "Formalisation of complexity classes, computability and Cook–Levin",
    "NP 完备性与归约的形式化基础": "Formal foundations for NP-completeness and reductions",
    "实代数曲线、亏格与分支数的基础形式化": "Basic formalisation of real algebraic curves, genus and branch number",
    "形式拓扑基础设施": "Foundational formal-topology infrastructure",
    "含绝对 shtuki、Lang–Silverman、有效 Zilber–Pink 等陈述文件": "Statement files covering absolute shtuka, Lang–Silverman, effective Zilber–Pink and more",
    "41 个文件镜像，可直接检查": "A 41-file mirror that can be inspected directly",
    "自守表示、L 函数、代数群表示的基础设施": "Infrastructure for automorphic representations, L-functions and algebraic group representations",
    "e、π 与超越性相关结果的形式化": "Formalised results on e, π and transcendence",
    "41 个 Lean 陈述文件，含常数理论相关条目": "41 Lean statement files, including entries on constants theory",
    "Erdős 单位距离问题的形式化猜想陈述": "A formal statement of the Erdős unit-distance problem",
    "欧氏空间与距离的形式化基础": "Formal foundations for Euclidean space and distance",
    "大规模形式化证明搜索评测，含 Erdős 系列条目": "A large-scale formal-proof search benchmark that includes the Erdős series",
    "傅里叶分析与多尺度分析的基础设施": "Infrastructure for Fourier analysis and multiscale analysis",
    "挂谷相关的形式化猜想陈述": "Formal statements related to Kakeya",
    "形式的猜想登记表（Formal Registry of Open Problems）": "The Formal Registry of Open Problems",
    "Lean 4 形式化；主定理不依赖 sorryAx，Apache-2.0": "Lean 4 formalisation; the main theorem does not depend on sorryAx, Apache-2.0",
    "形式化的反例": "The formalised counterexample",
    "sympy + Singular + PARI/GP 三重独立验证，含负对照": "Triple independent verification in sympy + Singular + PARI/GP, with a negative control",
    "两篇笔记与代码仓库，Zenodo v1.0.2 存档": "Two notes and a code repository, archived as Zenodo v1.0.2",
    "Dirichlet beta 函数与 L 值的基础形式化": "Basic formalisation of the Dirichlet beta function and its L-values",
    "SkolemProblem.lean（183 行）与 SkolemPositivity.lean（215 行），均为 sorry 占位": "SkolemProblem.lean (183 lines) and SkolemPositivity.lean (215 lines), both sorry placeholders",
    "41 个文件镜像，含上述两个 Skolem 文件": "A 41-file mirror containing the two Skolem files above",
    "矩阵幂与线性递推的基础形式化": "Basic formalisation of matrix powers and linear recurrences",
    "2026-11-20 黎曼猜想与广义黎曼猜想证明所附的 Lean 4 工程，约 1 737 万行、17.5 万个文件，14 个压缩分卷。": "The Lean 4 project released on 2026-11-20 with the proof of the Riemann hypothesis and the generalised Riemann hypothesis: about 17.37 million lines across 175 000 files, in 14 compressed volumes.",
    "Andrew Sutherland 公布的编译与内核核验记录：175 187 个模块编译通过，两套独立内核接受完整导出证明。": "The compilation and kernel verification log published by Andrew Sutherland: all 175 187 modules compile, and two independent kernels accept the full derived proof.",
    "作者对证明方法与结构的简要说明 PDF，含 Stepanov 方法与迭代 theta 提升的线索。": "A short PDF in which the author explains the method and structure of the proof, with pointers to the Stepanov method and iterated theta lifting.",
    "David Gross 牵头专家小组对 OpenAI 四维量子场论存在性材料的评估报告与配套代码，含后续提交记录。": "The assessment report and companion code produced by the expert panel led by David Gross on OpenAI’s four-dimensional quantum field theory existence material, including follow-up submissions.",
    "79 页论文的无外力有限时间爆破构造。README 说明计算证书与区间算术程序尚未包含，完整复现仍缺材料。": "The unforced finite-time blow-up construction of the 79-page paper. The README notes that the computation certificates and interval-arithmetic programs are not included, so a full reproduction still needs them.",
    "2026-09-08 给出有外力情形（C、D 方向）的有限时间爆破证明，含形式化配套。": "The finite-time blow-up proof for the forced case (directions C and D) given on 2026-09-08, with formalisation material.",
    "CM 阿贝尔簇有理霍奇猜想的证明手稿，尚未形式化。": "The proof manuscript for the rational Hodge conjecture for CM abelian varieties; not yet formalised.",
    "低余秩有理数域椭圆曲线的完整 BSD 首项公式证明，含 Tate–Shafarevich 群有限性。": "A proof of the full BSD leading-term formula for elliptic curves over Q of low corank, including finiteness of the Tate–Shafarevich group.",
    "卡塔兰常数（G 常数）无理性的证明手稿。": "The proof manuscript for the irrationality of Catalan’s constant (G).",
    "2026 年 10 月批量公开的 719 篇 AI 生成数学手稿，按 372 个结果族分类，覆盖 17 个领域。": "719 AI-generated mathematics manuscripts released in bulk in October 2026, classified into 372 result families across 17 areas.",
    "含 ETH 证否（49 页论文 + Lean 工程）、黎曼猜想与 GRH 的形式化材料，含复现方法与独立内核检查说明。": "Contains the ETH refutation (49-page paper plus Lean project), the Riemann hypothesis and GRH formalisation material, with reproduction instructions and notes on independent kernel checking.",
    "Lean 4 形式化数学库，站点中所有 Lean 引用的公共依赖与基础库。": "The Lean 4 mathematics library: the shared dependency and foundation behind every Lean reference on this site.",
    "柏林科学院月报": "Monatsberichte der Preußischen Akademie der Wissenschaften",
    "圣彼得堡科学院纪要": "Proceedings of the Saint Petersburg Academy of Sciences",
    "原始通信": "Original correspondence",
    "原始问题提出": "Original formulation of the problem",
    "原始猜想提出": "Original formulation of the conjecture",
    "未正式发表": "Not formally published",
    "预印本": "Preprint",
    "预印本，京都大学": "Preprint, Kyoto University",
    "公开报告": "Public report",
    "巴黎": "Paris",
    "致 Euler 的信": "Letter to Euler",
    "GRH 核验记录": "GRH verification log",
    "黎曼猜想形式化证明的核验公告": "Verification announcement for the formalised Riemann hypothesis proof",
    "以及对奇完全数形状的经典刻画": "the classical characterisation of the shape of odd perfect numbers",
    "§4A 一致性论证": "§4A consistency argument",
    "四维量子场论存在性论文": "Paper on the existence of four-dimensional quantum field theory",
    "CM 霍奇与有理性猜想脉络报告": "Survey of the CM Hodge and rationality conjectures",
    "CM 霍奇猜想证明脉络报告": "Survey of the CM Hodge conjecture proof",
    "CM 阿贝尔簇的有理霍奇猜想手稿": "Manuscript on the rational Hodge conjecture for CM abelian varieties",
    "沿 OpenAI 路线写出的霍奇猜想证明": "A proof of the Hodge conjecture written along the OpenAI route",
    "完整 BSD 首项公式手稿": "Manuscript proving the full leading-term BSD formula",
    "唯一博弈猜想（UGC）证明": "Proof of the Unique Games Conjecture (UGC)",
    "3SUM 与 APSP 的多项式级改进": "Polynomial improvements to 3SUM and APSP",
    "单位距离问题反例构造": "Counterexample construction for the unit-distance problem",
    "OpenAI 官方发布": "Official OpenAI release",
    "雅可比猜想反例（三元多项式映射）": "Counterexample to the Jacobian conjecture (ternary polynomial map)",
    "对 Alpöge 反例构造的评述": "Comments on Alpöge’s counterexample construction",
    "原始定义": "Original definition",
    "卡塔兰常数无理性": "Irrationality of Catalan’s constant",
    "Skolem 可判定性的 Lean 陈述": "Lean statement of Skolem decidability",
    "绝对 shtuki 候选概念（Lean 陈述）": "Candidate notion of absolute shtuka (Lean statement)",
    "常数理论相关成果（Lean 陈述）": "Results in constants theory (Lean statement)",
    "abc conjecture（原始表述）": "abc conjecture (original formulation)",
    "Introduction to the宇宙际 Teichmüller理论": "Introduction to inter-universal Teichmüller theory",
    "Alpöge 41 个 Lean 陈述文件的逐条译注（Draft 0.5）": "Line-by-line commentary on Alpöge’s 41 Lean statement files (Draft 0.5)",
    "证明纳维–斯托克斯的 166 页论文（有外力方向 C、D）": "The 166-page paper proving Navier–Stokes (forced case, directions C and D)",
    "无外力有限时间爆破论文（79 页）": "Unforced finite-time blow-up paper (79 pages)",
    "Navier–Stokes solution（166 页 + Lean）": "Navier–Stokes solution (166 pages + Lean)",
    "Finite-time blow-up of the Navier–Stokes equations（79 页）": "Finite-time blow-up of the Navier–Stokes equations (79 pages)",
    "古希腊时期": "Ancient Greece",
    "未知（自然提出）": "Unknown (arises naturally)",
    "David Hilbert（第 1 问题）": "David Hilbert (Problem 1)",
    "杨振宁 / Robert Mills": "Chen-Ning Yang / Robert Mills",
    "挂谷宗一": "Soichiro Kakeya",
  },
  /* Substring replacements applied inside longer strings */
  fixIn: {
    "（4 页说明）": " (four-page note)",
    "（作者四页说明）": " (four-page author note)",
    "（编译日志与内核复核）": " (compilation log and kernel re-check)",
    "（条件性结果 1+1.9）": " (conditional result 1+1.9)",
    "（166 页 + Lean）": " (166 pages + Lean)",
    "（79 页）": " (79 pages)",
    "（49 页）": " (49 pages)",
    "（有外力方向 C、D）": " (forced case, directions C and D)",
    "（首份评估报告）": " (first assessment report)",
    "（Lean 陈述）": " (Lean statement)",
    "（原始表述）": " (original formulation)",
    "（手稿与 Lean 形式化）": " (manuscript and Lean formalisation)",
    "（三元多项式映射）": " (ternary polynomial map)",
    "（Draft 0.5）": " (Draft 0.5)",
  },
  fieldProgress: [
  {"key": "physics", "en": "Physics", "items": [{"t": "量子引力统一理论", "st": "No consensus", "d": "2026"}, {"t": "高温超导机制", "st": "Partial progress", "d": "2025"}, {"t": "暗物质与暗能量本质", "st": "No consensus", "d": "2026"}, {"t": "湍流统计理论", "st": "Key structure resolved", "d": "2026"}]},
  {"key": "cs", "en": "Computer Science", "items": [{"t": "单向函数是否存在", "st": "No consensus", "d": "2026"}, {"t": "矩阵乘法指数 ω", "st": "上界持续刷新", "d": "2025"}, {"t": "量子纠错阈值", "st": "Partial progress", "d": "2026"}, {"t": "可验证计算最优复杂度", "st": "No consensus", "d": "2026"}]},
  {"key": "bio", "en": "Biology", "items": [{"t": "蛋白质从头设计", "st": "Partial progress", "d": "2026"}, {"t": "生命起源的化学路径", "st": "No consensus", "d": "2025"}, {"t": "衰老核心通路", "st": "Key structure resolved", "d": "2023"}, {"t": "癌症免疫逃逸", "st": "Partial progress", "d": "2025"}]},
  {"key": "earth", "en": "Earth and Climate", "items": [{"t": "云反馈参数化与气候敏感度", "st": "区间仍宽", "d": "2025"}, {"t": "地震前兆信号", "st": "No consensus", "d": "2026"}, {"t": "海平面临界点", "st": "No consensus", "d": "2025"}]},
  {"key": "econ", "en": "Economics and Social Sciences", "items": [{"t": "机制设计的可计算性", "st": "No consensus", "d": "2026"}, {"t": "均衡计算的 PPAD 复杂度", "st": "Key structure resolved", "d": "2025"}, {"t": "观测数据因果可识别性", "st": "理论已完备、应用仍有缺口", "d": "2026"}]},
  {"key": "qi", "en": "Quantum Information", "items": [{"t": "容错量子计算的阈值", "st": "Partial progress", "d": "2026"}, {"t": "量子优势的实际用途", "st": "No consensus", "d": "2025"}, {"t": "量子纠错的纠错码构造", "st": "Partial progress", "d": "2025"}]}
  ]
};

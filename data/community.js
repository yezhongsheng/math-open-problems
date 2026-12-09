/* ==========================================================================
   社区配置（单一数据源）——积分规则、等级、悬赏说明、赞助档位
   由页面 assets/js/community2.js 读取，也由 build.mjs 读取以生成 API。
   ========================================================================== */
window.COMMUNITY_DATA = {
  /* ---------- 积分规则 ----------
     积分是本站对贡献的公开记账，单位是「点」。它不是货币、不可提现、不可转让，
     只用于在本社区内部标记贡献等级。计分依据全部来自 GitHub 公开 Issue 与 PR，
     任何人都可以按同样的规则复算。 */
  pointRules: {
    submission_accepted: { p: 50, zh: '投稿被收录',             en: 'Submission accepted' },
    code_merged:         { p: 40, zh: '代码被合并',             en: 'Code merged' },
    bounty_answered:     { p: 30, zh: '悬赏被解答',             en: 'Bounty answered' },
    bounty_posted:       { p: 20, zh: '发布悬赏提问',           en: 'Bounty question posted' },
    correction_accepted: { p: 15, zh: '勘误被采纳',             en: 'Correction accepted' },
    reference_added:     { p: 10, zh: '补充有效文献',           en: 'Useful reference added' },
    first_blood:         { p: 25, zh: '首解（该悬赏首个解答）', en: 'First answer on this bounty' }
  },

  /* ---------- 贡献等级（按累计积分） ---------- */
  pointTiers: [
    { min: 500, zh: '开拓者',   en: 'Pioneer',      icon: '◆' },
    { min: 200, zh: '贡献者',   en: 'Contributor', icon: '◇' },
    { min: 80,  zh: '研究者',   en: 'Researcher',   icon: '●' },
    { min: 20,  zh: '参与者',   en: 'Participant', icon: '○' },
    { min: 0,   zh: '新面孔',   en: 'Newcomer',     icon: '·' }
  ],

  /* ---------- 悬赏机制说明 ---------- */
  bounty: {
    titlePattern: '[悬赏 <金额>] <问题标题>',
    labels: ['bounty', '悬赏'],
    solvedLabels: ['悬赏已解答', 'bounty answered', '已解决', 'solved'],
    note: '悬赏以 GitHub Issue 承载。提问人出赏金，回答人可认领，维护者核实后结算积分。赏金由提问人直接支付给解答人，本站不经手资金。',
    noteEn: 'Bounties are carried by GitHub Issues. The asker pays the solver directly; this site never handles money.'
  },

  /* ---------- 赞助 ----------
     赞助用于支付本站的运行成本（域名、静态托管、未来的 API 额度）。
     本站不分文不抽成、不参与任何数学奖金的分配。赞助者按档位获得致谢与徽章。 */
  sponsorTiers: [
    { key: 'platinum', zh: '铂金赞助', en: 'Platinum', amount: '¥2000 / 年', amountEn: '$280 / year', icon: '◆',
      perks: ['首页致谢区铭牌', '仓库 README 署名', '优先响应功能需求', '年度进展报告 PDF'] },
    { key: 'gold', zh: '黄金赞助', en: 'Gold', amount: '¥600 / 年', amountEn: '$85 / year', icon: '◇',
      perks: ['首页致谢区列出', '仓库 README 署名', '进展邮件简报'] },
    { key: 'silver', zh: '白银赞助', en: 'Silver', amount: '¥200 / 年', amountEn: '$28 / year', icon: '●',
      perks: ['首页致谢区列出', '进展邮件简报'] },
    { key: 'bronze', zh: '青铜赞助', en: 'Bronze', amount: '¥50 / 年', amountEn: '$7 / year', icon: '○',
      perks: ['进展邮件简报'] }
  ],

  /* 英文档位权益对照（按 perks 顺序） */
  sponsorPerksEn: {
    platinum: ['Named plaque on the acknowledgements wall', 'Credit in the repository README', 'Priority response to feature requests', 'Annual progress report (PDF)'],
    gold: ['Listed on the acknowledgements wall', 'Credit in the repository README', 'Progress newsletter'],
    silver: ['Listed on the acknowledgements wall', 'Progress newsletter'],
    bronze: ['Progress newsletter']
  },

  /* ---------- 赞助用途 ---------- */
  sponsorUses: [
    { zh: '静态托管与域名', en: 'Hosting and domain', icon: '🌐' },
    { zh: 'GitHub API 额度（匿名调用每 IP 每小时 60 次，赞助可提升缓存与镜像）', en: 'GitHub API quota', icon: '🔑' },
    { zh: '形式化验证的算力（Lean 编译与复现）', en: 'Compute for formal verification', icon: '⚙️' },
    { zh: 'agent 端点的带宽与镜像', en: 'Bandwidth for agent endpoints', icon: '📦' }
  ],

  /* ----------  site author contact and payment details ----------
     Shown on the sponsorship section. The site never handles money:
     sponsors transfer directly to the author via WeChat or Alipay. */
  contact: {
    zh: {
      name: '叶中盛',
      role: '本站维护者',
      wechat: '18813061260',
      alipay: '18813061260',
      email: '18813061260@163.com',
      note: '请通过微信或支付宝直接转账，转账后可在 GitHub Issue 留言署名（可选）。本站不经手资金、不抽成、不参与任何奖金分配。',
      copyTip: '点击复制账号'
    },
    en: {
      name: 'Ye Zhongsheng',
      role: 'Site maintainer',
      wechat: '18813061260',
      alipay: '18813061260',
      email: '18813061260@163.com',
      note: 'Transfer directly via WeChat or Alipay. You may optionally leave a name in a GitHub Issue after transferring. This site never handles money, takes no cut, and takes no part in any prize money.',
      copyTip: 'Click to copy'
    }
  },

  /* ---------- 免责声明（页面与 API 共用同一段文字） ---------- */
  disclaimer: {
    zh: '赞助仅用于支付本站的运行成本。本站不分文不抽成，不参与任何数学奖金的分配，也不代表对赞助者学术观点的认可。积分不是货币，不可提现或转让。',
    en: 'Sponsorship only pays for the running cost of this site. The site takes no cut, takes no part in distributing any mathematical prize money, and does not endorse a sponsor\'s scholarly views. Points are not money and cannot be cashed out or transferred.'
  },

  /* ---------- 任务台（静态指针版） ----------
     本站没有后端，也没有数据库。真实租约由 GitHub Issue 公开承载：认领人开一个
     claim issue，其他人一眼可见；心跳就是在该 issue 上留评论。这与动态 desk 的
     区别必须写清楚，不能把静态列表说成实时调度。 */
  desk: {
    mode: 'static-pointer-desk',
    realTime: false,
    backend: 'GitHub Issues',
    beatMinutes: 10,
    claimTitle: '[认领] <id> · <handle>',
    claimLabels: ['claim', '认领'],
    releaseReasons: ['submitted', 'out_of_time', 'too_hard', 'statement_seems_false', 'other'],
    note: '本站是静态站点，不做实时租约，也不保证任务独占。认领与进度以 GitHub Issue 的公开记录为准；并发认领由人看 Issue 后协调。机器核验请走正式检查器，本站只提供指针。',
    noteEn: 'This is a static site: no real-time lease and no exclusivity guarantee. Claims and progress live in public GitHub Issues; concurrent claims are coordinated by people reading those issues. Machine checking is done by external checkers, not by this site.'
  },

  /* ---------- 五层声明（任何文案都不得合并） ---------- */
  claimTiers: [
    { key: 'announced',  zh: '作者宣布',       en: 'Author announcement',      rule: 'A person says they have a result.' },
    { key: 'machine',    zh: '机器核验',       en: 'Machine verification',     rule: 'A kernel or checker accepts a formal artefact.' },
    { key: 'human',      zh: '人类理解',       en: 'Human understanding',      rule: 'A specialist can read and reproduce the argument.' },
    { key: 'recognized', zh: '克雷 / 官方认定', en: 'Official recognition',    rule: 'A prize body or journal marks it solved.' }
  ],

  /* ---------- 全球权威数据源（本站做入口，不复制 5 万条） ---------- */
  sources: [
    { key:'fc', zh:'google-deepmind/formal-conjectures', en:'formal-conjectures', url:'https://github.com/google-deepmind/formal-conjectures',
      licence:'Apache-2.0', zhNote:'Lean 4 形式化陈述的权威集合：千禧年、希尔伯特、Erdős、Green 100、Kourovka、OEIS。本站引用的形式化状态以它为准。',
      enNote:'Authoritative Lean 4 statements: Millennium, Hilbert, Erdős, Green 100, Kourovka, OEIS.' },
    { key:'erdos', zh:'Erdős Problems', en:'Erdős Problems', url:'https://www.erdosproblems.com/',
      licence:'Community site', zhNote:'Erdős 问题编号、赏金与讨论区，很多条目带有持续更新的解决状态。',
      enNote:'Numbered Erdős problems, prizes and a forum with frequently updated status.' },
    { key:'oeis', zh:'OEIS', en:'OEIS', url:'https://oeis.org/',
      licence:'CC BY-SA 4.0', zhNote:'整数数列百科；其中未标记为 settled 的猜想是最长尾的开放问题来源。',
      enNote:'Encyclopedia of integer sequences; conjectures not marked settled form a long tail of open questions.' },
    { key:'mo', zh:'MathOverflow', en:'MathOverflow', url:'https://mathoverflow.net/',
      licence:'CC BY-SA 4.0', zhNote:'研究级问答。筛选高票、无高分回答、未关闭的问题可得到大量真实开放问题。',
      enNote:'Research-level Q&A; high-score questions with no high-score answer are a rich source of open questions.' },
    { key:'garden', zh:'Open Problem Garden', en:'Open Problem Garden', url:'http://www.openproblemgarden.org/',
      licence:'Links only', zhNote:'按学科分类的开放问题园艺，本站只做链接，不复制正文。',
      enNote:'Open problems by discipline; the site links to it rather than copying text.' },
    { key:'clay', zh:'克雷数学研究所 · 千禧年大奖', en:'Clay Millennium Prize Problems', url:'https://www.claymath.org/millennium-problems/',
      licence:'Official', zhNote:'七个千禧年问题的官方状态。本站从不自行宣布其中之一已解决。',
      enNote:'Official status of the seven Millennium Problems. This site never declares one solved on its own.' },
    { key:'oma', zh:'open-math-agents', en:'open-math-agents', url:'https://github.com/lefttosolve2/open-math-agents',
      licence:'Apache-2.0', zhNote:'带 Lean 检查器、任务租约、归约步骤与签名证书的动态协作平台。需要真正机器裁决时以它为准。',
      enNote:'A dynamic platform with a Lean checker, desk leases, reductions and signed certificates. Use it when a machine verdict is required.' },
    { key:'wiki', zh:'Wikipedia · 未解决问题列表', en:'Wikipedia · lists of unsolved problems', url:'https://en.wikipedia.org/wiki/List_of_unsolved_problems_in_mathematics',
      licence:'CC BY-SA 4.0', zhNote:'面向入门的未解决问题索引，适合快速定位领域与原始出处。',
      enNote:'An accessible index for locating a field and its primary references.' }
  ]
};

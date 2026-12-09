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

  /* ---------- 免责声明（页面与 API 共用同一段文字） ---------- */
  disclaimer: {
    zh: '赞助仅用于支付本站的运行成本。本站不分文不抽成，不参与任何数学奖金的分配，也不代表对赞助者学术观点的认可。积分不是货币，不可提现或转让。',
    en: 'Sponsorship only pays for the running cost of this site. The site takes no cut, takes no part in distributing any mathematical prize money, and does not endorse a sponsor\'s scholarly views. Points are not money and cannot be cashed out or transferred.'
  }
};

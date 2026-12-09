/* ===== 站点配置 ===== */
const REPO = 'yezhongsheng/math-open-problems';
/* 独立站与主站副本共用同一份页面：按当前路径推断规范基址 */
const SITE_BASE=(location.protocol.indexOf('http')===0&&/\/math(\/|$)/.test(location.pathname))
  ?location.origin+'/math/'
  :'https://yezhongsheng.github.io/math-open-problems/';

/* ===== 核心：状态与工具 ===== */
let curCat='全部', curQ='', curStatus='', curSrc='', curSort='default';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
function observe(){document.querySelectorAll('.reveal:not(.in)').forEach(el=>io.observe(el))}

/* 相关代码库：按问题 id 索引（'all' 表示通用），外部提交的代码并入 SUBMITTED */
;

function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');setTimeout(()=>t.classList.remove('on'),2200)}

let LANG='zh';
const ENX=(typeof EN!=='undefined')&&EN?EN:{ui:{},probs:{},meta:{},cats:[],st:{},events:[],other:[],res:[],srcList:[]};
const LEVELS=(typeof LEVEL_MAP!=='undefined')&&LEVEL_MAP?LEVEL_MAP:{};
function TR(s){return (LANG==='en'&&ENX.ui&&ENX.ui[s])||s}
function catName(c){const i=CATS.indexOf(c);return (LANG==='en'&&ENX.cats&&ENX.cats[i])?ENX.cats[i]:c}
function stName(k){return (LANG==='en'&&ENX.st&&ENX.st[k])||ST_LABEL[k]}
function srcName(x){const i=SRC_ZH.indexOf(x);return (LANG==='en'&&ENX.srcList&&ENX.srcList[i])?ENX.srcList[i]:x}
/* 引用、代码说明、提出者等零散中文片段的英文替换 */
function enFix(s){
  if(LANG!=='en'||typeof s!=='string'||!s)return s;
  if(ENX.fix&&ENX.fix[s]!==undefined)return ENX.fix[s];
  let out=s;
  if(ENX.fixIn)for(const k in ENX.fixIn){if(out.indexOf(k)>=0)out=out.split(k).join(ENX.fixIn[k]);}
  return out;
}
function loc(p){
  if(LANG!=='en')return p;
  const e=(ENX.probs&&ENX.probs[p.id])||{},m=(ENX.meta&&ENX.meta[p.id])||{},o=Object.assign({},p);
  ['sum','why','idea','formal','note','trap'].forEach(k=>{if(e[k])o[k]=e[k]});
  if(e.prog)o.prog=e.prog;
  if(e.recent)o.recent=e.recent;
  if(m.src)o.src=m.src;
  if(m.steps)o.steps=m.steps.map(x=>[x.t,x.s,x.done]);
  if(o.by)o.by=enFix(o.by);
  if(o.refs)o.refs=o.refs.map(r=>[enFix(r[0]),enFix(r[1]),enFix(r[2])]);
  return o;
}
/* 千禧年七题的英文标题 / 状态 / 描述 */
function locMill(m){
  if(LANG!=='en')return m;
  const i=MILLENNIUM.indexOf(m),e=(ENX.mill&&ENX.mill[i]);
  if(!e)return m;
  return Object.assign({},m,{t:e.t,sl:e.sl,d:e.d});
}

/* ===== 社区扩展：悬赏提问、积分体系、赞助 ===== */

/* 配置来自 data/community.js（页面与 build.mjs 共用同一份数据源） */
const CD=(typeof window!=='undefined'&&window.COMMUNITY_DATA)||{};

/* ---------- 积分规则 ----------
   积分是本站对贡献的公开记账，单位是「点」。它不是货币、不可提现、不可转让，
   只用于在本社区内部标记贡献等级。计分依据全部来自 GitHub 公开 Issue 与 PR，
   任何人都可以按同样的规则复算。 */
const POINT_RULES = CD.pointRules||{};
const POINT_TIERS = CD.pointTiers||[];
function tierOf(pts){
  for(const t of POINT_TIERS) if(pts>=t.min) return t;
  return POINT_TIERS[POINT_TIERS.length-1];
}
function pointsLabel(p){
  return LANG==='en' ? (p+' pts') : (p+' 积分');
}

/* ---------- 悬赏提问 ----------
   悬赏以 GitHub Issue 承载，标题前缀 [悬赏] + 金额，标签 bounty。
   提问人出赏金，回答人可认领，维护者核实后结算积分。 */
function bountyOf(iss){
  const t=String(iss.title||'');
  const m=t.match(/^\[悬赏\s*([^\]]+)\]/);
  if(!m)return null;
  const raw=m[1].trim();
  const num=parseFloat(raw.replace(/[^\d.]/g,''));
  return {amount:isNaN(num)?0:num, raw:raw, title:t.replace(/^\[悬赏[^\]]*\]\s*/,'').trim()};
}
function isBounty(iss){
  const names=(iss.labels||[]).map(l=>(l.name||'').toLowerCase());
  return names.some(n=>/悬赏|bounty/.test(n)) || /^\[悬赏/.test(String(iss.title||''));
}

/* ---------- 积分核算 ----------
   全部依据公开 Issue 标签，人人都能复算。 */
function computePoints(issues){
  const byUser={};
  const bump=(login,pts,kind)=>{
    if(!login)return;
    if(!byUser[login])byUser[login]={login:login,points:0,counts:{},accepted:0,last:''};
    const u=byUser[login];
    u.points+=pts;
    u.counts[kind]=(u.counts[kind]||0)+1;
    if(kind==='submission_accepted')u.accepted++;
    if((iss_created||'')>(u.last||'')){}
  };
  const labelsOf=i=>(i.labels||[]).map(l=>(l.name||''));
  const iss_created='';
  issues.forEach(i=>{
    if(i.pull_request)return;
    const login=(i.user||{}).login;
    const ls=labelsOf(i);
    const has=n=>ls.some(x=>x.toLowerCase().indexOf(n)>=0);
    const byName=k=>{for(const key in POINT_RULES) if(POINT_RULES[key].zh===k||POINT_RULES[key].en===k){bump(login,POINT_RULES[key].p,key);return;}};
    if(has('已收录')||has('accepted')){bump(login,POINT_RULES.submission_accepted.p,'submission_accepted');}
    if(has('代码已合并')||has('code merged')){bump(login,POINT_RULES.code_merged.p,'code_merged');}
    if(has('勘误已采纳')||has('correction')){bump(login,POINT_RULES.correction_accepted.p,'correction_accepted');}
    if(has('悬赏已解答')||has('bounty answered')){bump(login,POINT_RULES.bounty_answered.p,'bounty_answered');}
    if(has('文献补充')||has('reference')){bump(login,POINT_RULES.reference_added.p,'reference_added');}
    if(isBounty(i)&&!has('悬赏已解答')){bump(login,POINT_RULES.bounty_posted.p,'bounty_posted');}
    if(byUser[login]&&(i.created_at||'')>(byUser[login].last||''))byUser[login].last=i.created_at;
  });
  return Object.values(byUser).sort((a,b)=>b.points-a.points||String(b.last).localeCompare(String(a.last)));
}

/* ---------- 赞助 ----------
   赞助用于支付本站的运行成本（域名、静态托管、未来的 API 额度）。
   本站不分文不抽成、不参与任何数学奖金的分配。赞助者按档位获得致谢与徽章。 */
const SPONSOR_TIERS = CD.sponsorTiers||[];
const SPONSOR_USES = CD.sponsorUses||[];

/* ---------- 渲染：悬赏看板 ---------- */
function renderBounties(){
  const box=$('bountyList');if(!box)return;
  if(!_bountyData){box.innerHTML='<div class="q-empty">'+esc(TR('读取中…'))+'</div>';return;}
  const bs=_bountyData;
  if(!bs.length){
    box.innerHTML='<div class="q-empty">'+esc(LANG==='en'
      ?'No open bounty yet. Post the first one.'
      :'目前还没有开放的悬赏。发布第一个悬赏提问。')+'</div>';
    return;
  }
  const open=bs.filter(b=>!b.solved),closed=bs.filter(b=>b.solved);
  const row=b=>'<a class="qi bounty" href="'+esc(b.url)+'" target="_blank" rel="noopener">'+
    '<span class="no amt">'+esc(b.amountRaw)+'</span>'+
    '<span class="ti">'+esc(b.title)+'</span>'+
    '<span class="by">@'+esc(b.login||'?')+'</span>'+
    '<span class="dt">'+esc((b.created||'').slice(0,10))+'</span>'+
    '<span class="st-badge '+(b.solved?'ok':'pending')+'">'+(b.solved?esc(LANG==='en'?'Solved':'已解答'):esc(LANG==='en'?'Open':'开放中'))+'</span>'+
    '</a>';
  box.innerHTML=
    '<div class="bq-head">'+esc(LANG==='en'?('Open ('+open.length+')'):('开放中（'+open.length+'）'))+'</div>'+
    (open.length?open.map(row).join(''):'<div class="q-empty">'+esc(LANG==='en'?'No open bounty.':'暂无开放悬赏。')+'</div>')+
    (closed.length?'<div class="bq-head" style="margin-top:16px">'+esc(LANG==='en'?('Solved ('+closed.length+')'):('已解答（'+closed.length+'）'))+'</div>'+closed.map(row).join(''):'');
}

/* ---------- 渲染：积分榜 ---------- */
function renderPoints(){
  const box=$('pointsList');if(!box)return;
  const rows=_pointsData||[];
  if(!rows.length){
    box.innerHTML='<div class="q-empty">'+esc(LANG==='en'
      ?'No scored contributions yet. Be the first.'
      :'还没有计分的贡献。成为第一个。')+'</div>';
    return;
  }
  box.innerHTML=rows.map((u,i)=>{
    const t=tierOf(u.points);
    return '<div class="qi pt"><span class="no">'+(i+1)+'</span>'+
      '<span class="ti">@'+esc(u.login)+'</span>'+
      '<span class="tierbadge">'+t.icon+' '+esc(LANG==='en'?t.en:t.zh)+'</span>'+
      '<span class="by">'+esc(pointsLabel(u.points))+'</span>'+
      '<span class="dt">'+esc((u.last||'').slice(0,10))+'</span></div>';
  }).join('');
}

/* ---------- 渲染：积分规则说明 ---------- */
function renderPointRules(){
  const box=$('pointRules');if(!box)return;
  box.innerHTML=Object.keys(POINT_RULES).map(k=>{
    const r=POINT_RULES[k];
    return '<div class="prule"><b>+'+r.p+'</b><span>'+esc(LANG==='en'?r.en:r.zh)+'</span></div>';
  }).join('');
}

/* ---------- 渲染：赞助方案 ---------- */
function renderSponsor(){
  const box=$('sponsorTiers');if(!box)return;
  box.innerHTML=SPONSOR_TIERS.map(t=>
    '<div class="stier reveal"><div class="stier-h"><span class="sic">'+(LANG==='en'?t.en:t.zh)+'</span>'+
    '<b>'+esc(LANG==='en'?t.amountEn:t.amount)+'</b></div>'+
    '<ul>'+t.perks.map(p=>'<li>'+esc(LANG==='en'?p:(SPONSOR_PERKS_EN[t.key]&&SPONSOR_PERKS_EN[t.key][t.perks.indexOf(p)]||p))+'</li>').join('')+'</ul>'+
    '<a class="btn primary" href="https://github.com/sponsors/'+REPO.split('/')[0]+'" target="_blank" rel="noopener">'+
    esc(LANG==='en'?'Sponsor now':'我要赞助')+'</a></div>').join('');
  const ub=$('sponsorUses');if(ub)ub.innerHTML=SPONSOR_USES.map(u=>
    '<div class="suse"><span class="uic">'+u.icon+'</span><div><b>'+esc(LANG==='en'?u.en:u.zh)+'</b></div></div>').join('');
  renderSponsorContact();
}

/* 维护者收款与联系方式：本站不经手资金，只给账号，由赞助人直接转账 */
function renderSponsorContact(){
  const box=$('sponsorContact');if(!box)return;
  const c=(CD.contact&&CD.contact[LANG==='en'?'en':'zh'])||CD.contact&&CD.contact.zh;
  if(!c)return;
  const rows=[
    {k:'微信',ke:'WeChat',v:c.wechat},
    {k:'支付宝',ke:'Alipay',v:c.alipay},
    {k:'邮箱',ke:'Email',v:c.email,href:'mailto:'+c.email}
  ];
  box.innerHTML='<div class="scontact-inner">'+
    '<div class="scontact-head"><span class="scontact-avatar">YZ</span><div>'+
    '<b>'+esc(c.name)+'</b><span>'+esc(c.role)+'</span></div></div>'+
    '<div class="scontact-rows">'+rows.map(r=>
      '<button type="button" class="scontact-row" data-copy="'+esc(r.v)+'" title="'+esc(c.copyTip||'')+'">'+
      '<span>'+esc(LANG==='en'?r.ke:r.k)+'</span><b>'+esc(r.v)+'</b>'+
      '<span class="scontact-copy">⧉</span></button>').join('')+'</div>'+
    '<p class="scontact-note">'+esc(c.note)+'</p></div>';
  box.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',function(){
    const v=this.getAttribute('data-copy');
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(v).then(()=>toast(TR('已复制')+': '+v),()=>toast(v));
    else toast(v);
  }));
}

/* 英文档位权益对照（按 perks 顺序） */
const SPONSOR_PERKS_EN=CD.sponsorPerksEn||{};

/* ---------- 数据加载 ---------- */
let _bountyData=null,_pointsData=null;
function loadCommunity(){
  if(!$('bountyList')&&!$('pointsList'))return;
  fetchIssues(60).then(issues=>{
    const bs=[];
    issues.forEach(i=>{
      if(i.pull_request)return;
      const b=bountyOf(i);
      if(!b)return;
      const ls=(i.labels||[]).map(l=>(l.name||'').toLowerCase());
      bs.push({title:b.title,amount:b.amount,amountRaw:b.raw,url:i.html_url,
        login:(i.user||{}).login||'',created:i.created_at||'',
        solved:ls.some(n=>/悬赏已解答|bounty answered|已解决|solved/.test(n))});
    });
    bs.sort((a,b)=>b.amount-a.amount||String(b.created).localeCompare(String(a.created)));
    _bountyData=bs;
    _pointsData=computePoints(issues);
    renderBounties();renderPoints();
  }).catch(e=>{
    const msg=ghErrText(e);
    const box=$('bountyList');
    if(box)box.innerHTML='<div class="q-empty">'+esc(TR('读取失败'))+'（'+esc(msg)+'）</div>';
    const pb=$('pointsList');
    if(pb)pb.innerHTML='<div class="q-empty">'+esc(TR('读取失败'))+'</div>';
  });
}

/* ---------- 悬赏提问表单 ---------- */
function buildBounty(){
  const title=$('b-title'),amount=$('b-amount'),prob=$('b-prob'),body=$('b-body');
  if(!title)return null;
  const t=title.value.trim(),a=amount.value.trim(),p=prob?prob.value:'',bd=body?body.value.trim():'';
  if(!t||!a)return null;
  const head='**悬赏金额**：'+a+'\n**关联问题**：'+(p||'-')+'\n**提问人**：';
  return {title:'[悬赏 '+a+'] '+t,md:head+'\n---\n\n'+(bd||'（未填写补充说明）')};
}

/* ---------- 悬赏表单交互 ---------- */
function initBountyForm(){
  const bp=$('b-prob');
  if(bp){
    const none=TR('（未指定）');
    bp.innerHTML='<option value="'+esc(none)+'">'+esc(none)+'</option>'+
      PROBLEMS.map(x=>'<option value="'+esc(x.zh)+'">'+esc(LANG==='en'?x.en:x.zh)+'</option>').join('');
  }
  const go=$('b-go'),cp=$('b-copy'),lk=$('b-link'),out=$('b-out');
  const show=t=>{if(out)out.textContent=t||'';};
  const get=()=>buildBounty();
  if(cp)cp.addEventListener('click',()=>{
    const b=get();
    if(!b){show(TR('请填写悬赏问题与赏金'));return;}
    copyText(b.md);show(b.md);
  });
  if(go)go.addEventListener('click',()=>{
    const b=get();
    if(!b){show(TR('请填写悬赏问题与赏金'));return;}
    const url='https://github.com/'+REPO+'/issues/new?title='+encodeURIComponent(b.title)+
      '&body='+encodeURIComponent(b.md)+'&labels='+encodeURIComponent('bounty,悬赏');
    window.open(url,'_blank','noopener');
    show(b.md);
  });
  if(lk)lk.addEventListener('click',()=>{
    const b=get();
    if(!b){show(TR('请填写悬赏问题与赏金'));return;}
    const url='https://github.com/'+REPO+'/issues/new?title='+encodeURIComponent(b.title)+
      '&body='+encodeURIComponent(b.md)+'&labels='+encodeURIComponent('bounty,悬赏');
    copyText(url);show(url);
  });
}

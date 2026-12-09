/* ===== 共享：GitHub 公开 API 读取（带缓存，全站共用） ===== */
const GH_CACHE_MS=5*60*1000;
let _ghPromise=null,_ghAt=0,_ghPer=0;
function fetchIssues(per){
  per=per||40;
  const now=Date.now();
  if(_ghPromise&&now-_ghAt<GH_CACHE_MS&&_ghPer===per)return _ghPromise;
  _ghAt=now;_ghPer=per;
  _ghPromise=fetch('https://api.github.com/repos/'+REPO+'/issues?state=all&per_page='+per+'&sort=created&direction=desc',
    {headers:{Accept:'application/vnd.github+json'}})
    .then(r=>{if(!r.ok)throw new Error('GitHub '+r.status);return r.json()});
  return _ghPromise;
}

async function loadLive(){
  const feed=$('liveFeed'),lead=$('leader');
  if(!feed||!lead)return;
  try{
    const arr=await fetchIssues(40);
    const subs=arr.filter(i=>!i.pull_request);
    if(!subs.length){
      feed.innerHTML='<div class="q-empty">'+esc(TR('暂无投稿记录。成为第一个提交者。'))+'</div>';
    }else{
      feed.innerHTML=subs.slice(0,14).map(i=>{
        const st=statusOf(i);
        const title=String(i.title||'').replace(/^\[投稿[^\]]*\]\s*/,'');
        return '<a class="qi" href="'+esc(i.html_url)+'" target="_blank" rel="noopener"><span class="no">#'+i.number+'</span><span class="ti">'+esc(title)+'</span><span class="by">@'+esc((i.user||{}).login||'')+'</span><span class="st-badge '+st[1]+'">'+st[0]+'</span></a>';
      }).join('');
    }
    const acc={};
    subs.forEach(i=>{
      const lbls=(i.labels||[]).map(l=>l.name||'');
      if(!lbls.some(l=>/已收录|approved|accepted/i.test(l)))return;
      const k=(i.user||{}).login||'?';
      if(!acc[k])acc[k]={n:0,last:''};
      acc[k].n++;
      if((i.created_at||'')>acc[k].last)acc[k].last=i.created_at;
    });
    const rows=Object.keys(acc).sort((a,b)=>acc[b].n-acc[a].n||acc[b].last.localeCompare(acc[a].last));
    lead.innerHTML=rows.length?rows.map((k,i)=>'<div class="qi"><span class="no">'+(i+1)+'</span><span class="ti">@'+esc(k)+'</span><span class="by">'+acc[k].n+' '+esc(LANG==='en'?'accepted':'已收录')+'</span><span class="dt">'+esc(acc[k].last.slice(0,10))+'</span></div>').join('')
      :'<div class="q-empty">'+esc(LANG==='en'?'No accepted submission yet.':'还没有已收录的投稿。')+'</div>';
  }catch(e){
    feed.innerHTML='<div class="q-empty">'+esc(TR('无法读取'))+'（'+esc(ghErrText(e))+'）</div>';
    lead.innerHTML='<div class="q-empty">'+esc(TR('无法读取'))+'</div>';
  }
}

/* 友好的 GitHub API 错误说明（403 = 匿名频率限制，站点本身是好的） */
function ghErrText(e){
  const m=String((e&&e.message)||'');
  if(/403/.test(m))return (LANG==='en'
    ?'GitHub API rate limit reached (anonymous access is capped at 60 requests per hour per IP). The site itself is fine — try again later.'
    :'GitHub API 频率限制（匿名访问每 IP 每小时 60 次）。站点本身正常，稍后再试即可。');
  if(/Failed to fetch|NetworkError|ERR_/.test(m))return (LANG==='en'?'Network unavailable.':'网络不可用。');
  return m;
}

/* 提交表单是否存在的辅助判断 */
function hasSubmitForm(){return !!document.getElementById('f-go')}

/* ---------- 代码提交目录（社区提交会落到这里） ---------- */
const SUBMIT_DIR='submissions';
let SUBMITTED=[];

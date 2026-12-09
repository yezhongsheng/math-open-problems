/* ===== 事件绑定与初始化 ===== */
/* ---- wiring ---- */
try{const l=localStorage.getItem('op-lang');if(l==='en'||l==='zh')LANG=l}catch(e){}
const _langBtn=$('lang');if(_langBtn)_langBtn.addEventListener('click',toggleLang);
const _cp=$('copyPrompt');if(_cp)_cp.addEventListener('click',()=>copyText(AGENT_PROMPT));
const _cb=$('copyBrief');if(_cb)_cb.addEventListener('click',()=>copyText($('briefOut').value));
const _db=$('dlBrief');if(_db)_db.addEventListener('click',()=>dlFile($('briefOut').value,'brief-'+($('briefPick').value||'problem')+'.txt'));
const _bp=$('briefPick');if(_bp)_bp.addEventListener('change',renderAgent);
const _be=$('btnExport');if(_be)_be.addEventListener('click',()=>{exportMarkdown();setTimeout(exportJSON,350);});
const _fs=$('fStatus');if(_fs)_fs.addEventListener('change',e=>{curStatus=e.target.value;render();});
const _fsc=$('fSrc');if(_fsc)_fsc.addEventListener('change',e=>{curSrc=e.target.value;render();});
const _fso=$('fSort');if(_fso)_fso.addEventListener('change',e=>{curSort=e.target.value;render();});
addEventListener('keydown',e=>{
  const tag=((e.target&&e.target.tagName)||'').toLowerCase();
  if(tag==='input'||tag==='textarea'||tag==='select')return;
  if(e.metaKey||e.ctrlKey||e.altKey)return;
  if(e.key==='/'){e.preventDefault();const q=$('q');if(q){q.focus();q.select();}}
  else if(e.key==='l'||e.key==='L')toggleLang();
  else if(e.key==='t'||e.key==='T'){const b=$('theme');if(b)b.click();}
  else if(e.key==='?'){const k=$('kbds');if(k)k.scrollIntoView({behavior:'smooth'});}
});
applyLang();
/* ---- 通用入场动画：所有页面都要观察一次静态的 .reveal 区块 ----
   （渲染函数只会在自己所在的页面里调用 observe()，其他页面的静态区块
     不会自动获得 .in 类，会一直停在 opacity:0） */
try{observe()}catch(e){}
/* ---- 社区扩展初始化 ---- */
try{initBountyForm()}catch(e){}
try{loadCommunity()}catch(e){}
try{renderPointRules()}catch(e){}
try{renderSponsor()}catch(e){}
try{renderFieldProgress()}catch(e){}

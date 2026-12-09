/* ===== 全球权威数据源索引 / authoritative source index =====
   Reads the same shared configuration as build.mjs, so the page and
   api/sources.json can never drift apart. */
function renderSources(){
  const box=$('sourcesList');
  if(!box)return;
  const list=(window.COMMUNITY_DATA&&window.COMMUNITY_DATA.sources)||[];
  box.innerHTML=list.map(s=>{
    const zh=LANG==='zh';
    return '<a class="scard" href="'+esc(s.url)+'" target="_blank" rel="noopener">'
      +'<div class="skey">'+esc(s.key)+'</div>'
      +'<h3>'+esc(zh?s.zh:s.en)+'</h3>'
      +'<p>'+esc(zh?s.zhNote:s.enNote)+'</p>'
      +'<div class="slic">'+esc(s.licence)+'</div></a>';
  }).join('');
  observe();
}

/* ===== 各学科前沿进展渲染 ===== */
function renderFieldProgress(){
  const box=$('fieldProgress');if(!box)return;
  const list=(typeof FIELD_PROGRESS!=='undefined'&&FIELD_PROGRESS)?FIELD_PROGRESS:[];
  if(!list.length){box.innerHTML='<div class="q-empty">'+esc(TR('暂无数据'))+'</div>';return;}
  const enList=(ENX&&ENX.fieldProgress)?ENX.fieldProgress:[];
  box.innerHTML=list.map((f,i)=>{
    const e=enList[i]||{};
    const items=(f.items||[]).map((it,j)=>{
      const ei=(e.items&&e.items[j])||{};
      return '<div class="fpitem">'+
        '<div class="fpt"><b>'+esc(it.t)+'</b>'+
        '<span class="fst">'+esc(ei.st||it.st)+'</span></div>'+
        '<div class="fpd">'+esc(it.d)+'</div>'+
        '<p>'+esc(it.s)+'</p></div>';
    }).join('');
    return '<div class="fpcard reveal"><div class="fpcard-h">'+
      '<span class="fic">'+esc(f.icon||'')+'</span>'+
      '<div><h4>'+esc(LANG==='en'?(e.en||f.en):f.zh)+'</h4>'+
      '<div class="fsub">'+(LANG==='en'?f.zh:f.en)+'</div></div></div>'+
      items+'</div>';
  }).join('');
  observe();
}

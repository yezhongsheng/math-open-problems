/* ===== 布局：页头滚动与主题 ===== */
const header=$('header'), links=$('links'), bar=$('bar'), topBtn=$('totop'), nowfill=$('nowfill'), nowlist=$('nowlist');
const menuBtn=$('menu');
if(menuBtn)menuBtn.addEventListener('click',()=>links.classList.toggle('open'));
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('open')));
function onScroll(){
  const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
  if(bar)bar.style.width=(h?y/h*100:0)+'%';
  header.classList.toggle('scrolled',y>20);
  if(topBtn)topBtn.classList.toggle('on',y>400);
  /* 时间线填充条只在首页存在 */
  if(nowfill&&nowlist){
    const r=nowlist.getBoundingClientRect();
    nowfill.style.height=Math.max(0,Math.min(1,(innerHeight*0.72-r.top)/r.height))*100+'%';
  }
}
addEventListener('scroll',onScroll,{passive:true});onScroll();
if(topBtn)topBtn.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));

const root=document.documentElement;
try{const s=localStorage.getItem('op-theme');if(s)root.dataset.theme=s}catch(e){}
const themeBtn=$('theme');
if(themeBtn)themeBtn.addEventListener('click',()=>{
  const n=root.dataset.theme==='dark'?'light':'dark';
  root.dataset.theme=n;
  try{localStorage.setItem('op-theme',n)}catch(e){}
  if(typeof draw==='function')draw();
});

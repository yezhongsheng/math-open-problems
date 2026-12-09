/* ===== 首屏计数与滚动 ===== */
function countUp(el){const n=+el.dataset.n,dur=1500,t0=performance.now();(function tick(now){const k=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-k,3);el.textContent=Math.round(n*e).toLocaleString('en-US');if(k<1)requestAnimationFrame(tick)})(t0)}
const io2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){countUp(e.target.querySelector('b'));e.target.classList.add('in');io2.unobserve(e.target)}}),{threshold:.4});
document.querySelectorAll('.stat').forEach(s=>io2.observe(s));

/* 首屏统计数字直接由数据集算出，避免手写数字与数据脱节 */
(function(){
  if(typeof PROBLEMS==='undefined'||!PROBLEMS)return;
  const adv=PROBLEMS.filter(p=>p.status==='claimed'||p.status==='indep'||p.status==='solved').length;
  const vals=[PROBLEMS.length,(typeof MILLENNIUM!=='undefined'?MILLENNIUM.length:7),adv,17614];
  document.querySelectorAll('#stats .stat b').forEach((b,i)=>{if(vals[i]!==undefined)b.dataset.n=vals[i];});
})();


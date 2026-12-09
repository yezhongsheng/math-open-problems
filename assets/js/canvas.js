/* ===== ζ 函数轨迹动画 ===== */
const cv=$('cv');
if(cv){
const rootEl=document.documentElement;
const ctx=cv.getContext('2d'),rng=$('rng'),playBtn=$('play');
const ZEROS=[14.1347,21.0220,25.0109,30.4249,32.9351,37.5862,40.9187,43.3271,48.0052,49.7738];
const N=40,D=[];
(function(){let term=1/N,sum=0;for(let i=0;i<=N;i++){if(i>0)term*=4*(N+i-1)*(N-i+1)/((2*i)*(2*i-1));sum+=term;D.push(N*sum)}})();
function zeta(re,im){
  let sr=0,si=0;const dn=D[N];
  for(let k=0;k<N;k++){const kp=k+1,lnk=Math.log(kp),mag=Math.exp(-re*lnk),ph=-im*lnk,c=(D[k]-dn)*(k%2?-1:1);sr+=c*mag*Math.cos(ph);si+=c*mag*Math.sin(ph)}
  const er=-sr/dn,ei=-si/dn,a=Math.pow(2,1-re),b=-im*Math.log(2),dr=1-a*Math.cos(b),di=-a*Math.sin(b),den=dr*dr+di*di;
  return [(er*dr+ei*di)/den,(ei*dr-er*di)/den];
}
const PTS=[];for(let t=0;t<=50.001;t+=0.05){const z=zeta(0.5,t);PTS.push([t,z[0],z[1]])}
let T=0,playing=false,raf=null;
function draw(){
  const dpr=Math.min(devicePixelRatio||1,2),W=cv.clientWidth||760,H=W*0.684;
  cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
  const cs=getComputedStyle(rootEl),g=v=>cs.getPropertyValue(v).trim();
  const bg=g('--bg-2'),gc=g('--line'),ink=g('--ink-3'),acc=g('--accent'),a2=g('--accent-2'),a3=g('--accent-3');
  ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
  const R=Math.min(W,H)/2*0.86,cx=W/2,cy=H/2,S=R/2.2;
  ctx.strokeStyle=gc;ctx.lineWidth=1;
  ctx.beginPath();ctx.arc(cx,cy,R,0,6.2832);ctx.stroke();
  ctx.beginPath();ctx.moveTo(cx-R,cy);ctx.lineTo(cx+R,cy);ctx.moveTo(cx,cy-R);ctx.lineTo(cx,cy+R);ctx.stroke();
  ctx.fillStyle=ink;ctx.font='12px ui-monospace,Menlo,Consolas,monospace';
  ctx.fillText('Re',cx+R-18,cy-8);ctx.fillText('Im',cx+8,cy-R+14);
  ctx.beginPath();for(let i=0;i<PTS.length;i++){const p=PTS[i],x=cx+p[1]*S,y=cy-p[2]*S;i?ctx.lineTo(x,y):ctx.moveTo(x,y)}
  ctx.strokeStyle=a2;ctx.globalAlpha=.28;ctx.lineWidth=1.4;ctx.stroke();ctx.globalAlpha=1;
  ctx.beginPath();let st=false;
  for(let i=0;i<PTS.length&&PTS[i][0]<=T;i++){const p=PTS[i],x=cx+p[1]*S,y=cy-p[2]*S;st?ctx.lineTo(x,y):(ctx.moveTo(x,y),st=true)}
  ctx.strokeStyle=acc;ctx.lineWidth=2.2;ctx.lineJoin='round';ctx.stroke();
  let passed=0;
  ZEROS.forEach(z=>{const on=T>=z;if(on)passed++;ctx.beginPath();ctx.arc(cx,cy,on?5:3,0,6.2832);ctx.fillStyle=on?a3:ink;ctx.globalAlpha=on?1:.45;ctx.fill();ctx.globalAlpha=1});
  const cur=zeta(0.5,T),px=cx+cur[0]*S,py=cy-cur[1]*S;
  ctx.beginPath();ctx.arc(px,py,6,0,6.2832);ctx.fillStyle=acc;ctx.fill();
  ctx.beginPath();ctx.arc(px,py,11,0,6.2832);ctx.strokeStyle=acc;ctx.globalAlpha=.4;ctx.lineWidth=2;ctx.stroke();ctx.globalAlpha=1;
  $('rt').textContent=T.toFixed(2);$('rz').textContent=Math.hypot(cur[0],cur[1]).toFixed(3);$('rn').textContent=passed;
}
function loop(){T+=0.06;if(T>=50){T=50;playing=false;playBtn.textContent='↻ 重播'}rng.value=T;draw();if(playing)raf=requestAnimationFrame(loop)}
playBtn.addEventListener('click',()=>{if(playing){playing=false;cancelAnimationFrame(raf);playBtn.textContent='▶ 播放';return}if(T>=50)T=0;playing=true;playBtn.textContent='❚❚ 暂停';loop()});
rng.addEventListener('input',e=>{T=+e.target.value;if(playing){playing=false;cancelAnimationFrame(raf);playBtn.textContent='▶ 播放'}draw()});
addEventListener('resize',draw);
window.draw=draw;
draw();
}

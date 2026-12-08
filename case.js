/* Shared behaviour for case study pages: custom cursor, magnetic buttons, previous/next links */
{
const CASES=[
 ["probo-rai.html","₹.Ai (Rai)"],
 ["probo-clubs.html","Clubs"],
 ["probo-creators.html","Creator events"],
 ["probo-fantasy.html","Fantasy Arena"],
 ["probo-growth.html","Liquidity consolidation"],
 ["probo-resurrection.html","Resurrection engine"],
 ["probo-push.html","Behaviour-led push"],
 ["vision11-liquidity.html","Liquidity desk"],
 ["vision11-crypto.html","Live crypto charts"],
 ["vision11-screenshot.html","Milestone screenshots"],
 ["yeno-integrity.html","Wash-trading detection"],
 ["openclaw-assistant.html","OpenClaw assistant"],
 ["prediction-markets.html","Prediction markets explained"]
];
const here=location.pathname.split('/').pop()||'index.html';
const i=CASES.findIndex(c=>c[0]===here);
const pn=document.getElementById('pn');
if(pn&&i>-1){
 const p=CASES[(i-1+CASES.length)%CASES.length],n=CASES[(i+1)%CASES.length];
 pn.innerHTML=`<a href="${p[0]}"><small>← Previous</small><b>${p[1]}</b></a><a href="${n[0]}"><small>Next →</small><b>${n[1]}</b></a>`;
}
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const cur=document.getElementById('cur');
if(cur&&matchMedia('(pointer:fine)').matches&&!still){
 let mx=0,my=0,cx=0,cy=0;
 addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY});
 const loop=()=>{cx+=(mx-cx)*.18;cy+=(my-cy)*.18;cur.style.left=cx+'px';cur.style.top=cy+'px';requestAnimationFrame(loop)};loop();
 document.addEventListener('mouseover',e=>{if(e.target.closest('a,button,input,select'))cur.classList.add('on')});
 document.addEventListener('mouseout',e=>{if(e.target.closest('a,button,input,select'))cur.classList.remove('on')});
 document.querySelectorAll('.mag').forEach(el=>{
  el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.3}px)`});
  el.addEventListener('mouseleave',()=>{el.style.transform=''});
 });
}else if(cur){cur.remove()}
}

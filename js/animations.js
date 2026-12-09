// Reveal, staggered text, magnetic hover, particles, scroll progress, skeleton helper
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,touch=matchMedia('(pointer: coarse)').matches;
document.querySelectorAll('[data-split]').forEach(el=>{let i=0;el.innerHTML=el.textContent.trim().split(/\s+/).map(w=>`<span class="w"><span style="--i:${i++}">${w}</span></span>`).join(' ')});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.2});
document.querySelectorAll('.rv,[data-split]').forEach(el=>io.observe(el));
const prog=document.getElementById('prog');
addEventListener('scroll',()=>{const h=document.documentElement;prog.style.transform=`scaleX(${scrollY/Math.max(1,h.scrollHeight-innerHeight)})`},{passive:true});
if(!reduce&&!touch)document.querySelectorAll('.venom,#th,.mag').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.left-r.width/2)*.25}px ${(e.clientY-r.top-r.height/2)*.25}px`});b.addEventListener('mouseleave',()=>b.style.translate='')});
(function(){const c=document.getElementById('bg');if(!c||reduce||innerWidth<700)return;const x=c.getContext('2d');let P=[];const fit=()=>{c.width=innerWidth;c.height=innerHeight};fit();addEventListener('resize',fit);
for(let i=0;i<35;i++)P.push({x:Math.random()*c.width,y:Math.random()*c.height,r:Math.random()*1.4+.4,v:Math.random()*.25+.05});
(function t(){x.clearRect(0,0,c.width,c.height);x.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--mut');x.globalAlpha=.35;P.forEach(p=>{p.y-=p.v;if(p.y<0){p.y=c.height;p.x=Math.random()*c.width}x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()});requestAnimationFrame(t)})()})();

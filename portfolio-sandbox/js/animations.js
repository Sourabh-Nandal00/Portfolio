// Reveal, staggered text, magnetic hover, particles, scroll progress, skeleton helper
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,touch=matchMedia('(pointer: coarse)').matches;
document.querySelectorAll('[data-split]').forEach(el=>{let i=0;el.innerHTML=el.textContent.trim().split(/\s+/).map(w=>`<span class="w"><span style="--i:${i++}">${w}</span></span>`).join(' ')});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.2});
document.querySelectorAll('.rv,[data-split]').forEach(el=>io.observe(el));
const cinematicFocus=document.querySelector('[data-cinematic-focus]');
if(cinematicFocus&&!reduce){
  document.body.classList.add('hero-arrival');
  if(!touch){
    const hero=cinematicFocus.closest('.hero');
    hero.addEventListener('pointermove',e=>{
      const rect=hero.getBoundingClientRect();
      cinematicFocus.style.setProperty('--pointer-x',`${((e.clientX-rect.left)/rect.width-.5)*12}px`);
      cinematicFocus.style.setProperty('--pointer-y',`${((e.clientY-rect.top)/rect.height-.5)*12}px`);
    });
    hero.addEventListener('pointerleave',()=>{cinematicFocus.style.setProperty('--pointer-x','0px');cinematicFocus.style.setProperty('--pointer-y','0px')});
  }
}
const prog=document.getElementById('prog');
addEventListener('scroll',()=>{const h=document.documentElement;prog.style.transform=`scaleX(${Math.min(1,scrollY/Math.max(1,h.scrollHeight-innerHeight))})`},{passive:true});
if(!reduce&&!touch){
  document.addEventListener('pointermove',e=>{
    const b=e.target.closest('.mag');
    if(!b)return;
    const r=b.getBoundingClientRect();
    b.style.translate=`${(e.clientX-r.left-r.width/2)*.14}px ${(e.clientY-r.top-r.height/2)*.14}px`;
  });
  document.addEventListener('pointerout',e=>{
    const b=e.target.closest('.mag');
    if(b&&(!e.relatedTarget||!b.contains(e.relatedTarget)))b.style.translate='';
  });
}
(function(){
  const c=document.getElementById('bg');
  if(!c||reduce)return;
  const x=c.getContext('2d');
  if(!x)return;
  const dpr=Math.min(devicePixelRatio||1,2),P=[];
  let vw=document.documentElement.clientWidth;
  const fit=()=>{vw=document.documentElement.clientWidth;c.width=vw*dpr;c.height=innerHeight*dpr;c.style.width=vw+'px';c.style.height=innerHeight+'px';x.setTransform(dpr,0,0,dpr,0,0)};
  fit();addEventListener('resize',fit);
  const count=vw<700?14:35;
  for(let i=0;i<count;i++)P.push({x:Math.random()*vw,y:Math.random()*innerHeight,r:Math.random()*1.4+.4,v:Math.random()*.25+.05});
  let frame=0,color=getComputedStyle(document.documentElement).getPropertyValue('--mut').trim();
  (function t(){
    x.clearRect(0,0,vw,innerHeight);
    if(frame++%12===0){
      const sections=[...document.querySelectorAll('main section[data-world]')],mid=innerHeight*.55;
      const active=sections.find(s=>{const r=s.getBoundingClientRect();return r.top<=mid&&r.bottom>=mid});
      if(active)color=getComputedStyle(active).getPropertyValue('--world-accent').trim()||color;
    }
    x.fillStyle=color;x.globalAlpha=.38;
    P.forEach(p=>{p.y-=p.v;if(p.y<0){p.y=innerHeight;p.x=Math.random()*vw}x.beginPath();x.arc(p.x,p.y,p.r,0,Math.PI*2);x.fill()});
    x.globalAlpha=1;requestAnimationFrame(t)
  })()
})();

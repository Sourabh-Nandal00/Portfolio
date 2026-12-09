const PROJECTS=[
{id:'cg',t:'CampusGuide',d:'A smart campus rover concept designed to guide visitors along predefined routes, provide campus information and identify blocked paths or inaccessible entrances.',tech:['ESP32','Robotics','Sensors','GPS'],f:['Guides visitors along predefined routes','Provides campus information','Identifies blocked paths and inaccessible entrances'],s:'Smart Campus Tour and Inspection Rover'},
{id:'ne',t:'Netra',d:'A web development project built with HTML, CSS and JavaScript.',tech:['HTML','CSS','JavaScript'],f:['Feature list to be added'],gh:'https://github.com/Sourabh-Nandal00/Netra',s:'Web development project'},
{id:'cn',t:'CORS NAV',d:'A CORS-based smart mobility and navigation project.',tech:['GNSS','CORS','RINEX','Web development'],f:['Feature list to be added'],s:'Smart mobility and navigation'}];
const $=(s,r=document)=>r.querySelector(s),root=document.documentElement;
root.dataset.theme=localStorage.getItem('theme')||'dark';
$('#th').onclick=()=>{const t=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=t;localStorage.setItem('theme',t)};
$('#burger').onclick=e=>{const o=$('.links').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o)};
document.querySelectorAll('.links a,.logo').forEach(a=>{if(a.getAttribute('href')===(location.pathname.split('/').pop()||'index.html'))a.setAttribute('aria-current','page')});
document.addEventListener('click',e=>{const a=e.target.closest('a[href$=".html"]');if(!a||a.target||e.metaKey||e.ctrlKey)return;e.preventDefault();document.body.classList.add('leaving');setTimeout(()=>location.href=a.href,250)});
addEventListener('pageshow',()=>document.body.classList.remove('leaving'));
// Projects: skeleton cards swapped for real cards once data is rendered
const grid=$('#projects');
if(grid){const n=+grid.dataset.n||3;grid.innerHTML='<div class="sk"></div>'.repeat(n);
requestAnimationFrame(()=>{grid.innerHTML=PROJECTS.slice(0,n).map(p=>`<button class="card" data-id="${p.id}"><span class="mono">${p.s}</span><h3>${p.t}</h3><span class="chips">${p.tech.map(x=>`<span class="chip">${x}</span>`).join('')}</span></button>`).join('')});
const dlg=$('#modal');grid.onclick=e=>{const c=e.target.closest('.card');if(!c)return;const p=PROJECTS.find(x=>x.id===c.dataset.id);
dlg.innerHTML=`<h2>${p.t}</h2><p>${p.d}</p><p class="mono">Technologies</p><div class="chips">${p.tech.map(x=>`<span class="chip">${x}</span>`).join('')}</div><p class="mono" style="margin-top:1rem">Features</p><ul>${p.f.map(x=>`<li>${x}</li>`).join('')}</ul><div class="btns">${p.gh?`<a class="venom" href="${p.gh}" target="_blank" rel="noopener">View on GitHub</a>`:''}<button class="venom" id="x">Close</button></div>`;
dlg.showModal();$('#x',dlg).onclick=()=>close()};
const close=()=>{dlg.style.opacity=0;dlg.style.transform='translateY(30px) scale(.97)';setTimeout(()=>{dlg.close();dlg.removeAttribute('style')},300)};
dlg.addEventListener('cancel',e=>{e.preventDefault();close()});dlg.addEventListener('click',e=>{if(e.target===dlg)close()})}
// Share bloom
const b=$('.bloom');if(b){$('.tg',b).onclick=async()=>{if(navigator.share){try{await navigator.share({title:document.title,url:location.href});return}catch(e){}}b.classList.toggle('open')};
$('[data-c]',b).onclick=async e=>{try{await navigator.clipboard.writeText(location.href);e.target.textContent='Copied'}catch(x){e.target.textContent='Copy failed'}};
$('[data-x]',b).href='https://twitter.com/intent/tweet?url='+encodeURIComponent(location.href);$('[data-w]',b).href='https://wa.me/?text='+encodeURIComponent(location.href)}
// Walkthrough
const S=[...document.querySelectorAll('main section')],tip=$('#tip');let k=0;
const show=()=>{S.forEach((s,i)=>s.classList.toggle('act',i===k));S[k].scrollIntoView({behavior:'smooth',block:'center'});$('#tt').textContent=`Section ${k+1} of ${S.length}: ${S[k].dataset.title||S[k].querySelector('h1,h2')?.textContent.slice(0,40)}`};
const end=()=>{document.body.classList.remove('walk');tip.classList.remove('on');S.forEach(s=>s.classList.remove('act'))};
$('#tour').onclick=()=>{k=0;document.body.classList.add('walk');tip.classList.add('on');show()};
$('#nx').onclick=()=>{k=Math.min(S.length-1,k+1);show()};$('#pv').onclick=()=>{k=Math.max(0,k-1);show()};$('#cl').onclick=end;
// Contact form: opens a prepared email, does not send anything
const f=$('#cf');if(f)f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);location.href=`mailto:sourabhnandal4163@gmail.com?subject=${encodeURIComponent('Portfolio message from '+d.get('name'))}&body=${encodeURIComponent(d.get('message')+'\n\nReply to: '+d.get('email'))}`;$('#fs').textContent='Your email app should open with a draft. Nothing has been sent yet.'};

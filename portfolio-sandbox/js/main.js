const PROJECTS=[
{id:'cg',t:'CampusGuide',d:'A smart campus rover concept designed to guide visitors along predefined routes, provide campus information and identify blocked paths or inaccessible entrances.',tech:['ESP32','Robotics','Sensors','GPS'],f:['Guides visitors along predefined routes','Provides campus information','Identifies blocked paths and inaccessible entrances'],s:'Smart Campus Tour and Inspection Rover'},
{id:'ne',t:'Netra',d:'A web development project built with HTML, CSS and JavaScript.',tech:['HTML','CSS','JavaScript'],f:['Feature list to be added'],gh:'https://github.com/Sourabh-Nandal00/Netra',s:'Web development project'},
{id:'cn',t:'CORS NAV',d:'A CORS-based smart mobility and navigation project.',tech:['GNSS','CORS','RINEX','Web development'],f:['Feature list to be added'],s:'Smart mobility and navigation'}];
const $=(s,r=document)=>r.querySelector(s),root=document.documentElement;
root.dataset.theme=localStorage.getItem('theme')||'dark';
const themeButton=$('#th');
themeButton.setAttribute('aria-pressed',String(root.dataset.theme==='light'));
themeButton.onclick=()=>{const t=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=t;localStorage.setItem('theme',t);themeButton.setAttribute('aria-pressed',String(t==='light'))};
$('#burger').onclick=e=>{const o=$('.links').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o)};
document.querySelectorAll('.links a,.logo').forEach(a=>{if(a.getAttribute('href')===(location.pathname.split('/').pop()||'index.html'))a.setAttribute('aria-current','page')});
document.addEventListener('click',e=>{const a=e.target.closest('a[href$=".html"]');if(!a||a.target||e.metaKey||e.ctrlKey)return;e.preventDefault();document.body.classList.add('leaving');setTimeout(()=>location.href=a.href,250)});
addEventListener('pageshow',()=>document.body.classList.remove('leaving'));
const aboutLoading=$('[data-about-loading]');
if(aboutLoading)setTimeout(()=>{aboutLoading.querySelector('.about-skeleton').hidden=true;aboutLoading.querySelector('.about-copy').hidden=false;aboutLoading.setAttribute('aria-busy','false')},850);
// Projects: keep the shimmer visible long enough to read as a loading state.
const grid=$('#projects');
if(grid){const n=+grid.dataset.n||3;grid.setAttribute('aria-busy','true');grid.innerHTML='<div class="sk" aria-hidden="true"><i></i><i></i><i></i></div>'.repeat(n);
const renderProjects=()=>{if(!grid.hasAttribute('aria-busy'))return;grid.innerHTML=PROJECTS.slice(0,n).map(p=>`<button class="card mag" data-id="${p.id}"><span class="mono">${p.s}</span><h3>${p.t}</h3><span class="chips">${p.tech.map(x=>`<span class="chip">${x}</span>`).join('')}</span></button>`).join('');grid.removeAttribute('aria-busy')};
setTimeout(renderProjects,600);
const dlg=$('#modal');grid.onclick=e=>{const c=e.target.closest('.card');if(!c)return;const p=PROJECTS.find(x=>x.id===c.dataset.id);
dlg.innerHTML=`<h2>${p.t}</h2><p>${p.d}</p><p class="mono">Technologies</p><div class="chips">${p.tech.map(x=>`<span class="chip">${x}</span>`).join('')}</div><p class="mono" style="margin-top:1rem">Features</p><ul>${p.f.map(x=>`<li>${x}</li>`).join('')}</ul><div class="btns">${p.gh?`<a class="venom" href="${p.gh}" target="_blank" rel="noopener">View on GitHub</a>`:''}<button class="venom" id="x">Close</button></div>`;
dlg.showModal();$('#x',dlg).onclick=()=>close()};
const close=()=>{dlg.style.opacity=0;dlg.style.transform='translateY(30px) scale(.97)';setTimeout(()=>{dlg.close();dlg.removeAttribute('style')},300)};
dlg.addEventListener('cancel',e=>{e.preventDefault();close()});dlg.addEventListener('click',e=>{if(e.target===dlg)close()})}
// Share bloom
const b=$('.bloom');if(b){const shareToggle=$('.tg',b),nativeShare=$('[data-native]',b);nativeShare.hidden=!navigator.share;shareToggle.onclick=()=>{const open=b.classList.toggle('open');shareToggle.setAttribute('aria-expanded',String(open))};
$('[data-c]',b).onclick=async e=>{try{await navigator.clipboard.writeText(location.href);e.currentTarget.textContent='Link copied'}catch(x){e.currentTarget.textContent='Copy failed'}};
nativeShare.onclick=async()=>{try{await navigator.share({title:document.title,url:location.href})}catch(e){if(e.name!=='AbortError')throw e}};
$('[data-x]',b).href='https://twitter.com/intent/tweet?url='+encodeURIComponent(location.href);$('[data-w]',b).href='https://wa.me/?text='+encodeURIComponent(location.href)}
// Walkthrough
const sections=[...document.querySelectorAll('main section')],tip=$('#tip'),projectPage=location.pathname.split('/').pop()==='projects.html';let tourItems=sections,k=0,tourActive=false;
const show=()=>{if(!tourActive)return;if(projectPage){tourItems=[...document.querySelectorAll('#projects .card')];if(!tourItems.length){$('#pv').disabled=true;$('#nx').disabled=true;setTimeout(show,100);return}}
$('#nx').disabled=false;
tourItems.forEach((item,i)=>item.classList.toggle('act',i===k));
if(projectPage)sections.forEach(section=>section.classList.toggle('act',section.dataset.title==='Project list'));
const current=tourItems[k];if(!current)return;current.scrollIntoView({behavior:'smooth',block:'center'});
const title=projectPage?current.querySelector('h3')?.textContent:current.dataset.title||current.querySelector('h1,h2')?.textContent.slice(0,40);
$('#tt').textContent=projectPage?`Project ${k+1} of ${tourItems.length}: ${title}`:`Section ${k+1} of ${tourItems.length}: ${title}`;
$('#pv').disabled=k===0;$('#nx').textContent=k===tourItems.length-1?'Finish':'Next'};
const end=()=>{tourActive=false;document.body.classList.remove('walk','projects-walk');tip.classList.remove('on');[...sections,...document.querySelectorAll('#projects .card')].forEach(item=>item.classList.remove('act'));$('#nx').disabled=false;$('#nx').textContent='Next'};
$('#tour').onclick=()=>{tourActive=true;k=0;document.body.classList.add('walk');if(projectPage)document.body.classList.add('projects-walk');tip.classList.add('on');show()};
$('#nx').onclick=()=>{if(k>=tourItems.length-1){end();return}k++;show()};$('#pv').onclick=()=>{k=Math.max(0,k-1);show()};$('#cl').onclick=end;
document.querySelectorAll('.acc').forEach(acc=>acc.addEventListener('click',e=>{const panel=e.target.closest('button');if(!panel)return;acc.querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(button===panel)))}));
// Contact form: opens a prepared email, does not send anything
const f=$('#cf');if(f)f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);location.href=`mailto:sourabhnandal4163@gmail.com?subject=${encodeURIComponent('Portfolio message from '+d.get('name'))}&body=${encodeURIComponent(d.get('message')+'\n\nReply to: '+d.get('email'))}`;$('#fs').textContent='Your email app should open with a draft. Nothing has been sent yet.'};

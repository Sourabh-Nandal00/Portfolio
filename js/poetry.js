// EDIT HERE: add poems as { title, text }. Leave text empty to show the placeholder.
const POEMS=[
{title:'Poem Title 1',text:''},{title:'Poem Title 2',text:''},{title:'Poem Title 3',text:''},{title:'Poem Title 4',text:''}];
const book=document.getElementById('book');
if(book){const ph='[Placeholder - replace this text in js/poetry.js]';let html='';const pages=POEMS.map((p,i)=>`<h3>${p.title}</h3><div>${(p.text||ph).replace(/\n/g,'<br>')}</div><small>${i+1}</small>`);
if(pages.length%2)pages.push('<small></small>');
const n=pages.length/2+1;html+=`<div class="leaf" style="z-index:${n+1}"><div class="pg cover"><h3>WORDS BETWEEN<br>THE LINES</h3><p class="mono">Sourabh Nandal</p></div><div class="pg b"><h3>Contents</h3>${POEMS.map((p,i)=>`<div>${i+1}. ${p.title}</div>`).join('')}</div></div>`;
for(let k=0;k<pages.length;k+=2)html+=`<div class="leaf" style="z-index:${n-k/2}"><div class="pg">${pages[k]}</div><div class="pg b">${pages[k+1]}</div></div>`;
book.innerHTML=html;const L=[...book.children];let f=0;
const go=d=>{const nf=f+d;if(nf<0||nf>L.length)return;if(d>0)L[f].classList.add('f');else L[nf].classList.remove('f');
if(d>0)L[f].style.zIndex=L.length+f;else setTimeout(()=>L[nf].style.zIndex=L.length-nf,500);f=nf;book.classList.toggle('open',f>0);book.classList.toggle('end',f===L.length)};
document.getElementById('next').onclick=()=>go(1);document.getElementById('prev').onclick=()=>go(-1);
addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)})}

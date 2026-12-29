(() => {
const C=window.SITE_CONTENT,$=id=>document.getElementById(id);
const el=(tag,props={},...kids)=>{const n=Object.assign(document.createElement(tag),props);n.append(...kids);return n};

/* Highlight the current section in the menu */
const links=[...document.querySelectorAll('#nav a')];
const mark=()=>{let id='home';document.querySelectorAll('main section[id]').forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.4)id=s.id});
  if(innerHeight+scrollY>=document.body.scrollHeight-5)id='contact';
  links.forEach(a=>a.classList.toggle('current',a.hash==='#'+id))};
addEventListener('scroll',mark,{passive:true});mark();

const show=(title,src)=>{$('viewerTitle').textContent=title;$('viewerFrame').src=src;$('viewerNew').href=src;$('viewer').showModal()};
const btn=(textContent,onclick,c='secondary')=>el('button',{className:'btn '+c,textContent,onclick});
const thumb=(text,n)=>el('div',{className:'thumb t'+n%3,textContent:text,ariaHidden:'true'});
const detail=el('dialog',{id:'detail'});document.body.append(detail);
const explore=p=>/^https?:/.test(p.path)?window.open(p.path,'_blank','noopener'):show(p.title,p.path);
const project=(p,n)=>el('article',{className:'card'},thumb(p.title.split(' ').map(w=>w[0]).join(''),n),el('small',{textContent:p.type+' | '+(p.status||'Upcoming')}),el('h3',{textContent:p.title}),el('p',{textContent:p.text||''}),el('small',{textContent:p.tech||''}),el('br'),...(p.path?[btn('Explore',()=>explore(p),'primary')]:[]),btn('Details',()=>{detail.replaceChildren(el('h2',{textContent:p.title}),el('p',{textContent:p.details||p.text||''}),el('p',{textContent:'Category: '+p.type}),el('p',{textContent:'Built with: '+(p.tech||'Not listed')}),el('p',{textContent:'Status: '+(p.status||'Upcoming')}),btn('Close',()=>detail.close()));detail.showModal()}));
const ext=r=>r.file.split('.').pop().toUpperCase();
const resource=(r,n)=>el('article',{className:'card'},r.cover?el('img',{src:r.cover,alt:'',loading:'lazy'}):thumb(ext(r),n),el('small',{textContent:[r.type,ext(r),r.size].filter(Boolean).join(' | ')}),el('h3',{textContent:r.title}),el('p',{textContent:r.text||''}),...(ext(r)==='PDF'?[btn('View',()=>show(r.title,'viewer.html?f='+encodeURIComponent(r.file)),'primary')]:[]),el('a',{className:'btn secondary',href:r.file,download:'',textContent:'Download'}));
function library(items,cats,key,make){let cat='';const q=$(key+'Search'),ft=$(key+'Type');
const draw=()=>{const s=items.filter(x=>(!cat||x.type===cat)&&(!ft||!ft.value||ext(x)===ft.value)&&JSON.stringify(x).toLowerCase().includes(q.value.trim().toLowerCase()));$(key+'List').replaceChildren(...(s.length?s.map(make):[el('p',{textContent:'Nothing here yet. Try another category or search.'})]))};
['',...new Set([...cats,...items.map(x=>x.type)])].forEach(c=>{const b=el('button',{textContent:c||'All',className:c?'':'on',onclick:()=>{cat=c;[...$(key+'Filter').children].forEach(x=>x.classList.toggle('on',x===b));draw()}});$(key+'Filter').append(b)});
if(ft){[...new Set(items.map(ext))].forEach(v=>ft.add(new Option(v)));ft.onchange=draw}q.oninput=draw;draw()}
library(C.projects,C.projectCategories,'proj',project);library(C.resources,C.resourceCategories,'res',resource);
$('featured').append(...C.projects.slice(0,3).map(project));
$('viewToggle').onclick=e=>{e.target.textContent=$('projList').classList.toggle('list')?'Grid view':'List view'};
$('viewerClose').onclick=()=>$('viewer').close();
$('viewer').addEventListener('close',()=>$('viewerFrame').src='about:blank');
})();

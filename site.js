(() => {
const C=window.SITE_CONTENT,$=id=>document.getElementById(id);
const el=(tag,props={},...kids)=>{const n=Object.assign(document.createElement(tag),props);n.append(...kids);return n};

/* Highlight the current section in the menu */
const links=[...document.querySelectorAll('#nav a')];
const mark=()=>{let id='home';document.querySelectorAll('main section[id]').forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.4)id=s.id});
  if(innerHeight+scrollY>=document.body.scrollHeight-5)id='contact';
  links.forEach(a=>a.classList.toggle('current',a.hash==='#'+id))};
addEventListener('scroll',mark,{passive:true});mark();

/* About slider: swipe, arrows or dots */
const slides=$('slides');let i=0;
C.about.forEach((s,n)=>{slides.append(el('article',{},el('h3',{textContent:s.title}),el('p',{textContent:s.text})));
  $('dots').append(el('button',{ariaLabel:s.title,onclick:()=>go(n)}))});
const go=n=>slides.scrollTo({left:((n+C.about.length)%C.about.length)*slides.clientWidth,behavior:'smooth'});
const dots=()=>{i=Math.round(slides.scrollLeft/slides.clientWidth)||0;[...$('dots').children].forEach((d,n)=>d.classList.toggle('on',n===i))};
slides.addEventListener('scroll',dots,{passive:true});dots();
$('prev').onclick=()=>go(i-1);$('next').onclick=()=>go(i+1);
fetch(C.cv,{method:'HEAD'}).then(r=>{if(r.ok&&(r.headers.get('content-type')||'').includes('pdf'))
  $('cvActions').append(el('a',{className:'btn primary',href:C.cv,target:'_blank',textContent:'View my CV'}),el('a',{className:'btn secondary',href:C.cv,download:'',textContent:'Download CV'}))});

/* Filterable card lists */
function cards(items,list,filter,make,empty){
  const draw=type=>{const shown=items.filter(x=>!type||x.type===type);
    $(list).replaceChildren(...(shown.length?shown.map((x,n)=>{const c=make(x);c.style.animationDelay=n*70+'ms';return c}):[el('p',{textContent:empty})]))};
  const types=[...new Set(items.map(x=>x.type))];
  if(types.length)['',...types].forEach(t=>$(filter).append(el('button',{textContent:t||'All',onclick:e=>{[...$(filter).children].forEach(b=>b.classList.remove('on'));e.target.classList.add('on');draw(t)}})));
  draw('');
}
cards(C.resources,'resList','resFilter',r=>el('a',{className:'card',href:r.file,download:''},el('small',{textContent:r.type}),el('h3',{textContent:r.title}),el('p',{textContent:r.text||''}),el('b',{textContent:'Download'})),'Resources are being added.');
cards(C.projects,'projList','projFilter',p=>el('button',{className:'card',onclick:()=>{$('viewerTitle').textContent=p.title;$('viewerFrame').src=p.path;$('viewerNew').href=p.path;$('viewer').showModal();$('viewerFrame').onload=()=>$('viewerFrame').focus()}},el('small',{textContent:p.type}),el('h3',{textContent:p.title}),el('p',{textContent:p.text||''}),el('b',{textContent:'Open'})),'Projects are being added.');
$('viewToggle').onclick=e=>{e.target.textContent=$('projList').classList.toggle('list')?'Grid view':'List view'};
$('viewerClose').onclick=()=>$('viewer').close();
$('viewer').addEventListener('close',()=>$('viewerFrame').src='about:blank');
})();

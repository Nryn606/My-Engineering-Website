(() => {
  const C=window.SITE_CONTENT||{},$=id=>document.getElementById(id);
  const el=(tag,props={},...kids)=>{const n=document.createElement(tag);Object.assign(n,props);n.append(...kids);return n};
  const Q=(window.SITE_CONFIG||{}).quote;
if(Q){const ql=$('quoteLabel'),qt=$('quoteText'),qc=$('quoteCite');if(ql&&Q.label)ql.textContent=Q.label;if(qt&&Q.text)qt.textContent=Q.text;if(qc&&Q.cite)qc.textContent='— '+Q.cite}
const links=[...document.querySelectorAll('#nav a')];
  const mark=()=>{
    let id='home';
    document.querySelectorAll('main section[id]').forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.42)id=s.id});
    if(innerHeight+scrollY>=document.body.scrollHeight-5)id='contact';
    links.forEach(a=>a.classList.toggle('current',a.hash==='#'+id));
  };
  addEventListener('scroll',mark,{passive:true});addEventListener('resize',mark);mark();
  const show=(title,src)=>{
    $('viewerTitle').textContent=title;$('viewerFrame').src=src;$('viewerNew').href=src;
    if(typeof $('viewer').showModal==='function')$('viewer').showModal();else window.open(src,'_blank','noopener');
  };
  const btn=(textContent,onclick,c='secondary')=>el('button',{className:'btn '+c,type:'button',textContent,onclick});
  const thumb=(text,n)=>el('div',{className:'thumb t'+n%3,textContent:text,ariaHidden:'true'});
  const detail=el('dialog',{id:'detail'});document.body.append(detail);
  const explore=p=>/^https?:\/\//i.test(p.path)?window.open(p.path,'_blank','noopener'):show(p.title,p.path);
  const project=(p,n)=>{
    const card=el('article',{className:'card'});
    card.append(thumb((p.title||'Project').split(/\s+/).map(w=>w[0]).join('').slice(0,4),n),
      el('small',{textContent:(p.type||'Project')+'  /  '+(p.status||'In progress')}),
      el('h3',{textContent:p.title||'Untitled project'}),
      el('p',{textContent:p.text||''}),
      el('small',{textContent:p.tech||''}));
    if(p.path)card.append(btn('Explore project ↗',()=>explore(p),'primary'));
    card.append(btn('Project details',()=>{
      detail.replaceChildren(el('p',{className:'overline',textContent:'PROJECT DETAILS'}),
        el('h2',{textContent:p.title||'Project'}),
        el('p',{textContent:p.details||p.text||'No additional description provided.'}),
        el('p',{textContent:'Category: '+(p.type||'Not specified')}),
        el('p',{textContent:'Technology: '+(p.tech||'Not specified')}),
        el('p',{textContent:'Status: '+(p.status||'Not specified')}),
        btn('Close',()=>detail.close()));
      detail.showModal();
    }));
    return card;
  };
  const ext=r=>(String(r.file||'').split('.').pop()||'FILE').toUpperCase();
  const resource=(r,n)=>{
    const card=el('article',{className:'card'});
    card.append(r.cover?el('img',{src:r.cover,alt:r.title||'Resource cover',loading:'lazy'}):thumb(ext(r),n),
      el('small',{textContent:[r.type,ext(r),r.size].filter(Boolean).join('  /  ')}),
      el('h3',{textContent:r.title||'Untitled resource'}),el('p',{textContent:r.text||''}));
    if(ext(r)==='PDF')card.append(btn('Preview PDF ↗',()=>show(r.title||'PDF preview','viewer.html?f='+encodeURIComponent(r.file)),'primary'));
    card.append(el('a',{className:'btn secondary',href:r.file,download:'',textContent:'Download file ↓'}));
    return card;
  };
  function library(items,cats,key,make){
    const list=$(key+'List'),q=$(key+'Search'),ft=$(key+'Type'),filter=$(key+'Filter');
    if(!list||!q||!filter)return;
    let cat='';
    const draw=()=>{
      const query=q.value.trim().toLowerCase();
      const found=items.filter(x=>(!cat||x.type===cat)&&(!ft||!ft.value||ext(x)===ft.value)&&JSON.stringify(x).toLowerCase().includes(query));
      list.replaceChildren(...(found.length?found.map(make):[el('p',{className:'empty-state',textContent:'Nothing found. Try another search or category.'})]));
    };
    const categories=[...new Set([...(cats||[]),...items.map(x=>x.type).filter(Boolean)])];
    ['',...categories].forEach(c=>{
      const b=el('button',{type:'button',textContent:c||'All',className:c?'':'on',onclick:()=>{
        cat=c;[...filter.children].forEach(x=>x.classList.toggle('on',x===b));draw();
      }});
      filter.append(b);
    });
    if(ft){[...new Set(items.map(ext))].forEach(v=>ft.add(new Option(v)));ft.addEventListener('change',draw);}
    q.addEventListener('input',draw);draw();
  }
  library(C.projects||[],C.projectCategories||[],'proj',project);
  library(C.resources||[],C.resourceCategories||[],'res',resource);
  const featured=$('featured');if(featured)featured.append(...(C.projects||[]).slice(0,3).map(project));
  const viewToggle=$('viewToggle');if(viewToggle)viewToggle.onclick=()=>{
    const list=$('projList').classList.toggle('list');viewToggle.textContent=list?'▦ Grid view':'☷ List view';
  };
  $('viewerClose').onclick=()=>$('viewer').close();
  $('viewer').addEventListener('close',()=>$('viewerFrame').src='about:blank');
  const observer=('IntersectionObserver' in window)?new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in-view');observer.unobserve(entry.target)}});
  },{threshold:.12}):null;
  if(observer)document.querySelectorAll('.section-heading,.expertise-card,.section-rail,.gis-heading,.contact-content').forEach(node=>{
    node.classList.add('reveal');observer.observe(node);
  });
})();
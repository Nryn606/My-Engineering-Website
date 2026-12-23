(() => {
const cfg=window.SITE_CONFIG||{};
const $=id=>document.getElementById(id);
const safe=(v)=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
document.title=`${cfg.name||'Your Name'} | Engineering & GIS`;
$('brandName').textContent=cfg.name||'Your Name';$('contactName').textContent=cfg.name||'Your Name';$('footerName').textContent=cfg.name||'Your Name';
$('tagline').textContent=cfg.tagline||'';$('location').textContent=cfg.location||'Nepal';$('contactLocation').textContent=cfg.location||'Nepal';$('aboutText').textContent=cfg.about||'';
$('brandName').previousElementSibling.textContent=cfg.initials||'YN';
$('emailLink').href=`mailto:${cfg.email||'your.email@example.com'}`;$('year').textContent=new Date().getFullYear();
const socials=[];if(cfg.linkedin)socials.push(`<a href="${safe(cfg.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>`);if(cfg.github)socials.push(`<a href="${safe(cfg.github)}" target="_blank" rel="noopener">GitHub ↗</a>`);$('socialLinks').innerHTML=socials.join('');
$('menuToggle').addEventListener('click',()=>$('nav').classList.toggle('open'));document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>$('nav').classList.remove('open')));
if(!window.L){$('projectList').innerHTML='<p class="loading">Map library could not load. Check your internet connection.</p>';return;}
const map=L.map('map',{preferCanvas:true,scrollWheelZoom:true}).setView([28.3,84.1],6);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
const projectLayer=L.geoJSON(null,{style:f=>({color:colorFor(f.properties.category),weight:1,fillColor:colorFor(f.properties.category),fillOpacity:.25}),onEachFeature:(f,l)=>l.on('click',()=>showProject(f.properties))});
let all=[],filtered=[],districtLayer,provinceLayer,protectedLayer;
function colorFor(c){return ({operation:'#159a78',construction:'#e49b35',survey:'#3978b8',construction_application:'#b477d0',survey_application:'#7294bd',cancel:'#d65b5b',goun_study:'#8b9aa5',goun_studied:'#c0a04d'})[String(c||'').toLowerCase()]||'#328b9b'}
function fmt(v){return v===null||v===undefined||v===''?'Not provided':v}
function showProject(p){
const html=`<div class="popup-title">${safe(p.name)}</div><div class="popup-row"><b>Capacity:</b> ${safe(fmt(p.capacity))} MW<br><b>River:</b> ${safe(fmt(p.river))}<br><b>Status:</b> ${safe(fmt(p.category))}<br><b>Promoter:</b> ${safe(fmt(p.promoter))}<br><b>Licence:</b> ${safe(fmt(p.licenseNo))}<br><b>Issue date:</b> ${safe(fmt(p.issueDate))}</div><div class="popup-note">Mapped rectangle is a source-coordinate extent, not a surveyed boundary.</div>`;
L.popup().setLatLng([(Number(p.lat1)+Number(p.lat2))/2,(Number(p.lon1)+Number(p.lon2))/2]).setContent(html).openOn(map);
}
function statusLabel(v){return ({operation:'Operational',construction:'Under construction',survey:'Survey licence',construction_application:'Construction application',survey_application:'Survey application',cancel:'Cancelled',goun_study:'Government under study',goun_studied:'Government studied'})[v]||v||'Unspecified'}
function renderList(){
const q=$('search').value.trim().toLowerCase(),st=$('statusFilter').value,min=Number($('capacityFilter').value);
filtered=all.filter(p=>(!st||p.category===st)&&Number(p.capacity||0)>=min&&(!q||[p.name,p.river,p.promoter,p.licenseNo].some(v=>String(v||'').toLowerCase().includes(q))));
$('resultCount').textContent=filtered.length.toLocaleString()+' found';
projectLayer.clearLayers();projectLayer.addData({type:'FeatureCollection',features:filtered.map(p=>p.feature)});
const show=filtered.slice(0,180);
$('projectList').innerHTML=show.map((p,i)=>`<div class="project-item" data-index="${i}"><strong>${safe(p.name||'Unnamed project')}</strong><small>${safe(statusLabel(p.category))} · ${safe(fmt(p.capacity))} MW · ${safe(fmt(p.river))}</small></div>`).join('')+(filtered.length>180?`<div class="loading">Showing first 180 of ${filtered.length.toLocaleString()} matches. Narrow your search to see more.</div>`:'')||'<div class="loading">No matching projects.</div>';
$('projectList').querySelectorAll('.project-item').forEach(el=>el.addEventListener('click',()=>{const p=show[Number(el.dataset.index)];showProject(p);const b=p.feature.geometry.coordinates[0];map.fitBounds(L.latLngBounds(b.map(c=>[c[1],c[0]])),{maxZoom:12});}));
}
fetch('data/projects.geojson').then(r=>{if(!r.ok)throw Error('GIS data missing');return r.json()}).then(data=>{
all=data.features.map(f=>({...f.properties,feature:f}));$('projectCount').textContent=all.length.toLocaleString();
const statuses=[...new Set(all.map(p=>p.category).filter(Boolean))].sort();statuses.forEach(s=>{const o=document.createElement('option');o.value=s;o.textContent=statusLabel(s);$('statusFilter').appendChild(o)});
const max=Math.max(1000,...all.map(p=>Number(p.capacity)||0));$('capacityFilter').max=Math.ceil(max/50)*50;
renderList();projectLayer.addTo(map);
}).catch(err=>{$('projectList').innerHTML='<div class="loading">Could not load projects.geojson. Ensure the data folder is deployed with the website.</div>';console.error(err)});
['search','statusFilter','capacityFilter'].forEach(id=>$(id).addEventListener(id==='search'?'input':'change',()=>{$('capacityValue').textContent=$('capacityFilter').value+' MW';renderList()}));
$('resetMap').addEventListener('click',()=>{$('search').value='';$('statusFilter').value='';$('capacityFilter').value=0;$('capacityValue').textContent='0 MW';renderList();map.setView([28.3,84.1],6)});
$('fitNepal').addEventListener('click',()=>map.fitBounds([[26.3,80.0],[30.5,88.3]]));
async function toggleLayer(id,file,style){const box=$(id);if(!box.checked){if(window[id])map.removeLayer(window[id]);return;}try{const d=await fetch('data/'+file).then(r=>r.json());window[id]=L.geoJSON(d,{style}).addTo(map);}catch(e){box.checked=false;alert('Could not load '+file);}}
$('districtsToggle').addEventListener('change',()=>toggleLayer('districtsToggle','districts.geojson',{color:'#657b8b',weight:1,fillOpacity:0}));
$('provincesToggle').addEventListener('change',()=>toggleLayer('provincesToggle','provinces.geojson',{color:'#c18a42',weight:2,fillOpacity:0}));
$('protectedToggle').addEventListener('change',()=>toggleLayer('protectedToggle','protected-areas.geojson',{color:'#22875e',weight:1,fillColor:'#48b77f',fillOpacity:.18}));
})();

(() => {
const cfg=window.SITE_CONFIG||{};
const $=id=>document.getElementById(id);
const safe=(v)=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
document.title=`${cfg.name||'Your Name'} | Engineering & GIS`;
$('brandName').textContent=cfg.name||'Your Name';$('contactName').textContent=cfg.name||'Your Name';$('footerName').textContent=cfg.name||'Your Name';
$('tagline') && ($('tagline').textContent=cfg.tagline||'');
$('location').textContent=cfg.location||'Nepal';$('contactLocation').textContent=cfg.location||'Nepal';
const availability=document.getElementById('availability');if(availability)availability.textContent=cfg.availability||'Open to collaboration';
const brandMark=document.querySelector('.brand-mark');if(brandMark)brandMark.innerHTML=safe(cfg.initials||'NS')+'<img src="images/profile.jpg" alt="" onerror="this.remove()">';
$('emailLink').href=`mailto:${cfg.email||'your.email@example.com'}`;$('year').textContent=new Date().getFullYear();
const socials=[];if(cfg.linkedin)socials.push(`<a href="${safe(cfg.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>`);if(cfg.github)socials.push(`<a href="${safe(cfg.github)}" target="_blank" rel="noopener">GitHub ↗</a>`);$('socialLinks').innerHTML=socials.join('');
$('menuToggle').addEventListener('click',()=>$('nav').classList.toggle('open'));document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>$('nav').classList.remove('open')));
if(!window.L){$('projectList').innerHTML='<p class="loading">Map library could not load. Check your internet connection.</p>';return;}
const map=L.map('map',{preferCanvas:true,scrollWheelZoom:true}).setView([28.3,84.1],6);
const street=L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
const satellite=L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',{maxZoom:19,attribution:'Imagery &copy; Esri'});
const tile=(u,a)=>L.tileLayer(u,{maxZoom:17,attribution:a}),osm='&copy; OpenStreetMap contributors';
window.gisMap=map;L.control.scale({imperial:false}).addTo(map);
L.control.layers({'Street':street,'Satellite':satellite,'Topographic':tile('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',osm+', SRTM | OpenTopoMap (CC-BY-SA)'),'Light':tile('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png',osm+' &copy; CARTO'),'Dark':tile('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',osm+' &copy; CARTO')},null,{collapsed:true}).addTo(map);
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
(async()=>{for(const u of ['data/projects.geojson','projects.geojson']){const r=await fetch(u);if(r.ok&&!(r.headers.get('content-type')||'').includes('text/html'))return r.json();}throw Error('GIS data missing')})().then(data=>{
all=data.features.map(f=>({...f.properties,feature:f}));$('projectCount').textContent=all.length.toLocaleString();
const statuses=[...new Set(all.map(p=>p.category).filter(Boolean))].sort();statuses.forEach(s=>{const o=document.createElement('option');o.value=s;o.textContent=statusLabel(s);$('statusFilter').appendChild(o)});
const max=Math.max(1000,...all.map(p=>Number(p.capacity)||0));$('capacityFilter').max=Math.ceil(max/50)*50;
renderList();projectLayer.addTo(map);
}).catch(err=>{$('projectList').innerHTML='<div class="loading">Could not load projects.geojson. Ensure the data folder is deployed with the website.</div>';console.error(err)});
['search','statusFilter','capacityFilter'].forEach(id=>$(id).addEventListener(id==='search'?'input':'change',()=>{$('capacityValue').textContent=$('capacityFilter').value+' MW';renderList()}));
$('resetMap').addEventListener('click',()=>{$('search').value='';$('statusFilter').value='';$('capacityFilter').value=0;$('capacityValue').textContent='0 MW';renderList();map.setView([28.3,84.1],6)});
$('fitNepal').addEventListener('click',()=>map.fitBounds([[26.3,80.0],[30.5,88.3]]));
window.loadKml=t=>toGeoJSON.kml(new DOMParser().parseFromString(t,'text/xml'));
const get=async f=>{for(const u of [f,f.replace(/^data\//,'')]){const r=await fetch(u);if(r.ok&&!(r.headers.get('content-type')||'').includes('text/html'))return r;}throw Error('missing '+f)};
async function loadLayer(file){
  const r=await get(file),ext=file.split('.').pop().toLowerCase();
  if(ext==='geojson')return r.json();
  let text;
  if(ext==='kmz'){const zip=await JSZip.loadAsync(await r.arrayBuffer());const k=zip.file(/\.kml$/i)[0];if(!k)throw Error('No KML inside KMZ');text=await k.async('string');}
  else text=await r.text();
  return toGeoJSON.kml(new DOMParser().parseFromString(text,'text/xml'));
}
(window.SITE_CONTENT.layers||[]).forEach(cfgL=>{
  const label=document.createElement('label'),box=document.createElement('input');let layer;
  box.type='checkbox';label.append(box,' '+cfgL.name);$('layerList').append(label);
  box.addEventListener('change',async()=>{
    if(!box.checked){if(layer)map.removeLayer(layer);return;}
    try{
      if(!layer){box.disabled=true;const d=await loadLayer(cfgL.file);
        layer=L.geoJSON(d,{style:{color:cfgL.color,weight:2,fillOpacity:.08},pointToLayer:(f,ll)=>L.circleMarker(ll,{radius:5,color:cfgL.color}),onEachFeature:(f,l)=>{if(f.properties&&f.properties.name)l.on('click',e=>{if(!window.measuring)L.popup().setLatLng(e.latlng).setContent(safe(f.properties.name)).openOn(map)})}});}
      if(box.checked){layer.addTo(map);const b=layer.getBounds();if(b.isValid())map.fitBounds(b);}
    }catch(e){console.error(e);box.checked=false;label.append(' (file not available)');}
    box.disabled=false;
  });
});
})();

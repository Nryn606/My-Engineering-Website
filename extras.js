(()=>{
const $=i=>document.getElementById(i),el=(t,p={},...k)=>{const n=Object.assign(document.createElement(t),p);n.append(...k);return n};
const root=document.documentElement;let th='dark';try{th=localStorage.theme||th}catch(e){}root.dataset.theme=th;
$('theme').onclick=()=>{th=root.dataset.theme=th==='dark'?'light':'dark';try{localStorage.theme=th}catch(e){}};
const P=window.SITE_PROFILE;
$('profile').append(el('p',{textContent:P.intro}),el('h3',{textContent:'Experience'}),el('div',{className:'timeline'},...P.j.map((j,n)=>el('details',{open:!n},el('summary',{textContent:j[1]+' | '+j[2]}),el('b',{textContent:j[0]}),el('p',{textContent:j[3]}),el('p',{textContent:j[4]})))),el('div',{className:'cards'},...Object.entries(P.more).map(([k,v])=>el('div',{className:'card'},el('h3',{textContent:k}),el('ul',{},...v.map(x=>el('li',{textContent:x})))))));
document.querySelectorAll('.copy').forEach(b=>b.onclick=()=>navigator.clipboard.writeText(b.dataset.copy).then(()=>b.textContent='Copied'));
const map=window.gisMap;if(!map)return;
let mode='',pts=[],shape,last='';const draw=L.layerGroup().addTo(map);
document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{mode=mode===b.dataset.m?'':b.dataset.m;window.measuring=mode;pts=[];shape=null;document.querySelectorAll('[data-m]').forEach(x=>x.classList.toggle('on',x.dataset.m===mode))});
$('clearDraw').onclick=()=>{draw.clearLayers();pts=[];shape=null;$('measure').textContent=''};
const area=p=>{const r=Math.PI/180;return Math.abs(p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+(b.lng-a.lng)*r*(2+Math.sin(a.lat*r)+Math.sin(b.lat*r))},0))*6378137**2/2};
map.on('click',e=>{const{lat,lng}=e.latlng,cm=lng<82.5?81:lng<85.5?84:87,[N,E]=convert(lat,lng,'WGS84 Geographic','MUTM-'+cm+'CM');
last=`${lat.toFixed(6)}, ${lng.toFixed(6)}`;$('coords').textContent=`${last} | MUTM ${cm}: N ${N.toFixed(1)}, E ${E.toFixed(1)} (no datum shift)`;
if(!mode)return;L.circleMarker(e.latlng,{radius:4}).addTo(draw);if(mode==='point')return;
pts.push(e.latlng);if(shape)draw.removeLayer(shape);shape=(mode==='area'?L.polygon:L.polyline)(pts,{interactive:false}).addTo(draw);
$('measure').textContent=mode==='area'?(area(pts)/10000).toFixed(2)+' ha':(pts.slice(1).reduce((s,p,i)=>s+map.distance(pts[i],p),0)/1000).toFixed(3)+' km'});
$('copyCoords').onclick=()=>last&&navigator.clipboard.writeText(last);
$('full').onclick=()=>document.querySelector('.map-main').requestFullscreen?.();
document.addEventListener('fullscreenchange',()=>map.invalidateSize());
$('panel').onclick=()=>{document.querySelector('.map-shell').classList.toggle('wide');map.invalidateSize()};
$('print').onclick=()=>{document.body.classList.add('printmap');map.invalidateSize();setTimeout(()=>{print();document.body.classList.remove('printmap');map.invalidateSize()},300)};
$('place').onkeydown=async e=>{if(e.key!=='Enter')return;const s=$('status');s.textContent='Searching…';try{const [r]=await(await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=np&q='+encodeURIComponent(e.target.value))).json();if(r){map.setView([+r.lat,+r.lon],13);s.textContent=r.display_name}else s.textContent='No place found.'}catch(x){s.textContent='Search is unavailable. Try again.'}};
$('upload').onchange=async e=>{for(const f of e.target.files){try{
$('status').textContent='Loading '+f.name+'…';let d;if(/zip$/i.test(f.name))d=await shp(await f.arrayBuffer());else if(/kmz$/i.test(f.name)){const z=await JSZip.loadAsync(f);d=loadKml(await z.file(/\.kml$/i)[0].async('string'))}else{const t=await f.text();d=/kml$/i.test(f.name)?loadKml(t):JSON.parse(t)}
const layer=L.geoJSON(d,{style:{color:'#00e0ff'},pointToLayer:(x,ll)=>L.circleMarker(ll,{radius:5}),onEachFeature:(x,l)=>l.on('click',e=>{if(!mode)L.popup().setLatLng(e.latlng).setContent(el('div',{className:'attrs'},...Object.entries(x.properties||{}).map(([k,v])=>el('div',{textContent:k+': '+v})))).openOn(map)})}).addTo(map);
if(layer.getBounds().isValid())map.fitBounds(layer.getBounds());
const row=el('div',{className:'tools'},el('input',{type:'checkbox',checked:true,onchange:v=>v.target.checked?layer.addTo(map):layer.remove()}),f.name,el('input',{type:'range',min:0,max:1,step:.1,value:1,ariaLabel:'Opacity',oninput:v=>layer.setStyle({opacity:+v.target.value,fillOpacity:v.target.value*.2})}),el('button',{textContent:'Remove',onclick:()=>{layer.remove();row.remove()}}));$('uploads').append(row);$('status').textContent='';
}catch(err){$('status').textContent='';alert('Could not read '+f.name+'. Check that it is valid WGS84 GeoJSON, KML or KMZ.')}}e.target.value=''};
})();

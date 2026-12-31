(() => {
  const $=id=>document.getElementById(id);
  const el=(tag,props={},...children)=>{const node=document.createElement(tag);Object.assign(node,props);node.append(...children);return node};
  const P=window.SITE_PROFILE||{};
  const intro=$('profileIntro');
  if(intro&&P.intro)intro.textContent=P.intro;
  const profile=$('profile');
  if(profile){
    profile.replaceChildren(
      el('h3',{textContent:'Professional experience'}),
      el('div',{className:'timeline'},...(P.j||[]).map((j,n)=>
        el('details',{open:n===0},
          el('summary',{textContent:(j[1]||'Project')+'  /  '+(j[2]||'')}),
          el('b',{textContent:j[0]||''}),
          el('p',{textContent:j[3]||''}),
          el('p',{textContent:j[4]||''})
        )
      ))
    );
  }

  /* Education / Skills / Other experience / Training / Research / Languages:
     a full-width row that scrolls itself slowly right-to-left, with manual controls */
  const track=$('moreTrack');
  if(track){
    const buildCards=()=>Object.entries(P.more||{}).map(([key,values])=>
      el('article',{className:'card'},el('h3',{textContent:key}),el('ul',{},...(values||[]).map(value=>el('li',{textContent:value}))))
    );
    track.append(...buildCards(),...buildCards()); // a duplicated set gives a seamless loop
    const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
    let playing=!reduceMotion,hovered=false;
    const playBtn=$('morePlay');
    const setPlayLabel=()=>{if(playBtn){playBtn.textContent=playing?'⏸':'▶';playBtn.setAttribute('aria-label',playing?'Pause scrolling':'Resume scrolling')}};
    setPlayLabel();
    const step=()=>{
      if(playing&&!hovered){
        track.scrollLeft+=.6;
        const half=track.scrollWidth/2;
        if(track.scrollLeft>=half)track.scrollLeft-=half;
      }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    playBtn?.addEventListener('click',()=>{playing=!playing;setPlayLabel()});
    $('moreLeft')?.addEventListener('click',()=>track.scrollBy({left:-300,behavior:'smooth'}));
    $('moreRight')?.addEventListener('click',()=>track.scrollBy({left:300,behavior:'smooth'}));
    track.addEventListener('mouseenter',()=>hovered=true);
    track.addEventListener('mouseleave',()=>hovered=false);
    track.addEventListener('focusin',()=>hovered=true);
    track.addEventListener('focusout',()=>hovered=false);
  }
  const copyText=async(text,button)=>{
    try{
      if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(text);
      else{const field=el('textarea',{value:text});document.body.append(field);field.select();document.execCommand('copy');field.remove()}
      const old=button.textContent;button.textContent='Copied ✓';setTimeout(()=>button.textContent=old,1600);
    }catch(e){button.textContent='Copy unavailable'}
  };
  document.querySelectorAll('.copy').forEach(button=>button.addEventListener('click',()=>copyText(button.dataset.copy||'',button)));

  const map=window.gisMap;if(!map||!window.L)return;
  let mode='',points=[],shape=null,last='';
  const draw=L.layerGroup().addTo(map);
  document.querySelectorAll('[data-m]').forEach(button=>button.addEventListener('click',()=>{
    mode=mode===button.dataset.m?'':button.dataset.m;window.measuring=mode;points=[];shape=null;
    document.querySelectorAll('[data-m]').forEach(item=>item.classList.toggle('on',item.dataset.m===mode));
  }));
  $('clearDraw').addEventListener('click',()=>{draw.clearLayers();points=[];shape=null;$('measure').textContent=''});
  const area=pts=>{
    const rad=Math.PI/180;
    return Math.abs(pts.reduce((sum,a,i)=>{
      const b=pts[(i+1)%pts.length];
      return sum+(b.lng-a.lng)*rad*(2+Math.sin(a.lat*rad)+Math.sin(b.lat*rad));
    },0))*6378137**2/2;
  };
  map.on('click',event=>{
    const {lat,lng}=event.latlng;
    last=`${lat.toFixed(6)}, ${lng.toFixed(6)}`;
    let coordinateText=last;
    if(typeof window.convert==='function'){
      try{
        const cm=lng<82.5?81:lng<85.5?84:87;
        const [northing,easting]=window.convert(lat,lng,'WGS84 Geographic','MUTM-'+cm+'CM');
        coordinateText+=`  /  MUTM ${cm}: N ${Number(northing).toFixed(1)}, E ${Number(easting).toFixed(1)} (no datum shift)`;
      }catch(error){console.warn('Coordinate conversion unavailable:',error)}
    }
    $('coords').textContent=coordinateText;
    if(!mode)return;
    L.circleMarker(event.latlng,{radius:4,color:'#168b49',fillColor:'#39df83',fillOpacity:1}).addTo(draw);
    if(mode==='point')return;
    points.push(event.latlng);if(shape)draw.removeLayer(shape);
    shape=(mode==='area'?L.polygon:L.polyline)(points,{color:'#159b50',weight:3,interactive:false}).addTo(draw);
    $('measure').textContent=mode==='area'?(points.length>=3?(area(points)/10000).toFixed(2)+' ha':'Add at least 3 points'):(points.slice(1).reduce((sum,p,i)=>sum+map.distance(points[i],p),0)/1000).toFixed(3)+' km';
  });
  $('copyCoords').addEventListener('click',button=>{if(last)copyText(last,button.currentTarget)});
  $('full').addEventListener('click',()=>document.querySelector('.map-main').requestFullscreen?.());
  document.addEventListener('fullscreenchange',()=>map.invalidateSize());
  $('panel').addEventListener('click',()=>{document.querySelector('.map-shell').classList.toggle('wide');map.invalidateSize()});
  $('print').addEventListener('click',()=>{document.body.classList.add('printmap');map.invalidateSize();setTimeout(()=>{window.print();document.body.classList.remove('printmap');map.invalidateSize()},300)});
  $('place').addEventListener('keydown',async event=>{
    if(event.key!=='Enter'||!event.currentTarget.value.trim())return;
    const status=$('status');status.textContent='Searching for place…';
    try{
      const response=await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=np&q='+encodeURIComponent(event.currentTarget.value.trim()));
      const results=await response.json();
      if(results[0]){map.setView([Number(results[0].lat),Number(results[0].lon)],13);status.textContent=results[0].display_name}
      else status.textContent='No matching place found in Nepal.';
    }catch(error){status.textContent='Place search is unavailable. Please try again.'}
  });
  $('upload').addEventListener('change',async event=>{
    for(const file of event.target.files){
      try{
        $('status').textContent='Loading '+file.name+'…';
        let data;
        if(/\.zip$/i.test(file.name))data=await shp(await file.arrayBuffer());
        else if(/\.kmz$/i.test(file.name)){
          const zip=await JSZip.loadAsync(file),entry=zip.file(/\.kml$/i)[0];
          if(!entry)throw new Error('No KML file found inside KMZ');
          data=window.loadKml(await entry.async('string'));
        }else{
          const source=await file.text();
          data=/\.kml$/i.test(file.name)?window.loadKml(source):JSON.parse(source);
        }
        const layer=L.geoJSON(data,{
          style:{color:'#159b50',weight:2,fillOpacity:.16},
          pointToLayer:(feature,latlng)=>L.circleMarker(latlng,{radius:5,color:'#159b50',fillColor:'#39df83',fillOpacity:.8}),
          onEachFeature:(feature,featureLayer)=>featureLayer.on('click',event=>{
            if(!mode){const attrs=el('div',{className:'attrs'},...Object.entries(feature.properties||{}).map(([key,value])=>el('div',{textContent:key+': '+value})));L.popup().setLatLng(event.latlng).setContent(attrs).openOn(map)}
          })
        }).addTo(map);
        if(layer.getBounds().isValid())map.fitBounds(layer.getBounds());
        let row;
        const visible=el('input',{type:'checkbox',checked:true});
        visible.addEventListener('change',()=>visible.checked?layer.addTo(map):layer.remove());
        const opacity=el('input',{type:'range',min:0,max:1,step:.1,value:1,ariaLabel:'Layer opacity'});
        opacity.addEventListener('input',()=>layer.setStyle({opacity:Number(opacity.value),fillOpacity:Number(opacity.value)*.2}));
        const remove=el('button',{type:'button',textContent:'Remove',onclick:()=>{layer.remove();row.remove()}});
        row=el('div',{className:'tools'},visible,el('span',{textContent:file.name}),opacity,remove);
        $('uploads').append(row);$('status').textContent='';
      }catch(error){console.error(error);$('status').textContent='Could not read '+file.name+'. Check that it is valid WGS84 GeoJSON, KML, KMZ or zipped shapefile.'}
    }
    event.target.value='';
  });
})();
/* ======================= COURSES ======================= */
function viewCourses(main){
  main.append(h('div',{class:'row between'},
    h('div',{}, h('h1',{},'Courses'), h('div',{class:'muted'},'Rating and slope come from the scorecard or your national golf body, for the tee you play.')),
    h('button',{class:'primary',onclick:()=>{S.showNewC=!S.showNewC; render();}}, S.showNewC?'Close':'Add course')));
  if (S.showNewC) main.append(courseForm());
  if (!S.courses.length){ main.append(h('div',{class:'empty'},'No courses yet. Press Add course and copy the par and stroke index from the scorecard.')); return; }
  const grid = h('div',{class:'stack'});
  for (const c of S.courses.slice().sort((a,b)=>a.name.localeCompare(b.name))){
    const cs = snapshotCourse(c);
    grid.append(h('div',{class:'panel'},
      h('div',{class:'row between'}, h('div',{}, h('h2',{},c.name), h('div',{class:'small muted'}, (c.tee?c.tee+' tees · ':'')+'Par '+parTotal(cs)+' · Rating '+cs.rating+' · Slope '+cs.slope)),
        confirmBtn('c-'+c.id, 'Delete course', ()=>store.remove('courses', c.id).catch(fail))),
      scorecardStrip(cs, Array(18).fill(null), null),
      h('div',{class:'small muted'}, 'Stroke index: '+cs.si.join(' · '))));
  }
  main.append(grid);
}
function courseForm(){
  const d = S.courseForm ||= {name:'', tee:'White', rating:'', slope:'', par:[4,4,3,5,4,4,3,4,5, 4,3,5,4,4,4,3,5,4], si:[7,3,15,11,1,9,17,5,13, 8,16,12,2,6,10,18,14,4]};
  const err = h('div',{class:'small',style:'color:var(--danger)'});
  const grid = (key, label) => h('div',{class:'stack'}, h('div',{class:'f small muted',style:'font-weight:600;text-transform:uppercase;letter-spacing:.06em;font-size:12px'}, label),
    [0,9].map(a=>h('div',{class:'pairs'}, Array.from({length:9},(_,j)=>a+j).map(i=>h('div',{}, h('div',{class:'hl'},i+1), h('input',{id:key+i,type:'number',inputmode:'numeric',min:1,max:key==='si'?18:6,value:d[key][i],'aria-label':label+' hole '+(i+1),oninput:e=>d[key][i]=+e.target.value}))))));
  return h('form',{class:'panel',onsubmit:async e=>{
      e.preventDefault();
      const rating=+d.rating, slope=+d.slope;
      if (!d.name.trim()) return err.textContent='Give the course a name.';
      if (!(rating>50 && rating<85)) return err.textContent='Course rating should be a number like 71.8.';
      if (!(slope>=55 && slope<=155)) return err.textContent='Slope must be between 55 and 155 (113 is average).';
      if (d.par.some(p=>!(p>=3&&p<=6))) return err.textContent='Each par must be 3, 4, 5 or 6.';
      const si = d.si.map(Number); if (new Set(si).size!==18 || si.some(x=>x<1||x>18)) return err.textContent='Stroke indexes must use each number 1 to 18 exactly once.';
      try { await store.set('courses', uid(), {name:d.name.trim(), tee:d.tee.trim(), rating, slope, ...(d.lat!=null?{lat:d.lat, lon:d.lon}:{}), par:d.par.map(Number), si, createdAt:Date.now()}); } catch(x){ return fail(x); }
      S.courseForm=null; S.showNewC=false; S.near=null; S.findText=''; render();
    }},
    h('h3',{},'New course'), nearbyBox(d),
    h('div',{class:'fields'},
      h('label',{class:'f'},'Course name', h('input',{id:'c-name',value:d.name,oninput:e=>d.name=e.target.value})),
      h('label',{class:'f'},'Tee', select('c-tee', ['Blue','White','Red'].map(t=>({value:t,label:t})), d.tee, v=>d.tee=v)),
      h('label',{class:'f'},'Course rating', h('input',{id:'c-rating',type:'number',step:'0.1',value:d.rating,placeholder:'71.8',oninput:e=>d.rating=e.target.value})),
      h('label',{class:'f'},'Slope rating', h('input',{id:'c-slope',type:'number',value:d.slope,placeholder:'128',oninput:e=>d.slope=e.target.value}))),
    grid('par','Par'), grid('si','Stroke index'),
    err, h('div',{}, h('button',{class:'primary',type:'submit'},'Save course')));
}

/* ---------- Find courses near me (OpenStreetMap, no key needed) ---------- */
function kmBetween(a,b,c,d){ const R=6371, r=x=>x*Math.PI/180, dl=r(c-a), dn=r(d-b);
  const x=Math.sin(dl/2)**2+Math.cos(r(a))*Math.cos(r(c))*Math.sin(dn/2)**2; return 2*R*Math.asin(Math.sqrt(x)); }
function findNearby(){
  if (!navigator.geolocation){ S.near={err:'This browser cannot share its location.'}; return render(); }
  S.near={status:'loading'}; render();
  navigator.geolocation.getCurrentPosition(async pos=>{
    const {latitude:lat, longitude:lon} = pos.coords;
    const q = '[out:json][timeout:25];nwr["leisure"="golf_course"](around:30000,'+lat+','+lon+');out center tags 80;';
    try {
      const res = await fetch('https://overpass-api.de/api/interpreter', {method:'POST', body:'data='+encodeURIComponent(q), headers:{'Content-Type':'application/x-www-form-urlencoded'}});
      if (!res.ok) throw new Error('HTTP '+res.status);
      const seen = new Set(), list = [];
      for (const e of (await res.json()).elements||[]){
        const name = e.tags && (e.tags.name || e.tags['name:en']); const p = e.center || e;
        if (!name || p.lat==null || seen.has(name)) continue; seen.add(name);
        list.push({name, type:e.type, id:e.id, lat:p.lat, lon:p.lon, km:kmBetween(lat,lon,p.lat,p.lon)});
      }
      S.near={list:list.sort((a,b)=>a.km-b.km).slice(0,15)};
    } catch(x){ S.near={err:'Could not reach the course finder. Check your connection and try again.'}; }
    render();
  }, err=>{ S.near={err: err.code===1 ? 'Location is blocked. Type the course name in the search box instead, or allow location for this site in your browser settings.' : 'Could not get your location. Type the course name in the search box instead.'}; render(); },
  {timeout:15000, maximumAge:600000});
}
// Name search looks in this country (ISO code). Change it to search somewhere else.
const SEARCH_COUNTRY = 'KE';
let searchSeq = 0, searchTimer = null;
function renderKeepFocus(){
  const a = document.activeElement, id = a && a.id, pos = a && a.selectionStart;
  render();
  const e = id && document.getElementById(id);
  if (e && e !== document.activeElement){ e.focus(); try { e.setSelectionRange(pos, pos); } catch(x){} }
}
function searchByName(text){
  clearTimeout(searchTimer);
  const t = text.trim();
  if (t.length < 3){ if (S.near && S.near.byName){ S.near=null; renderKeepFocus(); } return; }
  searchTimer = setTimeout(async ()=>{
    const seq = ++searchSeq;
    S.near = {status:'searching', byName:true}; renderKeepFocus();
    const re = t.replace(/[^\p{L}\p{N} '&-]/gu, ''); // letters, digits, spaces and ' & - only
    if (!re){ S.near=null; return renderKeepFocus(); }
    const q = '[out:json][timeout:25];area["ISO3166-1"="'+SEARCH_COUNTRY+'"][admin_level=2]->.k;'
      + '(nwr["leisure"="golf_course"]["name"~"'+re+'",i](area.k);nwr["leisure"="golf_course"]["alt_name"~"'+re+'",i](area.k););out center tags 30;';
    try {
      const res = await fetch('https://overpass-api.de/api/interpreter', {method:'POST', body:'data='+encodeURIComponent(q), headers:{'Content-Type':'application/x-www-form-urlencoded'}});
      if (!res.ok) throw new Error('HTTP '+res.status);
      const seen = new Set(), list = [];
      for (const e of (await res.json()).elements||[]){
        const name = e.tags && (e.tags.name || e.tags['name:en']); const p = e.center || e;
        if (!name || p.lat==null || seen.has(name)) continue; seen.add(name);
        list.push({name, type:e.type, id:e.id, lat:p.lat, lon:p.lon, km:null});
      }
      if (seq !== searchSeq) return;
      S.near = {byName:true, query:t, list:list.sort((a,b)=>a.name.localeCompare(b.name)).slice(0,15)};
    } catch(x){ if (seq !== searchSeq) return; S.near = {byName:true, err:'Could not reach the course finder. Check your connection and try again.'}; }
    renderKeepFocus();
  }, 600);
}
function nearbyBox(d){
  const n = S.near || {};
  const box = h('div',{class:'stack'},
    h('div',{class:'row'},
      h('button',{type:'button',class:'ghost',disabled:n.status==='loading',onclick:findNearby}, n.status==='loading'?'Finding courses near you…':'Find courses near me'),
      h('input',{id:'c-find',type:'search',placeholder:'…or type a course name, e.g. Ruiru',autocomplete:'off',value:S.findText||'',style:'flex:1;min-width:12em',
        oninput:e=>{ S.findText=e.target.value; searchByName(e.target.value); },
        onkeydown:e=>{ if (e.key==='Enter'){ e.preventDefault(); searchByName(e.target.value); } }})),
    n.err ? h('div',{class:'small',style:'color:var(--danger)'}, n.err) : null,
    n.status==='searching' ? h('div',{class:'small muted'},'Searching…') : null);
  if (n.list) box.append(n.list.length
    ? h('div',{class:'stack'}, h('div',{class:'small muted'},'Tap your course to fill in its name and holes, then add the rating and slope from the scorecard.'),
        n.list.map(c=>h('button',{type:'button',class:'ghost',style:'text-align:left',onclick:()=>{ S.findText=''; pickCourse(d,c); }},
          c.km==null ? c.name : c.name+' · '+(c.km<10?c.km.toFixed(1):Math.round(c.km))+' km')))
    : h('div',{class:'small muted'}, n.byName ? 'No golf course found matching "'+n.query+'". Try another part of the name, or type the details in yourself.' : 'No golf courses found within 30 km. Search by name above, or type the details in yourself.'));
  if (d.holeInfo) box.append(h('div',{class:'small'+(d.holeInfo.ok?'':' muted')}, d.holeInfo.text));
  return box;
}
async function pickCourse(d, c){
  d.name=c.name; d.lat=c.lat; d.lon=c.lon; S.near=null;
  d.holeInfo={text:'Loading hole details for '+c.name+'…'}; render();
  // Holes mapped inside the course outline; a course mapped only as a point uses a 1.5 km circle.
  const where = c.type==='way' ? '(area:'+(2400000000+c.id)+')' : c.type==='relation' ? '(area:'+(3600000000+c.id)+')' : '(around:1500,'+c.lat+','+c.lon+')';
  const q = '[out:json][timeout:25];way["golf"="hole"]'+where+';out tags;';
  try {
    const res = await fetch('https://overpass-api.de/api/interpreter', {method:'POST', body:'data='+encodeURIComponent(q), headers:{'Content-Type':'application/x-www-form-urlencoded'}});
    if (!res.ok) throw new Error('HTTP '+res.status);
    let pars=0, sis=0;
    for (const e of (await res.json()).elements||[]){
      const t=e.tags||{}, n=parseInt(t.ref,10);
      if (!(n>=1 && n<=18)) continue;
      const par=parseInt(t.par,10), si=parseInt(t.handicap,10);
      if (par>=3 && par<=6){ d.par[n-1]=par; pars++; }
      if (si>=1 && si<=18){ d.si[n-1]=si; sis++; }
    }
    pars=Math.min(pars,18); sis=Math.min(sis,18);
    d.holeInfo = !pars ? {text:c.name+' has no hole-by-hole details on the map yet. Enter the par and stroke index from the scorecard.'}
      : {ok:true, text:'Filled par for '+pars+' of 18 holes'+(sis?' and stroke index for '+sis:'')+' from the map.'+(pars<18||sis<18?' Check the rest against the scorecard.':' Check them against the scorecard before saving.')};
  } catch(x){ d.holeInfo={text:'Could not load hole details. Enter the par and stroke index from the scorecard.'}; }
  if (S.courseForm===d) render();
}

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
      try { await store.set('courses', uid(), {name:d.name.trim(), tee:d.tee.trim(), rating, slope, par:d.par.map(Number), si, createdAt:Date.now()}); } catch(x){ return fail(x); }
      S.courseForm=null; S.showNewC=false; render();
    }},
    h('h3',{},'New course'),
    h('div',{class:'fields'},
      h('label',{class:'f'},'Course name', h('input',{id:'c-name',value:d.name,oninput:e=>d.name=e.target.value})),
      h('label',{class:'f'},'Tee', select('c-tee', ['Blue','White','Red'].map(t=>({value:t,label:t})), d.tee, v=>d.tee=v)),
      h('label',{class:'f'},'Course rating', h('input',{id:'c-rating',type:'number',step:'0.1',value:d.rating,placeholder:'71.8',oninput:e=>d.rating=e.target.value})),
      h('label',{class:'f'},'Slope rating', h('input',{id:'c-slope',type:'number',value:d.slope,placeholder:'128',oninput:e=>d.slope=e.target.value}))),
    grid('par','Par'), grid('si','Stroke index'),
    err, h('div',{}, h('button',{class:'primary',type:'submit'},'Save course')));
}

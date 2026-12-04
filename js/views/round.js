function viewRound(main){
  const d = S.draft ||= {playerId:'', courseId:'', date:today(), holes:Array(18).fill(null)};
  main.append(h('div',{}, h('h1',{},'Add a round'), h('div',{class:'muted'},'Enter strokes hole by hole. Tap + once to start a hole at par.')));
  if (!S.courses.length){ main.append(h('div',{class:'empty'}, 'Add a course first so the card knows each hole’s par and stroke index. ', h('a',{href:'#courses'},'Go to Courses'))); return; }
  const c = byId('courses', d.courseId);
  const rec = records();
  const idx = d.playerId && rec[d.playerId] ? rec[d.playerId].index : null;
  const ch = c && idx!=null ? courseHandicap(idx, snapshotCourse(c)) : null;
  const err = h('div',{class:'small',style:'color:var(--danger)'});
  const panel = h('div',{class:'panel'},
    h('div',{class:'fields'},
      h('label',{class:'f'},'Player', select('r-player', [...playerOptions(), {value:'__new',label:'+ New player…'}], d.playerId, v=>{d.playerId=v; render();}, 'Choose a player')),
      d.playerId==='__new' ? h('label',{class:'f'},'New player name', h('input',{id:'r-newname',value:d.newName||'',oninput:e=>d.newName=e.target.value})) : null,
      h('label',{class:'f'},'Course', select('r-course', courseOptions(), d.courseId, v=>{d.courseId=v; render();}, 'Choose a course')),
      h('label',{class:'f'},'Date played', h('input',{id:'r-date',type:'date',max:today(),value:d.date,oninput:e=>d.date=e.target.value}))));
  main.append(panel);
  if (!c){ panel.append(h('div',{class:'small muted'},'Pick a course to open the scorecard.')); return; }
  const cs = snapshotCourse(c);
  const totals = h('div',{class:'totals'});
  const drawTotals = () => {
    const ags = adjustedGross(d.holes, cs, ch), played = d.holes.filter(Boolean).length;
    totals.replaceChildren(
      h('div',{class:'stat'}, h('div',{class:'k'},'Gross'), h('div',{class:'v'}, sum(d.holes)||'–'), h('div',{class:'small muted'}, played+' of 18 holes')),
      h('div',{class:'stat'}, h('div',{class:'k'},'Adjusted'), h('div',{class:'v'}, played?ags:'–'), h('div',{class:'small muted'}, ch==null?'par + 5 cap':'net double bogey')),
      h('div',{class:'stat'}, h('div',{class:'k'},'Differential'), h('div',{class:'v'}, played===18?differential(ags,cs).toFixed(1):'–'), h('div',{class:'small muted'}, 'CR '+cs.rating+' / slope '+cs.slope)),
      h('div',{class:'stat'}, h('div',{class:'k'},'Stableford'), h('div',{class:'v'}, sum(d.holes.map((s,i)=>stablefordPts(s,cs.par[i],strokesOnHole(ch??0,cs.si[i]))))), h('div',{class:'small muted'}, 'course hcp '+(ch??'none yet'))));
  };
  drawTotals();
  main.append(h('div',{class:'panel'}, totals,
    holeEntry(cs, d.holes, ch??0, ()=>drawTotals()),
    err,
    h('div',{class:'row'},
      h('button',{class:'primary',onclick:async()=>{
        if (d.holes.some(x=>!x)) return err.textContent = 'Every hole needs a score before the round can count toward a handicap ('+(18-d.holes.filter(Boolean).length)+' still empty).';
        if (!d.date || d.date>today()) return err.textContent = 'Pick the date the round was played.';
        let pid = d.playerId;
        try {
          if (pid==='__new'){ const name=(d.newName||'').trim(); if(!name) return err.textContent='Type the new player’s name.'; pid=uid(); await store.set('players', pid, {name, createdAt:Date.now()}); }
          if (!pid || (!byId('players',pid) && d.playerId!=='__new')) return err.textContent='Pick a player.';
          await store.set('rounds', uid(), {playerId:pid, courseId:c.id, course:cs, date:d.date, holes:d.holes.slice(), createdAt:Date.now()});
        } catch(x){ return fail(x); }
        S.draft = {playerId:pid, courseId:c.id, date:today(), holes:Array(18).fill(null)};
        S.selP = pid; S.flash = 'Round saved.'; location.hash = '#players';
      }}, 'Save round'),
      h('button',{class:'ghost',onclick:()=>{d.holes=Array(18).fill(null); render();}}, 'Clear card'))));
}
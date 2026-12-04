function viewLive(main){
  const t = S.selT && byId('tournaments', S.selT);
  if (t) return viewTournament(main, t);
  S.selT = null;
  main.append(h('div',{class:'row between'},
    h('div',{}, h('h1',{},'Live scoring'), h('div',{class:'muted'},'Every tournament updates as scores are entered on any phone.')),
    h('button',{class:'primary',onclick:()=>{S.showNewT=!S.showNewT; render();}}, S.showNewT?'Close':'New tournament')));
  if (S.showNewT) main.append(newTournamentForm());
  const list = S.tournaments.slice().sort((a,b)=> (a.status==='final')-(b.status==='final') || dms(b.date)-dms(a.date));
  if (!list.length){ main.append(h('div',{class:'empty'}, 'No tournaments yet. Add a course first, then press New tournament.')); return; }
  const grid = h('div',{class:'grid2'});
  for (const tt of list){
    const f = FORMATS[tt.format] || FORMATS.stroke_gross;
    const rows = leaderboard(tt, S.entries.filter(e=>e.tournamentId===tt.id)).slice(0,5);
    grid.append(h('div',{class:'panel'},
      h('div',{class:'row between'}, h('h2',{},tt.name), h('span',{class:'pill'+(tt.status==='final'?'':' live')}, tt.status==='final'?'Final':'Live')),
      h('div',{class:'small muted'}, f.label+' · '+tt.course.name+' · '+fmtDate(tt.date)),
      rows.length ? lbTable(tt, rows, false) : h('div',{class:'small muted'},'No players entered yet.'),
      h('button',{onclick:()=>{S.selT=tt.id; S.scoringEntry=null; render(); window.scrollTo(0,0);}}, 'Open leaderboard and score')));
  }
  main.append(grid);
}
function lbTable(t, rows, full, onPick, selKey){
  const f = FORMATS[t.format] || FORMATS.stroke_gross;
  return h('div',{class:'scroll'}, h('table',{class:'lb'},
    h('thead',{}, h('tr',{}, h('th',{},'Pos'), h('th',{}, f.team?'Pair':'Player'), h('th',{class:'r'}, f.kind==='points'?'Pts':'To par'), h('th',{class:'r'},'Thru'), full && !f.team ? h('th',{class:'r'},'Gross') : null, full ? h('th',{class:'r'},'Hcp') : null)),
    h('tbody',{}, rows.map(r=>h('tr',{class:(onPick?'click':'')+(selKey===r.key?' sel':''), onclick: onPick ? ()=>onPick(r) : null},
      h('td',{class:'pos'}, r.pos),
      h('td',{}, r.name, f.team ? h('div',{class:'small muted'}, r.members.map(m=>m.playerName).join(' & ')) : null),
      h('td',{class:'score'+(f.kind!=='points' && r.total<0 ? ' under':'')}, !r.thru ? '–' : f.kind==='points' ? r.total : toPar(r.total)),
      h('td',{class:'r num'}, r.thru===18 ? 'F' : r.thru),
      full && !f.team ? h('td',{class:'r num'}, r.gross||'–') : null,
      full ? h('td',{class:'r num'}, r.members.map(m=>m.ph).join(' / ')) : null)))));
}
function newTournamentForm(){
  const d = S.tForm ||= {name:'', courseId:'', format:'stableford', date:today(), allowance:FORMATS.stableford.allow};
  if (!S.courses.length) return h('div',{class:'panel'}, h('div',{}, 'Add a course on the Courses tab first. Tournaments need its par, stroke index, rating and slope.'), h('a',{href:'#courses'},'Go to Courses'));
  const err = h('div',{class:'small',style:'color:var(--danger)'});
  return h('form',{class:'panel',onsubmit:async e=>{
      e.preventDefault();
      const c = byId('courses', d.courseId);
      if (!d.name.trim()) return err.textContent='Give the tournament a name.';
      if (!c) return err.textContent='Pick a course.';
      const id = uid();
      try { await store.set('tournaments', id, {name:d.name.trim(), courseId:c.id, course:snapshotCourse(c), format:d.format, allowance:+d.allowance||100, date:d.date||today(), status:'live', createdAt:Date.now()}); }
      catch(x){ return fail(x); }
      S.tForm=null; S.showNewT=false; S.selT=id; render();
    }},
    h('h3',{},'New tournament'),
    h('div',{class:'fields'},
      h('label',{class:'f'},'Name', h('input',{id:'t-name',value:d.name,placeholder:'Saturday Medal',oninput:e=>d.name=e.target.value})),
      h('label',{class:'f'},'Course', select('t-course', courseOptions(), d.courseId, v=>d.courseId=v, 'Choose a course')),
      h('label',{class:'f'},'Format', select('t-format', Object.entries(FORMATS).map(([k,f])=>({value:k,label:f.label})), d.format, v=>{d.format=v; d.allowance=FORMATS[v].allow; render();})),
      h('label',{class:'f'},'Handicap allowance %', h('input',{id:'t-allow',type:'number',min:0,max:100,value:d.allowance,oninput:e=>d.allowance=e.target.value})),
      h('label',{class:'f'},'Date', h('input',{id:'t-date',type:'date',value:d.date,oninput:e=>d.date=e.target.value}))),
    h('div',{class:'small muted'}, 'Allowances follow WHS recommendations: 95% for individual stroke play and Stableford, 85% for four-ball better ball.'),
    err, h('div',{}, h('button',{class:'primary',type:'submit'},'Create tournament')));
}
function viewTournament(main, t){
  const f = FORMATS[t.format] || FORMATS.stroke_gross;
  const entries = S.entries.filter(e=>e.tournamentId===t.id);
  const rows = leaderboard(t, entries);
  main.append(h('div',{}, h('button',{class:'ghost',onclick:()=>{S.selT=null; render();}}, '← All tournaments')));
  main.append(h('div',{class:'row between'},
    h('div',{}, h('div',{class:'row'}, h('h1',{},t.name), h('span',{class:'pill'+(t.status==='final'?'':' live')}, t.status==='final'?'Final':'Live')),
      h('div',{class:'muted'}, f.label+' · '+t.course.name+(t.course.tee?' ('+t.course.tee+')':'')+' · '+fmtDate(t.date)+' · '+t.allowance+'% allowance')),
    h('div',{class:'row'},
      h('button',{onclick:()=>store.update('tournaments',t.id,{status:t.status==='final'?'live':'final'}).catch(fail)}, t.status==='final'?'Reopen scoring':'Mark as final'),
      confirmBtn('t-'+t.id, 'Delete tournament', async ()=>{ try{ for (const e of entries) await store.remove('entries', e.id); await store.remove('tournaments', t.id);}catch(x){return fail(x);} S.selT=null; render(); }))));
  const lbPanel = h('div',{class:'panel'}, h('div',{class:'row between'}, h('h2',{},'Leaderboard'), h('span',{class:'small muted'}, f.kind==='points'?'Most points leads':'Lowest score leads')));
  if (!rows.length) lbPanel.append(h('div',{class:'small muted'},'Add players below to start the leaderboard.'));
  else lbPanel.append(lbTable(t, rows, true, r=>{ S.scoringEntry = r.members[0].id; render(); setTimeout(()=>document.getElementById('scoring')?.scrollIntoView({behavior:'smooth'}),30); }, rows.find(r=>r.members.some(m=>m.id===S.scoringEntry))?.key),
    h('div',{class:'small muted'}, 'Tap a row to enter that player’s scores.'));
  main.append(lbPanel);

  // scoring panel
  const e = entries.find(x=>x.id===S.scoringEntry);
  if (e){
    const holes = (e.holes||[]).slice(); while (holes.length<18) holes.push(null);
    const sp = h('div',{class:'panel',id:'scoring'},
      h('div',{class:'row between'}, h('h2',{},'Scoring: '+e.playerName), select('pick-entry', entries.map(x=>({value:x.id,label:x.playerName+(f.team&&x.team?' ('+x.team+')':'')})), e.id, v=>{S.scoringEntry=v; render();})),
      h('div',{class:'small muted'}, 'Course handicap '+(e.ch??0)+' · playing handicap '+e.ph+' · dots show strokes received'),
      t.status==='final' ? h('div',{class:'banner'},'This tournament is final. Reopen scoring to change scores.') : null);
    if (t.status!=='final') sp.append(holeEntry(t.course, holes, e.ph, nh => queueUpdate('entries', e.id, {holes: nh.slice(), updatedAt: Date.now()})));
    else sp.append(scorecardStrip(t.course, holes, e.ph));
    const complete = holes.every(Boolean);
    sp.append(h('div',{class:'row'},
      e.posted ? h('span',{class:'tag'},'Posted to handicap record') :
        h('button',{disabled:!complete || !e.playerId, title: !complete ? 'All 18 holes need a score' : null, onclick:async()=>{
          try { await store.set('rounds', uid(), {playerId:e.playerId, courseId:t.courseId, course:t.course, date:t.date, holes, source:t.name, createdAt:Date.now()}); await store.update('entries', e.id, {posted:true}); }
          catch(x){ return fail(x); }
          S.flash = e.playerName+'’s round was added to their handicap record.'; render(); }}, 'Post round to handicap record'),
      confirmBtn('e-'+e.id, 'Remove from tournament', async ()=>{ try{ await store.remove('entries', e.id);}catch(x){return fail(x);} S.scoringEntry=null; render(); })));
    main.append(sp);
  }
  main.append(addEntryForm(t, f, entries));
}
function addEntryForm(t, f, entries){
  const d = S.entryForm[t.id] ||= {playerId:'', newName:'', team:'', ch:''};
  const rec = records();
  const suggestCh = pid => { const r = rec[pid]; return r && r.index!=null ? courseHandicap(r.index, t.course) : null; };
  const err = h('div',{class:'small',style:'color:var(--danger)'});
  const taken = new Set(entries.map(e=>e.playerId));
  return h('form',{class:'panel',onsubmit:async ev=>{
      ev.preventDefault();
      let pid = d.playerId, name;
      try {
        if (pid==='__new'){ name = d.newName.trim(); if (!name) return err.textContent='Type the new player’s name.'; pid = uid(); await store.set('players', pid, {name, createdAt:Date.now()}); }
        else { const p = byId('players', pid); if (!p) return err.textContent='Pick a player.'; name = p.name; }
        if (f.team && !d.team.trim()) return err.textContent='Better ball needs a pair name. Give both partners the same pair name.';
        const ch = d.ch==='' ? (suggestCh(pid) ?? 0) : Math.round(+d.ch);
        await store.set('entries', uid(), {tournamentId:t.id, playerId:pid, playerName:name, team:d.team.trim(), ch, ph:playingHandicap(ch, t.allowance), holes:Array(18).fill(null), createdAt:Date.now()});
      } catch(x){ return fail(x); }
      S.entryForm[t.id] = {playerId:'', newName:'', team:f.team ? d.team : '', ch:''}; render();
    }},
    h('h3',{},'Add a player'),
    h('div',{class:'fields'},
      h('label',{class:'f'},'Player', select('e-player', [...playerOptions().filter(o=>!taken.has(o.value)), {value:'__new',label:'+ New player…'}], d.playerId, v=>{d.playerId=v; d.ch=''; render();}, 'Choose a player')),
      d.playerId==='__new' ? h('label',{class:'f'},'New player name', h('input',{id:'e-newname',value:d.newName,oninput:e=>d.newName=e.target.value})) : null,
      f.team ? h('label',{class:'f'},'Pair name', h('input',{id:'e-team',value:d.team,placeholder:'e.g. Team A',oninput:e=>d.team=e.target.value,list:'teams'}),
        h('datalist',{id:'teams'}, [...new Set(entries.map(e=>e.team).filter(Boolean))].map(x=>h('option',{value:x})))) : null,
      h('label',{class:'f'},'Course handicap', h('input',{id:'e-ch',type:'number',value:d.ch,placeholder: d.playerId && d.playerId!=='__new' && suggestCh(d.playerId)!=null ? String(suggestCh(d.playerId)) : '0', oninput:e=>d.ch=e.target.value}))),
    h('div',{class:'small muted'}, 'Leave course handicap blank to use the player’s current index on this course (shown as the hint). Playing handicap is then '+t.allowance+'% of it.'),
    err, h('div',{}, h('button',{class:'primary',type:'submit'},'Add to tournament')));
}
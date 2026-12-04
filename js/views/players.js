/* ======================= PLAYERS & HANDICAPS ======================= */
function viewPlayers(main){
  const p = S.selP && byId('players', S.selP);
  if (p) return viewPlayer(main, p);
  S.selP = null;
  const rec = records();
  main.append(h('div',{}, h('h1',{},'Handicaps'), h('div',{class:'muted'},'Each index is worked out from rounds in the last 12 months, once a player has 3.')));
  const d = S.pForm ||= {name:''};
  main.append(h('form',{class:'panel',onsubmit:async e=>{ e.preventDefault(); if(!d.name.trim()) return; try{ await store.set('players', uid(), {name:d.name.trim(), createdAt:Date.now()}); }catch(x){return fail(x);} d.name=''; render(); }},
    h('div',{class:'row'}, h('input',{id:'p-name',placeholder:'Player name',value:d.name,oninput:e=>d.name=e.target.value,style:'flex:1'}), h('button',{class:'primary',type:'submit'},'Add player'))));
  if (!S.players.length){ main.append(h('div',{class:'empty'},'No players yet. Add one above, then record rounds on the Add round tab.')); return; }
  const list = S.players.slice().sort((a,b)=>a.name.localeCompare(b.name));
  main.append(h('div',{class:'panel'}, h('div',{class:'scroll'}, h('table',{},
    h('thead',{}, h('tr',{}, h('th',{},'Player'), h('th',{class:'r'},'Index'), h('th',{class:'r'},'Rounds (12 mo)'), h('th',{class:'r'},'Last played'))),
    h('tbody',{}, list.map(pl=>{ const r = rec[pl.id];
      return h('tr',{class:'click',onclick:()=>{S.selP=pl.id; render(); window.scrollTo(0,0);}},
        h('td',{}, pl.name),
        h('td',{class:'r'}, r.index!=null ? h('span',{class:'num',style:'font-size:20px;font-weight:700'}, idxText(r.index)) : h('span',{class:'small muted'}, r.need+' more round'+(r.need>1?'s':'')+' needed')),
        h('td',{class:'r num'}, r.window.length),
        h('td',{class:'r small'}, r.rounds[0] ? fmtDate(r.rounds[0].date) : '–')); }))))));
}
function viewPlayer(main, p){
  const r = records()[p.id];
  main.append(h('div',{}, h('button',{class:'ghost',onclick:()=>{S.selP=null; render();}}, '← All players')));
  const n = r.window.length;
  let how = r.index==null ? 'Record '+r.need+' more round'+(r.need>1?'s':'')+' to get a handicap index.' : (()=>{ const [k,adj]=WHS_TABLE[n]; return 'Average of your lowest '+(k===1?'differential':k+' differentials')+' from your last '+n+' round'+(n>1?'s':'')+(adj?', '+adj.toFixed(1)+' adjustment':'')+'.'; })();
  main.append(h('div',{class:'panel'},
    h('div',{class:'row between'}, h('h1',{},p.name), h('div',{class:'row'},
      h('button',{class:'primary',type:'button',onclick:()=>{S.draft={playerId:p.id, courseId:S.draft?.courseId||'', date:today(), holes:Array(18).fill(null)}; location.hash='#round';}},'Add a round'),
      confirmBtn('p-'+p.id, 'Delete player', async ()=>{ try{ for (const x of S.rounds.filter(x=>x.playerId===p.id)) await store.remove('rounds', x.id); await store.remove('players', p.id);}catch(e){return fail(e);} S.selP=null; render(); }))),
    h('div',{class:'row',style:'align-items:flex-end;gap:24px'},
      h('div',{}, h('div',{class:'small muted'},'Handicap index'), h('div',{class:'big'}, idxText(r.index))),
      h('div',{class:'small muted',style:'max-width:44ch'}, how)),
    S.courses.length && r.index!=null ? h('div',{class:'totals'}, S.courses.map(c=>h('div',{class:'stat'}, h('div',{class:'k'}, c.name+(c.tee?' · '+c.tee:'')), h('div',{class:'v'}, courseHandicap(r.index, snapshotCourse(c))), h('div',{class:'small muted'},'course handicap')))) : null));
  const hist = h('div',{class:'panel'}, h('div',{class:'row between'}, h('h2',{},'Round history'), h('span',{class:'small muted'},'★ counts toward the current index')));
  if (!r.rounds.length) hist.append(h('div',{class:'small muted'},'No rounds recorded yet.'));
  else {
    const t = dms(today());
    const tbody = h('tbody',{});
    for (const x of r.rounds){
      const old = t - dms(x.date) > 365*DAY;
      const open = S.openRound===x.id;
      tbody.append(h('tr',{class:'click'+(open?' sel':''),style: old?'opacity:.55':null, onclick:()=>{S.openRound = open?null:x.id; render();}},
        h('td',{}, r.counted.has(x) ? h('span',{class:'tag',title:'Counts toward index'},'★ ') : null, fmtDate(x.date)),
        h('td',{}, x.course.name, x.source ? h('div',{class:'small muted'}, x.source) : null),
        h('td',{class:'r num',style:'font-size:18px'}, x.gross), h('td',{class:'r num'}, x.ags), h('td',{class:'r num'}, x.diff.toFixed(1)), h('td',{class:'r num'}, x.pts),
        h('td',{class:'r small muted'}, old ? 'Over 1 yr' : '')));
      if (open) tbody.append(h('tr',{}, h('td',{colspan:7}, h('div',{class:'stack'},
        scorecardStrip(x.course, x.holes, x.ch ?? 0),
        h('div',{class:'row between small muted'}, h('span',{}, 'Rating '+x.course.rating+' · slope '+x.course.slope+' · course handicap at the time '+(x.ch??'none (par + 5 cap)')),
          confirmBtn('r-'+x.id, 'Delete round', ()=>store.remove('rounds', x.id).catch(fail)))))));
    }
    hist.append(h('div',{class:'scroll'}, h('table',{}, h('thead',{}, h('tr',{}, h('th',{},'Date'), h('th',{},'Course'), h('th',{class:'r'},'Gross'), h('th',{class:'r',title:'Adjusted gross score'},'Adj.'), h('th',{class:'r'},'Diff'), h('th',{class:'r'},'Stbl'), h('th',{}))), tbody)));
  }
  main.append(hist);
  main.append(howItWorks());
}
function howItWorks(){
  return h('details',{class:'panel'}, h('summary',{},'How the handicap is calculated'),
    h('div',{class:'small stack',style:'max-width:70ch'},
      h('div',{}, 'Score differential = (113 ÷ slope) × (adjusted gross score − course rating). Each hole is capped at net double bogey (par + 2 + strokes received). Before a player has an index, the cap is par + 5.'),
      h('div',{}, 'The index uses the most recent 20 rounds from the last 12 months. With 3 rounds it is the lowest differential − 2.0; 4 rounds lowest − 1.0; 5 rounds lowest; 6 rounds average of lowest 2 − 1.0; 7–8 lowest 2; 9–11 lowest 3; 12–14 lowest 4; 15–16 lowest 5; 17–18 lowest 6; 19 lowest 7; 20 lowest 8. Maximum 54.0.'),
      h('div',{}, 'Course handicap = index × slope ÷ 113 + (course rating − par). Stableford points per hole = 2 + par + strokes received − strokes taken (never below 0).')));
}
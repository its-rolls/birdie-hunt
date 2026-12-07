function courseOptions(){ return S.courses.slice().sort((a,b)=>a.name.localeCompare(b.name)).map(c=>({value:c.id, label:c.name+(c.tee?' · '+c.tee:'')})); }
function playerOptions(){ return S.players.slice().sort((a,b)=>a.name.localeCompare(b.name)).map(p=>({value:p.id, label:p.name})); }
function snapshotCourse(c){ return {name:c.name, tee:c.tee||'', rating:+c.rating, slope:+c.slope, par:c.par.map(Number), si:c.si.map(Number)}; }

function scorecardStrip(course, holes, ph){
  const half = (a,b) => { const r=[]; for(let i=a;i<b;i++) r.push(i); return r; };
  const head = h('tr',{}, h('th',{},'Hole'), half(0,9).map(i=>h('th',{},i+1)), h('th',{class:'tot'},'Out'), half(9,18).map(i=>h('th',{},i+1)), h('th',{class:'tot'},'In'), h('th',{class:'tot'},'Tot'));
  const parRow = h('tr',{}, h('td',{},'Par'), half(0,9).map(i=>h('td',{},course.par[i])), h('td',{class:'tot'},sum(course.par.slice(0,9))), half(9,18).map(i=>h('td',{},course.par[i])), h('td',{class:'tot'},sum(course.par.slice(9))), h('td',{class:'tot'},parTotal(course)));
  const mark = i => { const s=holes[i]; if(!s) return h('span',{class:'mk'},'·'); const d=s-course.par[i];
    return h('span',{class:'mk'+(d<=-2?' e':d===-1?' b':d===1?' bo':d>=2?' db':'')}, s); };
  const sRow = h('tr',{}, h('td',{},'Score'), half(0,9).map(i=>h('td',{},mark(i))), h('td',{class:'tot'},sum(holes.slice(0,9))||'–'), half(9,18).map(i=>h('td',{},mark(i))), h('td',{class:'tot'},sum(holes.slice(9))||'–'), h('td',{class:'tot'},sum(holes)||'–'));
  const rows = [head, parRow, sRow];
  if (ph!=null){
    const p = i => holes[i] ? stablefordPts(holes[i], course.par[i], strokesOnHole(ph, course.si[i])) : '';
    const pts = a => sum(a.map(p));
    rows.push(h('tr',{}, h('td',{},'Pts'), half(0,9).map(i=>h('td',{class:'small muted'},p(i))), h('td',{class:'tot'},pts(half(0,9))), half(9,18).map(i=>h('td',{class:'small muted'},p(i))), h('td',{class:'tot'},pts(half(9,18))), h('td',{class:'tot'},pts(half(0,18)))));
  }
  return h('div',{class:'scroll'}, h('table',{class:'sc'}, h('tbody',{}, rows)));
}

// Hole-by-hole entry with steppers. onChange(newHoles) is called on every tap.
function holeEntry(course, holes, ph, onChange){
  const box = h('div',{class:'holes'});
  const draw = () => {
    box.replaceChildren();
    for (let i=0;i<18;i++){
      const rec = strokesOnHole(ph, course.si[i]);
      const s = holes[i];
      const set = v => { holes[i] = v; onChange(holes); draw(); };
      const pts = s ? stablefordPts(s, course.par[i], rec) : null;
      box.append(h('div',{class:'hole'},
        h('div',{class:'hn'}, i+1),
        h('div',{class:'meta'}, h('b',{},'Par '+course.par[i]), ' · SI '+course.si[i], rec ? h('div',{class:'dots', title: rec+' stroke'+(Math.abs(rec)>1?'s':'')+' received'}, rec>0 ? '●'.repeat(rec)+' +'+rec : '−'+(-rec)) : null),
        h('div',{class:'step'},
          h('button',{type:'button','aria-label':'Hole '+(i+1)+' one fewer', disabled: !s, onclick:()=>set(s>1 ? s-1 : null)}, '−'),
          h('span',{class:'v'}, s ? (()=>{const d=s-course.par[i]; return h('span',{class:'mk'+(d<=-2?' e':d===-1?' b':d===1?' bo':d>=2?' db':'')}, s);})() : h('span',{class:'muted'},'–')),
          h('button',{type:'button','aria-label':'Hole '+(i+1)+' one more', onclick:()=>set(s ? Math.min(s+1,20) : course.par[i])}, '+')),
        h('div',{class:'pts'}, pts==null ? '' : [h('b',{},pts), 'pts'])));
      if (i===8 || i===17){
        const a = i===8 ? 0 : 9, b = i===8 ? 9 : 18;
        const sc = holes.slice(a,b), pp = sum(course.par.slice(a,b));
        const ptsSum = sum(sc.map((x,j)=> x ? stablefordPts(x, course.par[a+j], strokesOnHole(ph, course.si[a+j])) : 0));
        box.append(h('div',{class:'sub'}, h('span',{}, i===8?'Out':'In'), h('span',{class:'num'}, (sum(sc)||'–')+' · par '+pp+' · '+ptsSum+' pts')));
      }
    }
  };
  draw();
  return box;
}

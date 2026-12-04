const FORMATS = {
  stroke_gross:  {label:'Stroke play (gross)',          team:false, kind:'topar',  net:false, allow:100},
  stroke_net:    {label:'Stroke play (net)',            team:false, kind:'topar',  net:true,  allow:95},
  stableford:    {label:'Stableford',                   team:false, kind:'points', allow:95},
  bb_stableford: {label:'Better ball Stableford (pairs)',team:true, kind:'points', allow:85},
  bb_net:        {label:'Better ball stroke play (pairs)',team:true, kind:'topar', net:true, allow:85},
};
// WHS: number of differentials -> [how many lowest to average, adjustment]
const WHS_TABLE = {3:[1,-2],4:[1,-1],5:[1,0],6:[2,-1],7:[2,0],8:[2,0],9:[3,0],10:[3,0],11:[3,0],12:[4,0],13:[4,0],14:[4,0],15:[5,0],16:[5,0],17:[6,0],18:[6,0],19:[7,0],20:[8,0]};
const DAY = 86400000;
const sum = a => a.reduce((s,x)=>s+(+x||0),0);
const round1 = x => Math.round(x*10)/10;
const parTotal = c => sum(c.par);
function strokesOnHole(ph, si){
  if (ph==null || isNaN(ph)) return 0;
  ph = Math.round(ph);
  if (ph >= 0) return Math.floor(ph/18) + (si <= ph%18 ? 1 : 0);
  const p = -ph; return -(Math.floor(p/18) + ((19-si) <= p%18 ? 1 : 0));
}
function courseHandicap(index, c){ return index==null ? null : Math.round(index*c.slope/113 + (c.rating - parTotal(c))); }
function playingHandicap(ch, allowance){ return ch==null ? 0 : Math.round(ch*allowance/100); }
function stablefordPts(s, par, rec){ return s ? Math.max(0, 2 + par + rec - s) : 0; }
// Adjusted gross score: net double bogey cap per hole (par + 5 before a handicap exists); unplayed holes count as net par.
function adjustedGross(holes, c, ch){
  let t = 0;
  for (let i=0;i<18;i++){
    const par=c.par[i], rec = ch==null ? 0 : strokesOnHole(ch, c.si[i]);
    const cap = ch==null ? par+5 : par+2+rec, s = holes[i];
    t += s ? Math.min(s, cap) : par+rec;
  }
  return t;
}
function differential(ags, c){ return round1((113/c.slope)*(ags - c.rating)); }
function handicapIndex(diffs){
  const n = Math.min(diffs.length, 20);
  if (n < 3) return null;
  const [k, adj] = WHS_TABLE[n];
  const low = diffs.slice(0, 20).slice().sort((a,b)=>a-b).slice(0,k);
  return Math.min(54, round1(sum(low)/k + adj));
}
const dms = d => Date.parse(d+'T12:00:00Z');
// rounds: [{date, holes, course}] ; returns enriched rounds + current index
function playerRecord(rounds, today){
  const asc = rounds.slice().sort((a,b)=> a.date===b.date ? (a.createdAt||0)-(b.createdAt||0) : dms(a.date)-dms(b.date));
  const out = [];
  for (const r of asc){
    const prior = out.filter(p => dms(p.date) <= dms(r.date) && dms(r.date)-dms(p.date) <= 365*DAY).reverse();
    const idxBefore = handicapIndex(prior.map(p=>p.diff));
    const ch = courseHandicap(idxBefore, r.course);
    const gross = sum(r.holes);
    const ags = adjustedGross(r.holes, r.course, ch);
    const diff = differential(ags, r.course);
    const pts = sum(r.holes.map((s,i)=>stablefordPts(s, r.course.par[i], strokesOnHole(ch ?? 0, r.course.si[i]))));
    out.push({...r, idxBefore, ch, gross, ags, diff, pts});
  }
  const t = dms(today);
  const window = out.filter(r => t - dms(r.date) <= 365*DAY && dms(r.date) <= t).reverse().slice(0,20);
  const index = handicapIndex(window.map(r=>r.diff));
  const counted = new Set();
  if (index!=null){ const [k] = WHS_TABLE[window.length]; window.slice().sort((a,b)=>a.diff-b.diff).slice(0,k).forEach(r=>counted.add(r)); }
  return {rounds: out.reverse(), window, index, counted, need: Math.max(0, 3-window.length)};
}
function leaderboard(t, entries){
  const c = t.course, f = FORMATS[t.format] || FORMATS.stroke_gross;
  const units = new Map();
  for (const e of entries){
    const key = f.team ? ((e.team||'').trim() || e.playerName) : e.id;
    if (!units.has(key)) units.set(key, {key, name: f.team ? ((e.team||'').trim() || e.playerName) : e.playerName, members:[]});
    units.get(key).members.push(e);
  }
  const rows = [];
  for (const u of units.values()){
    let total=0, thru=0, gross=0;
    for (let i=0;i<18;i++){
      const vals = u.members.filter(m=>m.holes && m.holes[i]).map(m=>{
        const s=m.holes[i], rec=strokesOnHole(m.ph, c.si[i]);
        if (f.kind==='points') return stablefordPts(s, c.par[i], rec);
        return (f.net ? s-rec : s) - c.par[i];
      });
      if (!vals.length) continue;
      thru++;
      total += f.kind==='points' ? Math.max(...vals) : Math.min(...vals);
      if (!f.team) gross += u.members[0].holes[i];
    }
    rows.push({...u, total, thru, gross});
  }
  rows.sort((a,b)=>{
    if (!!a.thru !== !!b.thru) return a.thru ? -1 : 1;
    const d = f.kind==='points' ? b.total-a.total : a.total-b.total;
    return d || b.thru-a.thru || a.name.localeCompare(b.name);
  });
  rows.forEach((r,i)=>{
    const tie = rows.filter(o=>o.thru && o.total===r.total).length>1;
    const first = rows.findIndex(o=>o.thru && o.total===r.total);
    r.pos = !r.thru ? '–' : (tie?'T':'') + (first+1);
  });
  return rows;
}
const toPar = n => n===0 ? 'E' : n>0 ? '+'+n : '−'+(-n);

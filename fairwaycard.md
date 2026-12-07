<title>Fairway Card</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Inter:wght@400;500;600&display=swap">
<style>
/* Layout: a scorecard app. Sticky tab bar, one working column, tables scroll inside their own frames. */
:root{
  --paper:#f5f7f2; --card:#ffffff; --ink:#17231c; --muted:#5b6a60; --line:#d7dfd5;
  --accent:#1d6b45; --accent-ink:#ffffff; --accent-soft:#e3efe6; --flag:#b8901a;
  --birdie:#c0392b; --danger:#b03a2e; --live:#d0342c;
  --display:"Barlow Condensed","Arial Narrow",system-ui,sans-serif;
  --body:"Inter",system-ui,-apple-system,"Segoe UI",sans-serif;
}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){
  --paper:#0f1612; --card:#17211b; --ink:#e5ece6; --muted:#9aa99f; --line:#2b3a31;
  --accent:#4cbd84; --accent-ink:#0b1510; --accent-soft:#1f3328; --flag:#e2bd45;
  --birdie:#ff7a6b; --danger:#ff8a7d; --live:#ff6159; color-scheme:dark}}
:root[data-theme="dark"]{
  --paper:#0f1612; --card:#17211b; --ink:#e5ece6; --muted:#9aa99f; --line:#2b3a31;
  --accent:#4cbd84; --accent-ink:#0b1510; --accent-soft:#1f3328; --flag:#e2bd45;
  --birdie:#ff7a6b; --danger:#ff8a7d; --live:#ff6159; color-scheme:dark}
*{box-sizing:border-box}
body{background:var(--paper);color:var(--ink);font-family:var(--body);font-size:15px;line-height:1.5}
body::before{content:"";position:fixed;inset:0 0 auto;height:env(safe-area-inset-top,0px);z-index:10;background:var(--card)}
.wrap{max-width:960px;margin:0 auto;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}
header.top{position:sticky;top:env(safe-area-inset-top,0px);z-index:5;background:var(--card);border-bottom:1px solid var(--line)}
header.top .wrap{display:flex;align-items:center;gap:16px;flex-wrap:wrap;padding-block:10px}
.brand{font-family:var(--display);font-weight:700;font-size:24px;letter-spacing:.02em;display:flex;align-items:center;gap:8px}
.brand svg{flex:none}
nav.tabs{display:flex;gap:4px;flex-wrap:wrap;margin-left:auto}
nav.tabs a{font-family:var(--display);font-weight:600;font-size:17px;letter-spacing:.04em;text-transform:uppercase;color:var(--muted);text-decoration:none;padding:6px 12px;border-radius:6px}
nav.tabs a[aria-current="page"]{background:var(--accent);color:var(--accent-ink)}
nav.tabs a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--flag);outline-offset:2px}
main{padding-block:20px 60px;display:flex;flex-direction:column;gap:20px}
h1,h2,h3{font-family:var(--display);font-weight:700;letter-spacing:.01em;line-height:1.1;margin:0;text-wrap:balance}
h1{font-size:32px} h2{font-size:24px} h3{font-size:19px}
.muted{color:var(--muted)} .small{font-size:13px}
.row{display:flex;gap:12px;align-items:center;flex-wrap:wrap}
.row.between{justify-content:space-between}
.stack{display:flex;flex-direction:column;gap:12px}
.panel{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:16px;display:flex;flex-direction:column;gap:12px;min-width:0}
.grid2{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px}
.banner{font-size:13px;padding:8px 12px;border-radius:8px;background:var(--accent-soft);color:var(--ink)}
.banner.err{background:transparent;border:1px solid var(--danger);color:var(--danger)}
label.f{display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);min-width:0}
input,select{font:inherit;font-size:15px;color:var(--ink);background:var(--paper);border:1px solid var(--line);border-radius:6px;padding:8px 10px;min-width:0;text-transform:none;letter-spacing:0}
.fields{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px}
button{font:inherit;font-weight:600;font-size:14px;cursor:pointer;border-radius:6px;border:1px solid var(--line);background:var(--card);color:var(--ink);padding:8px 14px}
button.primary{background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}
button.ghost{background:transparent;border-color:transparent;color:var(--accent);padding:6px 8px}
button.danger{color:var(--danger);border-color:var(--danger);background:transparent}
button:disabled{opacity:.45;cursor:not-allowed}
.pill{display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;padding:2px 8px;border-radius:99px;border:1px solid var(--line);color:var(--muted)}
.pill.live{color:var(--live);border-color:var(--live)}
.pill.live::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--live);animation:pulse 1.6s infinite}
@keyframes pulse{50%{opacity:.25}}
@media (prefers-reduced-motion:reduce){.pill.live::before{animation:none}}
.num{font-family:var(--display);font-variant-numeric:tabular-nums}
.big{font-family:var(--display);font-weight:700;font-size:56px;line-height:1;font-variant-numeric:tabular-nums}
.scroll{overflow-x:auto;-webkit-overflow-scrolling:touch}
table{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums}
th{font-size:11px;text-transform:uppercase;letter-spacing:.07em;color:var(--muted);font-weight:600;text-align:left;padding:6px 8px;border-bottom:1px solid var(--line);white-space:nowrap}
td{padding:8px;border-bottom:1px solid var(--line);vertical-align:middle}
td.r,th.r{text-align:right} td.c,th.c{text-align:center}
tr.click{cursor:pointer} tr.click:hover td{background:var(--accent-soft)}
tr.sel td{background:var(--accent-soft)}
.lb td.pos{font-family:var(--display);font-weight:600;font-size:17px;width:48px}
.lb td.score{font-family:var(--display);font-weight:700;font-size:20px;text-align:right}
.under{color:var(--birdie)}
/* scorecard strip */
table.sc{width:auto;min-width:100%;font-size:13px}
table.sc th,table.sc td{text-align:center;padding:4px 3px;min-width:28px;border-bottom:1px solid var(--line)}
table.sc th:first-child,table.sc td:first-child{text-align:left;min-width:56px;color:var(--muted);font-size:11px;text-transform:uppercase;letter-spacing:.06em}
table.sc .tot{font-weight:700;background:var(--accent-soft)}
.mk{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;font-family:var(--display);font-weight:600;font-size:15px}
.mk.b{border:1.5px solid var(--birdie);border-radius:50%;color:var(--birdie)}
.mk.e{border:1.5px solid var(--birdie);border-radius:50%;color:var(--birdie);box-shadow:0 0 0 2px var(--card),0 0 0 3.5px var(--birdie)}
.mk.bo{border:1.5px solid var(--ink)}
.mk.db{border:1.5px solid var(--ink);box-shadow:0 0 0 2px var(--card),0 0 0 3.5px var(--ink)}
/* hole entry */
.holes{display:flex;flex-direction:column}
.hole{display:grid;grid-template-columns:42px 1fr auto 44px;gap:8px;align-items:center;padding:6px 0;border-bottom:1px solid var(--line)}
.hole .hn{font-family:var(--display);font-weight:700;font-size:22px;text-align:center}
.hole .meta{font-size:12px;color:var(--muted);line-height:1.3;min-width:0}
.hole .meta b{color:var(--ink);font-weight:600}
.dots{color:var(--flag);letter-spacing:1px}
.step{display:flex;align-items:center;gap:4px}
.step button{width:40px;height:40px;padding:0;font-size:20px;line-height:1;border-radius:50%}
.step .v{width:40px;text-align:center}
.pts{text-align:right;font-size:12px;color:var(--muted);line-height:1.2}
.pts b{display:block;font-family:var(--display);font-size:18px;color:var(--ink)}
.sub{display:flex;justify-content:space-between;padding:8px 4px;font-family:var(--display);font-weight:600;font-size:17px;background:var(--accent-soft);border-radius:6px;margin-block:6px}
.totals{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:10px}
.stat{border:1px solid var(--line);border-radius:8px;padding:8px 10px}
.stat .k{font-size:11px;text-transform:uppercase;letter-spacing:.07em;color:var(--muted);font-weight:600}
.stat .v{font-family:var(--display);font-weight:700;font-size:26px;font-variant-numeric:tabular-nums}
.empty{padding:20px;text-align:center;color:var(--muted);border:1px dashed var(--line);border-radius:10px}
.tag{font-size:11px;font-weight:700;color:var(--accent)}
details summary{cursor:pointer;font-weight:600}
.pairs{display:grid;grid-template-columns:repeat(9,minmax(44px,1fr));gap:6px}
.pairs input{padding:6px 4px;text-align:center}
.pairs .hl{font-size:11px;text-align:center;color:var(--muted)}
@media (max-width:520px){h1{font-size:28px}.big{font-size:46px}nav.tabs{margin-left:0;width:100%}nav.tabs a{flex:1;text-align:center;padding:6px 4px;font-size:15px}}
</style>

<header class="top"><div class="wrap">
  <div class="brand"><svg width="22" height="26" viewBox="0 0 22 26" aria-hidden="true"><line x1="5" y1="2" x2="5" y2="24" stroke="currentColor" stroke-width="2"/><path d="M6 3 L20 7.5 L6 12 Z" fill="var(--flag)"/><ellipse cx="9" cy="24" rx="8" ry="1.6" fill="var(--accent)"/></svg>Fairway Card</div>
  <nav class="tabs" aria-label="Sections">
    <a href="#live" data-v="live">Live</a>
    <a href="#players" data-v="players">Handicaps</a>
    <a href="#round" data-v="round">Add round</a>
    <a href="#courses" data-v="courses">Courses</a>
  </nav>
</div></header>
<div class="wrap"><main id="main"><div class="empty">Loading your courses, players and tournaments…</div></main></div>

<script>
/* ======================= GOLF CORE (pure functions) ======================= */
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
/* ======================= END CORE ======================= */

const COLLS = ['courses','players','rounds','tournaments','entries'];
const S = {courses:[],players:[],rounds:[],tournaments:[],entries:[], loaded:{}, mode:'loading', err:null,
  view:'live', selT:null, selP:null, scoringEntry:null, showNewT:false, showNewC:false, confirm:null,
  draft:null, courseForm:null, entryForm:{}, flash:null};
const today = () => new Date().toISOString().slice(0,10);
const uid = () => Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const byId = (coll,id) => S[coll].find(x=>x.id===id);

/* ---------- store: shared database when the viewer provides one, this device otherwise ---------- */
let store;
function localStore(){
  let data = {};
  try { data = JSON.parse(localStorage.getItem('fairway-card') || '{}'); } catch(e){}
  const subs = {};
  const save = () => { try { localStorage.setItem('fairway-card', JSON.stringify(data)); } catch(e){} };
  const emit = c => (subs[c]||[]).forEach(cb => cb(Object.entries(data[c]||{}).map(([id,d])=>({id,...d}))));
  return { mode:'local',
    watch(c, cb){ (subs[c] ||= []).push(cb); setTimeout(()=>emit(c)); return ()=>{}; },
    async set(c,id,d){ (data[c] ||= {})[id] = d; save(); emit(c); },
    async update(c,id,d){ (data[c] ||= {})[id] = {...(data[c][id]||{}), ...d}; save(); emit(c); },
    async remove(c,id){ if (data[c]) delete data[c][id]; save(); emit(c); } };
}
async function initStore(){
  let db = null;
  try { db = window.claude && window.claude.use ? await window.claude.use('db') : null; } catch(e){ db = null; }
  if (db){
    store = { mode:'shared',
      watch(c, cb, err){ return db.collection(c).onSnapshot(s => cb(s.docs.map(d => ({id:d.id, ...d.data()}))), err); },
      set:(c,id,d)=>db.collection(c).doc(id).set(d),
      update:(c,id,d)=>db.collection(c).doc(id).update(d),
      remove:(c,id)=>db.collection(c).doc(id).delete() };
  } else store = localStore();
  S.mode = store.mode;
  const timer = setTimeout(()=>{ if (COLLS.some(c=>!S.loaded[c])){ S.err = 'The scorebook is taking a long time to load. Check your connection; scores already entered are safe.'; render(); } }, 10000);
  for (const c of COLLS){
    store.watch(c, docs => { S[c] = docs; S.loaded[c] = true; if (COLLS.every(k=>S.loaded[k])) { clearTimeout(timer); S.err=null; } scheduleRender(); },
      e => { clearTimeout(timer); S.err = 'Could not load '+c+': '+(e && e.message || 'unknown error'); render(); });
  }
}
function fail(e){ S.err = 'That change was not saved: ' + (e && (e.message||e.code) || 'unknown error') + '. Try again.'; render(); }
const pending = {};
function queueUpdate(c, id, data){
  const k = c+'/'+id;
  if (pending[k]) { pending[k].next = {...(pending[k].next||{}), ...data}; return; }
  pending[k] = {next:null};
  store.update(c, id, data).catch(fail).finally(()=>{ const n = pending[k].next; delete pending[k]; if (n) queueUpdate(c,id,n); });
}

/* ---------- tiny DOM helper (text is always set as text) ---------- */
function h(tag, attrs, ...kids){
  const el = document.createElement(tag);
  for (const [k,v] of Object.entries(attrs||{})){
    if (v==null || v===false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k==='class') el.className = v;
    else if (k==='value') el.value = v;
    else el.setAttribute(k, v===true ? '' : v);
  }
  for (const kid of kids.flat()){ if (kid==null || kid===false) continue; el.append(kid.nodeType ? kid : document.createTextNode(String(kid))); }
  return el;
}
function confirmBtn(key, label, action){
  if (S.confirm === key) return h('span',{class:'row'}, h('button',{class:'danger',onclick:()=>{S.confirm=null; action();}},'Yes, delete'), h('button',{class:'ghost',onclick:()=>{S.confirm=null;render();}},'Cancel'));
  return h('button',{class:'ghost',onclick:(ev)=>{ev.stopPropagation(); S.confirm=key; render();}}, label);
}
function select(id, options, value, onchange, placeholder){
  return h('select',{id, onchange:e=>onchange(e.target.value)},
    placeholder ? h('option',{value:''},placeholder) : null,
    options.map(o=>h('option',{value:o.value, selected: o.value===value}, o.label)));
}
const fmtDate = d => new Date(dms(d)).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
const idxText = i => i==null ? '–' : (i<0 ? '+'+(-i).toFixed(1) : i.toFixed(1));

/* ---------- player records (memoised per render) ---------- */
let recCache = null;
function records(){
  if (recCache) return recCache;
  recCache = {};
  for (const p of S.players) recCache[p.id] = playerRecord(S.rounds.filter(r=>r.playerId===p.id && r.course && r.holes), today());
  return recCache;
}

/* ---------- render loop ---------- */
let renderQueued = false, dirtyWhileTyping = false;
function scheduleRender(){ if (renderQueued) return; renderQueued = true; requestAnimationFrame(()=>{ renderQueued=false; render(true); }); }
function typing(){ const a = document.activeElement; return a && (a.tagName==='INPUT' && a.type!=='button') && document.getElementById('main').contains(a); }
document.addEventListener('focusout', ()=>{ setTimeout(()=>{ if (dirtyWhileTyping && !typing()){ dirtyWhileTyping=false; render(); } }, 0); });
function render(fromData){
  if (fromData && typing()) { dirtyWhileTyping = true; return; }
  dirtyWhileTyping = false;
  recCache = null;
  const v = (location.hash||'#live').slice(1);
  S.view = ['live','players','round','courses'].includes(v) ? v : 'live';
  document.querySelectorAll('nav.tabs a').forEach(a => { if (a.dataset.v===S.view) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current'); });
  const main = document.getElementById('main');
  const y = window.scrollY;
  main.replaceChildren();
  if (S.err) main.append(h('div',{class:'banner err',role:'alert'}, S.err));
  if (S.mode==='local') main.append(h('div',{class:'banner'}, 'Saved on this device only. Open this page on claude.ai while signed in to share live scores with other people.'));
  if (S.flash) { main.append(h('div',{class:'banner',role:'status'}, S.flash)); }
  if (!COLLS.every(c=>S.loaded[c])) { main.append(h('div',{class:'empty'},'Loading your courses, players and tournaments…')); return; }
  ({live:viewLive, players:viewPlayers, round:viewRound, courses:viewCourses})[S.view](main);
  window.scrollTo(0,y);
}
window.addEventListener('hashchange', ()=>{ S.flash=null; S.confirm=null; render(); window.scrollTo(0,0); });

/* ---------- shared pieces ---------- */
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

/* ======================= LIVE / TOURNAMENTS ======================= */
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

  // scoring average for all players 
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

/* ======================= ADD ROUND ======================= */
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
  const d = S.courseForm ||= {name:'', tee:'', rating:'', slope:'', par:[4,4,3,5,4,4,3,4,5, 4,3,5,4,4,4,3,5,4], si:[7,3,15,11,1,9,17,5,13, 8,16,12,2,6,10,18,14,4]};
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
      h('label',{class:'f'},'Tee', h('input',{id:'c-tee',value:d.tee,placeholder:'White',oninput:e=>d.tee=e.target.value})),
      h('label',{class:'f'},'Course rating', h('input',{id:'c-rating',type:'number',step:'0.1',value:d.rating,placeholder:'71.8',oninput:e=>d.rating=e.target.value})),
      h('label',{class:'f'},'Slope rating', h('input',{id:'c-slope',type:'number',value:d.slope,placeholder:'128',oninput:e=>d.slope=e.target.value}))),
    grid('par','Par'), grid('si','Stroke index'),
    err, h('div',{}, h('button',{class:'primary',type:'submit'},'Save course')));
}

render();
initStore();
</script>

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

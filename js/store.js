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
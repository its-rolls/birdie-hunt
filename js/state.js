const COLLS = ['courses','players','rounds','tournaments','entries'];
const S = {courses:[],players:[],rounds:[],tournaments:[],entries:[], loaded:{}, mode:'loading', err:null,
  view:'live', selT:null, selP:null, scoringEntry:null, showNewT:false, showNewC:false, confirm:null,
  draft:null, courseForm:null, entryForm:{}, flash:null};
const today = () => new Date().toISOString().slice(0,10);
const uid = () => Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const byId = (coll,id) => S[coll].find(x=>x.id===id);



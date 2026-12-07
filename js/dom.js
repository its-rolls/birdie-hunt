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

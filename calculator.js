'use strict';
(() => {
 const el = id => document.getElementById(id);
 const form = el('weight-form'), status = el('calc-status'), result = el('result');
 const KG_PER_LB = 0.45359237;
 const now = new Date();
 const today = [now.getFullYear(), String(now.getMonth()+1).padStart(2,'0'), String(now.getDate()).padStart(2,'0')].join('-');
 for (const id of ['date-a','date-b']) el(id).max = today;
 const toKg = (n,u) => u === 'lb' ? n * KG_PER_LB : n;
 const format = (n,unit) => (Math.abs(n) < 0.005 ? '0.00' : (n > 0 ? '+' : '−') + Math.abs(n).toFixed(2)) + ' ' + unit;
 const hide = () => { result.hidden = true; status.textContent = ''; };
 form.addEventListener('input',hide);
 form.addEventListener('reset',hide);
 form.addEventListener('submit', e => {
  e.preventDefault(); hide();
  const a = Number(el('weight-a').value), b = Number(el('weight-b').value);
  const da = el('date-a').value, db = el('date-b').value;
  const days = (Date.parse(db) - Date.parse(da))/86400000;
  if (!Number.isFinite(a) || !Number.isFinite(b) || a <= 0 || b <= 0) {status.textContent='Enter two positive measured weights.'; return;}
  if (!da || !db || !Number.isFinite(days) || days < 0 || da > today || db > today) {status.textContent='Use two recorded dates in chronological order, no later than today.'; return;}
  const delta = toKg(b,el('unit-b').value) - toKg(a,el('unit-a').value);
  if (!Number.isFinite(delta) || !Number.isFinite(delta/KG_PER_LB)) {status.textContent='Enter valid measured weights.'; return;}
  el('diff-kg').textContent=format(delta,'kg');
  el('diff-lb').textContent=format(delta/KG_PER_LB,'lb');
  el('elapsed').textContent=days===0?'Measurements on the same date.':days+' calendar '+(days===1?'day':'days')+' between readings.';
  result.hidden=false;
  status.textContent='Comparison ready.';
 });
})();

'use strict';
// Babu, AlArjani and Lahby (2026), Eq. 9 and Table 3.
const costTerms = [
  ['tardiness','Incremental weighted tardiness',0.15,false],
  ['inspections','Inspections',0.60,true],
  ['load','Load reductions',0.20,true],
  ['maintenance','Planned maintenance actions',4,true],
  ['replacement','Replacements',6,true],
  ['failures','Unexpected failures',18,true],
  ['downtime','Unavailable machine-steps',0.80,true],
  ['unsafe','Unsafe operations',8,true],
  ['kilobytes','Transmitted data (kB)',0.04,false],
  ['qos','Quality-of-service violations',2.50,true],
  ['stops','Emergency stops',0.12,true]
];
const completed = ['completed','Completed jobs',3.50,true];
const fields = [...costTerms, completed];

function scoreMira(counts) {
  for (const [name, label,, integer] of fields) {
    const value = counts[name];
    if (!Number.isFinite(value) || value < 0 || (integer && !Number.isSafeInteger(value))) {
      throw new RangeError('Check the value for ' + label.toLowerCase() + '.');
    }
  }
  const cost = costTerms.reduce((sum,[key,,rate])=>sum + counts[key]*rate,0);
  const reward = counts.completed * completed[2] - cost;
  if (!Number.isFinite(cost) || !Number.isFinite(reward)) throw new RangeError('Input exceeds the supported range.');
  return {cost,reward};
}
if (typeof module !== 'undefined') module.exports = {fields, scoreMira};
if (typeof document !== 'undefined') {
  const form = document.getElementById('fields');
  const output = document.getElementById('result');
  const inputs = {};
  for (const [key,label,rate,integer] of fields) {
    const wrap = document.createElement('label');
    wrap.textContent = label + ' × ' + rate.toFixed(2);
    const input = document.createElement('input');
    input.type='number'; input.min='0'; input.step=integer?'1':'any'; input.value='0';
    inputs[key]=input; wrap.append(input); form.append(wrap);
  }
  function update() {
    try {
      const values = Object.fromEntries(Object.entries(inputs).map(([key,input])=>[key,input.valueAsNumber]));
      const {cost,reward} = scoreMira(values);
      output.textContent='Operational cost '+cost.toFixed(2)+' · Reward '+reward.toFixed(2);
    } catch (error) { output.textContent=error.message; }
  }
  function loadExample(useExample) {
    const example={completed:2,inspections:1,kilobytes:10,tardiness:2};
    for (const [key,input] of Object.entries(inputs)) input.value=useExample?(example[key]||0):0;
    update();
  }
  document.getElementById('example').onclick=()=>loadExample(true);
  document.getElementById('clear').onclick=()=>loadExample(false);
  form.addEventListener('input',update);
  loadExample(true);
}

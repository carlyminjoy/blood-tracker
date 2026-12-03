import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const box = { window: {}, structuredClone, console };
vm.createContext(box);
for (const file of ['action-catalogue.js', 'clinical.js', 'action-policy.js', 'action-context.js']) vm.runInContext(fs.readFileSync('dist/' + file, 'utf8'), box);
const A = box.window.FormaActions, C = box.window.VitalClinical, data = A.catalogue;
const end = '2026-12-02';
const row = (marker = 'ldl', value = 4, unit = 'mmol/L', date = '2026-12-01') => ({ marker, value, unit, date });
function contextFor(records) {
  const context = { actions: {}, markers: {} };
  for (const action of data.actions) {
    const values = { urgent_result_or_symptoms: false, suspected_sleep_disorder_needs_review: false, general_wellness_suitability_confirmed: true };
    action.requiredContext.forEach(key => { values[key] = true; });
    action.exclusions.forEach(key => { values[key] = false; });
    context.actions[action.id] = values;
  }
  const readings = [...A.latest(records, end).values(), A.sleepSummary(records, end)].filter(Boolean);
  for (const reading of readings) {
    const flags = { population_and_assay_applicability_confirmed: true };
    for (const action of data.actions) for (const link of action.markerLinks) link.requiredContext.forEach(key => { flags[key] = true; });
    context.markers[A.fingerprint(reading)] = flags;
  }
  return context;
}
const recs = (rows, context = contextFor(rows)) => A.recommendations(rows, context, end);
const habits = (rows, context) => recs(rows, context).filter(action => !action.clinical);
const oat = (rows, context) => habits(rows, context).find(action => action.id === 'oat-fibre');
const check = (name, fn) => test(name, fn);

check('85 unique source marker IDs', () => assert.equal(new Set(data.markers.map(m => m.id)).size, 85));
check('12 unique category IDs', () => assert.equal(new Set(data.categories.map(c => c.id)).size, 12));
check('Bidirectional category membership exact', () => {
  for (const category of data.categories) for (const id of category.markers) assert.ok(data.markers.find(m => m.id === id).categories.includes(category.id));
  for (const marker of data.markers) for (const id of marker.categories) assert.ok(data.categories.find(c => c.id === id).markers.includes(marker.id));
});
check('All 35 action IDs unique', () => assert.equal(new Set(C.actions.map(a => a.id)).size, 35));
check('All 13 original IDs retained', () => {
  for (const id of ['swap-cooking-fat','fibre-snack','oat-fibre','legume-meal','iron-food','sleep-routine',...data.clinicalActions.map(a => a.id)]) assert.ok(C.actions.some(a => a.id === id));
  assert.equal(data.actions.length, 28); assert.equal(data.clinicalActions.length, 7);
});
check('All marker links resolve', () => data.actions.forEach(a => a.markerLinks.forEach(l => assert.ok(data.markers.some(m => m.id === l.markerId)))));
check('All new research references resolve', () => data.actions.forEach(a => [...a.supportingEvidenceIds,...a.markerLinks.flatMap(l => l.evidenceIds)].forEach(id => assert.ok(data.researchEvidence[id]))));
check('All clinical source references resolve', () => data.clinicalActions.forEach(a => a.sources.forEach(id => assert.ok(C.sources[id]))));
check('No duplicate marker-direction pairs within habits', () => data.actions.forEach(a => assert.equal(new Set(a.markerLinks.map(l => l.markerId + l.triggerDirection)).size, a.markerLinks.length)));
check('No missing thresholds in eligible links', () => data.actions.forEach(a => a.markerLinks.filter(A.enabled).forEach(l => assert.ok(l.thresholdSnapshot))));
check('All conditional links specify required context', () => data.actions.forEach(a => a.markerLinks.filter(l => l.activation === 'conditional').forEach(l => assert.ok(l.requiredContext.length))));
check('No one-star links enabled', () => data.actions.forEach(a => a.markerLinks.filter(A.enabled).forEach(l => assert.ok(l.researchStars >= 2))));
check('No measured data: no personalised habits', () => assert.equal(habits([]).length, 0));
check('High LDL generates preserved oat action', () => assert.ok(oat([row()])));
check('Two high markers yield one oat action with both explanations', () => {
  const results = habits([row(),row('totalCholesterol',6)]).filter(a => a.id === 'oat-fibre');
  assert.equal(results.length, 1); assert.equal(results[0].matchedMarkers.length, 2);
});
check('Newer in-range LDL removes obsolete recommendation', () => assert.equal(oat([row(),row('ldl',2,'mmol/L',end)]), undefined));
check('Newer invalid LDL does not fall back to stale abnormal', () => assert.equal(oat([row(),row('ldl','invalid','mmol/L',end)]), undefined));
check('Review flagged and qualified readings suppressed', () => {
  for (const flags of [{markerNeedsReview:true},{qualifier:'<'},{comparator:'>'},{value:null},{value:' '},{needsReview:true}]) assert.equal(oat([{...row(),...flags}]), undefined);
});
check('Same-day conflicting LDL values blocked', () => assert.equal(oat([row(),row('ldl',5)]), undefined));
check('Exact duplicate reading does not duplicate action', () => assert.equal(habits([row(),row()]).filter(a => a.id === 'oat-fibre').length, 1));
check('Unknown safety context fails closed', () => assert.equal(habits([row()], {}).length, 0));
check('Total cholesterol alone requires confirmed context', () => {
  const rows = [row('totalCholesterol',6)], context = contextFor(rows);
  delete context.markers[A.fingerprint(rows[0])].atherogenic_lipid_context_confirmed;
  assert.equal(habits(rows,context).length, 0);
});
check('HbA1c unit-dependent comparator correct', () => {
  const threshold = data.markers.find(m => m.id === 'hba1c').referenceRange;
  assert.equal(A.direction(row('hba1c',42,'mmol/mol'),threshold),'high');
  assert.equal(A.direction(row('hba1c',41,'mmol/mol'),threshold),null);
  assert.equal(A.direction(row('hba1c',6,'%'),threshold),'high');
});
check('Unconfigured ApoB cannot activate a habit', () => assert.equal(habits([row('lab:apob',5,'g/L')]).length,0));
check('Fasting glucose alone without confirmed fasting cannot activate any glucose link', () => {
  const rows=[row('fastingGlucose',6)], context=contextFor(rows);
  delete context.markers[A.fingerprint(rows[0])].confirmed_fasting;
  assert.equal(habits(rows,context).length,0);
});
check('Exercise restricted or unknown: exercise actions not activated', () => {
  const rows=[row('hba1c',7,'%')], context=contextFor(rows);
  context.actions['aerobic-activity'].exercise_restriction=true;
  delete context.actions['resistance-training'].no_current_activity_restriction;
  assert.ok(!habits(rows,context).some(a => ['aerobic-activity','resistance-training'].includes(a.id)));
});
check('One-sided ferritin threshold only triggers low', () => {
  assert.ok(habits([row('ferritin',20,'µg/L')]).some(a=>a.id==='iron-food'));
  assert.ok(!habits([row('ferritin',2000,'µg/L')]).some(a=>a.id==='iron-food'));
});
check('Manual-only actions have no enabled marker links', () => data.actions.filter(a=>a.type!=='biomarker_habit').forEach(a=>assert.equal(a.markerLinks.filter(A.enabled).length,0)));

check('Sleep needs five valid non-conflicting nights; median below seven; disorder blocks', () => {
  const rows=Array.from({length:5},(_,i)=>row('sleep',6,'h',`2026-11-${26+i}`));
  assert.ok(habits(rows).some(a=>a.id==='sleep-routine'));
  assert.ok(!habits(rows.slice(1)).some(a=>a.id==='sleep-routine'));
  assert.ok(!habits([...rows,row('sleep',8,'h',rows[0].date)]).some(a=>a.id==='sleep-routine'));
  const context=contextFor(rows);context.actions['sleep-routine'].suspected_sleep_disorder_needs_review=true;
  assert.ok(!habits(rows,context).some(a=>a.id==='sleep-routine'));
});
check('New measurements invalidate confirmations; invalid dates and units never fall back', () => {
  const old=[row()], context=contextFor(old);
  assert.equal(habits([row('ldl',4.1,'mmol/L',end)],context).length,0);
  for(const invalid of [row('ldl',5,'mg/dL',end),row('ldl',5,'mmol/L','2026-13-01')]) assert.equal(oat([...old,invalid]),undefined);
});
check('Clinical review never suppressed by lifestyle safety or overlap rules', () => {
  assert.ok(recs([row()],{}).some(a=>a.id==='lipid-review'));
  assert.ok(recs([{...row(),critical:true}],contextFor([row()])).some(a=>a.id==='lipid-review'));
  assert.equal(habits([{...row(),critical:true}],contextFor([row()])).length,0);
});
check('Scores come from the same best link, not independent maxima', () => {
  for (const action of habits([row(),row('totalCholesterol',6)])) assert.ok(action.matchedLinks.some(l=>l.relevance===action.relevance && l.researchStars===action.evidence));
});
check('Whole diet and selected habits prioritise alternatives without removing clinical follow-up', () => {
  const results=recs([row(),row('hba1c',7,'%')]);
  assert.ok(results.find(a=>a.id==='mediterranean-eating'));
  assert.equal(results.find(a=>a.id==='oat-fibre').alternativeTo,'mediterranean-eating');
  assert.ok(results.find(a=>a.id==='lipid-review'));
});
check('Manual tracking requires explicit safety checks and remains unrated', () => {
  const action=C.actions.find(a=>a.id==='movement-breaks');
  assert.equal(A.canTrack(action,[],{},end),false);
  assert.equal(A.canTrack(action,[],contextFor([]),end),true);
  assert.equal(action.relevance,null);assert.equal(action.evidence,null);
});
check('Accessible labelled stars and Unrated have no visual fractions', () => {
  assert.match(A.stars('Research evidence',2),/aria-label="Research evidence: two out of three stars"/);
  assert.match(A.stars('Relevance',null),/Unrated/);
  assert.match(A.stars('Relevance',3),/★★★/);
});
check('Application uses shared rules, preserves saved goals and does not mutate histories', () => {
  const app=fs.readFileSync('dist/app.js','utf8');
  const saved={'oat-fibre':{added:'2025-01-01',dates:['2025-01-02'],snapshot:{id:'oat-fibre',title:'Old goal',description:'Original goal'}}};
  Object.assign(box,{C,A,plan:()=>saved,recommendations:()=>recs([row()])});
  const before=JSON.stringify(saved);
  vm.runInContext(app.slice(app.indexOf('function getAction('),app.indexOf('function ratings(')),box);
  const current=box.getAction('oat-fibre');
  assert.equal(current.description,'Original goal');assert.equal(current.legacyGoal,true);
  assert.equal(JSON.stringify(saved),before);
  assert.match(app,/C\.recommendations\(records\(\),actionContext\(\),A.today\(\),plan\(\)\)/);
  assert.match(app,/case'log':if\(!A.canTrack/);
});

check("Every category marker resolves in the running application",()=>{ for(const category of C.categories)for(const id of category.markers)assert.ok(C.matchMarker(id),id); assert.equal(C.categories.length,12); });

check('Runtime markers remain unique and standard comparisons ignore report intervals',()=>{
 assert.equal(new Set(C.markers.map(m=>m.id)).size,C.markers.length);
 const first=C.assess({marker:'alt',value:30,unit:'U/L',low:0,high:41});
 const second=C.assess({marker:'alt',value:30,unit:'U/L',low:10,high:35});
 assert.equal(first.range,second.range);
 const app=fs.readFileSync('dist/app.js','utf8');
 assert.match(app,/a.matchedMarkers\?\.some\(marker=>c.markers.includes\(marker\)\)/);
});

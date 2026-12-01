const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const C=globalThis.VitalClinical=require('../dist/clinical.js');
const P=require('../dist/forma-import.js');
const app=fs.readFileSync(path.join(__dirname,'../dist/app.js'),'utf8');
const box={C,rowSources:r=>r.sources||[r.report||'test']};vm.createContext(box);
vm.runInContext(app.slice(app.indexOf('const bloodMarkerAliases='),app.indexOf('function normaliseWorkspaceBlood')),box);
const normalise=rows=>box.normaliseBloodRecords(rows);
// Synthetic values and dates; never commit a personal report as a fixture.
const text=`Serum Ferritin Assay 55 ug/L (25-290)
Transferrin IBC 60 umol/L (45-70)
Haematocrit 0.40 (0.33-0.46)
Red Cell Count 4.6 x10^12 /L (3.6-5.2)
Platelet Count 250 x10^9 /L (150-450)
Neutrophils 50 % 3.0 x10^9 /L (2.0-7.5)
Red Cell Dist. Width 13 % (11-15.5)
Gamma G.T. 20 U/L (<36)
Troponin I hs-Beckman 5 ng/L (<11)
Mean Platelet Volume 10.5 fL
Total/HDL ratio** 2.0
can identify a higher risk subgroup with CRP > 3 mg/L.
risk exceeds 15% absolute risk of CVD events over 5 years.`;
const saved=normalise(P.validated(P.parseText(text),'2026-01-01'));
assert.equal(saved.length,12);
assert(saved.every(r=>C.matchMarker(r.marker)));
assert.equal(saved.find(r=>r.marker==='ferritin').unit,'µg/L');
assert.equal(saved.find(r=>r.marker==='lab:neutrophils:percent').value,50);
assert.equal(saved.find(r=>r.marker==='lab:neutrophils').value,3);
assert.equal(saved.find(r=>r.marker==='lab:haematocrit').value,0.4);
assert.equal(JSON.stringify(normalise(saved)),JSON.stringify(saved),'migration idempotent');
const repeated=normalise([{marker:'lab:serum ferritin assay',markerName:'Serum Ferritin Assay',value:55,unit:'ug/L',date:'2026-01-01'}, {marker:'ferritin',value:55,unit:'µg/L',date:'2026-01-01'}]);
assert.equal(repeated.length,1);
assert.equal(C.categoryResult('endurance',saved).rows.find(x=>x.marker.id==='ferritin').record.value,55);
const other=P.validated(P.parseText('Novel analyte 2.5 mg/L (1-4)'),'2026-01-01');
assert.equal(other.length,1,'uncatalogued valid markers retained');
assert.equal(P.parseText('HIGH SENSITIVITY C-REACTIVE PROTEIN\nCRP 0.5 mg/L (0-6)')[0].marker,'lab:hscrp');
console.log('Biomarker extraction, migration, category visibility and history checks passed');
if(process.argv[2]){
 const pages=fs.readFileSync(process.argv[2],'utf8').split('\f');
 const results=normalise(P.validated(pages.flatMap(P.parseText),'2026-11-30'));
 const unique=new Set(results.map(r=>r.marker));
 assert.equal(unique.size,57);
 assert(results.every(r=>C.matchMarker(r.marker)), 'all report measurements have canonical identities');
 assert.equal(results.find(r=>r.marker==='ferritin').value,89);
 console.log('Private report audit: 57 distinct canonical measurements; no prose rows');
}

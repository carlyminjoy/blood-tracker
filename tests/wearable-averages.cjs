// Run with: node tests/wearable-averages.cjs
const C=require('../dist/clinical.js');

const check=(condition,message)=>{if(!condition)throw Error(message);};
const r=(marker,value,date,unit)=>({marker,value,date,unit});
const records=[r('sleep',6,'2026-11-25','h'),r('sleep',8,'2026-12-01','h'),r('sleep',20,'2026-11-24','h'),r('sleep',20,'2026-12-02','h'),r('hrv',40,'2026-11-30','ms'),r('hrv',60,'2026-11-30','ms'),r('hrv',80,'2026-12-01','ms'),r('restingHR',50,'2026-11-30','bpm'),r('restingHR',54,'2026-12-01','bpm'),r('deepSleepPercent',10,'2026-11-30','%'),r('deepSleepPercent',20,'2026-12-01','%'),r('ferritin',89,'2025-01-01','µg/L')];
const original=JSON.stringify(records),summary=C.summaryByMarker(records,'2026-12-01');
check(summary.get('sleep').value===7&&summary.get('sleep').averageDays===2,'Inclusive window and sparse average');
check(summary.get('hrv').value===70&&summary.get('hrv').averageDays===2,'Duplicates count once');
check(summary.get('restingHR').value===52,'Heart rate average');
check(summary.get('deepSleepPercent').value===15,'Sleep stage average');
check(summary.get('ferritin').value===89,'Blood remains latest');
check(JSON.stringify(records)===original,'History unchanged');
check(!C.summaryByMarker(records,'2026-12-09').has('sleep'),'Stale values excluded');
check(C.formatValue({marker:'sleep',value:9.328888})==='9.3','One decimal');
check(!C.summaryByMarker([r('sleep',8,'2026-12-01','ms'),r('deepSleepPercent',101,'2026-12-01','%')],'2026-12-01').size,'Invalid values excluded');
const cat=C.categoryResult('recovery',records,'2026-12-01');
check(cat.rows.find(x=>x.marker.id==='sleep').record.value===7,'Category uses mean');
const low=[r('sleep',4,'2026-11-30','h'),r('sleep',8,'2026-12-01','h')];
check(C.recommendations(low,'2026-12-01').find(x=>x.id==='sleep-routine').relevance===3,'Recommendations use mean');
C.categories.push({id:'test-shared',markers:['sleep','hrv']});
check(C.categoryResult('test-shared',records,'2026-12-01').rows[0].record.value===7,'All categories share mean');
C.categories.pop();

console.log('Wearable summary regression checks passed');

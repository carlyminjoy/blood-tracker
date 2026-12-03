# Forma Health — research handoff and coverage audit

Source export: 2026-11-28T05:46:25.740Z | commit `a0af5e4ef2bf959c01dfe2217a847c4a2fe424d9`.

This is a research handoff, not a deployed configuration or clinical guideline. The JSON is the authoritative proposed catalogue. All 13 existing IDs are retained. New IDs and safety gates are proposed; no source or GitHub changes were made.

## Summary

| Measure | Count |
|---|---:|
| existingHabits | 6 |
| existingClinical | 7 |
| proposedHabits | 28 |
| newHabits | 22 |
| potentiallyRecommendableHabits | 24 |
| manualOrResearchOnlyHabits | 4 |
| eligibleMarkerLinks | 44 |
| distinctEligibleMarkers | 12 |
| evidenceSources | 46 |
| categoriesGainingHabits | 12 |

## All proposed habits

| ID | Habit | Potential recommendation marker IDs | Other research links / context |
|---|---|---|---|
| `swap-cooking-fat` | Swap butter for unsaturated cooking oil | ldl (high; 3 stars), totalCholesterol (high; 2 stars) | — |
| `fibre-snack` | Choose unsalted nuts instead of a usual pastry snack | ldl (high; 3 stars), totalCholesterol (high; 2 stars) | triglycerides (supporting_only), lab:apob (threshold_missing) |
| `oat-fibre` | Eat oats or barley regularly | ldl (high; 3 stars), totalCholesterol (high; 3 stars) | lab:apob (threshold_missing) |
| `legume-meal` | Include beans, chickpeas or lentils in meals | ldl (high; 2 stars), fastingGlucose (high; 2 stars), hba1c (high; 2 stars) | — |
| `iron-food` | Pair iron-rich food with vitamin C | ferritin (low; 2 stars) | — |
| `sleep-routine` | Protect a consistent sleep window | sleep (low; 2 stars) | — |
| `soy-protein` | Choose soy protein in a main meal | ldl (high; 3 stars), totalCholesterol (high; 2 stars) | — |
| `flaxseed-serving` | Add ground flaxseed to food | ldl (high; 2 stars), totalCholesterol (high; 2 stars) | — |
| `avocado-swap` | Replace a saturated-fat-rich spread with avocado | ldl (high; 2 stars) | — |
| `wholegrain-swap` | Choose wholegrain alternatives | ldl (high; 2 stars), totalCholesterol (high; 2 stars) | hba1c (supporting_only) |
| `filtered-coffee` | Choose paper-filtered coffee instead of unfiltered coffee | ldl (high; 3 stars), totalCholesterol (high; 2 stars) | — |
| `psyllium-fibre` | Use an agreed psyllium fibre regimen | ldl (high; 3 stars), totalCholesterol (high; 2 stars) | lab:apob (threshold_missing) |
| `plant-sterols` | Use an agreed plant sterol-enriched food | ldl (high; 3 stars), totalCholesterol (high; 2 stars) | lab:apob (threshold_missing) |
| `lower-gi-swap` | Choose lower-GI carbohydrate alternatives | hba1c (high; 3 stars), fastingGlucose (high; 2 stars), ldl (high; 2 stars), triglycerides (high; 2 stars) | — |
| `aerobic-activity` | Complete medically appropriate aerobic activity | hba1c (high; 3 stars), fastingGlucose (high; 3 stars), ldl (high; 2 stars), alt (high; 2 stars) | ast (supporting_only) |
| `resistance-training` | Complete medically appropriate strength training | hba1c (high; 3 stars), fastingGlucose (high; 3 stars), ldl (high; 2 stars) | — |
| `free-sugar-swap` | Replace usual high-free-sugar drinks or snacks | triglycerides (high; 2 stars) | ldl (supporting_only), totalCholesterol (supporting_only) |
| `oily-fish-meal` | Include oily fish in meals | triglycerides (high; 2 stars) | hdl (supporting_only) |
| `folate-rich-food` | Include folate-rich foods | folate (low; 2 stars) | — |
| `b12-rich-food` | Include a reliable vitamin B12 food source | b12 (low; 2 stars) | — |
| `vitamin-d-fortified-food` | Choose vitamin D-fortified foods | vitaminD (low; 3 stars) | — |
| `alcohol-reduction` | Reduce alcohol intake safely | ggt (high; 2 stars), alt (high; 2 stars) | ast (supporting_only) |
| `mediterranean-eating` | Build Mediterranean-style meals | hba1c (high; 2 stars) | lab:hscrp (threshold_missing), crp (supporting_only) |
| `caffeine-cutoff` | Set a caffeine cut-off | sleep (low; 2 stars) | deepSleep (supporting_only), deepSleepPercent (supporting_only) |
| `post-meal-walk` | Take an appropriate short walk after a meal | Manual / research only | — |
| `movement-breaks` | Break up prolonged sitting | Manual / research only | — |
| `dash-eating` | Follow a DASH-style eating pattern | Manual / research only | lab:urate (threshold_missing) |
| `magnesium-rich-food` | Include magnesium-rich foods | Manual / research only | — |

## Category coverage

| Category | Existing habits | Proposed habits | Eligible marker IDs | Configured clinical-only or review gaps* | Unconfigured markers |
|---|---:|---:|---|---|---|
| Endurance (`endurance`) | 1 | 2 | b12, ferritin | b12, haemoglobin, mcv, tsat | lab:haematocrit, lab:iron, lab:mch, lab:mchc, lab:mpv, lab:platelets, lab:rbc, lab:rdw, lab:tibc, vo2max |
| Heart health (`heart`) | 3 | 16 | ldl, totalCholesterol, triglycerides | crp, hdl, lab:tsh | lab:apob, lab:hscrp, restingHR, vo2max |
| Metabolic health (`metabolic`) | 4 | 18 | alt, fastingGlucose, hba1c, ldl, totalCholesterol, triglycerides | alt, fastingGlucose, hdl, lab:tsh | lab:apob, lab:insulin, steps |
| Recovery (`recovery`) | 1 | 5 | alt, ggt, sleep, vitaminD | alt, ast, crp, ggt, lab:albumin, lab:ck, lab:magnesium, lab:potassium, lab:sodium | deepSleep, hrv, lab:hscrp, lab:rbcMagnesium, remSleep |
| Nutrient status (`nutrients`) | 0 | 3 | b12, folate, vitaminD | b12, folate | — |
| Liver health (`liver`) | 0 | 2 | alt, ggt | alt, ast, ggt | — |
| Hormone balance (`hormones`) | 0 | 1 | vitaminD | lab:calcium, lab:magnesium, lab:tsh | lab:cortisol, lab:dheas, lab:freeTestosterone, lab:insulin, lab:oestradiol, lab:progesterone, lab:rbcMagnesium, lab:shbg, lab:testosterone, restingHR |
| Fitness (`fitness`) | 0 | 2 | b12, folate | b12, folate | lab:cortisol, lab:dheas, lab:freeTestosterone, lab:shbg, lab:testosterone, steps |
| Inflammation (`inflammation`) | 1 | 2 | ferritin, vitaminD | crp, lab:basophils, lab:eosinophils, lab:lymphocytes, lab:monocytes, lab:neutrophils | lab:hscrp, lab:wbc |
| Sleep (`sleepHealth`) | 2 | 8 | fastingGlucose, hba1c, sleep, vitaminD | crp, fastingGlucose, lab:magnesium | deepSleepPercent, lab:cortisol, lab:hscrp, lab:insulin, lab:rbcMagnesium, lab:testosterone, lab:wbc, remSleepPercent, restingHR |
| Cognition (`cognition`) | 2 | 9 | b12, fastingGlucose, folate, hba1c, sleep | b12, fastingGlucose, folate | deepSleep, lab:cortisol, lab:insulin, remSleep |
| Gut health (`gut`) | 1 | 7 | fastingGlucose, hba1c, triglycerides | crp, fastingGlucose, hdl | deepSleep, lab:cortisol, lab:hscrp |

*Direction-specific: a marker can have a habit for one direction and clinical review for another. A review gap means no existing clinical action for that configured direction, not a recommendation already implemented. The JSON includes both directions for all 85 markers, including uncategorised aliases. Category counts overlap; do not sum them as distinct habits.

## Decisions and exclusions

- **tomato-serving** — no marker trigger; omit as independent action. Contradictory reviews; already part of whole-diet pattern.
- **tea/coffee separation from iron meals** — merge educational tip into iron action only after source review. Long-term ferritin outcome not established in this review.
- **standalone iron-rich food / fortified cereal / vitamin C** — merge into iron-food. Overlapping intervention and preserved ID.
- **bedtime and wake time separately** — merge into sleep-routine. Same sleep opportunity goal.
- **refined carbohydrate restriction** — merge into lower-gi-swap or free-sugar-swap. Avoid inappropriate restriction or duplicate prompts.
- **zinc or vitamin C deficiency habits** — exclude. No canonical measured marker in export.
- **calcium foods to treat serum calcium** — exclude. Serum calcium does not establish dietary inadequacy.
- **vitamin D sun exposure or supplements, iron supplements, B12 supplements** — clinical guidance only. Cause, dose and eligibility require individual assessment.
- **hormone optimisation, cortisol reduction, HRV/deep sleep targets** — no automated trigger. No validated configured threshold or intervention-to-measurement fit.
- **relaxation, wind-down, sports fuelling, protein distribution, hydration, produce diversity** — not included as separate actions in this release. General wellness goals, not individually verified measured-marker actions in this pass.

## Implementation requirements

- **default:** Fail closed: unknown eligibility is not true; manual tracking is not a personalised recommendation.
- **latest:** Select latest valid collection date by canonical marker before assessment. Do not fall back to older result when newest is invalid, review-flagged, qualified or conflicting. Exact duplicates may collapse; unresolved same-day differences block that marker.
- **comparison:** Use exported comparator semantics unchanged, including exclusive upper limits, HbA1c 42 mmol/mol vs 6%, one-sided decision thresholds and applicability of age/sex/assay. Do not invent an optimal threshold. Fasting glucose requires confirmed fasting for all habit links.
- **safety:** Clinical review never suppressed. Existing clinical definitions retained; only activate configured directions. Do not use generic lifestyle advice for potentially urgent results. Critical-result routing, emergency symptoms and assay-specific thresholds require separate clinician-approved implementation; no new triage thresholds supplied.
- **deduplication:** One action ID, aggregate every independently eligible marker link. Sort by relevance then evidence of the same matched link. Do not combine maximum relevance from one link with maximum evidence from another. Overlap groups are prioritisation hints, not hard exclusions; offer whole-diet action instead of stacking redundant components. Existing history preserved by ID; do not count past completions toward changed goals without disclosure.
- **clear:** When a newer valid result no longer meets trigger, remove recommendation only; retain chosen actions and check-ins. Unknown/invalid results also remove personalised match, without claiming normality.
- **clinical:** Preserve all seven original definitions and evidence sources; route new review gaps for clinical governance rather than auto-generating clinical diagnoses.
- **general:** Manual general wellness actions need separate safety checks and must not be described as correcting a measured marker.
- **eligibilityEvaluation:** All action and marker-link requiredContext flags must be explicitly true, every action exclusion explicitly false, and all relevant population and assay context validated. For manual selection, enforce applicable safety gates as well. Never infer absence of restrictions from missing data.
- **persistence:** For sleep-triggered actions only, require at least five valid, non-conflicting nights among the last seven calendar nights and median below 7 h (editorial screening rule, not diagnosis); exclude suspected sleep disorder from sleep-opportunity recommendations. Use consistent date/time context.

## Validation

28 checks passed. Structural checks and standalone synthetic recommendation-policy prototype. Not app tests, not clinical validation. Persistence, critical-result triage, broader unit normalization, context collection, actual history preservation and accessibility UI require implementation tests.

- PASS — 85 unique source marker IDs
- PASS — 12 unique category IDs
- PASS — Bidirectional category membership exact
- PASS — All 35 action IDs unique
- PASS — All 13 original IDs retained
- PASS — All marker links resolve
- PASS — All new research references resolve
- PASS — All clinical source references resolve
- PASS — No duplicate marker-direction pairs within habits
- PASS — No missing thresholds in eligible links
- PASS — All conditional links specify required context
- PASS — No one-star links enabled
- PASS — No measured data: no personalised habits
- PASS — High LDL generates preserved oat action
- PASS — Two high markers yield one oat action with both explanations
- PASS — Newer in-range LDL removes obsolete recommendation
- PASS — Newer invalid LDL does not fall back to stale abnormal
- PASS — Review flagged and qualified readings suppressed
- PASS — Same-day conflicting LDL values blocked
- PASS — Exact duplicate reading does not duplicate action
- PASS — Unknown safety context fails closed
- PASS — Total cholesterol alone requires confirmed context
- PASS — HbA1c unit-dependent comparator correct
- PASS — Unconfigured ApoB cannot activate a habit
- PASS — Fasting glucose alone without confirmed fasting cannot activate any glucose link
- PASS — Exercise restricted or unknown: exercise actions not activated
- PASS — One-sided ferritin threshold only triggers low
- PASS — Manual-only actions have no enabled marker links

## Research limitations

- Targeted literature review, mostly abstracts and accessible guidance, not a systematic review or independent clinical sign-off.
- Practical tracking goals are editorial starting behaviours, not therapeutic studied doses.
- Conditional actions must not be enabled until context fields, safety gates and clinical routing exist.
- Reference intervals copied without independent clinical revalidation. Adult-female defaults must not be used for other populations without appropriate validation.
- Current app cannot implement all proposed rules without changes; no Sites, source or GitHub changes made.

## Source register

- **oats** — [RCT meta-analysis](https://pubmed.ncbi.nlm.nih.gov/27724985/); Adults in lipid intervention trials; LDL and ApoB lower. Limitation: Dose and food processing matter; not equivalent to one arbitrary serving.
- **barley** — [RCT meta-analysis](https://pubmed.ncbi.nlm.nih.gov/27273067/); Adults in lipid trials; LDL and non-HDL lower; ApoB not clearly reduced. Limitation: Different doses and food matrices.
- **oat-tc** — [RCT meta-analysis](https://pubmed.ncbi.nlm.nih.gov/25411276/); Adults; LDL −0.25 mmol/L; total cholesterol −0.30 mmol/L. Limitation: Study average; no reliable HDL or TG benefit.
- **fat** — [RCT network meta-analysis](https://pubmed.ncbi.nlm.nih.gov/30006369/); Adults in dietary fat trials; Unsaturated oils versus butter improve LDL and total cholesterol. Limitation: Substitution, not addition; oil comparisons vary.
- **nuts** — [RCT meta-analysis](https://pubmed.ncbi.nlm.nih.gov/39638677/); 8060 adults in 113 trials; LDL −0.12; total cholesterol −0.14; TG −0.05 mmol/L; ApoB −0.04 g/L. Limitation: Different nuts and controls; TG effect small.
- **pulse-lipid** — [RCT meta-analysis](https://pmc.ncbi.nlm.nih.gov/articles/PMC4016088/); Adults; LDL −0.17 mmol/L. Limitation: Heterogeneity; not every meal pattern equivalent.
- **pulse-glucose** — [RCT meta-analysis](https://pubmed.ncbi.nlm.nih.gov/19526214/); Adults with or without diabetes; Fasting glucose lower with pulses alone; glycosylated proteins lower with pulse-rich low-GI diets. Limitation: HbA1c and fructosamine pooled; dietary pattern rather than isolated pulse effect.
- **soy** — [RCT meta-analysis](https://pubmed.ncbi.nlm.nih.gov/31006811/); Adults in soy protein trials; LDL and total cholesterol lower. Limitation: Small effects; food servings not necessarily equivalent to protein dose.
- **flax** — [RCT meta-analysis](https://pubmed.ncbi.nlm.nih.gov/34635132/); Adults with dyslipidaemia-related conditions; Whole seed supports lower LDL and total cholesterol; overall pooled effects also include TG and ApoB. Limitation: Form-specific effects; do not substitute oil or infer every pooled outcome for seed.
- **avocado** — [GRADE-assessed RCT meta-analysis](https://pubmed.ncbi.nlm.nih.gov/40612140/); Adults; LDL lower; other lipid outcomes not significant. Limitation: Other reviews differ; substitution and dose vary.
- **grain** — [RCT meta-analysis](https://pubmed.ncbi.nlm.nih.gov/26269373/); Apparently healthy adults; LDL and total cholesterol lower. Limitation: Effects differ by grain; oats may drive part of effect.
- **grain2** — [RCT meta-analysis](https://pubmed.ncbi.nlm.nih.gov/32933853/); Adults; HbA1c lower in pooled wholegrain trials; oat-specific LDL and TC reductions. Limitation: Small effects, varied grains and trial populations.
- **coffee** — [RCT meta-analysis](https://pubmed.ncbi.nlm.nih.gov/11207153/); Adults; Unfiltered coffee increases LDL and total cholesterol; filtered did not. Limitation: Applies to unfiltered coffee consumers; brewing methods differ.
- **psyllium** — [RCT meta-analysis](https://pubmed.ncbi.nlm.nih.gov/30239559/); Adults in lipid trials; LDL −0.33 mmol/L and ApoB −0.05 g/L. Limitation: Supplement intervention; hydration, swallowing and interactions need review.
- **psyllium-tc** — [RCT meta-analysis](https://pubmed.ncbi.nlm.nih.gov/41366295/); Adults; LDL and total cholesterol reduced; TG and HDL not significant. Limitation: Formulations and doses vary.
- **sterols** — [RCT meta-analysis](https://pubmed.ncbi.nlm.nih.gov/39432657/); Adults; LDL, total cholesterol and ApoB decrease. Limitation: Different delivery vehicles; not evidence for event prevention.
- **sterols-au** — [Australian regulatory guidance](https://www.foodstandards.gov.au/consumer/nutrition/plantsterol); Appropriate adults with elevated cholesterol; LDL reduction. Limitation: Not appropriate for sitosterolaemia; label warnings and suitability checks apply.
- **gi** — [RCT meta-analysis](https://www.bmj.com/content/374/bmj.n1651); Adults with diabetes, mostly type 2; HbA1c −0.31 percentage points; fasting glucose, LDL and TG also lower. Limitation: Substantial heterogeneity; one swap is not the full studied pattern.
- **exercise** — [RCT meta-analysis](https://pubmed.ncbi.nlm.nih.gov/41457265/); Adults with type 2 diabetes; HbA1c lower: aerobic −0.62 pp, resistance −0.36 pp; fasting glucose and LDL also lower. Limitation: Prescription and supervision vary; not extrapolated to all users.
- **liver-exercise** — [RCT meta-analysis](https://pubmed.ncbi.nlm.nih.gov/37109347/); Patients with NAFLD (now commonly MASLD); ALT lower; AST and insulin also lower. Limitation: Mixed modalities; diagnosis-specific; AST evidence inconsistent across reviews.
- **liver-exercise2** — [RCT meta-analysis](https://pubmed.ncbi.nlm.nih.gov/42922178/); Adults with NAFLD; ALT lower; AST not significant. Limitation: Different modalities and doses; do not independently trigger on AST.
- **sugar** — [RCT meta-analysis](https://pubmed.ncbi.nlm.nih.gov/24808490/); Participants in dietary free-sugar trials; Higher sugar raised TG by 0.11 mmol/L, LDL and total cholesterol also increased. Limitation: Not a beverage-only trial; avoid extrapolation to intrinsic sugars or sports fuel.
- **sugar-drink** — [RCT meta-analysis](https://pubmed.ncbi.nlm.nih.gov/35285920/); 1733 adults predominantly with overweight/obesity and diabetes risk; Small cardiometabolic benefits; water estimates less precise. Limitation: Not strong standalone evidence for a specific TG response from water substitution.
- **fish** — [Intervention meta-analysis](https://pubmed.ncbi.nlm.nih.gov/28992469/); Adults; TG lower; HDL higher. Limitation: HDL is not a standalone treatment target; dietary fish differs from drug-dose omega-3.
- **fish-dose** — [Randomised trial](https://pubmed.ncbi.nlm.nih.gov/17027436/); 142 overweight adults; TG lower with oily fish. Limitation: Specific population and co-intervention.
- **iron** — [RCT](https://pubmed.ncbi.nlm.nih.gov/20727238/); 89 women aged 18–44, ferritin ≤25 µg/L and Hb ≥115 g/L; Ferritin improved with kiwifruit. Limitation: Specific combination, not proof for every iron-rich meal or anaemia treatment.
- **iron-au** — [Australian clinical guidance](https://www.lifeblood.com.au/health-professionals/clinical-practice/clinical-indications/iron-deficiency-anaemia/diagnosis-investigation); People with suspected iron deficiency; Ferritin influenced by inflammation; diagnostic interpretation. Limitation: Not an intervention trial.
- **folate** — [RCT](https://pubmed.ncbi.nlm.nih.gov/12324288/); Free-living adults; Serum folate increased 37%. Limitation: Small specific intervention; not proof of treating all deficiencies.
- **b12** — [RCT](https://pubmed.ncbi.nlm.nih.gov/18689370/); Healthy older adults; Serum B12 +102 pmol/L and folate +6.3 nmol/L versus placebo. Limitation: Specific fortified product; not treatment for malabsorption.
- **b12-milk** — [Intervention study](https://pubmed.ncbi.nlm.nih.gov/24107225/); Young vegetarian adults in India; B12 status improved. Limitation: Population and food specific; not an alternative to replacement therapy.
- **b-au** — [Australian guidance](https://www.healthdirect.gov.au/healthy-living/food-and-nutrition/vitamin-b-deficiency); People with vitamin B deficiency; Deficiency management depends on cause. Limitation: Vegan B12 supplementation guidance is not a food-only treatment.
- **vitd** — [RCT meta-analysis](https://pubmed.ncbi.nlm.nih.gov/34113994/); Adults and children; Serum 25-OH vitamin D increased. Limitation: Fortification level, baseline and season vary; one serving not equivalent to studied dose.
- **alcohol** — [Prospective observational comparison](https://bmjopen.bmj.com/content/8/5/e020673); Adult moderate-to-heavy drinkers without known liver disease or dependence; GGT and ALT improved; AST less convincing. Limitation: Self-selected groups, not randomised; do not infer TG reduction from this study.
- **withdrawal** — [Australian safety guidance](https://www.healthdirect.gov.au/healthy-living/addiction/addiction-withdrawal); People with substance dependence; Withdrawal can require urgent treatment. Limitation: No effect-size estimate.
- **med-crp** — [RCT meta-analysis](https://pubmed.ncbi.nlm.nih.gov/41211687/); Adults; hs-CRP lower. Limitation: Standard CRP evidence inconsistent; no treatment for acute inflammation.
- **med-glucose** — [RCT meta-analysis](https://pubmed.ncbi.nlm.nih.gov/41470853/); Adults with type 2 diabetes; Glycaemic outcomes improved. Limitation: Whole dietary intervention; clinical population; do not infer single meal effect.
- **sleep** — [Experimental study meta-analysis](https://pubmed.ncbi.nlm.nih.gov/34279625/); Free-living participants; Total sleep time +51 min pooled. Limitation: Small and heterogeneous interventions; timing alone not proven.
- **movement-au** — [Australian guideline](https://www.health.gov.au/topics/physical-activity/24-hour-movement-guidelines-for-all-australians); Age-specific Australian populations; General movement and sleep guidance. Limitation: Not a biomarker-specific trial; tailor to health restrictions.
- **caffeine** — [Systematic review and meta-analysis](https://pubmed.ncbi.nlm.nih.gov/36870101/); Participants in sleep and caffeine studies; Total sleep and deep sleep decreased after caffeine. Limitation: Not a trial of every possible cutoff; wearable stages not equivalent to PSG.
- **postmeal** — [Meta-analysis](https://pubmed.ncbi.nlm.nih.gov/36715875/); Healthy adults and those with impaired glucose tolerance; Reduced postprandial glucose excursions. Limitation: Acute outcome; no proof of chronic HbA1c or fasting glucose reduction.
- **breaks** — [RCT network meta-analysis](https://pmc.ncbi.nlm.nih.gov/articles/PMC8343076/); Adults without chronic disease; Reduced acute postprandial glucose and insulin responses. Limitation: Not fasting insulin, fasting glucose or HbA1c.
- **dash** — [RCT meta-analysis](https://pubmed.ncbi.nlm.nih.gov/37380733/); 590 participants in 4 DASH trials; Serum urate −0.25 mg/dL. Limitation: Small effect; renal restrictions and clinical context matter.
- **magnesium** — [Australian guidance](https://www.healthdirect.gov.au/healthy-living/food-and-nutrition/magnesium-deficiency); General population and people with deficiency; Diet supports prevention. Limitation: Not direct evidence of correcting low serum or RBC magnesium.
- **heart-au** — [Australian guidance](https://www.heartfoundation.au/your-heart/high-blood-cholesterol); Adults with elevated cholesterol; Diet and overall risk management. Limitation: Not a trial of each individual action.
- **tomato-positive** — [Intervention meta-analysis](https://pubmed.ncbi.nlm.nih.gov/28129549/); Adults; Tomato interventions lowered LDL. Limitation: Older review; different preparations.
- **tomato-null** — [GRADE-assessed RCT meta-analysis](https://pubmed.ncbi.nlm.nih.gov/37496241/); Adults; No significant LDL, TG or CRP effect. Limitation: Conflicting evidence; not enabled.

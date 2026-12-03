window.FormaActionCatalogue = {
  "schemaVersion": "2.0-proposal",
  "status": "research handoff; not deployed or clinically validated",
  "generatedDate": "2026-11-28",
  "sourceConfiguration": {
    "exportedAt": "2026-11-28T05:46:25.740Z",
    "commit": "a0af5e4ef2bf959c01dfe2217a847c4a2fe424d9",
    "sha256": "4db2f1924ba969396561967860e2c7738bc58666c9dc81471499dbd691990b85"
  },
  "summary": {
    "existingHabits": 6,
    "existingClinical": 7,
    "proposedHabits": 28,
    "newHabits": 22,
    "potentiallyRecommendableHabits": 24,
    "manualOrResearchOnlyHabits": 4,
    "eligibleMarkerLinks": 44,
    "distinctEligibleMarkers": 12,
    "evidenceSources": 46,
    "categoriesGainingHabits": 12
  },
  "categories": [
    {
      "id": "endurance",
      "name": "Endurance",
      "description": "Iron availability and red blood cells that carry oxygen.",
      "markers": [
        "ferritin",
        "haemoglobin",
        "lab:platelets",
        "lab:mpv",
        "lab:tibc",
        "lab:iron",
        "tsat",
        "lab:rbc",
        "lab:haematocrit",
        "lab:mch",
        "lab:mchc",
        "lab:rdw",
        "mcv",
        "b12",
        "vo2max"
      ]
    },
    {
      "id": "heart",
      "name": "Heart health",
      "description": "Blood lipids that inform cardiovascular risk assessment.",
      "markers": [
        "totalCholesterol",
        "ldl",
        "hdl",
        "triglycerides",
        "crp",
        "lab:hscrp",
        "lab:apob",
        "lab:tsh",
        "restingHR",
        "vo2max"
      ]
    },
    {
      "id": "metabolic",
      "name": "Metabolic health",
      "description": "Short- and longer-term measures of blood glucose.",
      "markers": [
        "fastingGlucose",
        "hba1c",
        "ldl",
        "hdl",
        "triglycerides",
        "alt",
        "totalCholesterol",
        "lab:apob",
        "lab:insulin",
        "lab:tsh",
        "steps"
      ]
    },
    {
      "id": "recovery",
      "name": "Recovery",
      "description": "Sleep, inflammation and daily wearable trends.",
      "markers": [
        "lab:magnesium",
        "lab:rbcMagnesium",
        "alt",
        "ast",
        "ggt",
        "crp",
        "lab:hscrp",
        "lab:albumin",
        "lab:ck",
        "lab:sodium",
        "lab:potassium",
        "vitaminD",
        "deepSleep",
        "remSleep",
        "sleep",
        "hrv"
      ]
    },
    {
      "id": "nutrients",
      "name": "Nutrient status",
      "description": "Vitamins involved in bone health and blood cell formation.",
      "markers": [
        "vitaminD",
        "b12",
        "folate"
      ]
    },
    {
      "id": "liver",
      "name": "Liver health",
      "description": "Enzymes used to investigate liver and biliary health.",
      "markers": [
        "alt",
        "ggt",
        "ast"
      ]
    },
    {
      "id": "hormones",
      "name": "Hormone balance",
      "description": "Hormone-related measurements; interpretation depends on sex, life stage, cycle and collection time.",
      "markers": [
        "lab:shbg",
        "lab:testosterone",
        "lab:freeTestosterone",
        "lab:dheas",
        "lab:cortisol",
        "vitaminD",
        "lab:calcium",
        "lab:magnesium",
        "lab:rbcMagnesium",
        "lab:insulin",
        "lab:tsh",
        "lab:progesterone",
        "lab:oestradiol",
        "restingHR"
      ]
    },
    {
      "id": "fitness",
      "name": "Fitness",
      "description": "Blood markers and activity trends associated with exercise and energy.",
      "markers": [
        "b12",
        "lab:testosterone",
        "lab:freeTestosterone",
        "lab:dheas",
        "lab:cortisol",
        "folate",
        "lab:shbg",
        "steps"
      ]
    },
    {
      "id": "inflammation",
      "name": "Inflammation",
      "description": "Inflammatory proteins and white blood cell measurements.",
      "markers": [
        "crp",
        "lab:hscrp",
        "lab:wbc",
        "ferritin",
        "lab:neutrophils",
        "lab:basophils",
        "lab:eosinophils",
        "lab:lymphocytes",
        "lab:monocytes",
        "vitaminD"
      ]
    },
    {
      "id": "sleepHealth",
      "name": "Sleep",
      "description": "Sleep measurements alongside associated blood markers.",
      "markers": [
        "fastingGlucose",
        "hba1c",
        "crp",
        "lab:hscrp",
        "lab:wbc",
        "lab:magnesium",
        "lab:rbcMagnesium",
        "lab:testosterone",
        "vitaminD",
        "lab:cortisol",
        "lab:insulin",
        "sleep",
        "remSleepPercent",
        "deepSleepPercent",
        "restingHR"
      ]
    },
    {
      "id": "cognition",
      "name": "Cognition",
      "description": "Sleep and blood markers associated with brain and nerve health; not a cognitive assessment.",
      "markers": [
        "fastingGlucose",
        "hba1c",
        "lab:cortisol",
        "folate",
        "b12",
        "lab:insulin",
        "deepSleep",
        "remSleep",
        "sleep"
      ]
    },
    {
      "id": "gut",
      "name": "Gut health",
      "description": "Associated metabolic and inflammatory markers; not a direct measurement of the microbiome.",
      "markers": [
        "fastingGlucose",
        "hba1c",
        "lab:cortisol",
        "hdl",
        "triglycerides",
        "crp",
        "lab:hscrp",
        "deepSleep"
      ]
    }
  ],
  "markers": [
    {
      "id": "ferritin",
      "name": "Ferritin",
      "unit": "µg/L",
      "aliases": [
        "Serum ferritin",
        "Ferritin (serum)"
      ],
      "description": "A measure of stored iron. Infection or inflammation can raise ferritin.",
      "otherUnits": [
        "ng/mL"
      ],
      "kind": "blood",
      "categories": [
        "endurance",
        "inflammation"
      ],
      "referenceRange": null,
      "decisionThreshold": {
        "low": 30,
        "key": "iron"
      },
      "rangeConfigured": false
    },
    {
      "id": "haemoglobin",
      "name": "Haemoglobin",
      "unit": "g/L",
      "aliases": [
        "Hemoglobin",
        "HB",
        "HGB"
      ],
      "description": "The oxygen-carrying protein in red blood cells.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "endurance"
      ],
      "referenceRange": {
        "low": 115,
        "high": 165,
        "key": "hb"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "tsat",
      "name": "Transferrin saturation",
      "unit": "%",
      "aliases": [
        "TSAT",
        "Transferrin sat",
        "Iron saturation"
      ],
      "description": "The proportion of transferrin carrying iron.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "endurance"
      ],
      "referenceRange": null,
      "decisionThreshold": {
        "low": 20,
        "key": "iron"
      },
      "rangeConfigured": false
    },
    {
      "id": "mcv",
      "name": "Mean cell volume",
      "unit": "fL",
      "aliases": [
        "MCV",
        "Mean corpuscular volume"
      ],
      "description": "Average red blood cell size. Interpret alongside haemoglobin and iron studies.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "endurance"
      ],
      "referenceRange": {
        "low": 80,
        "high": 100,
        "key": "mcv"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "ldl",
      "name": "LDL cholesterol",
      "unit": "mmol/L",
      "aliases": [
        "LDL",
        "LDL-C",
        "Cholesterol LDL",
        "LDL cholesterol calculated"
      ],
      "description": "LDL carries cholesterol in blood. Your treatment target depends on cardiovascular risk.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "heart",
        "metabolic"
      ],
      "referenceRange": {
        "high": 3.5,
        "highExclusive": true,
        "key": "survey"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "hdl",
      "name": "HDL cholesterol",
      "unit": "mmol/L",
      "aliases": [
        "HDL",
        "HDL-C",
        "Cholesterol HDL"
      ],
      "description": "Part of a lipid profile used to assess cardiovascular risk.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "heart",
        "metabolic",
        "gut"
      ],
      "referenceRange": {
        "low": 1.3,
        "key": "survey",
        "context": "adult female"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "triglycerides",
      "name": "Triglycerides",
      "unit": "mmol/L",
      "aliases": [
        "TG",
        "Serum triglycerides",
        "Triglyceride"
      ],
      "description": "Blood fats influenced by meals, metabolic health and medicines.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "heart",
        "metabolic",
        "gut"
      ],
      "referenceRange": {
        "high": 2,
        "highExclusive": true,
        "key": "survey"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "totalCholesterol",
      "name": "Total cholesterol",
      "unit": "mmol/L",
      "aliases": [
        "Cholesterol",
        "Cholesterol total",
        "Total chol"
      ],
      "description": "The combined cholesterol carried by lipoproteins.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "heart",
        "metabolic"
      ],
      "referenceRange": {
        "high": 5.5,
        "highExclusive": true,
        "key": "survey"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "fastingGlucose",
      "name": "Fasting glucose",
      "unit": "mmol/L",
      "aliases": [
        "Fasting blood glucose",
        "Fasting plasma glucose",
        "Glucose fasting",
        "FBG",
        "FPG"
      ],
      "description": "A single fasting laboratory blood glucose measurement. Fasting status matters.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "metabolic",
        "sleepHealth",
        "cognition",
        "gut"
      ],
      "referenceRange": {
        "low": 3,
        "high": 5.4,
        "key": "glucose"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "hba1c",
      "name": "HbA1c",
      "unit": "%",
      "aliases": [
        "Glycated haemoglobin",
        "Glycated hemoglobin",
        "Haemoglobin A1c",
        "Hemoglobin A1c",
        "A1c"
      ],
      "description": "An estimate of average blood glucose over the previous two to three months.",
      "otherUnits": [
        "mmol/mol"
      ],
      "kind": "blood",
      "categories": [
        "metabolic",
        "sleepHealth",
        "cognition",
        "gut"
      ],
      "referenceRange": {
        "high": 6,
        "highExclusive": true,
        "key": "survey"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "crp",
      "name": "C-reactive protein",
      "unit": "mg/L",
      "aliases": [
        "CRP",
        "C reactive protein"
      ],
      "description": "An inflammation marker with many possible causes. This entry is for standard CRP.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "heart",
        "recovery",
        "inflammation",
        "sleepHealth",
        "gut"
      ],
      "referenceRange": {
        "high": 5,
        "highExclusive": true,
        "key": "crp"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "vitaminD",
      "name": "Vitamin D",
      "unit": "nmol/L",
      "aliases": [
        "25-hydroxyvitamin D",
        "25-OH vitamin D",
        "25-OH Vit D",
        "25OHD",
        "25 Hydroxy Vitamin D",
        "Vitamin D 25 OH"
      ],
      "description": "25-hydroxyvitamin D reflects vitamin D status and varies with season.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "recovery",
        "nutrients",
        "hormones",
        "inflammation",
        "sleepHealth"
      ],
      "referenceRange": null,
      "decisionThreshold": {
        "low": 50,
        "key": "vitaminD"
      },
      "rangeConfigured": false
    },
    {
      "id": "b12",
      "name": "Vitamin B12",
      "unit": "pmol/L",
      "aliases": [
        "Total B12",
        "B12",
        "Cobalamin",
        "Serum vitamin B12"
      ],
      "description": "Total vitamin B12 is used to investigate nerve and red blood cell health.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "endurance",
        "nutrients",
        "fitness",
        "cognition"
      ],
      "referenceRange": {
        "low": 120,
        "high": 1000,
        "key": "b12Ref"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "folate",
      "name": "Serum folate",
      "unit": "nmol/L",
      "aliases": [
        "Folate",
        "Folate serum"
      ],
      "description": "Serum folate reflects recent folate availability for cell growth.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "nutrients",
        "fitness",
        "cognition"
      ],
      "referenceRange": {
        "low": 7,
        "high": 40,
        "key": "folateRef"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "alt",
      "name": "ALT",
      "unit": "U/L",
      "aliases": [
        "Alanine aminotransferase",
        "Alanine transaminase",
        "SGPT"
      ],
      "description": "An enzyme that can rise with liver cell injury.",
      "otherUnits": [
        "IU/L"
      ],
      "kind": "blood",
      "categories": [
        "metabolic",
        "recovery",
        "liver"
      ],
      "referenceRange": {
        "unit": "U/L",
        "low": 5,
        "high": 35,
        "context": "adult female; method without pyridoxal phosphate",
        "key": "rcpaHarmonised"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "ggt",
      "name": "GGT",
      "unit": "U/L",
      "aliases": [
        "Gamma-glutamyl transferase",
        "Gamma glutamyltransferase",
        "Gamma GT",
        "Gamma-glutamyl transpeptidase"
      ],
      "description": "An enzyme interpreted alongside the rest of the liver panel.",
      "otherUnits": [
        "IU/L"
      ],
      "kind": "blood",
      "categories": [
        "recovery",
        "liver"
      ],
      "referenceRange": {
        "unit": "U/L",
        "low": 5,
        "high": 35,
        "context": "adult female",
        "key": "rcpaHarmonised"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "ast",
      "name": "AST",
      "unit": "U/L",
      "aliases": [
        "Aspartate aminotransferase",
        "Aspartate transaminase",
        "SGOT"
      ],
      "description": "An enzyme found in liver and muscle. Several conditions can affect it.",
      "otherUnits": [
        "IU/L"
      ],
      "kind": "blood",
      "categories": [
        "recovery",
        "liver"
      ],
      "referenceRange": {
        "unit": "U/L",
        "low": 5,
        "high": 30,
        "context": "adult female; method without pyridoxal phosphate",
        "key": "rcpaHarmonised"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "sleep",
      "name": "Sleep duration",
      "unit": "h",
      "aliases": [
        "Sleep",
        "Sleep hours",
        "Hours slept",
        "Total sleep"
      ],
      "description": "Device-estimated sleep duration for the recorded day. The guideline shown is for adults aged 18–64.",
      "otherUnits": [
        "hours",
        "hrs",
        "hr"
      ],
      "kind": "wearable",
      "categories": [
        "recovery",
        "sleepHealth",
        "cognition"
      ],
      "referenceRange": {
        "low": 7,
        "high": 9,
        "key": "sleep"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "hrv",
      "name": "Overnight HRV",
      "unit": "ms",
      "aliases": [
        "HRV",
        "Heart rate variability",
        "Nightly HRV"
      ],
      "description": "Beat-to-beat variation is most informative against your own baseline.",
      "otherUnits": [
        "milliseconds"
      ],
      "kind": "wearable",
      "categories": [
        "recovery"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "steps",
      "name": "Daily steps",
      "unit": "steps",
      "aliases": [
        "Steps",
        "Step count",
        "Total steps"
      ],
      "description": "A daily movement count. Track changes alongside your own routine.",
      "otherUnits": [],
      "kind": "wearable",
      "categories": [
        "metabolic",
        "fitness"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "restingHR",
      "name": "Resting heart rate",
      "unit": "bpm",
      "aliases": [
        "RHR",
        "Resting HR",
        "Resting pulse"
      ],
      "description": "A wearable estimate that can shift with illness, sleep and other factors.",
      "otherUnits": [
        "beats/min"
      ],
      "kind": "wearable",
      "categories": [
        "heart",
        "hormones",
        "sleepHealth"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:platelets",
      "name": "Platelets",
      "unit": "10^9/L",
      "aliases": [
        "Platelet count",
        "PLT"
      ],
      "description": "Cells involved in blood clotting.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "endurance"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:mpv",
      "name": "Mean platelet volume",
      "unit": "fL",
      "aliases": [
        "MPV"
      ],
      "description": "Average platelet size.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "endurance"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:tibc",
      "name": "Total iron binding capacity",
      "unit": "µmol/L",
      "aliases": [
        "TIBC"
      ],
      "description": "The capacity of blood proteins to bind iron.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "endurance"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:iron",
      "name": "Iron",
      "unit": "µmol/L",
      "aliases": [
        "Serum iron"
      ],
      "description": "Circulating iron; varies with collection timing.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "endurance"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:rbc",
      "name": "Red blood cell count",
      "unit": "10^12/L",
      "aliases": [
        "RBC",
        "RCC",
        "Red cell count"
      ],
      "description": "Number of circulating red blood cells.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "endurance"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:haematocrit",
      "name": "Haematocrit",
      "unit": "L/L",
      "aliases": [
        "Hematocrit",
        "HCT",
        "PCV"
      ],
      "description": "Fraction of blood volume occupied by red cells.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "endurance"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:mch",
      "name": "MCH",
      "unit": "pg",
      "aliases": [
        "Mean cell haemoglobin",
        "Mean corpuscular haemoglobin"
      ],
      "description": "Average haemoglobin per red cell.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "endurance"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:mchc",
      "name": "MCHC",
      "unit": "g/L",
      "aliases": [
        "Mean cell haemoglobin concentration",
        "Mean corpuscular haemoglobin concentration"
      ],
      "description": "Haemoglobin concentration within red cells.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "endurance"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:rdw",
      "name": "RDW",
      "unit": "%",
      "aliases": [
        "Red cell distribution width"
      ],
      "description": "Variation in red blood cell size.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "endurance"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:magnesium",
      "name": "Magnesium",
      "unit": "mmol/L",
      "aliases": [
        "Mg",
        "Serum magnesium"
      ],
      "description": "Magnesium measured in serum or plasma.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "recovery",
        "hormones",
        "sleepHealth"
      ],
      "referenceRange": {
        "unit": "mmol/L",
        "low": 0.7,
        "high": 1.1,
        "key": "rcpaHarmonised"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "lab:rbcMagnesium",
      "name": "Red blood cell magnesium",
      "unit": "mmol/L",
      "aliases": [
        "RBC magnesium",
        "Magnesium RBC"
      ],
      "description": "Magnesium measured inside red cells; distinct from serum magnesium.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "recovery",
        "hormones",
        "sleepHealth"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:albumin",
      "name": "Albumin",
      "unit": "g/L",
      "aliases": [
        "Alb",
        "Serum albumin"
      ],
      "description": "A major circulating protein influenced by hydration and inflammation.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "recovery"
      ],
      "referenceRange": {
        "unit": "g/L",
        "low": 32,
        "high": 45,
        "key": "rcpaAlbumin"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "lab:ck",
      "name": "Creatine kinase",
      "unit": "U/L",
      "aliases": [
        "CK",
        "Serum Creatine Kinase (CK)"
      ],
      "description": "An enzyme that can rise after muscle activity or injury.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "recovery"
      ],
      "referenceRange": {
        "unit": "U/L",
        "low": 30,
        "high": 150,
        "context": "adult female",
        "key": "rcpaHarmonised"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "lab:sodium",
      "name": "Sodium",
      "unit": "mmol/L",
      "aliases": [
        "Na"
      ],
      "description": "An electrolyte involved in fluid balance.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "recovery"
      ],
      "referenceRange": {
        "unit": "mmol/L",
        "low": 135,
        "high": 145,
        "key": "rcpaHarmonised"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "lab:potassium",
      "name": "Potassium",
      "unit": "mmol/L",
      "aliases": [
        "K",
        "Potass."
      ],
      "description": "An electrolyte involved in nerve and muscle function.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "recovery"
      ],
      "referenceRange": {
        "unit": "mmol/L",
        "low": 3.5,
        "high": 5.2,
        "key": "rcpaHarmonised"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "lab:calcium",
      "name": "Calcium",
      "unit": "mmol/L",
      "aliases": [
        "Ca",
        "Total calcium"
      ],
      "description": "Total blood calcium; distinct from albumin-adjusted calcium.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "hormones"
      ],
      "referenceRange": {
        "unit": "mmol/L",
        "low": 2.1,
        "high": 2.6,
        "key": "rcpaHarmonised"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "lab:tsh",
      "name": "TSH",
      "unit": "mIU/L",
      "aliases": [
        "Thyroid stimulating hormone"
      ],
      "description": "A hormone used to assess thyroid function.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "heart",
        "metabolic",
        "hormones"
      ],
      "referenceRange": {
        "unit": "mIU/L",
        "low": 0.4,
        "high": 4,
        "key": "rcpaTSH"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "lab:apob",
      "name": "Apolipoprotein B",
      "unit": "g/L",
      "aliases": [
        "ApoB",
        "Apo B"
      ],
      "description": "Reflects the number of atherogenic lipoprotein particles.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "heart",
        "metabolic"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:hscrp",
      "name": "High-sensitivity CRP",
      "unit": "mg/L",
      "aliases": [
        "hsCRP",
        "hs-CRP",
        "High sensitivity C reactive protein"
      ],
      "description": "CRP measured using a high-sensitivity assay.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "heart",
        "recovery",
        "inflammation",
        "sleepHealth",
        "gut"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:insulin",
      "name": "Insulin",
      "unit": "mIU/L",
      "aliases": [
        "Fasting insulin"
      ],
      "description": "A hormone regulating blood glucose; fasting status matters.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "metabolic",
        "hormones",
        "sleepHealth",
        "cognition"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:shbg",
      "name": "Sex hormone binding globulin",
      "unit": "nmol/L",
      "aliases": [
        "SHBG"
      ],
      "description": "A protein binding circulating sex hormones.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "hormones",
        "fitness"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:testosterone",
      "name": "Testosterone",
      "unit": "nmol/L",
      "aliases": [
        "Total testosterone"
      ],
      "description": "A sex hormone interpreted with sex, age and collection time.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "hormones",
        "fitness",
        "sleepHealth"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:freeTestosterone",
      "name": "Free testosterone",
      "unit": "pmol/L",
      "aliases": [
        "Calculated free testosterone"
      ],
      "description": "The unbound fraction of testosterone.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "hormones",
        "fitness"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:dheas",
      "name": "DHEAS",
      "unit": "µmol/L",
      "aliases": [
        "DHEA-S",
        "DHEA sulphate"
      ],
      "description": "An adrenal androgen; varies with age and sex.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "hormones",
        "fitness"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:cortisol",
      "name": "Cortisol",
      "unit": "nmol/L",
      "aliases": [
        "Serum cortisol"
      ],
      "description": "An adrenal hormone with a strong daily rhythm.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "hormones",
        "fitness",
        "sleepHealth",
        "cognition",
        "gut"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:progesterone",
      "name": "Progesterone",
      "unit": "nmol/L",
      "aliases": [],
      "description": "A reproductive hormone that varies with menstrual phase.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "hormones"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:oestradiol",
      "name": "Oestradiol",
      "unit": "pmol/L",
      "aliases": [
        "Estradiol",
        "E2"
      ],
      "description": "An oestrogen that varies with menstrual phase and life stage.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "hormones"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:wbc",
      "name": "White blood cell count",
      "unit": "10^9/L",
      "aliases": [
        "WBC",
        "WCC",
        "White cell count"
      ],
      "description": "Total circulating white blood cells.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "inflammation",
        "sleepHealth"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:neutrophils",
      "name": "Neutrophils",
      "unit": "10^9/L",
      "aliases": [
        "Neuts"
      ],
      "description": "An absolute count of this white blood cell type.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "inflammation"
      ],
      "referenceRange": {
        "unit": "10^9/L",
        "low": 2,
        "high": 7.5,
        "highExclusive": false,
        "key": "rcpaDifferential"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "lab:basophils",
      "name": "Basophils",
      "unit": "10^9/L",
      "aliases": [
        "Baso"
      ],
      "description": "An absolute count of this white blood cell type.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "inflammation"
      ],
      "referenceRange": {
        "unit": "10^9/L",
        "low": null,
        "high": 0.1,
        "highExclusive": true,
        "key": "rcpaDifferential"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "lab:eosinophils",
      "name": "Eosinophils",
      "unit": "10^9/L",
      "aliases": [
        "Eos"
      ],
      "description": "An absolute count of this white blood cell type.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "inflammation"
      ],
      "referenceRange": {
        "unit": "10^9/L",
        "low": 0.04,
        "high": 0.4,
        "highExclusive": false,
        "key": "rcpaDifferential"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "lab:lymphocytes",
      "name": "Lymphocytes",
      "unit": "10^9/L",
      "aliases": [
        "Lymphs"
      ],
      "description": "An absolute count of this white blood cell type.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "inflammation"
      ],
      "referenceRange": {
        "unit": "10^9/L",
        "low": 1.5,
        "high": 4,
        "highExclusive": false,
        "key": "rcpaDifferential"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "lab:monocytes",
      "name": "Monocytes",
      "unit": "10^9/L",
      "aliases": [
        "Monos"
      ],
      "description": "An absolute count of this white blood cell type.",
      "otherUnits": [],
      "kind": "blood",
      "categories": [
        "inflammation"
      ],
      "referenceRange": {
        "unit": "10^9/L",
        "low": 0.2,
        "high": 0.8,
        "highExclusive": false,
        "key": "rcpaDifferential"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "vo2max",
      "name": "VO₂ max",
      "unit": "mL/kg/min",
      "aliases": [],
      "description": "Device-estimated aerobic capacity; interpreted as a trend.",
      "otherUnits": [],
      "kind": "wearable",
      "categories": [
        "endurance",
        "heart"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "deepSleep",
      "name": "Deep sleep duration",
      "unit": "h",
      "aliases": [],
      "description": "Device-estimated time in deep sleep.",
      "otherUnits": [],
      "kind": "wearable",
      "categories": [
        "recovery",
        "cognition",
        "gut"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "remSleep",
      "name": "REM sleep duration",
      "unit": "h",
      "aliases": [],
      "description": "Device-estimated time in REM sleep.",
      "otherUnits": [],
      "kind": "wearable",
      "categories": [
        "recovery",
        "cognition"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "deepSleepPercent",
      "name": "Deep sleep proportion",
      "unit": "%",
      "aliases": [],
      "description": "Device-estimated proportion of sleep spent in deep sleep.",
      "otherUnits": [],
      "kind": "wearable",
      "categories": [
        "sleepHealth"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "remSleepPercent",
      "name": "REM sleep proportion",
      "unit": "%",
      "aliases": [],
      "description": "Device-estimated proportion of sleep spent in REM sleep.",
      "otherUnits": [],
      "kind": "wearable",
      "categories": [
        "sleepHealth"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:alp",
      "name": "Alkaline phosphatase",
      "unit": "U/L",
      "aliases": [
        "ALP",
        "Alk. Phos.",
        "Alk phos",
        "Alkaline phosph"
      ],
      "categories": [],
      "kind": "blood",
      "registration": "alias-only",
      "referenceRange": {
        "unit": "U/L",
        "low": 30,
        "high": 110,
        "key": "rcpaHarmonised"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "lab:anionGap",
      "name": "Anion gap",
      "unit": null,
      "aliases": [
        "Anion Gap"
      ],
      "categories": [],
      "kind": "blood",
      "registration": "alias-only",
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:adjustedCalcium",
      "name": "Adjusted calcium",
      "unit": "mmol/L",
      "aliases": [
        "Corrected calcium",
        "Albumin adjusted calcium",
        "Calcium adjusted for albumin",
        "Adjusted for Albumin",
        "Calcium corrected"
      ],
      "categories": [],
      "kind": "blood",
      "registration": "alias-only",
      "referenceRange": {
        "unit": "mmol/L",
        "low": 2.1,
        "high": 2.6,
        "key": "rcpaHarmonised"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "lab:chloride",
      "name": "Chloride",
      "unit": "mmol/L",
      "aliases": [
        "Cl"
      ],
      "categories": [],
      "kind": "blood",
      "registration": "alias-only",
      "referenceRange": {
        "unit": "mmol/L",
        "low": 95,
        "high": 110,
        "key": "rcpaHarmonised"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "lab:bicarbonate",
      "name": "Bicarbonate",
      "unit": "mmol/L",
      "aliases": [
        "HCO3",
        "Bicarb"
      ],
      "categories": [],
      "kind": "blood",
      "registration": "alias-only",
      "referenceRange": {
        "unit": "mmol/L",
        "low": 22,
        "high": 32,
        "key": "rcpaHarmonised"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "lab:creatinine",
      "name": "Creatinine",
      "unit": "umol/L",
      "aliases": [
        "Creat",
        "Serum creatinine"
      ],
      "categories": [],
      "kind": "blood",
      "registration": "alias-only",
      "referenceRange": {
        "unit": "umol/L",
        "low": 45,
        "high": 90,
        "context": "adult female, 19–59 years",
        "key": "rcpaHarmonised"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "lab:urea",
      "name": "Urea",
      "unit": "mmol/L",
      "aliases": [],
      "categories": [],
      "kind": "blood",
      "registration": "alias-only",
      "referenceRange": {
        "unit": "mmol/L",
        "low": 3,
        "high": 10,
        "key": "rcpaUrea"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "lab:egfr",
      "name": "eGFR",
      "unit": null,
      "aliases": [
        "Estimated glomerular filtration rate"
      ],
      "categories": [],
      "kind": "blood",
      "registration": "alias-only",
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:totalProtein",
      "name": "Total protein",
      "unit": "g/L",
      "aliases": [
        "T.Prot",
        "Total prot"
      ],
      "categories": [],
      "kind": "blood",
      "registration": "alias-only",
      "referenceRange": {
        "unit": "g/L",
        "low": 60,
        "high": 80,
        "key": "rcpaHarmonised"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "lab:globulin",
      "name": "Globulin",
      "unit": null,
      "aliases": [
        "Globulins",
        "Glob"
      ],
      "categories": [],
      "kind": "blood",
      "registration": "alias-only",
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:bilirubin",
      "name": "Total bilirubin",
      "unit": "umol/L",
      "aliases": [
        "T.Bili",
        "Bilirubin",
        "Bilirubin total"
      ],
      "categories": [],
      "kind": "blood",
      "registration": "alias-only",
      "referenceRange": {
        "unit": "umol/L",
        "low": 1,
        "high": 20,
        "key": "rcpaHarmonised"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "lab:directBilirubin",
      "name": "Direct bilirubin",
      "unit": null,
      "aliases": [
        "Conjugated bilirubin"
      ],
      "categories": [],
      "kind": "blood",
      "registration": "alias-only",
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:phosphate",
      "name": "Phosphate",
      "unit": "mmol/L",
      "aliases": [
        "Phosphorus"
      ],
      "categories": [],
      "kind": "blood",
      "registration": "alias-only",
      "referenceRange": {
        "unit": "mmol/L",
        "low": 0.75,
        "high": 1.5,
        "key": "rcpaHarmonised"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "lab:freeT4",
      "name": "Free T4",
      "unit": null,
      "aliases": [
        "FT4"
      ],
      "categories": [],
      "kind": "blood",
      "registration": "alias-only",
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:freeT3",
      "name": "Free T3",
      "unit": null,
      "aliases": [
        "FT3"
      ],
      "categories": [],
      "kind": "blood",
      "registration": "alias-only",
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:amh",
      "name": "AMH",
      "unit": null,
      "aliases": [
        "Anti-Mullerian hormone",
        "Anti Müllerian hormone"
      ],
      "categories": [],
      "kind": "blood",
      "registration": "alias-only",
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:transferrin",
      "name": "Transferrin",
      "unit": null,
      "aliases": [],
      "categories": [],
      "kind": "blood",
      "registration": "alias-only",
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:randomGlucose",
      "name": "Random glucose",
      "unit": null,
      "aliases": [
        "Glucose random",
        "Random blood glucose"
      ],
      "categories": [],
      "kind": "blood",
      "registration": "alias-only",
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:ldh",
      "name": "Lactate dehydrogenase",
      "unit": "U/L",
      "aliases": [
        "LD",
        "LDH"
      ],
      "categories": [],
      "kind": "blood",
      "registration": "alias-only",
      "referenceRange": {
        "unit": "U/L",
        "low": 120,
        "high": 250,
        "key": "rcpaHarmonised"
      },
      "decisionThreshold": null,
      "rangeConfigured": true
    },
    {
      "id": "lab:urate",
      "name": "Urate",
      "unit": null,
      "aliases": [
        "Uric acid",
        "Serum urate"
      ],
      "categories": [],
      "kind": "blood",
      "registration": "alias-only",
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:troponinI",
      "name": "High-sensitivity troponin I",
      "unit": null,
      "aliases": [
        "hs Troponin I",
        "hs-TnI"
      ],
      "categories": [],
      "kind": "blood",
      "registration": "alias-only",
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:troponinT",
      "name": "High-sensitivity troponin T",
      "unit": null,
      "aliases": [
        "hs Troponin T",
        "hs-TnT"
      ],
      "categories": [],
      "kind": "blood",
      "registration": "alias-only",
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:activeB12",
      "name": "Active vitamin B12",
      "unit": null,
      "aliases": [
        "Holo TC Assay",
        "Holotranscobalamin"
      ],
      "categories": [],
      "kind": "blood",
      "registration": "alias-only",
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:cholesterolRatio",
      "name": "Total/HDL cholesterol ratio",
      "unit": null,
      "aliases": [
        "TC/HDL-c",
        "Total/HDL ratio"
      ],
      "categories": [],
      "kind": "blood",
      "registration": "alias-only",
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:fsh",
      "name": "Follicle stimulating hormone",
      "unit": null,
      "aliases": [
        "FSH"
      ],
      "categories": [],
      "kind": "blood",
      "registration": "alias-only",
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    },
    {
      "id": "lab:lh",
      "name": "Luteinizing hormone",
      "unit": null,
      "aliases": [
        "LH",
        "Luteinising hormone"
      ],
      "categories": [],
      "kind": "blood",
      "registration": "alias-only",
      "referenceRange": null,
      "decisionThreshold": null,
      "rangeConfigured": false
    }
  ],
  "actions": [
    {
      "id": "swap-cooking-fat",
      "title": "Swap butter for unsaturated cooking oil",
      "type": "biomarker_habit",
      "trackingGoal": "Make one usual cooking-fat substitution daily",
      "example": "Use olive or canola oil instead of butter for vegetables",
      "overlapGroups": [
        "fat-quality"
      ],
      "markerLinks": [
        {
          "markerId": "ldl",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 3,
          "evidenceIds": [
            "fat"
          ],
          "activation": "eligible",
          "requiredContext": [],
          "thresholdSnapshot": {
            "high": 3.5,
            "highExclusive": true,
            "key": "survey"
          },
          "unit": "mmol/L",
          "note": ""
        },
        {
          "markerId": "totalCholesterol",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "fat"
          ],
          "activation": "conditional",
          "requiredContext": [
            "atherogenic_lipid_context_confirmed"
          ],
          "thresholdSnapshot": {
            "high": 5.5,
            "highExclusive": true,
            "key": "survey"
          },
          "unit": "mmol/L",
          "note": "Total cholesterol alone may be high because of HDL; confirm atherogenic context."
        }
      ],
      "categoryIds": [
        "heart",
        "metabolic"
      ],
      "manualCategoryIds": [],
      "requiredContext": [
        "no_conflicting_dietary_restriction"
      ],
      "exclusions": [],
      "otherOutcomes": [],
      "supportingEvidenceIds": [],
      "note": "",
      "sourceExistingId": true,
      "enabledMarkerIds": [
        "ldl",
        "totalCholesterol"
      ],
      "recommendationCategoryIds": [
        "heart",
        "metabolic"
      ],
      "researchDisplay": "Per marker link; Unrated for general wellness unless separately rated",
      "autoRecommendationRequiresAllGates": true
    },
    {
      "id": "fibre-snack",
      "title": "Choose unsalted nuts instead of a usual pastry snack",
      "type": "biomarker_habit",
      "trackingGoal": "One small handful on snack days",
      "example": "Choose almonds or walnuts instead of biscuits",
      "overlapGroups": [
        "fat-quality"
      ],
      "markerLinks": [
        {
          "markerId": "ldl",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 3,
          "evidenceIds": [
            "nuts"
          ],
          "activation": "eligible",
          "requiredContext": [],
          "thresholdSnapshot": {
            "high": 3.5,
            "highExclusive": true,
            "key": "survey"
          },
          "unit": "mmol/L",
          "note": ""
        },
        {
          "markerId": "totalCholesterol",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "nuts"
          ],
          "activation": "conditional",
          "requiredContext": [
            "atherogenic_lipid_context_confirmed"
          ],
          "thresholdSnapshot": {
            "high": 5.5,
            "highExclusive": true,
            "key": "survey"
          },
          "unit": "mmol/L",
          "note": "Total cholesterol alone may be high because of HDL; confirm atherogenic context."
        },
        {
          "markerId": "triglycerides",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "nuts"
          ],
          "activation": "supporting_only",
          "requiredContext": [],
          "thresholdSnapshot": {
            "high": 2,
            "highExclusive": true,
            "key": "survey"
          },
          "unit": "mmol/L",
          "note": "Small pooled effect; not primary TG intervention"
        },
        {
          "markerId": "lab:apob",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "nuts"
          ],
          "activation": "threshold_missing",
          "requiredContext": [],
          "thresholdSnapshot": null,
          "unit": "g/L",
          "note": ""
        }
      ],
      "categoryIds": [
        "gut",
        "heart",
        "metabolic"
      ],
      "manualCategoryIds": [],
      "requiredContext": [
        "no_conflicting_dietary_restriction"
      ],
      "exclusions": [
        "nut_allergy",
        "unsafe_swallowing"
      ],
      "otherOutcomes": [],
      "supportingEvidenceIds": [],
      "note": "",
      "sourceExistingId": true,
      "enabledMarkerIds": [
        "ldl",
        "totalCholesterol"
      ],
      "recommendationCategoryIds": [
        "heart",
        "metabolic"
      ],
      "researchDisplay": "Per marker link; Unrated for general wellness unless separately rated",
      "autoRecommendationRequiresAllGates": true
    },
    {
      "id": "oat-fibre",
      "title": "Eat oats or barley regularly",
      "type": "biomarker_habit",
      "trackingGoal": "One serving daily if tolerated",
      "example": "Porridge or barley in soup",
      "overlapGroups": [
        "dietary-fibre",
        "grain-quality"
      ],
      "markerLinks": [
        {
          "markerId": "ldl",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 3,
          "evidenceIds": [
            "oats",
            "barley"
          ],
          "activation": "eligible",
          "requiredContext": [],
          "thresholdSnapshot": {
            "high": 3.5,
            "highExclusive": true,
            "key": "survey"
          },
          "unit": "mmol/L",
          "note": ""
        },
        {
          "markerId": "totalCholesterol",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 3,
          "evidenceIds": [
            "oat-tc"
          ],
          "activation": "conditional",
          "requiredContext": [
            "atherogenic_lipid_context_confirmed"
          ],
          "thresholdSnapshot": {
            "high": 5.5,
            "highExclusive": true,
            "key": "survey"
          },
          "unit": "mmol/L",
          "note": "Total cholesterol evidence specifically for oats; barley evidence from separate trials Total cholesterol alone may be high because of HDL; confirm atherogenic context."
        },
        {
          "markerId": "lab:apob",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "oats"
          ],
          "activation": "threshold_missing",
          "requiredContext": [],
          "thresholdSnapshot": null,
          "unit": "g/L",
          "note": "Oat evidence; do not claim barley equivalence"
        }
      ],
      "categoryIds": [
        "heart",
        "metabolic"
      ],
      "manualCategoryIds": [],
      "requiredContext": [
        "no_conflicting_dietary_restriction"
      ],
      "exclusions": [
        "incompatible_gluten_or_coeliac_diet"
      ],
      "otherOutcomes": [],
      "supportingEvidenceIds": [],
      "note": "",
      "sourceExistingId": true,
      "enabledMarkerIds": [
        "ldl",
        "totalCholesterol"
      ],
      "recommendationCategoryIds": [
        "heart",
        "metabolic"
      ],
      "researchDisplay": "Per marker link; Unrated for general wellness unless separately rated",
      "autoRecommendationRequiresAllGates": true
    },
    {
      "id": "legume-meal",
      "title": "Include beans, chickpeas or lentils in meals",
      "type": "biomarker_habit",
      "trackingGoal": "Four meals weekly as a starting goal",
      "example": "Lentils in a tomato-based pasta sauce",
      "overlapGroups": [
        "dietary-fibre",
        "grain-quality",
        "plant-protein"
      ],
      "markerLinks": [
        {
          "markerId": "ldl",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "pulse-lipid"
          ],
          "activation": "eligible",
          "requiredContext": [],
          "thresholdSnapshot": {
            "high": 3.5,
            "highExclusive": true,
            "key": "survey"
          },
          "unit": "mmol/L",
          "note": ""
        },
        {
          "markerId": "fastingGlucose",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "pulse-glucose"
          ],
          "activation": "conditional",
          "requiredContext": [
            "clinician_confirmed_diabetes_and_appropriate_diet_plan",
            "confirmed_fasting"
          ],
          "thresholdSnapshot": {
            "low": 3,
            "high": 5.4,
            "key": "glucose"
          },
          "unit": "mmol/L",
          "note": ""
        },
        {
          "markerId": "hba1c",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "indirect",
          "researchStars": 2,
          "evidenceIds": [
            "pulse-glucose"
          ],
          "activation": "conditional",
          "requiredContext": [
            "clinician_confirmed_diabetes_and_appropriate_diet_plan"
          ],
          "thresholdSnapshot": {
            "high": 6,
            "highExclusive": true,
            "key": "survey"
          },
          "unit": "%",
          "note": "Glycosylated protein outcome pooled across dietary patterns"
        }
      ],
      "categoryIds": [
        "cognition",
        "gut",
        "heart",
        "metabolic",
        "sleepHealth"
      ],
      "manualCategoryIds": [],
      "requiredContext": [
        "no_conflicting_dietary_restriction"
      ],
      "exclusions": [
        "incompatible_renal_or_gi_diet"
      ],
      "otherOutcomes": [],
      "supportingEvidenceIds": [],
      "note": "",
      "sourceExistingId": true,
      "enabledMarkerIds": [
        "fastingGlucose",
        "hba1c",
        "ldl"
      ],
      "recommendationCategoryIds": [
        "cognition",
        "gut",
        "heart",
        "metabolic",
        "sleepHealth"
      ],
      "researchDisplay": "Per marker link; Unrated for general wellness unless separately rated",
      "autoRecommendationRequiresAllGates": true
    },
    {
      "id": "iron-food",
      "title": "Pair iron-rich food with vitamin C",
      "type": "biomarker_habit",
      "trackingGoal": "One iron-rich meal daily with a vitamin C food",
      "example": "Iron-fortified cereal with kiwifruit or lentils with capsicum",
      "overlapGroups": [
        "iron-nutrition"
      ],
      "markerLinks": [
        {
          "markerId": "ferritin",
          "triggerDirection": "low",
          "effectDirection": "increase",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "iron",
            "iron-au"
          ],
          "activation": "conditional",
          "requiredContext": [
            "clinician_review_arranged",
            "dietary_intake_relevant"
          ],
          "thresholdSnapshot": {
            "low": 30,
            "key": "iron"
          },
          "unit": "µg/L",
          "note": ""
        }
      ],
      "categoryIds": [
        "endurance",
        "inflammation"
      ],
      "manualCategoryIds": [],
      "requiredContext": [],
      "exclusions": [
        "known_or_suspected_iron_overload",
        "conflicting_iron_studies"
      ],
      "otherOutcomes": [],
      "supportingEvidenceIds": [],
      "note": "Preserve iron-followup; no automatic TSAT, Hb or MCV link.",
      "sourceExistingId": true,
      "enabledMarkerIds": [
        "ferritin"
      ],
      "recommendationCategoryIds": [
        "endurance",
        "inflammation"
      ],
      "researchDisplay": "Per marker link; Unrated for general wellness unless separately rated",
      "autoRecommendationRequiresAllGates": true
    },
    {
      "id": "sleep-routine",
      "title": "Protect a consistent sleep window",
      "type": "biomarker_habit",
      "trackingGoal": "Keep a regular wake time and adequate sleep opportunity nightly",
      "example": "Allow sufficient time for 7–9 hours of sleep in adults aged 18–64",
      "overlapGroups": [
        "sleep-opportunity"
      ],
      "markerLinks": [
        {
          "markerId": "sleep",
          "triggerDirection": "low",
          "effectDirection": "increase",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "sleep",
            "movement-au"
          ],
          "activation": "conditional",
          "requiredContext": [
            "age_18_to_64",
            "persistent_short_sleep",
            "insufficient_sleep_opportunity"
          ],
          "thresholdSnapshot": {
            "low": 7,
            "high": 9,
            "key": "sleep"
          },
          "unit": "h",
          "note": ""
        }
      ],
      "categoryIds": [
        "cognition",
        "recovery",
        "sleepHealth"
      ],
      "manualCategoryIds": [],
      "requiredContext": [],
      "exclusions": [
        "suspected_sleep_disorder_needs_review"
      ],
      "otherOutcomes": [],
      "supportingEvidenceIds": [],
      "note": "Proposed persistence: at least 5 valid nights in last 7 and median <7 h; not a clinical threshold. Do not extend time in bed indiscriminately for insomnia.",
      "sourceExistingId": true,
      "enabledMarkerIds": [
        "sleep"
      ],
      "recommendationCategoryIds": [
        "cognition",
        "recovery",
        "sleepHealth"
      ],
      "researchDisplay": "Per marker link; Unrated for general wellness unless separately rated",
      "autoRecommendationRequiresAllGates": true
    },
    {
      "id": "soy-protein",
      "title": "Choose soy protein in a main meal",
      "type": "biomarker_habit",
      "trackingGoal": "Four meals weekly as a starting goal",
      "example": "Tofu or tempeh instead of a saturated-fat-rich protein",
      "overlapGroups": [
        "plant-protein"
      ],
      "markerLinks": [
        {
          "markerId": "ldl",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 3,
          "evidenceIds": [
            "soy"
          ],
          "activation": "eligible",
          "requiredContext": [],
          "thresholdSnapshot": {
            "high": 3.5,
            "highExclusive": true,
            "key": "survey"
          },
          "unit": "mmol/L",
          "note": ""
        },
        {
          "markerId": "totalCholesterol",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "soy"
          ],
          "activation": "conditional",
          "requiredContext": [
            "atherogenic_lipid_context_confirmed"
          ],
          "thresholdSnapshot": {
            "high": 5.5,
            "highExclusive": true,
            "key": "survey"
          },
          "unit": "mmol/L",
          "note": "Total cholesterol alone may be high because of HDL; confirm atherogenic context."
        }
      ],
      "categoryIds": [
        "heart",
        "metabolic"
      ],
      "manualCategoryIds": [],
      "requiredContext": [
        "no_conflicting_dietary_restriction"
      ],
      "exclusions": [
        "soy_allergy"
      ],
      "otherOutcomes": [],
      "supportingEvidenceIds": [],
      "note": "",
      "sourceExistingId": false,
      "enabledMarkerIds": [
        "ldl",
        "totalCholesterol"
      ],
      "recommendationCategoryIds": [
        "heart",
        "metabolic"
      ],
      "researchDisplay": "Per marker link; Unrated for general wellness unless separately rated",
      "autoRecommendationRequiresAllGates": true
    },
    {
      "id": "flaxseed-serving",
      "title": "Add ground flaxseed to food",
      "type": "biomarker_habit",
      "trackingGoal": "One modest serving daily if tolerated",
      "example": "Mix ground flaxseed into yoghurt",
      "overlapGroups": [
        "dietary-fibre"
      ],
      "markerLinks": [
        {
          "markerId": "ldl",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "flax"
          ],
          "activation": "eligible",
          "requiredContext": [],
          "thresholdSnapshot": {
            "high": 3.5,
            "highExclusive": true,
            "key": "survey"
          },
          "unit": "mmol/L",
          "note": ""
        },
        {
          "markerId": "totalCholesterol",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "flax"
          ],
          "activation": "conditional",
          "requiredContext": [
            "atherogenic_lipid_context_confirmed"
          ],
          "thresholdSnapshot": {
            "high": 5.5,
            "highExclusive": true,
            "key": "survey"
          },
          "unit": "mmol/L",
          "note": "Total cholesterol alone may be high because of HDL; confirm atherogenic context."
        }
      ],
      "categoryIds": [
        "heart",
        "metabolic"
      ],
      "manualCategoryIds": [],
      "requiredContext": [
        "no_conflicting_dietary_restriction"
      ],
      "exclusions": [
        "unsafe_swallowing",
        "incompatible_gi_diet"
      ],
      "otherOutcomes": [],
      "supportingEvidenceIds": [],
      "note": "No extrapolation to flaxseed oil or isolated lignans.",
      "sourceExistingId": false,
      "enabledMarkerIds": [
        "ldl",
        "totalCholesterol"
      ],
      "recommendationCategoryIds": [
        "heart",
        "metabolic"
      ],
      "researchDisplay": "Per marker link; Unrated for general wellness unless separately rated",
      "autoRecommendationRequiresAllGates": true
    },
    {
      "id": "avocado-swap",
      "title": "Replace a saturated-fat-rich spread with avocado",
      "type": "biomarker_habit",
      "trackingGoal": "Three substitutions weekly",
      "example": "Avocado rather than butter on toast",
      "overlapGroups": [
        "fat-quality"
      ],
      "markerLinks": [
        {
          "markerId": "ldl",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "avocado"
          ],
          "activation": "eligible",
          "requiredContext": [],
          "thresholdSnapshot": {
            "high": 3.5,
            "highExclusive": true,
            "key": "survey"
          },
          "unit": "mmol/L",
          "note": ""
        }
      ],
      "categoryIds": [
        "heart",
        "metabolic"
      ],
      "manualCategoryIds": [],
      "requiredContext": [
        "no_conflicting_dietary_restriction"
      ],
      "exclusions": [
        "incompatible_renal_diet"
      ],
      "otherOutcomes": [],
      "supportingEvidenceIds": [],
      "note": "",
      "sourceExistingId": false,
      "enabledMarkerIds": [
        "ldl"
      ],
      "recommendationCategoryIds": [
        "heart",
        "metabolic"
      ],
      "researchDisplay": "Per marker link; Unrated for general wellness unless separately rated",
      "autoRecommendationRequiresAllGates": true
    },
    {
      "id": "wholegrain-swap",
      "title": "Choose wholegrain alternatives",
      "type": "biomarker_habit",
      "trackingGoal": "One refined-grain substitution daily",
      "example": "Wholegrain bread instead of white bread",
      "overlapGroups": [
        "dietary-fibre",
        "grain-quality"
      ],
      "markerLinks": [
        {
          "markerId": "ldl",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "grain"
          ],
          "activation": "eligible",
          "requiredContext": [],
          "thresholdSnapshot": {
            "high": 3.5,
            "highExclusive": true,
            "key": "survey"
          },
          "unit": "mmol/L",
          "note": ""
        },
        {
          "markerId": "totalCholesterol",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "grain"
          ],
          "activation": "conditional",
          "requiredContext": [
            "atherogenic_lipid_context_confirmed"
          ],
          "thresholdSnapshot": {
            "high": 5.5,
            "highExclusive": true,
            "key": "survey"
          },
          "unit": "mmol/L",
          "note": "Total cholesterol alone may be high because of HDL; confirm atherogenic context."
        },
        {
          "markerId": "hba1c",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "grain2"
          ],
          "activation": "supporting_only",
          "requiredContext": [],
          "thresholdSnapshot": {
            "high": 6,
            "highExclusive": true,
            "key": "survey"
          },
          "unit": "%",
          "note": "Small pooled effect; prioritize low-GI or legume pattern"
        }
      ],
      "categoryIds": [
        "cognition",
        "gut",
        "heart",
        "metabolic",
        "sleepHealth"
      ],
      "manualCategoryIds": [],
      "requiredContext": [
        "no_conflicting_dietary_restriction"
      ],
      "exclusions": [
        "incompatible_gluten_or_gi_diet"
      ],
      "otherOutcomes": [],
      "supportingEvidenceIds": [],
      "note": "",
      "sourceExistingId": false,
      "enabledMarkerIds": [
        "ldl",
        "totalCholesterol"
      ],
      "recommendationCategoryIds": [
        "heart",
        "metabolic"
      ],
      "researchDisplay": "Per marker link; Unrated for general wellness unless separately rated",
      "autoRecommendationRequiresAllGates": true
    },
    {
      "id": "filtered-coffee",
      "title": "Choose paper-filtered coffee instead of unfiltered coffee",
      "type": "biomarker_habit",
      "trackingGoal": "Replace habitual unfiltered coffee on coffee days",
      "example": "Use a paper-filter drip brewer",
      "overlapGroups": [
        "coffee-preparation"
      ],
      "markerLinks": [
        {
          "markerId": "ldl",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 3,
          "evidenceIds": [
            "coffee"
          ],
          "activation": "conditional",
          "requiredContext": [
            "habitual_unfiltered_coffee"
          ],
          "thresholdSnapshot": {
            "high": 3.5,
            "highExclusive": true,
            "key": "survey"
          },
          "unit": "mmol/L",
          "note": ""
        },
        {
          "markerId": "totalCholesterol",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "coffee"
          ],
          "activation": "conditional",
          "requiredContext": [
            "atherogenic_lipid_context_confirmed",
            "habitual_unfiltered_coffee"
          ],
          "thresholdSnapshot": {
            "high": 5.5,
            "highExclusive": true,
            "key": "survey"
          },
          "unit": "mmol/L",
          "note": "Total cholesterol alone may be high because of HDL; confirm atherogenic context."
        }
      ],
      "categoryIds": [
        "heart",
        "metabolic"
      ],
      "manualCategoryIds": [],
      "requiredContext": [],
      "exclusions": [],
      "otherOutcomes": [],
      "supportingEvidenceIds": [],
      "note": "Do not initiate coffee or increase caffeine intake.",
      "sourceExistingId": false,
      "enabledMarkerIds": [
        "ldl",
        "totalCholesterol"
      ],
      "recommendationCategoryIds": [
        "heart",
        "metabolic"
      ],
      "researchDisplay": "Per marker link; Unrated for general wellness unless separately rated",
      "autoRecommendationRequiresAllGates": true
    },
    {
      "id": "psyllium-fibre",
      "title": "Use an agreed psyllium fibre regimen",
      "type": "biomarker_habit",
      "trackingGoal": "Check off the agreed regimen daily",
      "example": "Take according to pharmacist or clinician instructions",
      "overlapGroups": [
        "dietary-fibre"
      ],
      "markerLinks": [
        {
          "markerId": "ldl",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 3,
          "evidenceIds": [
            "psyllium"
          ],
          "activation": "conditional",
          "requiredContext": [
            "pharmacist_or_clinician_approved_regimen"
          ],
          "thresholdSnapshot": {
            "high": 3.5,
            "highExclusive": true,
            "key": "survey"
          },
          "unit": "mmol/L",
          "note": ""
        },
        {
          "markerId": "totalCholesterol",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "psyllium-tc"
          ],
          "activation": "conditional",
          "requiredContext": [
            "atherogenic_lipid_context_confirmed",
            "pharmacist_or_clinician_approved_regimen"
          ],
          "thresholdSnapshot": {
            "high": 5.5,
            "highExclusive": true,
            "key": "survey"
          },
          "unit": "mmol/L",
          "note": "Total cholesterol alone may be high because of HDL; confirm atherogenic context."
        },
        {
          "markerId": "lab:apob",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "psyllium"
          ],
          "activation": "threshold_missing",
          "requiredContext": [],
          "thresholdSnapshot": null,
          "unit": "g/L",
          "note": ""
        }
      ],
      "categoryIds": [
        "heart",
        "metabolic"
      ],
      "manualCategoryIds": [],
      "requiredContext": [],
      "exclusions": [
        "swallowing_difficulty",
        "bowel_obstruction_risk",
        "fluid_restriction_without_approval",
        "medication_interaction_unresolved"
      ],
      "otherOutcomes": [],
      "supportingEvidenceIds": [],
      "note": "No automatic dose; confirm fluid intake and medicine spacing.",
      "sourceExistingId": false,
      "enabledMarkerIds": [
        "ldl",
        "totalCholesterol"
      ],
      "recommendationCategoryIds": [
        "heart",
        "metabolic"
      ],
      "researchDisplay": "Per marker link; Unrated for general wellness unless separately rated",
      "autoRecommendationRequiresAllGates": true
    },
    {
      "id": "plant-sterols",
      "title": "Use an agreed plant sterol-enriched food",
      "type": "biomarker_habit",
      "trackingGoal": "Track the agreed label-based daily regimen",
      "example": "Choose an appropriate enriched spread",
      "overlapGroups": [
        "fat-quality"
      ],
      "markerLinks": [
        {
          "markerId": "ldl",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 3,
          "evidenceIds": [
            "sterols",
            "sterols-au"
          ],
          "activation": "conditional",
          "requiredContext": [
            "clinician_or_dietitian_confirmed_suitability"
          ],
          "thresholdSnapshot": {
            "high": 3.5,
            "highExclusive": true,
            "key": "survey"
          },
          "unit": "mmol/L",
          "note": ""
        },
        {
          "markerId": "totalCholesterol",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "sterols"
          ],
          "activation": "conditional",
          "requiredContext": [
            "atherogenic_lipid_context_confirmed",
            "clinician_or_dietitian_confirmed_suitability"
          ],
          "thresholdSnapshot": {
            "high": 5.5,
            "highExclusive": true,
            "key": "survey"
          },
          "unit": "mmol/L",
          "note": "Total cholesterol alone may be high because of HDL; confirm atherogenic context."
        },
        {
          "markerId": "lab:apob",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "sterols"
          ],
          "activation": "threshold_missing",
          "requiredContext": [],
          "thresholdSnapshot": null,
          "unit": "g/L",
          "note": ""
        }
      ],
      "categoryIds": [
        "heart",
        "metabolic"
      ],
      "manualCategoryIds": [],
      "requiredContext": [],
      "exclusions": [
        "pregnancy_or_breastfeeding_without_approval",
        "sitosterolaemia",
        "child"
      ],
      "otherOutcomes": [],
      "supportingEvidenceIds": [],
      "note": "FSANZ recommends 2–3 g/day when suitable; no automatic product or dose prescription.",
      "sourceExistingId": false,
      "enabledMarkerIds": [
        "ldl",
        "totalCholesterol"
      ],
      "recommendationCategoryIds": [
        "heart",
        "metabolic"
      ],
      "researchDisplay": "Per marker link; Unrated for general wellness unless separately rated",
      "autoRecommendationRequiresAllGates": true
    },
    {
      "id": "lower-gi-swap",
      "title": "Choose lower-GI carbohydrate alternatives",
      "type": "biomarker_habit",
      "trackingGoal": "One substitution daily",
      "example": "Swap a refined cereal for a suitable lower-GI option",
      "overlapGroups": [
        "grain-quality"
      ],
      "markerLinks": [
        {
          "markerId": "hba1c",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 3,
          "evidenceIds": [
            "gi"
          ],
          "activation": "conditional",
          "requiredContext": [
            "clinician_confirmed_diabetes_and_appropriate_diet_plan"
          ],
          "thresholdSnapshot": {
            "high": 6,
            "highExclusive": true,
            "key": "survey"
          },
          "unit": "%",
          "note": ""
        },
        {
          "markerId": "fastingGlucose",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "gi"
          ],
          "activation": "conditional",
          "requiredContext": [
            "clinician_confirmed_diabetes_and_appropriate_diet_plan",
            "confirmed_fasting"
          ],
          "thresholdSnapshot": {
            "low": 3,
            "high": 5.4,
            "key": "glucose"
          },
          "unit": "mmol/L",
          "note": ""
        },
        {
          "markerId": "ldl",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "gi"
          ],
          "activation": "conditional",
          "requiredContext": [
            "clinician_confirmed_diabetes_and_appropriate_diet_plan"
          ],
          "thresholdSnapshot": {
            "high": 3.5,
            "highExclusive": true,
            "key": "survey"
          },
          "unit": "mmol/L",
          "note": ""
        },
        {
          "markerId": "triglycerides",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "gi"
          ],
          "activation": "conditional",
          "requiredContext": [
            "clinician_confirmed_diabetes_and_appropriate_diet_plan"
          ],
          "thresholdSnapshot": {
            "high": 2,
            "highExclusive": true,
            "key": "survey"
          },
          "unit": "mmol/L",
          "note": ""
        }
      ],
      "categoryIds": [
        "cognition",
        "gut",
        "heart",
        "metabolic",
        "sleepHealth"
      ],
      "manualCategoryIds": [],
      "requiredContext": [],
      "exclusions": [
        "incompatible_medical_diet"
      ],
      "otherOutcomes": [],
      "supportingEvidenceIds": [],
      "note": "Maintain adequate total carbohydrate and energy.",
      "sourceExistingId": false,
      "enabledMarkerIds": [
        "fastingGlucose",
        "hba1c",
        "ldl",
        "triglycerides"
      ],
      "recommendationCategoryIds": [
        "cognition",
        "gut",
        "heart",
        "metabolic",
        "sleepHealth"
      ],
      "researchDisplay": "Per marker link; Unrated for general wellness unless separately rated",
      "autoRecommendationRequiresAllGates": true
    },
    {
      "id": "aerobic-activity",
      "title": "Complete medically appropriate aerobic activity",
      "type": "biomarker_habit",
      "trackingGoal": "Follow individually agreed weekly activity plan",
      "example": "Walking, swimming or cycling at approved intensity",
      "overlapGroups": [
        "physical-activity"
      ],
      "markerLinks": [
        {
          "markerId": "hba1c",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 3,
          "evidenceIds": [
            "exercise"
          ],
          "activation": "conditional",
          "requiredContext": [
            "clinician_confirmed_diabetes_and_appropriate_diet_plan",
            "exercise_medically_appropriate",
            "no_current_activity_restriction",
            "hypoglycaemia_risk_plan_if_applicable"
          ],
          "thresholdSnapshot": {
            "high": 6,
            "highExclusive": true,
            "key": "survey"
          },
          "unit": "%",
          "note": ""
        },
        {
          "markerId": "fastingGlucose",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 3,
          "evidenceIds": [
            "exercise"
          ],
          "activation": "conditional",
          "requiredContext": [
            "clinician_confirmed_diabetes_and_appropriate_diet_plan",
            "exercise_medically_appropriate",
            "no_current_activity_restriction",
            "hypoglycaemia_risk_plan_if_applicable",
            "confirmed_fasting"
          ],
          "thresholdSnapshot": {
            "low": 3,
            "high": 5.4,
            "key": "glucose"
          },
          "unit": "mmol/L",
          "note": ""
        },
        {
          "markerId": "ldl",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "exercise"
          ],
          "activation": "conditional",
          "requiredContext": [
            "clinician_confirmed_diabetes_and_appropriate_diet_plan",
            "exercise_medically_appropriate",
            "no_current_activity_restriction",
            "hypoglycaemia_risk_plan_if_applicable"
          ],
          "thresholdSnapshot": {
            "high": 3.5,
            "highExclusive": true,
            "key": "survey"
          },
          "unit": "mmol/L",
          "note": ""
        },
        {
          "markerId": "alt",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "liver-exercise",
            "liver-exercise2"
          ],
          "activation": "conditional",
          "requiredContext": [
            "clinician_confirmed_MASLD",
            "clinician_approved_aerobic_plan",
            "exercise_medically_appropriate",
            "no_current_activity_restriction",
            "hypoglycaemia_risk_plan_if_applicable"
          ],
          "thresholdSnapshot": {
            "unit": "U/L",
            "low": 5,
            "high": 35,
            "context": "adult female; method without pyridoxal phosphate",
            "key": "rcpaHarmonised"
          },
          "unit": "U/L",
          "note": ""
        },
        {
          "markerId": "ast",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 1,
          "evidenceIds": [
            "liver-exercise",
            "liver-exercise2"
          ],
          "activation": "supporting_only",
          "requiredContext": [],
          "thresholdSnapshot": {
            "unit": "U/L",
            "low": 5,
            "high": 30,
            "context": "adult female; method without pyridoxal phosphate",
            "key": "rcpaHarmonised"
          },
          "unit": "U/L",
          "note": "Inconsistent; pooled mixed exercise modalities"
        }
      ],
      "categoryIds": [
        "cognition",
        "gut",
        "heart",
        "liver",
        "metabolic",
        "recovery",
        "sleepHealth"
      ],
      "manualCategoryIds": [
        "fitness",
        "endurance",
        "heart"
      ],
      "requiredContext": [
        "exercise_medically_appropriate",
        "no_current_activity_restriction",
        "hypoglycaemia_risk_plan_if_applicable"
      ],
      "exclusions": [
        "acute_illness",
        "exercise_restriction",
        "unexplained_cardiopulmonary_symptoms"
      ],
      "otherOutcomes": [],
      "supportingEvidenceIds": [
        "movement-au"
      ],
      "note": "VO2max and resting HR remain personal trends; no automatic target.",
      "sourceExistingId": false,
      "enabledMarkerIds": [
        "alt",
        "fastingGlucose",
        "hba1c",
        "ldl"
      ],
      "recommendationCategoryIds": [
        "cognition",
        "gut",
        "heart",
        "liver",
        "metabolic",
        "recovery",
        "sleepHealth"
      ],
      "researchDisplay": "Per marker link; Unrated for general wellness unless separately rated",
      "autoRecommendationRequiresAllGates": true
    },
    {
      "id": "resistance-training",
      "title": "Complete medically appropriate strength training",
      "type": "biomarker_habit",
      "trackingGoal": "Two sessions weekly only if appropriate to plan",
      "example": "Use approved resistance exercises",
      "overlapGroups": [
        "physical-activity"
      ],
      "markerLinks": [
        {
          "markerId": "hba1c",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 3,
          "evidenceIds": [
            "exercise"
          ],
          "activation": "conditional",
          "requiredContext": [
            "clinician_confirmed_diabetes_and_appropriate_diet_plan",
            "exercise_medically_appropriate",
            "no_current_activity_restriction",
            "hypoglycaemia_risk_plan_if_applicable"
          ],
          "thresholdSnapshot": {
            "high": 6,
            "highExclusive": true,
            "key": "survey"
          },
          "unit": "%",
          "note": ""
        },
        {
          "markerId": "fastingGlucose",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 3,
          "evidenceIds": [
            "exercise"
          ],
          "activation": "conditional",
          "requiredContext": [
            "clinician_confirmed_diabetes_and_appropriate_diet_plan",
            "exercise_medically_appropriate",
            "no_current_activity_restriction",
            "hypoglycaemia_risk_plan_if_applicable",
            "confirmed_fasting"
          ],
          "thresholdSnapshot": {
            "low": 3,
            "high": 5.4,
            "key": "glucose"
          },
          "unit": "mmol/L",
          "note": ""
        },
        {
          "markerId": "ldl",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "exercise"
          ],
          "activation": "conditional",
          "requiredContext": [
            "clinician_confirmed_diabetes_and_appropriate_diet_plan",
            "exercise_medically_appropriate",
            "no_current_activity_restriction",
            "hypoglycaemia_risk_plan_if_applicable"
          ],
          "thresholdSnapshot": {
            "high": 3.5,
            "highExclusive": true,
            "key": "survey"
          },
          "unit": "mmol/L",
          "note": ""
        }
      ],
      "categoryIds": [
        "cognition",
        "gut",
        "heart",
        "metabolic",
        "sleepHealth"
      ],
      "manualCategoryIds": [
        "fitness"
      ],
      "requiredContext": [
        "exercise_medically_appropriate",
        "no_current_activity_restriction",
        "hypoglycaemia_risk_plan_if_applicable"
      ],
      "exclusions": [
        "acute_illness",
        "exercise_restriction",
        "unexplained_cardiopulmonary_symptoms"
      ],
      "otherOutcomes": [],
      "supportingEvidenceIds": [
        "movement-au"
      ],
      "note": "",
      "sourceExistingId": false,
      "enabledMarkerIds": [
        "fastingGlucose",
        "hba1c",
        "ldl"
      ],
      "recommendationCategoryIds": [
        "cognition",
        "gut",
        "heart",
        "metabolic",
        "sleepHealth"
      ],
      "researchDisplay": "Per marker link; Unrated for general wellness unless separately rated",
      "autoRecommendationRequiresAllGates": true
    },
    {
      "id": "free-sugar-swap",
      "title": "Replace usual high-free-sugar drinks or snacks",
      "type": "biomarker_habit",
      "trackingGoal": "One substitution on days these are consumed",
      "example": "Water in place of a sugary soft drink",
      "overlapGroups": [
        "grain-quality"
      ],
      "markerLinks": [
        {
          "markerId": "triglycerides",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "indirect",
          "researchStars": 2,
          "evidenceIds": [
            "sugar",
            "sugar-drink"
          ],
          "activation": "conditional",
          "requiredContext": [
            "habitual_high_free_sugar_intake"
          ],
          "thresholdSnapshot": {
            "high": 2,
            "highExclusive": true,
            "key": "survey"
          },
          "unit": "mmol/L",
          "note": ""
        },
        {
          "markerId": "ldl",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "sugar"
          ],
          "activation": "supporting_only",
          "requiredContext": [],
          "thresholdSnapshot": {
            "high": 3.5,
            "highExclusive": true,
            "key": "survey"
          },
          "unit": "mmol/L",
          "note": ""
        },
        {
          "markerId": "totalCholesterol",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "sugar"
          ],
          "activation": "supporting_only",
          "requiredContext": [],
          "thresholdSnapshot": {
            "high": 5.5,
            "highExclusive": true,
            "key": "survey"
          },
          "unit": "mmol/L",
          "note": ""
        }
      ],
      "categoryIds": [
        "gut",
        "heart",
        "metabolic"
      ],
      "manualCategoryIds": [],
      "requiredContext": [],
      "exclusions": [
        "eating_disorder_or_low_energy_availability_risk"
      ],
      "otherOutcomes": [],
      "supportingEvidenceIds": [],
      "note": "Do not target fruit, milk, necessary exercise fuel or overall calorie restriction.",
      "sourceExistingId": false,
      "enabledMarkerIds": [
        "triglycerides"
      ],
      "recommendationCategoryIds": [
        "gut",
        "heart",
        "metabolic"
      ],
      "researchDisplay": "Per marker link; Unrated for general wellness unless separately rated",
      "autoRecommendationRequiresAllGates": true
    },
    {
      "id": "oily-fish-meal",
      "title": "Include oily fish in meals",
      "type": "biomarker_habit",
      "trackingGoal": "Two meals weekly if suitable",
      "example": "Salmon or sardines in a main meal",
      "overlapGroups": [
        "protein-quality"
      ],
      "markerLinks": [
        {
          "markerId": "triglycerides",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "fish",
            "fish-dose"
          ],
          "activation": "eligible",
          "requiredContext": [],
          "thresholdSnapshot": {
            "high": 2,
            "highExclusive": true,
            "key": "survey"
          },
          "unit": "mmol/L",
          "note": ""
        },
        {
          "markerId": "hdl",
          "triggerDirection": "low",
          "effectDirection": "increase",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "fish"
          ],
          "activation": "supporting_only",
          "requiredContext": [],
          "thresholdSnapshot": {
            "low": 1.3,
            "key": "survey",
            "context": "adult female"
          },
          "unit": "mmol/L",
          "note": "Do not target HDL raising alone"
        }
      ],
      "categoryIds": [
        "gut",
        "heart",
        "metabolic"
      ],
      "manualCategoryIds": [],
      "requiredContext": [
        "no_conflicting_dietary_restriction"
      ],
      "exclusions": [
        "fish_allergy",
        "incompatible_diet"
      ],
      "otherOutcomes": [],
      "supportingEvidenceIds": [],
      "note": "Use Australian pregnancy-specific seafood guidance where relevant; not drug-dose omega-3.",
      "sourceExistingId": false,
      "enabledMarkerIds": [
        "triglycerides"
      ],
      "recommendationCategoryIds": [
        "gut",
        "heart",
        "metabolic"
      ],
      "researchDisplay": "Per marker link; Unrated for general wellness unless separately rated",
      "autoRecommendationRequiresAllGates": true
    },
    {
      "id": "folate-rich-food",
      "title": "Include folate-rich foods",
      "type": "biomarker_habit",
      "trackingGoal": "One folate-rich food daily",
      "example": "Leafy vegetables or beans at lunch",
      "overlapGroups": [
        "nutrient-food",
        "plant-protein"
      ],
      "markerLinks": [
        {
          "markerId": "folate",
          "triggerDirection": "low",
          "effectDirection": "increase",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "folate"
          ],
          "activation": "conditional",
          "requiredContext": [
            "clinician_review_arranged",
            "dietary_intake_relevant",
            "b12_deficiency_assessed"
          ],
          "thresholdSnapshot": {
            "low": 7,
            "high": 40,
            "key": "folateRef"
          },
          "unit": "nmol/L",
          "note": ""
        }
      ],
      "categoryIds": [
        "cognition",
        "fitness",
        "nutrients"
      ],
      "manualCategoryIds": [],
      "requiredContext": [],
      "exclusions": [],
      "otherOutcomes": [],
      "supportingEvidenceIds": [],
      "note": "Do not delay B12 assessment or pregnancy-specific folic acid care.",
      "sourceExistingId": false,
      "enabledMarkerIds": [
        "folate"
      ],
      "recommendationCategoryIds": [
        "cognition",
        "fitness",
        "nutrients"
      ],
      "researchDisplay": "Per marker link; Unrated for general wellness unless separately rated",
      "autoRecommendationRequiresAllGates": true
    },
    {
      "id": "b12-rich-food",
      "title": "Include a reliable vitamin B12 food source",
      "type": "biomarker_habit",
      "trackingGoal": "One suitable food daily",
      "example": "Dairy or a clearly B12-fortified food",
      "overlapGroups": [
        "nutrient-food"
      ],
      "markerLinks": [
        {
          "markerId": "b12",
          "triggerDirection": "low",
          "effectDirection": "increase",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "b12",
            "b12-milk",
            "b-au"
          ],
          "activation": "conditional",
          "requiredContext": [
            "clinician_review_arranged",
            "dietary_intake_relevant",
            "absorption_cause_assessed"
          ],
          "thresholdSnapshot": {
            "low": 120,
            "high": 1000,
            "key": "b12Ref"
          },
          "unit": "pmol/L",
          "note": ""
        }
      ],
      "categoryIds": [
        "cognition",
        "endurance",
        "fitness",
        "nutrients"
      ],
      "manualCategoryIds": [],
      "requiredContext": [],
      "exclusions": [],
      "otherOutcomes": [],
      "supportingEvidenceIds": [],
      "note": "Vegan users may require supplements; food not a substitute for clinician-directed deficiency treatment.",
      "sourceExistingId": false,
      "enabledMarkerIds": [
        "b12"
      ],
      "recommendationCategoryIds": [
        "cognition",
        "endurance",
        "fitness",
        "nutrients"
      ],
      "researchDisplay": "Per marker link; Unrated for general wellness unless separately rated",
      "autoRecommendationRequiresAllGates": true
    },
    {
      "id": "vitamin-d-fortified-food",
      "title": "Choose vitamin D-fortified foods",
      "type": "biomarker_habit",
      "trackingGoal": "One labelled fortified food serving daily if suitable",
      "example": "Check milk or plant drink label for vitamin D",
      "overlapGroups": [
        "nutrient-food"
      ],
      "markerLinks": [
        {
          "markerId": "vitaminD",
          "triggerDirection": "low",
          "effectDirection": "increase",
          "relationship": "direct",
          "researchStars": 3,
          "evidenceIds": [
            "vitd"
          ],
          "activation": "conditional",
          "requiredContext": [
            "clinician_review_arranged",
            "dietary_intake_relevant"
          ],
          "thresholdSnapshot": {
            "low": 50,
            "key": "vitaminD"
          },
          "unit": "nmol/L",
          "note": ""
        }
      ],
      "categoryIds": [
        "hormones",
        "inflammation",
        "nutrients",
        "recovery",
        "sleepHealth"
      ],
      "manualCategoryIds": [],
      "requiredContext": [],
      "exclusions": [],
      "otherOutcomes": [],
      "supportingEvidenceIds": [],
      "note": "No automatic supplement dose or fixed sun exposure; preserve vitaminD-review.",
      "sourceExistingId": false,
      "enabledMarkerIds": [
        "vitaminD"
      ],
      "recommendationCategoryIds": [
        "hormones",
        "inflammation",
        "nutrients",
        "recovery",
        "sleepHealth"
      ],
      "researchDisplay": "Per marker link; Unrated for general wellness unless separately rated",
      "autoRecommendationRequiresAllGates": true
    },
    {
      "id": "alcohol-reduction",
      "title": "Reduce alcohol intake safely",
      "type": "biomarker_habit",
      "trackingGoal": "Track agreed alcohol-free days or reduction target",
      "example": "Choose an alcohol-free drink on an agreed occasion",
      "overlapGroups": [
        "alcohol-reduction"
      ],
      "markerLinks": [
        {
          "markerId": "ggt",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "alcohol"
          ],
          "activation": "conditional",
          "requiredContext": [
            "current_alcohol_intake",
            "withdrawal_risk_assessed_low",
            "clinician_review_arranged"
          ],
          "thresholdSnapshot": {
            "unit": "U/L",
            "low": 5,
            "high": 35,
            "context": "adult female",
            "key": "rcpaHarmonised"
          },
          "unit": "U/L",
          "note": ""
        },
        {
          "markerId": "alt",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "alcohol"
          ],
          "activation": "conditional",
          "requiredContext": [
            "current_alcohol_intake",
            "withdrawal_risk_assessed_low",
            "clinician_review_arranged"
          ],
          "thresholdSnapshot": {
            "unit": "U/L",
            "low": 5,
            "high": 35,
            "context": "adult female; method without pyridoxal phosphate",
            "key": "rcpaHarmonised"
          },
          "unit": "U/L",
          "note": ""
        },
        {
          "markerId": "ast",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 1,
          "evidenceIds": [
            "alcohol"
          ],
          "activation": "supporting_only",
          "requiredContext": [],
          "thresholdSnapshot": {
            "unit": "U/L",
            "low": 5,
            "high": 30,
            "context": "adult female; method without pyridoxal phosphate",
            "key": "rcpaHarmonised"
          },
          "unit": "U/L",
          "note": ""
        }
      ],
      "categoryIds": [
        "liver",
        "metabolic",
        "recovery"
      ],
      "manualCategoryIds": [],
      "requiredContext": [],
      "exclusions": [
        "possible_alcohol_dependence_or_withdrawal_without_medical_support"
      ],
      "otherOutcomes": [],
      "supportingEvidenceIds": [
        "withdrawal"
      ],
      "note": "TG link deferred: source checked does not establish reduction. Never suggest starting alcohol for HDL.",
      "sourceExistingId": false,
      "enabledMarkerIds": [
        "alt",
        "ggt"
      ],
      "recommendationCategoryIds": [
        "liver",
        "metabolic",
        "recovery"
      ],
      "researchDisplay": "Per marker link; Unrated for general wellness unless separately rated",
      "autoRecommendationRequiresAllGates": true
    },
    {
      "id": "mediterranean-eating",
      "title": "Build Mediterranean-style meals",
      "type": "biomarker_habit",
      "trackingGoal": "One pattern-aligned main meal daily as a starting goal",
      "example": "Vegetables, legumes or wholegrain, olive oil and suitable protein",
      "overlapGroups": [
        "whole-diet",
        "dietary-fibre",
        "fat-quality",
        "grain-quality"
      ],
      "markerLinks": [
        {
          "markerId": "hba1c",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "med-glucose"
          ],
          "activation": "conditional",
          "requiredContext": [
            "clinician_confirmed_diabetes_and_appropriate_diet_plan"
          ],
          "thresholdSnapshot": {
            "high": 6,
            "highExclusive": true,
            "key": "survey"
          },
          "unit": "%",
          "note": ""
        },
        {
          "markerId": "lab:hscrp",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "med-crp"
          ],
          "activation": "threshold_missing",
          "requiredContext": [
            "persistent_stable_hscrp",
            "clinical_cause_reviewed"
          ],
          "thresholdSnapshot": null,
          "unit": "mg/L",
          "note": ""
        },
        {
          "markerId": "crp",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 1,
          "evidenceIds": [
            "med-crp"
          ],
          "activation": "supporting_only",
          "requiredContext": [],
          "thresholdSnapshot": {
            "high": 5,
            "highExclusive": true,
            "key": "crp"
          },
          "unit": "mg/L",
          "note": "Standard CRP inconsistent; no recommendation"
        }
      ],
      "categoryIds": [
        "cognition",
        "gut",
        "heart",
        "inflammation",
        "metabolic",
        "recovery",
        "sleepHealth"
      ],
      "manualCategoryIds": [],
      "requiredContext": [
        "no_conflicting_dietary_restriction"
      ],
      "exclusions": [],
      "otherOutcomes": [],
      "supportingEvidenceIds": [],
      "note": "Offer as alternative to several component actions, not as an extra bundle. No automatic ALT/AST/GGT links.",
      "sourceExistingId": false,
      "enabledMarkerIds": [
        "hba1c"
      ],
      "recommendationCategoryIds": [
        "cognition",
        "gut",
        "metabolic",
        "sleepHealth"
      ],
      "researchDisplay": "Per marker link; Unrated for general wellness unless separately rated",
      "autoRecommendationRequiresAllGates": true
    },
    {
      "id": "caffeine-cutoff",
      "title": "Set a caffeine cut-off",
      "type": "biomarker_habit",
      "trackingGoal": "Avoid caffeine during an individually chosen pre-bed interval",
      "example": "Move afternoon coffee earlier or choose decaf",
      "overlapGroups": [
        "sleep-environment"
      ],
      "markerLinks": [
        {
          "markerId": "sleep",
          "triggerDirection": "low",
          "effectDirection": "increase",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "caffeine"
          ],
          "activation": "conditional",
          "requiredContext": [
            "caffeine_consumer",
            "persistent_short_sleep",
            "late_caffeine_exposure"
          ],
          "thresholdSnapshot": {
            "low": 7,
            "high": 9,
            "key": "sleep"
          },
          "unit": "h",
          "note": ""
        },
        {
          "markerId": "deepSleep",
          "triggerDirection": "low",
          "effectDirection": "increase",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "caffeine"
          ],
          "activation": "supporting_only",
          "requiredContext": [],
          "thresholdSnapshot": null,
          "unit": "h",
          "note": "Measured sleep stages not equivalent to wearable estimates"
        },
        {
          "markerId": "deepSleepPercent",
          "triggerDirection": "low",
          "effectDirection": "increase",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "caffeine"
          ],
          "activation": "supporting_only",
          "requiredContext": [],
          "thresholdSnapshot": null,
          "unit": "%",
          "note": ""
        }
      ],
      "categoryIds": [
        "cognition",
        "gut",
        "recovery",
        "sleepHealth"
      ],
      "manualCategoryIds": [],
      "requiredContext": [],
      "exclusions": [],
      "otherOutcomes": [],
      "supportingEvidenceIds": [],
      "note": "Cutoff depends on dose, sensitivity and timing; not an automatic fixed hours prescription.",
      "sourceExistingId": false,
      "enabledMarkerIds": [
        "sleep"
      ],
      "recommendationCategoryIds": [
        "cognition",
        "recovery",
        "sleepHealth"
      ],
      "researchDisplay": "Per marker link; Unrated for general wellness unless separately rated",
      "autoRecommendationRequiresAllGates": true
    },
    {
      "id": "post-meal-walk",
      "title": "Take an appropriate short walk after a meal",
      "type": "general_wellness",
      "trackingGoal": "One short comfortable walk after a meal on suitable days",
      "example": "Walk for 10 minutes after lunch if cleared",
      "overlapGroups": [
        "physical-activity"
      ],
      "markerLinks": [],
      "categoryIds": [],
      "manualCategoryIds": [
        "metabolic",
        "fitness"
      ],
      "requiredContext": [
        "exercise_medically_appropriate",
        "no_current_activity_restriction",
        "hypoglycaemia_risk_plan_if_applicable"
      ],
      "exclusions": [
        "exercise_restriction",
        "acute_illness"
      ],
      "otherOutcomes": [
        "acute postprandial glucose excursion"
      ],
      "supportingEvidenceIds": [
        "postmeal"
      ],
      "note": "Manual selection only; current schema has no postprandial measurement.",
      "sourceExistingId": false,
      "enabledMarkerIds": [],
      "recommendationCategoryIds": [],
      "researchDisplay": "Per marker link; Unrated for general wellness unless separately rated",
      "autoRecommendationRequiresAllGates": true
    },
    {
      "id": "movement-breaks",
      "title": "Break up prolonged sitting",
      "type": "general_wellness",
      "trackingGoal": "Take brief movement breaks during long sitting periods",
      "example": "Stand or walk briefly when appropriate",
      "overlapGroups": [
        "physical-activity"
      ],
      "markerLinks": [],
      "categoryIds": [],
      "manualCategoryIds": [
        "metabolic",
        "fitness"
      ],
      "requiredContext": [
        "exercise_medically_appropriate",
        "no_current_activity_restriction",
        "hypoglycaemia_risk_plan_if_applicable"
      ],
      "exclusions": [
        "exercise_restriction",
        "acute_illness"
      ],
      "otherOutcomes": [
        "acute postprandial glucose and insulin response"
      ],
      "supportingEvidenceIds": [
        "breaks",
        "movement-au"
      ],
      "note": "No fasting glucose, fasting insulin or HbA1c trigger.",
      "sourceExistingId": false,
      "enabledMarkerIds": [],
      "recommendationCategoryIds": [],
      "researchDisplay": "Per marker link; Unrated for general wellness unless separately rated",
      "autoRecommendationRequiresAllGates": true
    },
    {
      "id": "dash-eating",
      "title": "Follow a DASH-style eating pattern",
      "type": "research_or_goal_only",
      "trackingGoal": "One pattern-aligned meal daily as a starting goal",
      "example": "Vegetables, wholegrains and suitable low-fat dairy or alternative",
      "overlapGroups": [
        "whole-diet"
      ],
      "markerLinks": [
        {
          "markerId": "lab:urate",
          "triggerDirection": "high",
          "effectDirection": "decrease",
          "relationship": "direct",
          "researchStars": 2,
          "evidenceIds": [
            "dash"
          ],
          "activation": "threshold_missing",
          "requiredContext": [],
          "thresholdSnapshot": null,
          "unit": null,
          "note": ""
        }
      ],
      "categoryIds": [],
      "manualCategoryIds": [
        "heart"
      ],
      "requiredContext": [],
      "exclusions": [
        "incompatible_renal_or_medical_diet"
      ],
      "otherOutcomes": [],
      "supportingEvidenceIds": [],
      "note": "Alias-only marker, no threshold/category; research record only for urate.",
      "sourceExistingId": false,
      "enabledMarkerIds": [],
      "recommendationCategoryIds": [],
      "researchDisplay": "Per marker link; Unrated for general wellness unless separately rated",
      "autoRecommendationRequiresAllGates": true
    },
    {
      "id": "magnesium-rich-food",
      "title": "Include magnesium-rich foods",
      "type": "general_wellness",
      "trackingGoal": "One suitable magnesium-rich food daily",
      "example": "Seeds, legumes or wholegrains",
      "overlapGroups": [
        "nutrient-food",
        "dietary-fibre"
      ],
      "markerLinks": [],
      "categoryIds": [],
      "manualCategoryIds": [
        "nutrients",
        "recovery"
      ],
      "requiredContext": [],
      "exclusions": [
        "incompatible_renal_or_medical_diet"
      ],
      "otherOutcomes": [],
      "supportingEvidenceIds": [
        "magnesium"
      ],
      "note": "General dietary adequacy only; no serum or RBC magnesium trigger.",
      "sourceExistingId": false,
      "enabledMarkerIds": [],
      "recommendationCategoryIds": [],
      "researchDisplay": "Per marker link; Unrated for general wellness unless separately rated",
      "autoRecommendationRequiresAllGates": true
    }
  ],
  "clinicalActions": [
    {
      "id": "lipid-review",
      "category": "heart",
      "title": "Review your lipid profile and cardiovascular risk",
      "description": "Bring your latest lipid panel to your GP and ask which target applies to your overall risk.",
      "targets": [
        "ldl",
        "totalCholesterol",
        "triglycerides"
      ],
      "directions": [
        "high"
      ],
      "evidence": 2,
      "evidenceNote": "Heart Foundation guidance places lipid management in the context of overall cardiovascular risk.",
      "sources": [
        "heartDiet"
      ]
    },
    {
      "id": "iron-followup",
      "category": "endurance",
      "title": "Review your iron studies",
      "description": "Bring the full blood count and iron panel to your GP. Ask what might explain the result and whether follow-up is needed before starting iron.",
      "targets": [
        "ferritin",
        "tsat",
        "haemoglobin",
        "mcv"
      ],
      "directions": [
        "low",
        "high"
      ],
      "evidence": 2,
      "evidenceNote": "Australian clinical guidance advises interpreting iron studies and haemoglobin together and investigating the cause of abnormal results.",
      "sources": [
        "iron",
        "ais"
      ]
    },
    {
      "id": "glucose-followup",
      "category": "metabolic",
      "title": "Review your glucose result",
      "description": "Take the result and collection details to your GP. Ask whether fasting status, a repeat test or a different measurement changes its interpretation.",
      "targets": [
        "fastingGlucose",
        "hba1c"
      ],
      "directions": [
        "high",
        "low"
      ],
      "evidence": 2,
      "evidenceNote": "Diabetes Australia recommends clinical interpretation and repeat screening when needed.",
      "sources": [
        "glycaemia",
        "glucose"
      ]
    },
    {
      "id": "crp-review",
      "category": "recovery",
      "title": "Put inflammation in context",
      "description": "Discuss a raised CRP with your clinician alongside recent illness, symptoms and the reason for the test.",
      "targets": [
        "crp"
      ],
      "directions": [
        "high"
      ],
      "evidence": 2,
      "evidenceNote": "Pathology guidance uses CRP as a nonspecific inflammation marker interpreted in clinical context.",
      "sources": [
        "crp"
      ]
    },
    {
      "id": "vitaminD-review",
      "category": "nutrients",
      "title": "Review your vitamin D result",
      "description": "Ask your GP whether the season, dietary intake or medicines affect the result and whether supplementation is appropriate.",
      "targets": [
        "vitaminD"
      ],
      "directions": [
        "low",
        "high"
      ],
      "evidence": 2,
      "evidenceNote": "Australian guidance supports assessment of vitamin D status and clinician-directed management where indicated.",
      "sources": [
        "vitaminD",
        "vitSupport"
      ]
    },
    {
      "id": "b-vitamin-review",
      "category": "nutrients",
      "title": "Discuss your B-vitamin result",
      "description": "Bring your supplement list and usual food intake to a clinical review. Ask whether diet, absorption or another factor could explain the result.",
      "targets": [
        "folate",
        "b12"
      ],
      "directions": [
        "low",
        "high"
      ],
      "evidence": 2,
      "evidenceNote": "Vitamin B deficiencies can have dietary and medical causes. Management depends on the underlying cause.",
      "sources": [
        "bVitamins",
        "lab"
      ]
    },
    {
      "id": "liver-review",
      "category": "liver",
      "title": "Review your liver panel",
      "description": "Bring your report and list of medicines and supplements to your GP. Ask what the pattern means and whether follow-up tests are appropriate.",
      "targets": [
        "alt",
        "ggt",
        "ast"
      ],
      "directions": [
        "high",
        "low"
      ],
      "evidence": 2,
      "evidenceNote": "Healthdirect advises reviewing abnormal liver test results with a doctor who can interpret the pattern and recommend follow-up.",
      "sources": [
        "liver"
      ]
    }
  ],
  "existingClinicalEvidenceSources": {
    "lab": {
      "name": "RCPA · Interpreting pathology tests",
      "url": "https://www.rcpa.edu.au/Manuals/RCPA-Manual/Pathology-Tests"
    },
    "iron": {
      "name": "Australian Red Cross Lifeblood · Iron studies",
      "url": "https://www.lifeblood.com.au/health-professionals/clinical-practice/clinical-indications/iron-deficiency-anaemia/diagnosis-investigation"
    },
    "ironDiet": {
      "name": "Healthdirect · Meeting your iron needs",
      "url": "https://www.healthdirect.gov.au/healthy-living/food-and-nutrition/how-to-meet-your-iron-needs-infographic"
    },
    "ironC": {
      "name": "Healthdirect · Vitamin C and iron absorption",
      "url": "https://www.healthdirect.gov.au/healthy-living/food-and-nutrition/vitamin-c-and-your-health"
    },
    "ais": {
      "name": "Australian Institute of Sport · Iron deficiency",
      "url": "https://www.ausport.gov.au/ais/position_statements/iron-deficiency"
    },
    "heart": {
      "name": "Heart Foundation · Wholegrains and heart health",
      "url": "https://www.heartfoundation.org.au/healthy-living/healthy-eating/wholegrains-and-heart-health"
    },
    "oats": {
      "name": "Ho et al. · Oat beta-glucan and LDL, randomised trial meta-analysis",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27724985/"
    },
    "glycaemia": {
      "name": "Diabetes Australia · Screening",
      "url": "https://www.diabetesaustralia.com.au/prevention/reduce-your-risk/screening/"
    },
    "legumes": {
      "name": "Diabetes Australia · Legumes",
      "url": "https://www.diabetesaustralia.com.au/blog/beans-chickpeas-lentils-and-split-peas/"
    },
    "giTrials": {
      "name": "BMJ · Lower-GI diets in diabetes, randomised trial meta-analysis",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8336013/"
    },
    "sleep": {
      "name": "Australian 24-hour movement guidelines · Sleep evidence",
      "url": "https://www.health.gov.au/sites/default/files/2026-03/australian-24-hour-movement-guidelines-for-adults-18-to-64-years-and-older-adults-65-years.pdf"
    },
    "hrv": {
      "name": "Garmin · Personal HRV baselines",
      "url": "https://www.garmin.com/en-AU/blog/understanding-the-hrv-status-on-your-garmin-smartwatch/"
    },
    "vitaminD": {
      "name": "RCPA · 25-hydroxyvitamin D",
      "url": "https://www.rcpa.edu.au/Manuals/RCPA-Manual/Pathology-Tests/V/Vitamin-D"
    },
    "vitSupport": {
      "name": "Healthdirect · Vitamin D deficiency",
      "url": "https://www.healthdirect.gov.au/healthy-living/food-and-nutrition/vitamin-d-deficiency"
    },
    "bVitamins": {
      "name": "Healthdirect · Vitamin B deficiency",
      "url": "https://www.healthdirect.gov.au/healthy-living/food-and-nutrition/vitamin-b-deficiency"
    },
    "mcv": {
      "name": "RCPA · Mean cell volume",
      "url": "https://www.rcpa.edu.au/Manuals/RCPA-Manual/Pathology-Tests/M/Mean-cell-volume"
    },
    "glucose": {
      "name": "RCPA · Fasting plasma glucose",
      "url": "https://www.rcpa.edu.au/Manuals/RCPA-Manual/Pathology-Tests/G/Glucose"
    },
    "crp": {
      "name": "RCPA · C-reactive protein",
      "url": "https://www.rcpa.edu.au/Manuals/RCPA-Manual/Pathology-Tests/C/C-Reactive-Protein"
    },
    "liver": {
      "name": "Healthdirect · Liver function tests",
      "url": "https://www.healthdirect.gov.au/procedures/diagnostic-tests-and-scans/blood-tests/liver-function-tests"
    },
    "categoryCoverage": {
      "name": "InsideTracker · Published category inputs",
      "url": "https://developer.insidetracker.com/docs/category-scores"
    },
    "survey": {
      "name": "ABS · Australian population screening comparator",
      "url": "https://www.abs.gov.au/methodologies/national-health-measures-survey-methodology/2022-24"
    },
    "hb": {
      "name": "RACGP · Adult female reference interval",
      "url": "https://www.racgp.org.au/getattachment/ec21c057-d128-4236-ba1d-9d44b2370bbd/attachment.aspx"
    },
    "astRef": {
      "name": "WorkCover WA · Adult reference, appendix 13.1",
      "url": "https://www.workcover.wa.gov.au/wp-content/uploads/2024/06/WorkCover-WA-Guidelines-for-thnt-1st-edition-1-July-2024.pdf"
    },
    "b12Ref": {
      "name": "RCPA · Total vitamin B12",
      "url": "https://www.rcpa.edu.au/Manuals/RCPA-Manual/Pathology-Tests/V/Vitamin-B12"
    },
    "folateRef": {
      "name": "RCPA · Serum folate",
      "url": "https://www.rcpa.edu.au/Manuals/RCPA-Manual/Pathology-Tests/F/Folate"
    },
    "rcpaHarmonised": {
      "name": "RCPA · Harmonised adult reference interval",
      "url": "https://www.rcpa.edu.au/Manuals/RCPA-Manual/General-Information/IG/Table-6-Harmonised-reference-intervals-for-chem"
    },
    "rcpaAlbumin": {
      "name": "RCPA · Albumin (age dependent)",
      "url": "https://www.rcpa.edu.au/Manuals/RCPA-Manual/Pathology-Tests/A/Albumin"
    },
    "rcpaUrea": {
      "name": "RCPA · Adult urea (age and sex dependent)",
      "url": "https://www.rcpa.edu.au/Manuals/RCPA-Manual/Pathology-Tests/U/Urea"
    },
    "rcpaTSH": {
      "name": "RCPA · TSH (laboratory variation applies)",
      "url": "https://www.rcpa.edu.au/Manuals/RCPA-Manual/Pathology-Tests/T/Thyroid-stimulating-hormone"
    },
    "rcpaDifferential": {
      "name": "RCPA · Adult differential count guide",
      "url": "https://www.rcpa.edu.au/Manuals/RCPA-Manual/General-Information/IG/Table-4-Reference-intervals-for-leucocyte-differ"
    },
    "heartDiet": {
      "name": "Heart Foundation · Managing cholesterol",
      "url": "https://www.heartfoundation.org.au/healthy-living/keeping-your-heart-healthy"
    }
  },
  "researchEvidence": {
    "oats": {
      "url": "https://pubmed.ncbi.nlm.nih.gov/27724985/",
      "design": "RCT meta-analysis",
      "population": "Adults in lipid intervention trials",
      "studiedIntervention": "Oat beta-glucan, median approximately 3.5 g/day",
      "outcomes": "LDL and ApoB lower",
      "limitations": "Dose and food processing matter; not equivalent to one arbitrary serving.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "barley": {
      "url": "https://pubmed.ncbi.nlm.nih.gov/27273067/",
      "design": "RCT meta-analysis",
      "population": "Adults in lipid trials",
      "studiedIntervention": "Barley beta-glucan interventions",
      "outcomes": "LDL and non-HDL lower; ApoB not clearly reduced",
      "limitations": "Different doses and food matrices.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "oat-tc": {
      "url": "https://pubmed.ncbi.nlm.nih.gov/25411276/",
      "design": "RCT meta-analysis",
      "population": "Adults",
      "studiedIntervention": "At least 3 g oat beta-glucan/day",
      "outcomes": "LDL −0.25 mmol/L; total cholesterol −0.30 mmol/L",
      "limitations": "Study average; no reliable HDL or TG benefit.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "fat": {
      "url": "https://pubmed.ncbi.nlm.nih.gov/30006369/",
      "design": "RCT network meta-analysis",
      "population": "Adults in dietary fat trials",
      "studiedIntervention": "Exchange oils and solid fats for at least 3 weeks",
      "outcomes": "Unsaturated oils versus butter improve LDL and total cholesterol",
      "limitations": "Substitution, not addition; oil comparisons vary.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "nuts": {
      "url": "https://pubmed.ncbi.nlm.nih.gov/39638677/",
      "design": "RCT meta-analysis",
      "population": "8060 adults in 113 trials",
      "studiedIntervention": "Median 45.5 g nuts/day",
      "outcomes": "LDL −0.12; total cholesterol −0.14; TG −0.05 mmol/L; ApoB −0.04 g/L",
      "limitations": "Different nuts and controls; TG effect small.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "pulse-lipid": {
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4016088/",
      "design": "RCT meta-analysis",
      "population": "Adults",
      "studiedIntervention": "Median 130 g cooked pulses/day",
      "outcomes": "LDL −0.17 mmol/L",
      "limitations": "Heterogeneity; not every meal pattern equivalent.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "pulse-glucose": {
      "url": "https://pubmed.ncbi.nlm.nih.gov/19526214/",
      "design": "RCT meta-analysis",
      "population": "Adults with or without diabetes",
      "studiedIntervention": "Pulses alone or as low-GI/high-fibre diets",
      "outcomes": "Fasting glucose lower with pulses alone; glycosylated proteins lower with pulse-rich low-GI diets",
      "limitations": "HbA1c and fructosamine pooled; dietary pattern rather than isolated pulse effect.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "soy": {
      "url": "https://pubmed.ncbi.nlm.nih.gov/31006811/",
      "design": "RCT meta-analysis",
      "population": "Adults in soy protein trials",
      "studiedIntervention": "Median 25 g soy protein/day for 6 weeks",
      "outcomes": "LDL and total cholesterol lower",
      "limitations": "Small effects; food servings not necessarily equivalent to protein dose.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "flax": {
      "url": "https://pubmed.ncbi.nlm.nih.gov/34635132/",
      "design": "RCT meta-analysis",
      "population": "Adults with dyslipidaemia-related conditions",
      "studiedIntervention": "Whole flaxseed, oil and lignan interventions analysed separately",
      "outcomes": "Whole seed supports lower LDL and total cholesterol; overall pooled effects also include TG and ApoB",
      "limitations": "Form-specific effects; do not substitute oil or infer every pooled outcome for seed.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "avocado": {
      "url": "https://pubmed.ncbi.nlm.nih.gov/40612140/",
      "design": "GRADE-assessed RCT meta-analysis",
      "population": "Adults",
      "studiedIntervention": "Avocado products versus controls",
      "outcomes": "LDL lower; other lipid outcomes not significant",
      "limitations": "Other reviews differ; substitution and dose vary.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "grain": {
      "url": "https://pubmed.ncbi.nlm.nih.gov/26269373/",
      "design": "RCT meta-analysis",
      "population": "Apparently healthy adults",
      "studiedIntervention": "Wholegrain versus non-wholegrain foods",
      "outcomes": "LDL and total cholesterol lower",
      "limitations": "Effects differ by grain; oats may drive part of effect.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "grain2": {
      "url": "https://pubmed.ncbi.nlm.nih.gov/32933853/",
      "design": "RCT meta-analysis",
      "population": "Adults",
      "studiedIntervention": "Wholegrain foods versus refined grains or placebo",
      "outcomes": "HbA1c lower in pooled wholegrain trials; oat-specific LDL and TC reductions",
      "limitations": "Small effects, varied grains and trial populations.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "coffee": {
      "url": "https://pubmed.ncbi.nlm.nih.gov/11207153/",
      "design": "RCT meta-analysis",
      "population": "Adults",
      "studiedIntervention": "Filtered versus unfiltered coffee exposure",
      "outcomes": "Unfiltered coffee increases LDL and total cholesterol; filtered did not",
      "limitations": "Applies to unfiltered coffee consumers; brewing methods differ.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "psyllium": {
      "url": "https://pubmed.ncbi.nlm.nih.gov/30239559/",
      "design": "RCT meta-analysis",
      "population": "Adults in lipid trials",
      "studiedIntervention": "Median approximately 10.2 g psyllium/day",
      "outcomes": "LDL −0.33 mmol/L and ApoB −0.05 g/L",
      "limitations": "Supplement intervention; hydration, swallowing and interactions need review.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "psyllium-tc": {
      "url": "https://pubmed.ncbi.nlm.nih.gov/41366295/",
      "design": "RCT meta-analysis",
      "population": "Adults",
      "studiedIntervention": "Psyllium supplementation",
      "outcomes": "LDL and total cholesterol reduced; TG and HDL not significant",
      "limitations": "Formulations and doses vary.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "sterols": {
      "url": "https://pubmed.ncbi.nlm.nih.gov/39432657/",
      "design": "RCT meta-analysis",
      "population": "Adults",
      "studiedIntervention": "Phytosterol supplementation",
      "outcomes": "LDL, total cholesterol and ApoB decrease",
      "limitations": "Different delivery vehicles; not evidence for event prevention.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "sterols-au": {
      "url": "https://www.foodstandards.gov.au/consumer/nutrition/plantsterol",
      "design": "Australian regulatory guidance",
      "population": "Appropriate adults with elevated cholesterol",
      "studiedIntervention": "2–3 g added plant sterols/day",
      "outcomes": "LDL reduction",
      "limitations": "Not appropriate for sitosterolaemia; label warnings and suitability checks apply.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "gi": {
      "url": "https://www.bmj.com/content/374/bmj.n1651",
      "design": "RCT meta-analysis",
      "population": "Adults with diabetes, mostly type 2",
      "studiedIntervention": "Low GI/GL dietary patterns",
      "outcomes": "HbA1c −0.31 percentage points; fasting glucose, LDL and TG also lower",
      "limitations": "Substantial heterogeneity; one swap is not the full studied pattern.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "exercise": {
      "url": "https://pubmed.ncbi.nlm.nih.gov/41457265/",
      "design": "RCT meta-analysis",
      "population": "Adults with type 2 diabetes",
      "studiedIntervention": "Continuous aerobic and resistance training among other modalities",
      "outcomes": "HbA1c lower: aerobic −0.62 pp, resistance −0.36 pp; fasting glucose and LDL also lower",
      "limitations": "Prescription and supervision vary; not extrapolated to all users.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "liver-exercise": {
      "url": "https://pubmed.ncbi.nlm.nih.gov/37109347/",
      "design": "RCT meta-analysis",
      "population": "Patients with NAFLD (now commonly MASLD)",
      "studiedIntervention": "Exercise training",
      "outcomes": "ALT lower; AST and insulin also lower",
      "limitations": "Mixed modalities; diagnosis-specific; AST evidence inconsistent across reviews.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "liver-exercise2": {
      "url": "https://pubmed.ncbi.nlm.nih.gov/42922178/",
      "design": "RCT meta-analysis",
      "population": "Adults with NAFLD",
      "studiedIntervention": "Long-term exercise",
      "outcomes": "ALT lower; AST not significant",
      "limitations": "Different modalities and doses; do not independently trigger on AST.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "sugar": {
      "url": "https://pubmed.ncbi.nlm.nih.gov/24808490/",
      "design": "RCT meta-analysis",
      "population": "Participants in dietary free-sugar trials",
      "studiedIntervention": "Higher versus lower free-sugar intakes",
      "outcomes": "Higher sugar raised TG by 0.11 mmol/L, LDL and total cholesterol also increased",
      "limitations": "Not a beverage-only trial; avoid extrapolation to intrinsic sugars or sports fuel.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "sugar-drink": {
      "url": "https://pubmed.ncbi.nlm.nih.gov/35285920/",
      "design": "RCT meta-analysis",
      "population": "1733 adults predominantly with overweight/obesity and diabetes risk",
      "studiedIntervention": "Substitute low/no calorie drinks or water for sugary drinks",
      "outcomes": "Small cardiometabolic benefits; water estimates less precise",
      "limitations": "Not strong standalone evidence for a specific TG response from water substitution.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "fish": {
      "url": "https://pubmed.ncbi.nlm.nih.gov/28992469/",
      "design": "Intervention meta-analysis",
      "population": "Adults",
      "studiedIntervention": "Oily fish consumption",
      "outcomes": "TG lower; HDL higher",
      "limitations": "HDL is not a standalone treatment target; dietary fish differs from drug-dose omega-3.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "fish-dose": {
      "url": "https://pubmed.ncbi.nlm.nih.gov/17027436/",
      "design": "Randomised trial",
      "population": "142 overweight adults",
      "studiedIntervention": "Two portions oily versus white fish weekly over 24 weeks; household fat changes",
      "outcomes": "TG lower with oily fish",
      "limitations": "Specific population and co-intervention.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "iron": {
      "url": "https://pubmed.ncbi.nlm.nih.gov/20727238/",
      "design": "RCT",
      "population": "89 women aged 18–44, ferritin ≤25 µg/L and Hb ≥115 g/L",
      "studiedIntervention": "Fortified cereal containing 16 mg iron with two gold kiwifruit daily versus banana for 16 weeks",
      "outcomes": "Ferritin improved with kiwifruit",
      "limitations": "Specific combination, not proof for every iron-rich meal or anaemia treatment.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "iron-au": {
      "url": "https://www.lifeblood.com.au/health-professionals/clinical-practice/clinical-indications/iron-deficiency-anaemia/diagnosis-investigation",
      "design": "Australian clinical guidance",
      "population": "People with suspected iron deficiency",
      "studiedIntervention": "Interpret ferritin and full blood count; investigate cause",
      "outcomes": "Ferritin influenced by inflammation; diagnostic interpretation",
      "limitations": "Not an intervention trial.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "folate": {
      "url": "https://pubmed.ncbi.nlm.nih.gov/12324288/",
      "design": "RCT",
      "population": "Free-living adults",
      "studiedIntervention": "Extra 350 µg natural folate/day, 4 weeks",
      "outcomes": "Serum folate increased 37%",
      "limitations": "Small specific intervention; not proof of treating all deficiencies.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "b12": {
      "url": "https://pubmed.ncbi.nlm.nih.gov/18689370/",
      "design": "RCT",
      "population": "Healthy older adults",
      "studiedIntervention": "Bread cofortified with folic acid and B12",
      "outcomes": "Serum B12 +102 pmol/L and folate +6.3 nmol/L versus placebo",
      "limitations": "Specific fortified product; not treatment for malabsorption.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "b12-milk": {
      "url": "https://pubmed.ncbi.nlm.nih.gov/24107225/",
      "design": "Intervention study",
      "population": "Young vegetarian adults in India",
      "studiedIntervention": "Daily milk intake",
      "outcomes": "B12 status improved",
      "limitations": "Population and food specific; not an alternative to replacement therapy.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "b-au": {
      "url": "https://www.healthdirect.gov.au/healthy-living/food-and-nutrition/vitamin-b-deficiency",
      "design": "Australian guidance",
      "population": "People with vitamin B deficiency",
      "studiedIntervention": "Identify intake and absorption causes; clinician-directed care",
      "outcomes": "Deficiency management depends on cause",
      "limitations": "Vegan B12 supplementation guidance is not a food-only treatment.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "vitd": {
      "url": "https://pubmed.ncbi.nlm.nih.gov/34113994/",
      "design": "RCT meta-analysis",
      "population": "Adults and children",
      "studiedIntervention": "Vitamin D fortified or biofortified foods",
      "outcomes": "Serum 25-OH vitamin D increased",
      "limitations": "Fortification level, baseline and season vary; one serving not equivalent to studied dose.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "alcohol": {
      "url": "https://bmjopen.bmj.com/content/8/5/e020673",
      "design": "Prospective observational comparison",
      "population": "Adult moderate-to-heavy drinkers without known liver disease or dependence",
      "studiedIntervention": "One month abstinence versus continued drinking",
      "outcomes": "GGT and ALT improved; AST less convincing",
      "limitations": "Self-selected groups, not randomised; do not infer TG reduction from this study.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "withdrawal": {
      "url": "https://www.healthdirect.gov.au/healthy-living/addiction/addiction-withdrawal",
      "design": "Australian safety guidance",
      "population": "People with substance dependence",
      "studiedIntervention": "Medically supported withdrawal when required",
      "outcomes": "Withdrawal can require urgent treatment",
      "limitations": "No effect-size estimate.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "med-crp": {
      "url": "https://pubmed.ncbi.nlm.nih.gov/41211687/",
      "design": "RCT meta-analysis",
      "population": "Adults",
      "studiedIntervention": "Mediterranean dietary pattern",
      "outcomes": "hs-CRP lower",
      "limitations": "Standard CRP evidence inconsistent; no treatment for acute inflammation.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "med-glucose": {
      "url": "https://pubmed.ncbi.nlm.nih.gov/41470853/",
      "design": "RCT meta-analysis",
      "population": "Adults with type 2 diabetes",
      "studiedIntervention": "Mediterranean dietary pattern versus controls",
      "outcomes": "Glycaemic outcomes improved",
      "limitations": "Whole dietary intervention; clinical population; do not infer single meal effect.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "sleep": {
      "url": "https://pubmed.ncbi.nlm.nih.gov/34279625/",
      "design": "Experimental study meta-analysis",
      "population": "Free-living participants",
      "studiedIntervention": "Behavioural sleep extension",
      "outcomes": "Total sleep time +51 min pooled",
      "limitations": "Small and heterogeneous interventions; timing alone not proven.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "movement-au": {
      "url": "https://www.health.gov.au/topics/physical-activity/24-hour-movement-guidelines-for-all-australians",
      "design": "Australian guideline",
      "population": "Age-specific Australian populations",
      "studiedIntervention": "Appropriate activity, less sitting, adequate sleep",
      "outcomes": "General movement and sleep guidance",
      "limitations": "Not a biomarker-specific trial; tailor to health restrictions.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "caffeine": {
      "url": "https://pubmed.ncbi.nlm.nih.gov/36870101/",
      "design": "Systematic review and meta-analysis",
      "population": "Participants in sleep and caffeine studies",
      "studiedIntervention": "Caffeine exposure at varied doses/timing",
      "outcomes": "Total sleep and deep sleep decreased after caffeine",
      "limitations": "Not a trial of every possible cutoff; wearable stages not equivalent to PSG.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "postmeal": {
      "url": "https://pubmed.ncbi.nlm.nih.gov/36715875/",
      "design": "Meta-analysis",
      "population": "Healthy adults and those with impaired glucose tolerance",
      "studiedIntervention": "Acute exercise after meals versus before or inactive control",
      "outcomes": "Reduced postprandial glucose excursions",
      "limitations": "Acute outcome; no proof of chronic HbA1c or fasting glucose reduction.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "breaks": {
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8343076/",
      "design": "RCT network meta-analysis",
      "population": "Adults without chronic disease",
      "studiedIntervention": "Interrupt sitting with frequent brief activity",
      "outcomes": "Reduced acute postprandial glucose and insulin responses",
      "limitations": "Not fasting insulin, fasting glucose or HbA1c.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "dash": {
      "url": "https://pubmed.ncbi.nlm.nih.gov/37380733/",
      "design": "RCT meta-analysis",
      "population": "590 participants in 4 DASH trials",
      "studiedIntervention": "DASH dietary pattern for at least 4 weeks",
      "outcomes": "Serum urate −0.25 mg/dL",
      "limitations": "Small effect; renal restrictions and clinical context matter.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "magnesium": {
      "url": "https://www.healthdirect.gov.au/healthy-living/food-and-nutrition/magnesium-deficiency",
      "design": "Australian guidance",
      "population": "General population and people with deficiency",
      "studiedIntervention": "Balanced magnesium-rich diet; clinical management of deficiency",
      "outcomes": "Diet supports prevention",
      "limitations": "Not direct evidence of correcting low serum or RBC magnesium.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "heart-au": {
      "url": "https://www.heartfoundation.au/your-heart/high-blood-cholesterol",
      "design": "Australian guidance",
      "population": "Adults with elevated cholesterol",
      "studiedIntervention": "Heart-healthy dietary pattern",
      "outcomes": "Diet and overall risk management",
      "limitations": "Not a trial of each individual action.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "tomato-positive": {
      "url": "https://pubmed.ncbi.nlm.nih.gov/28129549/",
      "design": "Intervention meta-analysis",
      "population": "Adults",
      "studiedIntervention": "Tomato products or lycopene interventions",
      "outcomes": "Tomato interventions lowered LDL",
      "limitations": "Older review; different preparations.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    },
    "tomato-null": {
      "url": "https://pubmed.ncbi.nlm.nih.gov/37496241/",
      "design": "GRADE-assessed RCT meta-analysis",
      "population": "Adults",
      "studiedIntervention": "Lycopene and tomato consumption",
      "outcomes": "No significant LDL, TG or CRP effect",
      "limitations": "Conflicting evidence; not enabled.",
      "verification": "public abstract or accessible source checked 2026-11-28"
    }
  },
  "recommendationPolicy": {
    "default": "Fail closed: unknown eligibility is not true; manual tracking is not a personalised recommendation.",
    "latest": "Select latest valid collection date by canonical marker before assessment. Do not fall back to older result when newest is invalid, review-flagged, qualified or conflicting. Exact duplicates may collapse; unresolved same-day differences block that marker.",
    "comparison": "Use exported comparator semantics unchanged, including exclusive upper limits, HbA1c 42 mmol/mol vs 6%, one-sided decision thresholds and applicability of age/sex/assay. Do not invent an optimal threshold. Fasting glucose requires confirmed fasting for all habit links.",
    "safety": "Clinical review never suppressed. Existing clinical definitions retained; only activate configured directions. Do not use generic lifestyle advice for potentially urgent results. Critical-result routing, emergency symptoms and assay-specific thresholds require separate clinician-approved implementation; no new triage thresholds supplied.",
    "deduplication": "One action ID, aggregate every independently eligible marker link. Sort by relevance then evidence of the same matched link. Do not combine maximum relevance from one link with maximum evidence from another. Overlap groups are prioritisation hints, not hard exclusions; offer whole-diet action instead of stacking redundant components. Existing history preserved by ID; do not count past completions toward changed goals without disclosure.",
    "clear": "When a newer valid result no longer meets trigger, remove recommendation only; retain chosen actions and check-ins. Unknown/invalid results also remove personalised match, without claiming normality.",
    "stars": {
      "research": {
        "3": "Consistent direct controlled evidence synthesis for specified marker and population",
        "2": "Direct but limited/heterogeneous evidence or applicable indirect evidence",
        "1": "Limited or inconsistent evidence; not independently enabled",
        "null": "Unrated"
      },
      "relevance": {
        "3": "Direct abnormal marker, all eligibility confirmed, population fits",
        "2": "Applicable indirect evidence and all eligibility confirmed",
        "1": "Supporting relationship only; not auto-enabled",
        "null": "Unrated"
      },
      "accessible": "Research evidence: two out of three stars. Relevance: three out of three stars. Do not show numeric fractions visually."
    },
    "clinical": "Preserve all seven original definitions and evidence sources; route new review gaps for clinical governance rather than auto-generating clinical diagnoses.",
    "general": "Manual general wellness actions need separate safety checks and must not be described as correcting a measured marker.",
    "eligibilityEvaluation": "All action and marker-link requiredContext flags must be explicitly true, every action exclusion explicitly false, and all relevant population and assay context validated. For manual selection, enforce applicable safety gates as well. Never infer absence of restrictions from missing data.",
    "persistence": "For sleep-triggered actions only, require at least five valid, non-conflicting nights among the last seven calendar nights and median below 7 h (editorial screening rule, not diagnosis); exclude suspected sleep disorder from sleep-opportunity recommendations. Use consistent date/time context."
  },
  "categoryCoverage": [
    {
      "id": "endurance",
      "name": "Endurance",
      "markerCount": 15,
      "previousHabitIds": [
        "iron-food"
      ],
      "proposedHabitIds": [
        "iron-food",
        "b12-rich-food"
      ],
      "addedHabitIds": [
        "b12-rich-food"
      ],
      "markersWithEligibleHabit": [
        "b12",
        "ferritin"
      ],
      "markersWithClinicalOnlyConfiguredDirection": [
        "b12",
        "haemoglobin",
        "mcv",
        "tsat"
      ],
      "markersWithClinicalReviewGap": [],
      "markersWithoutConfiguredComparator": [
        "lab:haematocrit",
        "lab:iron",
        "lab:mch",
        "lab:mchc",
        "lab:mpv",
        "lab:platelets",
        "lab:rbc",
        "lab:rdw",
        "lab:tibc",
        "vo2max"
      ]
    },
    {
      "id": "heart",
      "name": "Heart health",
      "markerCount": 10,
      "previousHabitIds": [
        "swap-cooking-fat",
        "fibre-snack",
        "oat-fibre"
      ],
      "proposedHabitIds": [
        "swap-cooking-fat",
        "fibre-snack",
        "oat-fibre",
        "legume-meal",
        "soy-protein",
        "flaxseed-serving",
        "avocado-swap",
        "wholegrain-swap",
        "filtered-coffee",
        "psyllium-fibre",
        "plant-sterols",
        "lower-gi-swap",
        "aerobic-activity",
        "resistance-training",
        "free-sugar-swap",
        "oily-fish-meal"
      ],
      "addedHabitIds": [
        "aerobic-activity",
        "avocado-swap",
        "filtered-coffee",
        "flaxseed-serving",
        "free-sugar-swap",
        "legume-meal",
        "lower-gi-swap",
        "oily-fish-meal",
        "plant-sterols",
        "psyllium-fibre",
        "resistance-training",
        "soy-protein",
        "wholegrain-swap"
      ],
      "markersWithEligibleHabit": [
        "ldl",
        "totalCholesterol",
        "triglycerides"
      ],
      "markersWithClinicalOnlyConfiguredDirection": [
        "crp"
      ],
      "markersWithClinicalReviewGap": [
        "hdl",
        "lab:tsh"
      ],
      "markersWithoutConfiguredComparator": [
        "lab:apob",
        "lab:hscrp",
        "restingHR",
        "vo2max"
      ]
    },
    {
      "id": "metabolic",
      "name": "Metabolic health",
      "markerCount": 11,
      "previousHabitIds": [
        "swap-cooking-fat",
        "fibre-snack",
        "oat-fibre",
        "legume-meal"
      ],
      "proposedHabitIds": [
        "swap-cooking-fat",
        "fibre-snack",
        "oat-fibre",
        "legume-meal",
        "soy-protein",
        "flaxseed-serving",
        "avocado-swap",
        "wholegrain-swap",
        "filtered-coffee",
        "psyllium-fibre",
        "plant-sterols",
        "lower-gi-swap",
        "aerobic-activity",
        "resistance-training",
        "free-sugar-swap",
        "oily-fish-meal",
        "alcohol-reduction",
        "mediterranean-eating"
      ],
      "addedHabitIds": [
        "aerobic-activity",
        "alcohol-reduction",
        "avocado-swap",
        "filtered-coffee",
        "flaxseed-serving",
        "free-sugar-swap",
        "lower-gi-swap",
        "mediterranean-eating",
        "oily-fish-meal",
        "plant-sterols",
        "psyllium-fibre",
        "resistance-training",
        "soy-protein",
        "wholegrain-swap"
      ],
      "markersWithEligibleHabit": [
        "alt",
        "fastingGlucose",
        "hba1c",
        "ldl",
        "totalCholesterol",
        "triglycerides"
      ],
      "markersWithClinicalOnlyConfiguredDirection": [
        "alt",
        "fastingGlucose"
      ],
      "markersWithClinicalReviewGap": [
        "hdl",
        "lab:tsh"
      ],
      "markersWithoutConfiguredComparator": [
        "lab:apob",
        "lab:insulin",
        "steps"
      ]
    },
    {
      "id": "recovery",
      "name": "Recovery",
      "markerCount": 16,
      "previousHabitIds": [
        "sleep-routine"
      ],
      "proposedHabitIds": [
        "sleep-routine",
        "aerobic-activity",
        "vitamin-d-fortified-food",
        "alcohol-reduction",
        "caffeine-cutoff"
      ],
      "addedHabitIds": [
        "aerobic-activity",
        "alcohol-reduction",
        "caffeine-cutoff",
        "vitamin-d-fortified-food"
      ],
      "markersWithEligibleHabit": [
        "alt",
        "ggt",
        "sleep",
        "vitaminD"
      ],
      "markersWithClinicalOnlyConfiguredDirection": [
        "alt",
        "ast",
        "crp",
        "ggt"
      ],
      "markersWithClinicalReviewGap": [
        "lab:albumin",
        "lab:ck",
        "lab:magnesium",
        "lab:potassium",
        "lab:sodium"
      ],
      "markersWithoutConfiguredComparator": [
        "deepSleep",
        "hrv",
        "lab:hscrp",
        "lab:rbcMagnesium",
        "remSleep"
      ]
    },
    {
      "id": "nutrients",
      "name": "Nutrient status",
      "markerCount": 3,
      "previousHabitIds": [],
      "proposedHabitIds": [
        "folate-rich-food",
        "b12-rich-food",
        "vitamin-d-fortified-food"
      ],
      "addedHabitIds": [
        "b12-rich-food",
        "folate-rich-food",
        "vitamin-d-fortified-food"
      ],
      "markersWithEligibleHabit": [
        "b12",
        "folate",
        "vitaminD"
      ],
      "markersWithClinicalOnlyConfiguredDirection": [
        "b12",
        "folate"
      ],
      "markersWithClinicalReviewGap": [],
      "markersWithoutConfiguredComparator": []
    },
    {
      "id": "liver",
      "name": "Liver health",
      "markerCount": 3,
      "previousHabitIds": [],
      "proposedHabitIds": [
        "aerobic-activity",
        "alcohol-reduction"
      ],
      "addedHabitIds": [
        "aerobic-activity",
        "alcohol-reduction"
      ],
      "markersWithEligibleHabit": [
        "alt",
        "ggt"
      ],
      "markersWithClinicalOnlyConfiguredDirection": [
        "alt",
        "ast",
        "ggt"
      ],
      "markersWithClinicalReviewGap": [],
      "markersWithoutConfiguredComparator": []
    },
    {
      "id": "hormones",
      "name": "Hormone balance",
      "markerCount": 14,
      "previousHabitIds": [],
      "proposedHabitIds": [
        "vitamin-d-fortified-food"
      ],
      "addedHabitIds": [
        "vitamin-d-fortified-food"
      ],
      "markersWithEligibleHabit": [
        "vitaminD"
      ],
      "markersWithClinicalOnlyConfiguredDirection": [],
      "markersWithClinicalReviewGap": [
        "lab:calcium",
        "lab:magnesium",
        "lab:tsh"
      ],
      "markersWithoutConfiguredComparator": [
        "lab:cortisol",
        "lab:dheas",
        "lab:freeTestosterone",
        "lab:insulin",
        "lab:oestradiol",
        "lab:progesterone",
        "lab:rbcMagnesium",
        "lab:shbg",
        "lab:testosterone",
        "restingHR"
      ]
    },
    {
      "id": "fitness",
      "name": "Fitness",
      "markerCount": 8,
      "previousHabitIds": [],
      "proposedHabitIds": [
        "folate-rich-food",
        "b12-rich-food"
      ],
      "addedHabitIds": [
        "b12-rich-food",
        "folate-rich-food"
      ],
      "markersWithEligibleHabit": [
        "b12",
        "folate"
      ],
      "markersWithClinicalOnlyConfiguredDirection": [
        "b12",
        "folate"
      ],
      "markersWithClinicalReviewGap": [],
      "markersWithoutConfiguredComparator": [
        "lab:cortisol",
        "lab:dheas",
        "lab:freeTestosterone",
        "lab:shbg",
        "lab:testosterone",
        "steps"
      ]
    },
    {
      "id": "inflammation",
      "name": "Inflammation",
      "markerCount": 10,
      "previousHabitIds": [
        "iron-food"
      ],
      "proposedHabitIds": [
        "iron-food",
        "vitamin-d-fortified-food"
      ],
      "addedHabitIds": [
        "vitamin-d-fortified-food"
      ],
      "markersWithEligibleHabit": [
        "ferritin",
        "vitaminD"
      ],
      "markersWithClinicalOnlyConfiguredDirection": [
        "crp"
      ],
      "markersWithClinicalReviewGap": [
        "lab:basophils",
        "lab:eosinophils",
        "lab:lymphocytes",
        "lab:monocytes",
        "lab:neutrophils"
      ],
      "markersWithoutConfiguredComparator": [
        "lab:hscrp",
        "lab:wbc"
      ]
    },
    {
      "id": "sleepHealth",
      "name": "Sleep",
      "markerCount": 15,
      "previousHabitIds": [
        "legume-meal",
        "sleep-routine"
      ],
      "proposedHabitIds": [
        "legume-meal",
        "sleep-routine",
        "lower-gi-swap",
        "aerobic-activity",
        "resistance-training",
        "vitamin-d-fortified-food",
        "mediterranean-eating",
        "caffeine-cutoff"
      ],
      "addedHabitIds": [
        "aerobic-activity",
        "caffeine-cutoff",
        "lower-gi-swap",
        "mediterranean-eating",
        "resistance-training",
        "vitamin-d-fortified-food"
      ],
      "markersWithEligibleHabit": [
        "fastingGlucose",
        "hba1c",
        "sleep",
        "vitaminD"
      ],
      "markersWithClinicalOnlyConfiguredDirection": [
        "crp",
        "fastingGlucose"
      ],
      "markersWithClinicalReviewGap": [
        "lab:magnesium"
      ],
      "markersWithoutConfiguredComparator": [
        "deepSleepPercent",
        "lab:cortisol",
        "lab:hscrp",
        "lab:insulin",
        "lab:rbcMagnesium",
        "lab:testosterone",
        "lab:wbc",
        "remSleepPercent",
        "restingHR"
      ]
    },
    {
      "id": "cognition",
      "name": "Cognition",
      "markerCount": 9,
      "previousHabitIds": [
        "legume-meal",
        "sleep-routine"
      ],
      "proposedHabitIds": [
        "legume-meal",
        "sleep-routine",
        "lower-gi-swap",
        "aerobic-activity",
        "resistance-training",
        "folate-rich-food",
        "b12-rich-food",
        "mediterranean-eating",
        "caffeine-cutoff"
      ],
      "addedHabitIds": [
        "aerobic-activity",
        "b12-rich-food",
        "caffeine-cutoff",
        "folate-rich-food",
        "lower-gi-swap",
        "mediterranean-eating",
        "resistance-training"
      ],
      "markersWithEligibleHabit": [
        "b12",
        "fastingGlucose",
        "folate",
        "hba1c",
        "sleep"
      ],
      "markersWithClinicalOnlyConfiguredDirection": [
        "b12",
        "fastingGlucose",
        "folate"
      ],
      "markersWithClinicalReviewGap": [],
      "markersWithoutConfiguredComparator": [
        "deepSleep",
        "lab:cortisol",
        "lab:insulin",
        "remSleep"
      ]
    },
    {
      "id": "gut",
      "name": "Gut health",
      "markerCount": 8,
      "previousHabitIds": [
        "legume-meal"
      ],
      "proposedHabitIds": [
        "legume-meal",
        "lower-gi-swap",
        "aerobic-activity",
        "resistance-training",
        "free-sugar-swap",
        "oily-fish-meal",
        "mediterranean-eating"
      ],
      "addedHabitIds": [
        "aerobic-activity",
        "free-sugar-swap",
        "lower-gi-swap",
        "mediterranean-eating",
        "oily-fish-meal",
        "resistance-training"
      ],
      "markersWithEligibleHabit": [
        "fastingGlucose",
        "hba1c",
        "triglycerides"
      ],
      "markersWithClinicalOnlyConfiguredDirection": [
        "crp",
        "fastingGlucose"
      ],
      "markersWithClinicalReviewGap": [
        "hdl"
      ],
      "markersWithoutConfiguredComparator": [
        "deepSleep",
        "lab:cortisol",
        "lab:hscrp"
      ]
    }
  ],
  "markerCoverage": [
    {
      "markerId": "ferritin",
      "categoryIds": [
        "endurance",
        "inflammation"
      ],
      "referenceRange": null,
      "decisionThreshold": {
        "low": 30,
        "key": "iron"
      },
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": true,
          "habitIds": [
            "iron-food"
          ],
          "existingClinicalIds": [
            "iron-followup"
          ],
          "disposition": "habit_with_eligibility"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [
        "iron-food"
      ],
      "existingClinicalActionIds": [
        "iron-followup"
      ],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "haemoglobin",
      "categoryIds": [
        "endurance"
      ],
      "referenceRange": {
        "low": 115,
        "high": 165,
        "key": "hb"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [
            "iron-followup"
          ],
          "disposition": "clinical_only_existing"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [
            "iron-followup"
          ],
          "disposition": "clinical_only_existing"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [
        "iron-followup"
      ],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "tsat",
      "categoryIds": [
        "endurance"
      ],
      "referenceRange": null,
      "decisionThreshold": {
        "low": 20,
        "key": "iron"
      },
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [
            "iron-followup"
          ],
          "disposition": "clinical_only_existing"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [
        "iron-followup"
      ],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "mcv",
      "categoryIds": [
        "endurance"
      ],
      "referenceRange": {
        "low": 80,
        "high": 100,
        "key": "mcv"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [
            "iron-followup"
          ],
          "disposition": "clinical_only_existing"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [
            "iron-followup"
          ],
          "disposition": "clinical_only_existing"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [
        "iron-followup"
      ],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "ldl",
      "categoryIds": [
        "heart",
        "metabolic"
      ],
      "referenceRange": {
        "high": 3.5,
        "highExclusive": true,
        "key": "survey"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [
            "swap-cooking-fat",
            "fibre-snack",
            "oat-fibre",
            "legume-meal",
            "soy-protein",
            "flaxseed-serving",
            "avocado-swap",
            "wholegrain-swap",
            "filtered-coffee",
            "psyllium-fibre",
            "plant-sterols",
            "lower-gi-swap",
            "aerobic-activity",
            "resistance-training"
          ],
          "existingClinicalIds": [
            "lipid-review"
          ],
          "disposition": "habit_with_eligibility"
        }
      },
      "allEvidenceActionIds": [
        "aerobic-activity",
        "avocado-swap",
        "fibre-snack",
        "filtered-coffee",
        "flaxseed-serving",
        "free-sugar-swap",
        "legume-meal",
        "lower-gi-swap",
        "oat-fibre",
        "plant-sterols",
        "psyllium-fibre",
        "resistance-training",
        "soy-protein",
        "swap-cooking-fat",
        "wholegrain-swap"
      ],
      "existingClinicalActionIds": [
        "lipid-review"
      ],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "hdl",
      "categoryIds": [
        "heart",
        "metabolic",
        "gut"
      ],
      "referenceRange": {
        "low": 1.3,
        "key": "survey",
        "context": "adult female"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [
        "oily-fish-meal"
      ],
      "existingClinicalActionIds": [],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "triglycerides",
      "categoryIds": [
        "heart",
        "metabolic",
        "gut"
      ],
      "referenceRange": {
        "high": 2,
        "highExclusive": true,
        "key": "survey"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [
            "lower-gi-swap",
            "free-sugar-swap",
            "oily-fish-meal"
          ],
          "existingClinicalIds": [
            "lipid-review"
          ],
          "disposition": "habit_with_eligibility"
        }
      },
      "allEvidenceActionIds": [
        "fibre-snack",
        "free-sugar-swap",
        "lower-gi-swap",
        "oily-fish-meal"
      ],
      "existingClinicalActionIds": [
        "lipid-review"
      ],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "totalCholesterol",
      "categoryIds": [
        "heart",
        "metabolic"
      ],
      "referenceRange": {
        "high": 5.5,
        "highExclusive": true,
        "key": "survey"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [
            "swap-cooking-fat",
            "fibre-snack",
            "oat-fibre",
            "soy-protein",
            "flaxseed-serving",
            "wholegrain-swap",
            "filtered-coffee",
            "psyllium-fibre",
            "plant-sterols"
          ],
          "existingClinicalIds": [
            "lipid-review"
          ],
          "disposition": "habit_with_eligibility"
        }
      },
      "allEvidenceActionIds": [
        "fibre-snack",
        "filtered-coffee",
        "flaxseed-serving",
        "free-sugar-swap",
        "oat-fibre",
        "plant-sterols",
        "psyllium-fibre",
        "soy-protein",
        "swap-cooking-fat",
        "wholegrain-swap"
      ],
      "existingClinicalActionIds": [
        "lipid-review"
      ],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "fastingGlucose",
      "categoryIds": [
        "metabolic",
        "sleepHealth",
        "cognition",
        "gut"
      ],
      "referenceRange": {
        "low": 3,
        "high": 5.4,
        "key": "glucose"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [
            "glucose-followup"
          ],
          "disposition": "clinical_only_existing"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [
            "legume-meal",
            "lower-gi-swap",
            "aerobic-activity",
            "resistance-training"
          ],
          "existingClinicalIds": [
            "glucose-followup"
          ],
          "disposition": "habit_with_eligibility"
        }
      },
      "allEvidenceActionIds": [
        "aerobic-activity",
        "legume-meal",
        "lower-gi-swap",
        "resistance-training"
      ],
      "existingClinicalActionIds": [
        "glucose-followup"
      ],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "hba1c",
      "categoryIds": [
        "metabolic",
        "sleepHealth",
        "cognition",
        "gut"
      ],
      "referenceRange": {
        "high": 6,
        "highExclusive": true,
        "key": "survey"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [
            "legume-meal",
            "lower-gi-swap",
            "aerobic-activity",
            "resistance-training",
            "mediterranean-eating"
          ],
          "existingClinicalIds": [
            "glucose-followup"
          ],
          "disposition": "habit_with_eligibility"
        }
      },
      "allEvidenceActionIds": [
        "aerobic-activity",
        "legume-meal",
        "lower-gi-swap",
        "mediterranean-eating",
        "resistance-training",
        "wholegrain-swap"
      ],
      "existingClinicalActionIds": [
        "glucose-followup"
      ],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "crp",
      "categoryIds": [
        "heart",
        "recovery",
        "inflammation",
        "sleepHealth",
        "gut"
      ],
      "referenceRange": {
        "high": 5,
        "highExclusive": true,
        "key": "crp"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [
            "crp-review"
          ],
          "disposition": "clinical_only_existing"
        }
      },
      "allEvidenceActionIds": [
        "mediterranean-eating"
      ],
      "existingClinicalActionIds": [
        "crp-review"
      ],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "vitaminD",
      "categoryIds": [
        "recovery",
        "nutrients",
        "hormones",
        "inflammation",
        "sleepHealth"
      ],
      "referenceRange": null,
      "decisionThreshold": {
        "low": 50,
        "key": "vitaminD"
      },
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": true,
          "habitIds": [
            "vitamin-d-fortified-food"
          ],
          "existingClinicalIds": [
            "vitaminD-review"
          ],
          "disposition": "habit_with_eligibility"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [
        "vitamin-d-fortified-food"
      ],
      "existingClinicalActionIds": [
        "vitaminD-review"
      ],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "b12",
      "categoryIds": [
        "endurance",
        "nutrients",
        "fitness",
        "cognition"
      ],
      "referenceRange": {
        "low": 120,
        "high": 1000,
        "key": "b12Ref"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": true,
          "habitIds": [
            "b12-rich-food"
          ],
          "existingClinicalIds": [
            "b-vitamin-review"
          ],
          "disposition": "habit_with_eligibility"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [
            "b-vitamin-review"
          ],
          "disposition": "clinical_only_existing"
        }
      },
      "allEvidenceActionIds": [
        "b12-rich-food"
      ],
      "existingClinicalActionIds": [
        "b-vitamin-review"
      ],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "folate",
      "categoryIds": [
        "nutrients",
        "fitness",
        "cognition"
      ],
      "referenceRange": {
        "low": 7,
        "high": 40,
        "key": "folateRef"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": true,
          "habitIds": [
            "folate-rich-food"
          ],
          "existingClinicalIds": [
            "b-vitamin-review"
          ],
          "disposition": "habit_with_eligibility"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [
            "b-vitamin-review"
          ],
          "disposition": "clinical_only_existing"
        }
      },
      "allEvidenceActionIds": [
        "folate-rich-food"
      ],
      "existingClinicalActionIds": [
        "b-vitamin-review"
      ],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "alt",
      "categoryIds": [
        "metabolic",
        "recovery",
        "liver"
      ],
      "referenceRange": {
        "unit": "U/L",
        "low": 5,
        "high": 35,
        "context": "adult female; method without pyridoxal phosphate",
        "key": "rcpaHarmonised"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [
            "liver-review"
          ],
          "disposition": "clinical_only_existing"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [
            "aerobic-activity",
            "alcohol-reduction"
          ],
          "existingClinicalIds": [
            "liver-review"
          ],
          "disposition": "habit_with_eligibility"
        }
      },
      "allEvidenceActionIds": [
        "aerobic-activity",
        "alcohol-reduction"
      ],
      "existingClinicalActionIds": [
        "liver-review"
      ],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "ggt",
      "categoryIds": [
        "recovery",
        "liver"
      ],
      "referenceRange": {
        "unit": "U/L",
        "low": 5,
        "high": 35,
        "context": "adult female",
        "key": "rcpaHarmonised"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [
            "liver-review"
          ],
          "disposition": "clinical_only_existing"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [
            "alcohol-reduction"
          ],
          "existingClinicalIds": [
            "liver-review"
          ],
          "disposition": "habit_with_eligibility"
        }
      },
      "allEvidenceActionIds": [
        "alcohol-reduction"
      ],
      "existingClinicalActionIds": [
        "liver-review"
      ],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "ast",
      "categoryIds": [
        "recovery",
        "liver"
      ],
      "referenceRange": {
        "unit": "U/L",
        "low": 5,
        "high": 30,
        "context": "adult female; method without pyridoxal phosphate",
        "key": "rcpaHarmonised"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [
            "liver-review"
          ],
          "disposition": "clinical_only_existing"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [
            "liver-review"
          ],
          "disposition": "clinical_only_existing"
        }
      },
      "allEvidenceActionIds": [
        "aerobic-activity",
        "alcohol-reduction"
      ],
      "existingClinicalActionIds": [
        "liver-review"
      ],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "sleep",
      "categoryIds": [
        "recovery",
        "sleepHealth",
        "cognition"
      ],
      "referenceRange": {
        "low": 7,
        "high": 9,
        "key": "sleep"
      },
      "decisionThreshold": null,
      "kind": "wearable",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": true,
          "habitIds": [
            "sleep-routine",
            "caffeine-cutoff"
          ],
          "existingClinicalIds": [],
          "disposition": "habit_with_eligibility"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [
        "caffeine-cutoff",
        "sleep-routine"
      ],
      "existingClinicalActionIds": [],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "hrv",
      "categoryIds": [
        "recovery"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "wearable",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No automatic action; personal trend only"
    },
    {
      "markerId": "steps",
      "categoryIds": [
        "metabolic",
        "fitness"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "wearable",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No automatic action; personal trend only"
    },
    {
      "markerId": "restingHR",
      "categoryIds": [
        "heart",
        "hormones",
        "sleepHealth"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "wearable",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No automatic action; personal trend only"
    },
    {
      "markerId": "lab:platelets",
      "categoryIds": [
        "endurance"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:mpv",
      "categoryIds": [
        "endurance"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:tibc",
      "categoryIds": [
        "endurance"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:iron",
      "categoryIds": [
        "endurance"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:rbc",
      "categoryIds": [
        "endurance"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:haematocrit",
      "categoryIds": [
        "endurance"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:mch",
      "categoryIds": [
        "endurance"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:mchc",
      "categoryIds": [
        "endurance"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:rdw",
      "categoryIds": [
        "endurance"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:magnesium",
      "categoryIds": [
        "recovery",
        "hormones",
        "sleepHealth"
      ],
      "referenceRange": {
        "unit": "mmol/L",
        "low": 0.7,
        "high": 1.1,
        "key": "rcpaHarmonised"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "lab:rbcMagnesium",
      "categoryIds": [
        "recovery",
        "hormones",
        "sleepHealth"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:albumin",
      "categoryIds": [
        "recovery"
      ],
      "referenceRange": {
        "unit": "g/L",
        "low": 32,
        "high": 45,
        "key": "rcpaAlbumin"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "lab:ck",
      "categoryIds": [
        "recovery"
      ],
      "referenceRange": {
        "unit": "U/L",
        "low": 30,
        "high": 150,
        "context": "adult female",
        "key": "rcpaHarmonised"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "lab:sodium",
      "categoryIds": [
        "recovery"
      ],
      "referenceRange": {
        "unit": "mmol/L",
        "low": 135,
        "high": 145,
        "key": "rcpaHarmonised"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "lab:potassium",
      "categoryIds": [
        "recovery"
      ],
      "referenceRange": {
        "unit": "mmol/L",
        "low": 3.5,
        "high": 5.2,
        "key": "rcpaHarmonised"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "lab:calcium",
      "categoryIds": [
        "hormones"
      ],
      "referenceRange": {
        "unit": "mmol/L",
        "low": 2.1,
        "high": 2.6,
        "key": "rcpaHarmonised"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "lab:tsh",
      "categoryIds": [
        "heart",
        "metabolic",
        "hormones"
      ],
      "referenceRange": {
        "unit": "mIU/L",
        "low": 0.4,
        "high": 4,
        "key": "rcpaTSH"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "lab:apob",
      "categoryIds": [
        "heart",
        "metabolic"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [
        "fibre-snack",
        "oat-fibre",
        "plant-sterols",
        "psyllium-fibre"
      ],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:hscrp",
      "categoryIds": [
        "heart",
        "recovery",
        "inflammation",
        "sleepHealth",
        "gut"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [
        "mediterranean-eating"
      ],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:insulin",
      "categoryIds": [
        "metabolic",
        "hormones",
        "sleepHealth",
        "cognition"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:shbg",
      "categoryIds": [
        "hormones",
        "fitness"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:testosterone",
      "categoryIds": [
        "hormones",
        "fitness",
        "sleepHealth"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:freeTestosterone",
      "categoryIds": [
        "hormones",
        "fitness"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:dheas",
      "categoryIds": [
        "hormones",
        "fitness"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:cortisol",
      "categoryIds": [
        "hormones",
        "fitness",
        "sleepHealth",
        "cognition",
        "gut"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:progesterone",
      "categoryIds": [
        "hormones"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:oestradiol",
      "categoryIds": [
        "hormones"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:wbc",
      "categoryIds": [
        "inflammation",
        "sleepHealth"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:neutrophils",
      "categoryIds": [
        "inflammation"
      ],
      "referenceRange": {
        "unit": "10^9/L",
        "low": 2,
        "high": 7.5,
        "highExclusive": false,
        "key": "rcpaDifferential"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "lab:basophils",
      "categoryIds": [
        "inflammation"
      ],
      "referenceRange": {
        "unit": "10^9/L",
        "low": null,
        "high": 0.1,
        "highExclusive": true,
        "key": "rcpaDifferential"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "lab:eosinophils",
      "categoryIds": [
        "inflammation"
      ],
      "referenceRange": {
        "unit": "10^9/L",
        "low": 0.04,
        "high": 0.4,
        "highExclusive": false,
        "key": "rcpaDifferential"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "lab:lymphocytes",
      "categoryIds": [
        "inflammation"
      ],
      "referenceRange": {
        "unit": "10^9/L",
        "low": 1.5,
        "high": 4,
        "highExclusive": false,
        "key": "rcpaDifferential"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "lab:monocytes",
      "categoryIds": [
        "inflammation"
      ],
      "referenceRange": {
        "unit": "10^9/L",
        "low": 0.2,
        "high": 0.8,
        "highExclusive": false,
        "key": "rcpaDifferential"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "vo2max",
      "categoryIds": [
        "endurance",
        "heart"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "wearable",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No automatic action; personal trend only"
    },
    {
      "markerId": "deepSleep",
      "categoryIds": [
        "recovery",
        "cognition",
        "gut"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "wearable",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [
        "caffeine-cutoff"
      ],
      "existingClinicalActionIds": [],
      "notes": "No automatic action; personal trend only"
    },
    {
      "markerId": "remSleep",
      "categoryIds": [
        "recovery",
        "cognition"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "wearable",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No automatic action; personal trend only"
    },
    {
      "markerId": "deepSleepPercent",
      "categoryIds": [
        "sleepHealth"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "wearable",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [
        "caffeine-cutoff"
      ],
      "existingClinicalActionIds": [],
      "notes": "No automatic action; personal trend only"
    },
    {
      "markerId": "remSleepPercent",
      "categoryIds": [
        "sleepHealth"
      ],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "wearable",
      "registration": "registered",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No automatic action; personal trend only"
    },
    {
      "markerId": "lab:alp",
      "categoryIds": [],
      "referenceRange": {
        "unit": "U/L",
        "low": 30,
        "high": 110,
        "key": "rcpaHarmonised"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "alias-only",
      "directions": {
        "low": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "lab:anionGap",
      "categoryIds": [],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "alias-only",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:adjustedCalcium",
      "categoryIds": [],
      "referenceRange": {
        "unit": "mmol/L",
        "low": 2.1,
        "high": 2.6,
        "key": "rcpaHarmonised"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "alias-only",
      "directions": {
        "low": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "lab:chloride",
      "categoryIds": [],
      "referenceRange": {
        "unit": "mmol/L",
        "low": 95,
        "high": 110,
        "key": "rcpaHarmonised"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "alias-only",
      "directions": {
        "low": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "lab:bicarbonate",
      "categoryIds": [],
      "referenceRange": {
        "unit": "mmol/L",
        "low": 22,
        "high": 32,
        "key": "rcpaHarmonised"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "alias-only",
      "directions": {
        "low": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "lab:creatinine",
      "categoryIds": [],
      "referenceRange": {
        "unit": "umol/L",
        "low": 45,
        "high": 90,
        "context": "adult female, 19–59 years",
        "key": "rcpaHarmonised"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "alias-only",
      "directions": {
        "low": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "lab:urea",
      "categoryIds": [],
      "referenceRange": {
        "unit": "mmol/L",
        "low": 3,
        "high": 10,
        "key": "rcpaUrea"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "alias-only",
      "directions": {
        "low": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "lab:egfr",
      "categoryIds": [],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "alias-only",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:totalProtein",
      "categoryIds": [],
      "referenceRange": {
        "unit": "g/L",
        "low": 60,
        "high": 80,
        "key": "rcpaHarmonised"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "alias-only",
      "directions": {
        "low": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "lab:globulin",
      "categoryIds": [],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "alias-only",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:bilirubin",
      "categoryIds": [],
      "referenceRange": {
        "unit": "umol/L",
        "low": 1,
        "high": 20,
        "key": "rcpaHarmonised"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "alias-only",
      "directions": {
        "low": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "lab:directBilirubin",
      "categoryIds": [],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "alias-only",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:phosphate",
      "categoryIds": [],
      "referenceRange": {
        "unit": "mmol/L",
        "low": 0.75,
        "high": 1.5,
        "key": "rcpaHarmonised"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "alias-only",
      "directions": {
        "low": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "lab:freeT4",
      "categoryIds": [],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "alias-only",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:freeT3",
      "categoryIds": [],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "alias-only",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:amh",
      "categoryIds": [],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "alias-only",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:transferrin",
      "categoryIds": [],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "alias-only",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:randomGlucose",
      "categoryIds": [],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "alias-only",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:ldh",
      "categoryIds": [],
      "referenceRange": {
        "unit": "U/L",
        "low": 120,
        "high": 250,
        "key": "rcpaHarmonised"
      },
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "alias-only",
      "directions": {
        "low": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        },
        "high": {
          "configuredComparator": true,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "clinical_review_gap"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "Clinical review gap means proposed review routing, not existing app functionality."
    },
    {
      "markerId": "lab:urate",
      "categoryIds": [],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "alias-only",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [
        "dash-eating"
      ],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:troponinI",
      "categoryIds": [],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "alias-only",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:troponinT",
      "categoryIds": [],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "alias-only",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:activeB12",
      "categoryIds": [],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "alias-only",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:cholesterolRatio",
      "categoryIds": [],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "alias-only",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:fsh",
      "categoryIds": [],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "alias-only",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    },
    {
      "markerId": "lab:lh",
      "categoryIds": [],
      "referenceRange": null,
      "decisionThreshold": null,
      "kind": "blood",
      "registration": "alias-only",
      "directions": {
        "low": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        },
        "high": {
          "configuredComparator": false,
          "habitIds": [],
          "existingClinicalIds": [],
          "disposition": "no_configured_trigger"
        }
      },
      "allEvidenceActionIds": [],
      "existingClinicalActionIds": [],
      "notes": "No configured comparator; do not invent one"
    }
  ],
  "excludedOrDeferred": [
    {
      "candidate": "tomato-serving",
      "decision": "no marker trigger; omit as independent action",
      "evidenceIds": [
        "tomato-positive",
        "tomato-null"
      ],
      "reason": "Contradictory reviews; already part of whole-diet pattern."
    },
    {
      "candidate": "tea/coffee separation from iron meals",
      "decision": "merge educational tip into iron action only after source review",
      "reason": "Long-term ferritin outcome not established in this review."
    },
    {
      "candidate": "standalone iron-rich food / fortified cereal / vitamin C",
      "decision": "merge into iron-food",
      "reason": "Overlapping intervention and preserved ID."
    },
    {
      "candidate": "bedtime and wake time separately",
      "decision": "merge into sleep-routine",
      "reason": "Same sleep opportunity goal."
    },
    {
      "candidate": "refined carbohydrate restriction",
      "decision": "merge into lower-gi-swap or free-sugar-swap",
      "reason": "Avoid inappropriate restriction or duplicate prompts."
    },
    {
      "candidate": "zinc or vitamin C deficiency habits",
      "decision": "exclude",
      "reason": "No canonical measured marker in export."
    },
    {
      "candidate": "calcium foods to treat serum calcium",
      "decision": "exclude",
      "reason": "Serum calcium does not establish dietary inadequacy."
    },
    {
      "candidate": "vitamin D sun exposure or supplements, iron supplements, B12 supplements",
      "decision": "clinical guidance only",
      "reason": "Cause, dose and eligibility require individual assessment."
    },
    {
      "candidate": "hormone optimisation, cortisol reduction, HRV/deep sleep targets",
      "decision": "no automated trigger",
      "reason": "No validated configured threshold or intervention-to-measurement fit."
    },
    {
      "candidate": "relaxation, wind-down, sports fuelling, protein distribution, hydration, produce diversity",
      "decision": "not included as separate actions in this release",
      "reason": "General wellness goals, not individually verified measured-marker actions in this pass."
    }
  ],
  "limitations": [
    "Targeted literature review, mostly abstracts and accessible guidance, not a systematic review or independent clinical sign-off.",
    "Practical tracking goals are editorial starting behaviours, not therapeutic studied doses.",
    "Conditional actions must not be enabled until context fields, safety gates and clinical routing exist.",
    "Reference intervals copied without independent clinical revalidation. Adult-female defaults must not be used for other populations without appropriate validation.",
    "Current app cannot implement all proposed rules without changes; no Sites, source or GitHub changes made."
  ],
  "validation": {
    "status": "passed",
    "checks": [
      "85 unique source marker IDs",
      "12 unique category IDs",
      "Bidirectional category membership exact",
      "All 35 action IDs unique",
      "All 13 original IDs retained",
      "All marker links resolve",
      "All new research references resolve",
      "All clinical source references resolve",
      "No duplicate marker-direction pairs within habits",
      "No missing thresholds in eligible links",
      "All conditional links specify required context",
      "No one-star links enabled",
      "No measured data: no personalised habits",
      "High LDL generates preserved oat action",
      "Two high markers yield one oat action with both explanations",
      "Newer in-range LDL removes obsolete recommendation",
      "Newer invalid LDL does not fall back to stale abnormal",
      "Review flagged and qualified readings suppressed",
      "Same-day conflicting LDL values blocked",
      "Exact duplicate reading does not duplicate action",
      "Unknown safety context fails closed",
      "Total cholesterol alone requires confirmed context",
      "HbA1c unit-dependent comparator correct",
      "Unconfigured ApoB cannot activate a habit",
      "Fasting glucose alone without confirmed fasting cannot activate any glucose link",
      "Exercise restricted or unknown: exercise actions not activated",
      "One-sided ferritin threshold only triggers low",
      "Manual-only actions have no enabled marker links"
    ],
    "scope": "Structural checks and standalone synthetic recommendation-policy prototype. Not app tests, not clinical validation. Persistence, critical-result triage, broader unit normalization, context collection, actual history preservation and accessibility UI require implementation tests.",
    "count": 28
  }
}
;

(function (root) {
  'use strict';
  const catalogue = root.FormaActionCatalogue;
  const clinical = root.VitalClinical;
  const definitions = new Map(catalogue.markers.map(marker => [marker.id, marker]));
  const enabled = link => ['eligible', 'conditional'].includes(link.activation) && link.researchStars >= 2;
  const unit = value => String(value || '').replace(/[µμ]/g, 'u').replace(/\s/g, '').toLowerCase();
  const dateValid = date => /^\d{4}-\d{2}-\d{2}$/.test(date || '') &&
    Number.isFinite(Date.parse(date)) && new Date(date).toISOString().slice(0, 10) === date;
  const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Australia/Brisbane', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  const canonical = record => clinical.matchMarker(record.marker)?.id || record.marker;

  function valid(record) {
    return record && record.value !== null && String(record.value).trim() !== '' && typeof record.value !== 'boolean' &&
      Number.isFinite(Number(record.value)) && Number(record.value) >= 0 &&
      !record.markerNeedsReview && !record.needsReview && !record.reviewRequired && !record.invalid &&
      !record.conflict && !record.conflicting && record.valid !== false &&
      (!record.qualifier || record.qualifier === '=') && (!record.comparator || record.comparator === '=');
  }

  function comparableUnit(record) {
    const marker = definitions.get(record.marker);
    if (!marker) return null;
    if (![marker.unit, ...(marker.otherUnits || [])].some(value => unit(value) === unit(record.unit))) return null;
    if (record.marker === 'ferritin' && unit(record.unit) === 'ng/ml') return unit(marker.unit);
    return unit(record.unit);
  }

  function uniqueReading(rows) {
    if (!rows.length || rows.some(record => !valid(record) || !comparableUnit(record))) return null;
    const signatures = new Set(rows.map(record => JSON.stringify([Number(record.value), comparableUnit(record)])));
    return signatures.size === 1 ? rows[0] : null;
  }

  /** Invalid or conflicting newest readings block a marker; never fall back to history. */
  function latest(records, endDate = today()) {
    const grouped = new Map();
    for (const input of records || []) {
      if (!input) continue;
      const record = { ...input, marker: canonical(input) };
      if (!definitions.has(record.marker)) continue;
      if (!grouped.has(record.marker)) grouped.set(record.marker, []);
      grouped.get(record.marker).push(record);
    }
    const result = new Map();
    for (const [marker, rows] of grouped) {
      if (rows.some(row => !dateValid(row.date) || row.date > endDate)) { result.set(marker, null); continue; }
      const date = rows.map(row => row.date).sort().at(-1);
      result.set(marker, uniqueReading(rows.filter(row => row.date === date)));
    }
    return result;
  }

  function sleepSummary(records, endDate = today()) {
    if (!dateValid(endDate)) return null;
    const start = new Date(endDate + 'T00:00:00Z');
    start.setUTCDate(start.getUTCDate() - 6);
    const startDate = start.toISOString().slice(0, 10);
    const nights = new Map();
    for (const input of records || []) {
      if (!input || canonical(input) !== 'sleep' || !dateValid(input.date) || input.date < startDate || input.date > endDate) continue;
      if (!nights.has(input.date)) nights.set(input.date, []);
      nights.get(input.date).push({ ...input, marker: 'sleep' });
    }
    const readings = [...nights.values()].map(uniqueReading).filter(row => row && Number(row.value) <= 24);
    if (readings.length < 5) return null;
    const values = readings.map(row => Number(row.value)).sort((a, b) => a - b);
    const mid = Math.floor(values.length / 2);
    const median = values.length % 2 ? values[mid] : (values[mid - 1] + values[mid]) / 2;
    return { marker: 'sleep', value: median, unit: 'h', date: endDate, nights: values.length,
      windowKey: JSON.stringify(readings.map(row => [row.date, row.value]).sort()) };
  }

  function direction(record, threshold) {
    if (!record || !threshold) return null;
    const high = record.marker === 'hba1c' && unit(record.unit) === 'mmol/mol' ? 42 : threshold.high;
    const value = Number(record.value);
    if (threshold.low != null && (value < threshold.low || threshold.lowExclusive && value === threshold.low)) return 'low';
    if (high != null && (value > high || threshold.highExclusive && value === high)) return 'high';
    return null;
  }

  function fingerprint(record) {
    return record ? JSON.stringify([record.marker, record.date, Number(record.value), comparableUnit(record), record.windowKey || '']) : '';
  }

  function actionGates(action, context = {}) {
    const values = context.actions?.[action.id] || {};
    const urgentContext = Object.values(context.actions || {}).some(flags => flags.urgent_result_or_symptoms === true);
    return !urgentContext && values.urgent_result_or_symptoms === false &&
      action.requiredContext.every(key => values[key] === true) &&
      action.exclusions.every(key => values[key] === false);
  }

  function linkGates(action, link, record, context) {
    const values = context.markers?.[fingerprint(record)] || {};
    return !record.critical && !record.urgent && !record.requiresUrgentReview && actionGates(action, context) && values.population_and_assay_applicability_confirmed === true &&
      link.requiredContext.every(key => key === 'persistent_short_sleep' ? record.nights >= 5 && record.value < 7 : values[key] === true) &&
      (link.markerId !== 'fastingGlucose' || values.confirmed_fasting === true) &&
      (link.markerId !== 'sleep' || (record.nights >= 5 && record.value < 7 &&
        context.actions?.[action.id]?.suspected_sleep_disorder_needs_review === false));
  }

  function baseAction(action) {
    const evidenceIds = [...new Set([...action.markerLinks.flatMap(link => link.evidenceIds), ...action.supportingEvidenceIds])];
    return { ...action, category: action.categoryIds[0] || action.manualCategoryIds[0] || 'heart',
      description: action.trackingGoal, relevance: null, evidence: null, matchedMarkers: [], matchedLinks: [],
      sources: evidenceIds.map(id => 'catalogue:' + id), evidenceNote: 'Research is rated per marker link; these findings do not establish personal eligibility. ' + evidenceIds.map(id => {
        const source = catalogue.researchEvidence[id]; return `${source.outcomes}. ${source.limitations}`;
      }).join(' '),
      reason: 'No current personalised match. Safety and clinical context may need confirmation.' };
  }

  function explain(link, record) {
    return `${definitions.get(link.markerId).name}: ${record.value} ${record.unit} on ${record.date} (${link.triggerDirection}).`;
  }

  function recommendations(records, context = {}, endDate = today(), selected = {}) {
    const readings = latest(records, endDate);
    const sleep = sleepSummary(records, endDate);
    const results = [];
    const urgentRecords = [...readings.values()].some(record => record && (record.critical || record.urgent || record.requiresUrgentReview));
    for (const action of catalogue.actions) {
      if (urgentRecords) continue;
      const matchedLinks = action.markerLinks.flatMap(link => {
        const record = link.markerId === 'sleep' ? sleep : readings.get(link.markerId);
        if (!enabled(link) || !record || !link.thresholdSnapshot ||
            direction(record, link.thresholdSnapshot) !== link.triggerDirection || !linkGates(action, link, record, context)) return [];
        return [{ ...link, record, relevance: link.relationship === 'direct' ? 3 : 2 }];
      }).sort((a, b) => b.relevance - a.relevance || b.researchStars - a.researchStars);
      if (!matchedLinks.length) continue;
      const best = matchedLinks[0];
      const sourceIds = [...new Set(matchedLinks.flatMap(link => link.evidenceIds))];
      results.push({ ...baseAction(action), relevance: best.relevance, evidence: best.researchStars,
        matchedLinks, matchedMarkers: matchedLinks.map(link => link.markerId),
        reason: matchedLinks.map(link => explain(link, link.record)).join(' '),
        sources: sourceIds.map(id => 'catalogue:' + id),
        evidenceNote: sourceIds.map(id => { const source = catalogue.researchEvidence[id]; return `${source.outcomes}. ${source.limitations}`; }).join(' ') });
    }
    // Clinical follow-up is independent of lifestyle gates and overlap prioritisation.
    for (const action of catalogue.clinicalActions) {
      const matches = action.targets.map(id => readings.get(id)).filter(record => {
        if (!record) return false;
        return action.directions.includes(clinical.assess(record).status);
      });
      if (!matches.length) continue;
      results.push({ ...action, clinical: true, relevance: 3,
        matchedMarkers: matches.map(record => record.marker),
        reason: matches.map(record => `${definitions.get(record.marker).name}: ${record.value} ${record.unit} on ${record.date}.`).join(' ') });
    }
    return prioritise(results, selected);
  }

  function prioritise(actions, selected = {}) {
    const sorted = [...actions].sort((a, b) => Number(!!b.clinical) - Number(!!a.clinical) ||
      b.relevance - a.relevance || b.evidence - a.evidence || a.id.localeCompare(b.id));
    const preferred = sorted.filter(action => !action.clinical && (selected[action.id] || action.overlapGroups?.includes('whole-diet')));
    const accepted = [...preferred];
    return sorted.map(action => {
      if (action.clinical || preferred.includes(action)) return action;
      const overlap = accepted.find(other => other.id !== action.id && action.overlapGroups?.some(group => other.overlapGroups?.includes(group)));
      if (!overlap) accepted.push(action);
      return { ...action, alternativeTo: overlap?.id };
    }).sort((a, b) => Number(!!a.alternativeTo) - Number(!!b.alternativeTo));
  }

  function canTrack(action, records, context = {}, endDate = today()) {
    if (action.clinical) return true;
    if ([...latest(records, endDate).values()].some(record => record && (record.critical || record.urgent || record.requiresUrgentReview))) return false;
    const definition = catalogue.actions.find(item => item.id === action.id);
    if (!definition || !actionGates(definition, context)) return false;
    if (recommendations(records, context, endDate).some(item => item.id === action.id)) return true;
    // Only explicitly designated general/manual actions may be tracked without a marker match.
    return (definition.type !== 'biomarker_habit' || definition.manualCategoryIds.length > 0) &&
      context.actions?.[action.id]?.general_wellness_suitability_confirmed === true;
  }

  function stars(label, value) {
    const rating = Number.isInteger(value) && value >= 1 && value <= 3 ? value : null;
    const words = ['zero', 'one', 'two', 'three'];
    const accessible = rating === null ? `${label}: Unrated` : `${label}: ${words[rating]} out of three stars`;
    return `<span aria-label="${accessible}">${label} <b aria-hidden="true">${rating === null ? 'Unrated' : '★'.repeat(rating) + '☆'.repeat(3 - rating)}</b></span>`;
  }

  for (const [id, source] of Object.entries(catalogue.researchEvidence)) {
    clinical.sources['catalogue:' + id] = { name: `${source.design} · ${source.population}`, url: source.url };
  }
  clinical.actions = [...catalogue.actions.map(baseAction), ...catalogue.clinicalActions.map(action => ({ ...action, clinical: true }))];
  clinical.recommendations = recommendations;
  clinical.methodology.relevance = 'Three stars: direct eligible marker match. Two stars: applicable indirect match. Unknown context blocks recommendations. Unrated means no eligible marker-specific rating.';
  clinical.methodology.evidence = 'Three stars: consistent direct controlled evidence synthesis. Two stars: limited or heterogeneous direct evidence, or applicable indirect evidence. One-star, supporting-only and threshold-missing links do not activate recommendations. Ratings are editorial, not clinical urgency.';
  root.FormaActions = { catalogue, latest, sleepSummary, fingerprint, direction, enabled, actionGates, linkGates,
    recommendations, prioritise, canTrack, stars, baseAction, today };
})(window);

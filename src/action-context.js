(function (root) {
  'use strict';
  const policy = root.FormaActions;
  const escape = value => String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
  const labels = {
    urgent_result_or_symptoms: 'An urgent result or concerning symptoms need clinical review',
    population_and_assay_applicability_confirmed: 'The comparison and study population are appropriate for my age, sex, life stage and test method (confirmed with my clinician where needed)',
    no_conflicting_dietary_restriction: 'I have confirmed that this habit does not conflict with my dietary restrictions',
    general_wellness_suitability_confirmed: 'This is appropriate for me as a general wellness goal, without claiming to correct a measured marker',
    suspected_sleep_disorder_needs_review: 'A suspected sleep disorder needs assessment',
    exercise_medically_appropriate: 'My clinician has confirmed that this exercise is medically appropriate',
    no_current_activity_restriction: 'I have confirmed that I have no current activity restriction',
    hypoglycaemia_risk_plan_if_applicable: 'A hypoglycaemia safety plan is in place, or a clinician has confirmed it is not applicable',
    confirmed_fasting: 'Fasting was confirmed for this collection',
    age_18_to_64: 'I am aged 18–64',
  };
  const label = key => labels[key] || key.replace(/_/g, ' ').replace(/^./, value => value.toUpperCase());

  function select(scope, id, key, expected, values) {
    const current = values[key];
    return `<label class="context-field"><span>${escape(label(key))}<small>Requires ${expected ? 'Yes' : 'No'}</small></span>
      <select data-context-scope="${scope}" data-context-id="${escape(encodeURIComponent(id))}" data-context-key="${escape(key)}" aria-label="${escape(label(key))}">
      <option value="" ${current !== true && current !== false ? 'selected' : ''}>Unknown</option>
      <option value="true" ${current === true ? 'selected' : ''}>Yes</option>
      <option value="false" ${current === false ? 'selected' : ''}>No</option></select></label>`;
  }

  function form(action, records, context, endDate) {
    const definition = policy.catalogue.actions.find(item => item.id === action.id);
    if (!definition) return '';
    const values = context.actions?.[action.id] || {};
    const exclusions = [...new Set(['urgent_result_or_symptoms', ...definition.exclusions,
      ...(definition.markerLinks.some(link => link.markerId === 'sleep') ? ['suspected_sleep_disorder_needs_review'] : [])])];
    const required = [...definition.requiredContext];
    if (definition.type !== 'biomarker_habit' || definition.manualCategoryIds.length) required.push('general_wellness_suitability_confirmed');
    let html = '<h3>Safety and clinical context</h3><p class="sub">Unknown answers keep links inactive. Confirm clinical statements with your clinician; these questions do not assess or diagnose urgent conditions. New results require new marker-specific confirmation.</p>';
    html += required.map(key => select('actions', action.id, key, true, values)).join('');
    html += exclusions.map(key => select('actions', action.id, key, false, values)).join('');
    const readings = policy.latest(records, endDate);
    for (const markerId of [...new Set(definition.markerLinks.filter(policy.enabled).map(link => link.markerId))]) {
      const record = markerId === 'sleep' ? policy.sleepSummary(records, endDate) : readings.get(markerId);
      const marker = policy.catalogue.markers.find(item => item.id === markerId);
      html += `<h4>${escape(marker.name)}</h4>`;
      if (!record) { html += '<p class="sub">No valid, non-conflicting current result. Sleep links need at least five valid nights in the last seven.</p>'; continue; }
      const key = policy.fingerprint(record);
      const markerValues = context.markers?.[key] || {};
      const flags = [...new Set(['population_and_assay_applicability_confirmed',
        ...definition.markerLinks.filter(link => link.markerId === markerId && policy.enabled(link)).flatMap(link => link.requiredContext)])].filter(flag => flag !== 'persistent_short_sleep');
      html += `<p class="sub">${escape(record.value)} ${escape(record.unit)} · ${escape(record.date)}${record.nights ? ` · median of ${record.nights} nights` : ''}</p>`;
      html += flags.map(flag => select('markers', key, flag, true, markerValues)).join('');
    }
    return html + `<button class="soft" data-do="saveActionContext" data-id="${action.id}">Save confirmations</button>`;
  }

  function collect(container, previous = {}) {
    const next = structuredClone(previous);
    for (const input of container.querySelectorAll('[data-context-key]')) {
      const scope = input.dataset.contextScope;
      const id = decodeURIComponent(input.dataset.contextId);
      next[scope] ??= {};
      next[scope][id] ??= {};
      next[scope][id][input.dataset.contextKey] = input.value === '' ? null : input.value === 'true';
    }
    return next;
  }
  root.FormaActionContext = { form, collect, label };
})(window);

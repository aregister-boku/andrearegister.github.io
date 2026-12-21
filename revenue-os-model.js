/* Payments Revenue OS — deterministic model primitives, USD unless noted.
   No implicit addition of module estimates. Tests: node --test tests/revenue-os-model.test.js */
(function(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.RevenueOSModel = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function() {
  'use strict';
  const measures = Object.freeze({
    collections: 'Incremental gross collections',
    cost: 'Processing cost reduction',
    cohort: 'Cohort lifetime value',
    comparison: 'Benchmark gap (not savings)',
    unknown: 'Unreconciled diagnostic'
  });
  function within(x, min, max, label) {
    if (!Number.isFinite(x) || x < min || x > max) throw new RangeError(label);
    return x;
  }
  // First-attempt rates are not final billthrough; retry is applied only to residual failures.
  function collectionBridge({attempts, price, current, target, recovery}) {
    within(attempts, 0, Number.MAX_SAFE_INTEGER, 'attempts');
    within(price, 0, Number.MAX_SAFE_INTEGER, 'price');
    [current, target, recovery].forEach(x => within(x, 0, 1, 'rate'));
    if (target < current) throw new RangeError('target below current');
    const billings = attempts * price;
    if (!Number.isSafeInteger(Math.round(billings * 100))) throw new RangeError('billings too large');
    const baseline = billings * (current + (1-current)*recovery);
    const projected = billings * (target + (1-target)*recovery);
    return {billings, baseline, projected, grossMonthly: billings * (target-current)*(1-recovery)};
  }
  function classify(id, module) {
    if (id === 'cop-benchmark') return 'comparison';
    if (id === 'bt-billthrough' || module === 'Payment Method Planner' || module === 'Acquisition Conversion') return 'collections';
    if (module === 'Cohort Revenue Modeler') return 'cohort';
    // Cost module also includes recovery and revenue levers; do not infer measure from layer.
    return 'unknown';
  }
  // Values can be totaled only if reviewed for the same scenario, measure and horizon
  // and their mutually exclusive source populations are attested. No cross-measure sum.
  function reconcile(records) {
    const buckets = Object.create(null), excluded = [], seen = new Set();
    for (const f of records) {
      if (seen.has(f.id)) throw new Error('Duplicate opportunity ID: '+f.id);
      seen.add(f.id);
      if (f.validation !== 'approved' || !f.scope || !f.scenario || f.disjoint !== true ||
          !['collections','cost'].includes(f.measure) || f.horizon !== '12m' ||
          !Number.isSafeInteger(f.amountCents) || f.amountCents < 0) {
        excluded.push(f.id); continue;
      }
      const key = f.scenario+'|'+f.measure+'|'+f.horizon;
      const b = buckets[key] ||= {measure:f.measure, scenario:f.scenario, horizon:f.horizon, amountCents:0, scopes:new Set(), ids:[]};
      if (b.scopes.has(f.scope)) throw new Error('Overlapping source population: '+f.scope);
      b.scopes.add(f.scope);
      b.ids.push(f.id);
      b.amountCents += f.amountCents;
      if (!Number.isSafeInteger(b.amountCents)) throw new RangeError('total too large');
    }
    return {buckets:Object.values(buckets).map(({scopes,...b})=>b), excluded};
  }
  // Strategy changes prioritization only, never the financial amount or its status.
  function rank(records, weights) {
    const weight = k => Number.isFinite(weights[k]) ? weights[k] : 0;
    const score = f => ((f.dimRevenue||0)*weight('revenue')+(f.dimCost||0)*weight('cost')+
      (f.dimPerf||0)*weight('auth')+(f.dimRisk||0)*weight('risk'))/Math.max(1,f.effortWeeks||1);
    return records.slice().sort((a,b)=>score(b)-score(a)||a.id.localeCompare(b.id));
  }
  return {measures, classify, collectionBridge, reconcile, rank};
});

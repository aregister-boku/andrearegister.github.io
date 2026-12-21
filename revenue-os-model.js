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
  // Distinct measures; no assumed equivalence or revenue recognition.
  function billingScope({attempts,price,current,recovery,processed,revenue}) {
    const b=collectionBridge({attempts,price,current,target:current,recovery});
    within(processed,0,Number.MAX_SAFE_INTEGER,'processed');
    if(revenue!==null) within(revenue,0,Number.MAX_SAFE_INTEGER,'revenue');
    const modeledCollected=b.baseline*12;
    return {billed:b.billings*12,firstCollected:b.billings*current*12,modeledCollected,processed,revenue,
      recovered:(b.baseline-b.billings*current)*12,uncollected:(b.billings-b.baseline)*12,
      volumeDifference:modeledCollected-processed};
    // Even a zero difference does not establish population or recognition equivalence.
  }
  // Voluntary and net passive loss must be mutually exclusive shares of the starting cohort.
  // Month 1 is acquisition; a cohort earns price at month 1, then renews with constant survival.
  function cohortBaseline({price,voluntary,passive,months}) {
    within(price,0,Number.MAX_SAFE_INTEGER,'price');
    within(voluntary,0,1,'voluntary'); within(passive,0,1,'passive');
    within(voluntary+passive,0,1,'total churn'); within(months,1,120,'horizon');
    if(!Number.isInteger(months)) throw new RangeError('horizon');
    const churn=voluntary+passive;
    const periods=[]; let grossValue=0, billedMonths=0;
    for(let m=1;m<=months;m++) {
      const startRetention=Math.pow(1-churn,m-1),endRetention=Math.pow(1-churn,m);
      billedMonths+=startRetention;grossValue+=price*startRetention;
      periods.push({month:m,startRetention,endRetention,grossBillingsPerSubscriber:price*startRetention});
    }
    return {churn,grossValue,billedMonths,uncappedExpectedMonths:churn>0?1/churn:null,periods};
  }
  // Fixed-price subscription illustration: one successful collection per unique bill.
  // All rates are fractions, money in USD, attempts are expected monthly counts.
  function paymentFeeBridge({attempts,price,current,target,recovery,avgRetries,feeRate,fixedFee,failedFeeMultiplier,variableCost}) {
    const gross=collectionBridge({attempts,price,current,target,recovery});
    within(avgRetries,0,100,'average retries per initial failure');
    within(feeRate,0,1,'success fee rate');
    within(fixedFee,0,100,'fixed success fee');
    within(failedFeeMultiplier,0,1,'failed fee multiplier');
    within(variableCost,0,Number.MAX_SAFE_INTEGER,'variable cost per collected bill');
    if(avgRetries<recovery) throw new RangeError('retry attempts cannot be fewer than recovered bills');
    const successFeePerBill=price*feeRate+fixedFee;
    // Expected retry attempts are defined over ALL initial failures, including those never retried.
    function state(rate) {
      const initialSuccess=attempts*rate,initialFailed=attempts-initialSuccess;
      const retrySuccess=initialFailed*recovery,retryAttempts=initialFailed*avgRetries;
      const retryFailed=retryAttempts-retrySuccess,success=initialSuccess+retrySuccess;
      const failedAttempts=initialFailed+retryFailed;
      const collected=success*price;
      const successFees=success*successFeePerBill,failedFees=failedAttempts*successFeePerBill*failedFeeMultiplier;
      const totalFees=successFees+failedFees,netCash=collected-totalFees;
      const variableCosts=success*variableCost;
      return {initialSuccess,initialFailed,retrySuccess,retryAttempts,retryFailed,success,failedAttempts,
        collected,successFees,failedFees,totalFees,netCash,variableCosts,contribution:netCash-variableCosts};
    }
    const baseline=state(current),projected=state(target);
    const delta=Object.fromEntries(['initialSuccess','initialFailed','retrySuccess','retryAttempts','retryFailed','success','failedAttempts','collected','successFees','failedFees','totalFees','netCash','variableCosts','contribution'].map(k=>[k,projected[k]-baseline[k]]));
    return {baseline,projected,delta,gross,successFeePerBill};
  }
  function canonicalSubscription({attempts,price,current,recovery,voluntary,passive,revenue=null}) {
    const b=collectionBridge({attempts,price,current,target:current,recovery});
    const cohort=cohortBaseline({price,voluntary,passive,months:24});
    if(revenue!==null) within(revenue,0,Number.MAX_SAFE_INTEGER,'recognized revenue');
    return {annualBilled:b.billings*12,annualSuccessfulVolume:b.baseline*12,atv:price,
      annualRecognizedRevenue:revenue,cohort,scope:'single fixed-price subscription illustration'};
  }
  function flatFeeBps(rate,fixed,ticket) {
    within(rate,0,1,'rate'); within(fixed,0,Number.MAX_SAFE_INTEGER,'fixed');
    within(ticket,0.01,Number.MAX_SAFE_INTEGER,'ticket');
    return (rate+fixed/ticket)*10000;
  }
  function classify(id, module) {
    if (id === 'cop-benchmark') return 'comparison';
    if (id === 'bt-billthrough' || module === 'Payment Method Planner' || module === 'Acquisition Conversion') return 'collections';
    if (module === 'Cohort Revenue Modeler') return 'cohort';
    // Cost module also includes recovery and revenue levers; do not infer measure from layer.
    return 'unknown';
  }
  const TOKEN_FAMILY='credential-lifecycle';
  // Explicit overlap family; retain original diagnostic provenance without adding their amounts.
  function candidateRegistry(records) {
    const groups=new Map(), plain=[], ids=new Set();
    for(const f of records) {
      if(ids.has(f.id)) throw new Error('Duplicate opportunity ID: '+f.id);
      ids.add(f.id);
      if(!f.family) {plain.push(f);continue;}
      const items=groups.get(f.family)||[];
      items.push(f);groups.set(f.family,items);
    }
    for(const [family,items] of groups) {
      if(family!==TOKEN_FAMILY) throw new Error('Unregistered overlap family: '+family);
      items.sort((a,b)=>a.id.localeCompare(b.id));
      const modules=[...new Set(items.map(x=>x.module))].sort();
      plain.push({id:'family-'+family,family,title:'Review network tokenization and credential lifecycle',
        module:modules.join(' / '),layers:[...new Set(items.map(x=>x.layer))].sort(),
        sourceIds:items.map(x=>x.id),measure:'unknown',validation:'legacy',revenue:0,amountCents:null,scope:null,
        effortWeeks:Math.max(...items.map(x=>x.effortWeeks||1)),owner:'Payments + Engineering',
        nextStep:'Reconcile eligible stored credentials; evaluate account updater, network token coverage, authorization, fee and penalty effects separately. Do not add these effects.',
        dimRevenue:2,dimCost:2,dimPerf:1,dimRisk:0});
    }
    return plain.sort((a,b)=>a.id.localeCompare(b.id));
  }
  // Values can be totaled only if reviewed for the same scenario, measure and horizon
  // and their mutually exclusive source populations are attested. No cross-measure sum.
  function reconcile(records) {
    const buckets = Object.create(null), excluded = [], seen = new Set(), families = new Set();
    for (const f of records) {
      if (seen.has(f.id)) throw new Error('Duplicate opportunity ID: '+f.id);
      seen.add(f.id);
      if (f.validation !== 'approved' || !f.scope || !f.scenario || f.disjoint !== true ||
          !['collections','cost'].includes(f.measure) || f.horizon !== '12m' ||
          !Number.isSafeInteger(f.amountCents) || f.amountCents < 0) {
        excluded.push(f.id); continue;
      }
      if(f.family) {
        const familyKey=f.scenario+'|'+f.horizon+'|'+f.family;
        if(families.has(familyKey)) throw new Error('Overlapping intervention family: '+f.family);
        families.add(familyKey);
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
  return {measures, classify, collectionBridge, billingScope, cohortBaseline, paymentFeeBridge, canonicalSubscription, flatFeeBps, candidateRegistry, reconcile, rank};
});

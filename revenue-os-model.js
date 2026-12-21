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
  // Only unique baseline-uncollected bill IDs can enter the recovery ledger.
  // Each intervention supplies explicitly modeled successful recovery IDs, not a market-share proxy.
  // Attribution sequence is explicit and independent of strategy ranking.
  function allocateRecovery({bills, interventions}) {
    const population=new Map(), used=new Set(), interventionIds=new Set();
    for(const b of bills) {
      if(typeof b.id!=='string'||!b.id||population.has(b.id)||!Number.isSafeInteger(b.cents)||b.cents<0)
        throw new Error('Invalid or duplicate baseline-uncollected bill');
      population.set(b.id,b.cents);
    }
    function sum(ids){let cents=0;for(const id of ids){cents+=population.get(id);if(!Number.isSafeInteger(cents))throw new RangeError('amount too large');}return cents;}
    const rows=interventions.map(a=>{
      if(typeof a.id!=='string'||!a.id||interventionIds.has(a.id))throw new Error('Duplicate intervention ID');
      interventionIds.add(a.id);
      const ids=new Set(a.recoveredIds);
      if(ids.size!==a.recoveredIds.length||[...ids].some(id=>!population.has(id)))throw new Error('Duplicate or unknown recovery bill ID');
      const allocatedIds=[...ids].filter(id=>!used.has(id));
      allocatedIds.forEach(id=>used.add(id));
      return {id:a.id,standaloneCount:ids.size,standaloneCents:sum(ids),allocatedCount:allocatedIds.length,allocatedCents:sum(allocatedIds),overlapCount:ids.size-allocatedIds.length,allocatedIds};
    });
    return {rows,populationCount:population.size,populationCents:sum(population.keys()),recoveredCount:used.size,recoveredCents:sum(used),remainingCount:population.size-used.size,remainingCents:sum([...population.keys()].filter(id=>!used.has(id)))};
  }
  function overlapFixture() {
    const bills=Array.from({length:100},(_,i)=>({id:'fixture-'+(i+1),cents:1400}));
    const range=(a,b)=>bills.slice(a-1,b).map(x=>x.id);
    return allocateRecovery({bills,interventions:[
      {id:'Retry recovery',recoveredIds:range(1,40)},
      {id:'Credential lifecycle',recoveredIds:range(21,50)},
      {id:'Routing',recoveredIds:range(41,70)},
      {id:'Alternative payment method',recoveredIds:range(61,90)}
    ]});
  }
  // Independent acquisition scenario, distinct from the recurring bill population.
  // All stage rates are conditional on the immediately preceding population.
  function acquisitionFunnel({visitors,start,reach,attempt,failure,recovery,confirm,price}) {
    within(visitors,0,Number.MAX_SAFE_INTEGER,'visitors');within(price,0,Number.MAX_SAFE_INTEGER,'price');
    [start,reach,attempt,failure,recovery,confirm].forEach(x=>within(x,0,1,'funnel rate'));
    const starts=visitors*start,paymentPage=starts*reach,attempted=paymentPage*attempt;
    const failed=attempted*failure,initialSuccess=attempted-failed,recovered=failed*recovery;
    const collected=initialSuccess+recovered,confirmed=collected*confirm;
    return {visitors,starts,paymentPage,attempted,failed,initialSuccess,recovered,uncollected:failed-recovered,
      collected,confirmed,unconfirmed:collected-confirmed,conversion:visitors?confirmed/visitors:null,faceValue:collected*price};
  }
  // Processing charges as distinct annual components on successful volume only.
  // Monthly charges of unselected providers are excluded. Shares are normalized visibly.
  function processingStack({volume,ticket,providers,extras}) {
    within(volume,.01,Number.MAX_SAFE_INTEGER,'successful volume');within(ticket,.01,Number.MAX_SAFE_INTEGER,'ticket');
    const seen=new Set();
    for(const p of providers){if(seen.has(p.id))throw new Error('Duplicate provider');seen.add(p.id);within(p.share,0,1,'provider share');within(p.rate,0,1,'provider rate');within(p.fixed,0,1000,'provider fixed fee');within(p.monthly,0,Number.MAX_SAFE_INTEGER,'provider monthly fee');}
    const active=providers.filter(p=>p.enabled!==false),total=active.reduce((s,p)=>s+p.share,0);
    if(total<=0)throw new Error('Select positive PSP allocation');
    const transactions=volume/ticket;
    const normalized=active.map(p=>({...p,share:p.share/total}));
    const variable=normalized.reduce((s,p)=>s+volume*p.share*p.rate+transactions*p.share*p.fixed,0);
    const monthly=normalized.reduce((s,p)=>s+p.monthly*12,0);
    const components={providerVariable:variable,providerMonthly:monthly};
    for(const [id,bps] of Object.entries(extras)){if(Object.hasOwn(components,id))throw new Error('Duplicate fee component');within(bps,0,10000,'fee bps');components[id]=volume*bps/10000;}
    const annual=Object.values(components).reduce((a,b)=>a+b,0);
    if(!Number.isFinite(annual))throw new Error('Invalid fee total');
    return {annual,bps:annual/volume*10000,components,transactions,normalized};
  }
  function countAnomalies(records) {
    const counts={critical:0,warning:0,info:0,resolved:0,total:0},ids=new Set();
    for(const a of records){if(ids.has(a.id)||!['critical','warning','info','resolved'].includes(a.sev))throw new Error('Invalid anomaly fixture');ids.add(a.id);counts[a.sev]++;counts.total++;}
    return counts; // no sum of overlapping event exposure estimates
  }
  // Broad eligibility domains are warnings, not evidence of disjoint populations.
  function overlapDomain(f) {
    if(f.family==='credential-lifecycle')return 'Initial failure / stored credentials / processing fees';
    if(f.module==='Payment Method Planner'||f.module==='Acquisition Conversion')return 'Checkout or failed-payment population';
    if(f.module==='Cost of Payments')return 'Successful payment or failed-attempt fee population';
    if(f.layer===2)return 'Initial failed or retried bill population';
    return 'Population unverified';
  }
  // Federal Reserve Reg II covered debit cap reference — not a merchant's actual billed rate.
  // Eligible fraud-prevention adjustment is explicit, not assumed.
  function coveredDebitCapBps(ticket,fraudAdjustment=false) {
    return flatFeeBps(.0005,fraudAdjustment?.22:.21,ticket);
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
      if (f.validation !== 'approved' || !f.scope || !f.scenario || f.disjoint !== true || !Array.isArray(f.populationIds) || !f.populationIds.length ||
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
      const b = buckets[key] ||= {measure:f.measure, scenario:f.scenario, horizon:f.horizon, amountCents:0, scopes:new Set(), population:new Set(), ids:[]};
      if (b.scopes.has(f.scope)) throw new Error('Overlapping source population: '+f.scope);
      for(const id of f.populationIds){
        if(typeof id!=='string'||!id||b.population.has(id))throw new Error('Overlapping source population ID: '+id);
        b.population.add(id);
      }
      b.scopes.add(f.scope);
      b.ids.push(f.id);
      b.amountCents += f.amountCents;
      if (!Number.isSafeInteger(b.amountCents)) throw new RangeError('total too large');
    }
    return {buckets:Object.values(buckets).map(({scopes,population,...b})=>b), excluded};
  }
  // Strategy changes prioritization only, never the financial amount or its status.
  function rank(records, weights) {
    const weight = k => Number.isFinite(weights[k]) ? weights[k] : 0;
    const score = f => ((f.dimRevenue||0)*weight('revenue')+(f.dimCost||0)*weight('cost')+
      (f.dimPerf||0)*weight('auth')+(f.dimRisk||0)*weight('risk'))/Math.max(1,f.effortWeeks||1);
    return records.slice().sort((a,b)=>score(b)-score(a)||a.id.localeCompare(b.id));
  }
  return {measures, classify, collectionBridge, billingScope, cohortBaseline, paymentFeeBridge, canonicalSubscription, flatFeeBps, coveredDebitCapBps, allocateRecovery, overlapFixture, acquisitionFunnel, processingStack, countAnomalies, overlapDomain, candidateRegistry, reconcile, rank};
});

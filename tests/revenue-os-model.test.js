const {test}=require('node:test');
const assert=require('node:assert/strict');
const m=require('../revenue-os-model.js');
const scenario={attempts:1000,price:10,current:.8,target:.9,recovery:.5};
test('gross bridge applies retry to remaining failed attempts only',()=>{
  const r=m.collectionBridge(scenario);
  assert.equal(r.billings,10000); assert.equal(r.baseline,9000); assert.equal(r.projected,9500);
  assert.ok(Math.abs(r.grossMonthly-500)<1e-9);
});
test('zero lift, all recovered, zero billings',()=>{
  assert.equal(m.collectionBridge({...scenario,target:.8}).grossMonthly,0);
  assert.equal(m.collectionBridge({...scenario,recovery:1}).grossMonthly,0);
  assert.equal(m.collectionBridge({...scenario,attempts:0}).grossMonthly,0);
});
test('invalid percentages, negative amount, lower target and NaN fail closed',()=>{
  for(const input of [{target:1.1},{recovery:-1},{price:-1},{target:.7},{attempts:NaN}])
    assert.throws(()=>m.collectionBridge({...scenario,...input}));
});
const entry=(id,overrides={})=>({id,validation:'approved',scope:id,disjoint:true,scenario:'fixture',measure:'collections',horizon:'12m',amountCents:100,...overrides});
test('unvalidated legacy, LTV, benchmark and undisclosed scopes never contribute',()=>{
  const result=m.reconcile([entry('a',{validation:'legacy'}),entry('b',{measure:'cohort'}),entry('c',{measure:'comparison'}),entry('d',{scope:null}),entry('e',{disjoint:false})]);
  assert.deepEqual(result.buckets,[]); assert.equal(result.excluded.length,5);
});
test('duplicate IDs and overlapping populations fail closed',()=>{
  assert.throws(()=>m.reconcile([entry('a'),entry('a')]),/Duplicate/);
  assert.throws(()=>m.reconcile([entry('a'),entry('b',{scope:'a'})]),/Overlapping/);
});
test('disjoint approved annual collections and costs remain separate, other horizon excluded',()=>{
  const r=m.reconcile([entry('a'),entry('b'),entry('c',{measure:'cost',amountCents:50}),entry('d',{horizon:'24m'})]);
  assert.deepEqual(r.buckets.map(b=>[b.measure,b.amountCents]),[['collections',200],['cost',50]]);
  assert.deepEqual(r.excluded,['d']);
});
test('strategy changes order only; ledger invariant',()=>{
  const a=entry('a',{dimRevenue:3}),b=entry('b',{measure:'cost',dimCost:3});
  const growth=m.rank([a,b],{revenue:70,cost:10}),eff=m.rank([a,b],{revenue:10,cost:70});
  assert.deepEqual(growth.map(x=>x.id),['a','b']); assert.deepEqual(eff.map(x=>x.id),['b','a']);
  assert.deepEqual(m.reconcile(growth).buckets.map(b=>b.amountCents).sort(),m.reconcile(eff).buckets.map(b=>b.amountCents).sort());
});
test('processing benchmark is not a saving and cost layer can contain mixed measures',()=>{
  assert.equal(m.classify('cop-benchmark','Cost of Payments'),'comparison');
  assert.equal(m.classify('cop-opp-0','Cost of Payments'),'unknown');
});
test('default billings are not payment volume or recognized revenue',()=>{
 const b=m.billingScope({attempts:1200000,price:14,current:.88,recovery:.4,processed:180e6,revenue:50e6});
 assert.equal(b.billed,201600000);
 assert.equal(b.firstCollected,177408000);
 assert.ok(Math.abs(b.modeledCollected-187084800)<1e-6);
 assert.equal(b.processed,180000000);assert.equal(b.revenue,50000000);
});
test('cohort value uses net passive churn once and a finite horizon',()=>{
 const a=m.cohortBaseline({price:14,voluntary:.042,passive:.065,months:3});
 assert.ok(Math.abs(a.churn-.107)<1e-12);
 assert.ok(Math.abs(a.grossValue-(14+12.502+11.164286))<1e-8);
 assert.equal(m.cohortBaseline({price:14,voluntary:0,passive:0,months:24}).grossValue,336);
 assert.throws(()=>m.cohortBaseline({price:14,voluntary:.7,passive:.4,months:24}));
});
test('flat fees use exact ticket; 2.9% + $0.30 at $14 is 504.2857bps',()=>{
 assert.ok(Math.abs(m.flatFeeBps(.029,.3,14)-504.2857142857143)<1e-9);
 assert.equal(m.flatFeeBps(.029,.3,10),590);
 assert.throws(()=>m.flatFeeBps(.029,.3,0));
});
test('rc2 UAT billing scope difference is explicit; a matching number is not approval',()=>{
 const b=m.billingScope({attempts:1200000,price:14,current:.88,recovery:.35,processed:180e6,revenue:50e6});
 for (const [k,v] of Object.entries({billed:201600000,firstCollected:177408000,recovered:8467200,uncollected:15724800,modeledCollected:185875200,volumeDifference:5875200})) assert.ok(Math.abs(b[k]-v)<1e-6,k);
 assert.ok(Math.abs(b.billed-b.modeledCollected-b.uncollected)<1e-6);
 const matched=m.billingScope({attempts:1200000,price:14,current:.88,recovery:.35,processed:185875200,revenue:50e6});
 assert.ok(Math.abs(matched.volumeDifference)<1e-6);assert.equal(matched.revenue,50000000);
});
test('cohort bills at month start, retention at month end, no off-by-one',()=>{
 const r=m.cohortBaseline({price:14,voluntary:.042,passive:.065,months:24});
 assert.equal(r.periods[0].startRetention,1);
 assert.equal((r.periods[0].endRetention*100).toFixed(1),'89.3');
 assert.equal((r.periods[11].endRetention*100).toFixed(1),'25.7');
 assert.equal((r.periods[11].startRetention*100).toFixed(1),'28.8');
 assert.equal(r.billedMonths.toFixed(2),'8.73');
 assert.equal(r.uncappedExpectedMonths.toFixed(2),'9.35');
 assert.ok(Math.abs(r.grossValue-r.billedMonths*14)<1e-6);
 assert.equal(m.cohortBaseline({price:14,voluntary:0,passive:0,months:24}).uncappedExpectedMonths,null);
});
test('tokenization family collapses duplicate diagnostic sources without summing money',()=>{
 const a={...entry('retry-account-updater'),family:'credential-lifecycle',layer:2,module:'Billthrough',revenue:1000,effortWeeks:3};
 const b={...entry('cop-tokenization'),family:'credential-lifecycle',layer:4,module:'Cost of Payments',revenue:2000,effortWeeks:2};
 const x=m.candidateRegistry([a,b]);assert.equal(x.length,1);
 assert.equal(x[0].revenue,0);assert.equal(x[0].amountCents,null);
 assert.deepEqual(x[0].sourceIds,['cop-tokenization','retry-account-updater']);
 assert.deepEqual(x,m.candidateRegistry([b,a]));
 assert.throws(()=>m.reconcile([a,b]),/Overlapping intervention family/);
 assert.deepEqual(m.reconcile(x).buckets,[]);
});
test('hand-calculated incremental fees and contribution fixture, including failed attempts',()=>{
 const input={attempts:1000,price:10,current:.8,target:.9,recovery:.5,avgRetries:2,feeRate:.02,fixedFee:.3,failedFeeMultiplier:.5,variableCost:3};
 const r=m.paymentFeeBridge(input);
 for(const [k,v] of Object.entries({success:900,failedAttempts:500,collected:9000,totalFees:575,netCash:8425,variableCosts:2700,contribution:5725}))assert.ok(Math.abs(r.baseline[k]-v)<1e-8,k);
 for(const [k,v] of Object.entries({success:950,failedAttempts:250,collected:9500,totalFees:537.5,netCash:8962.5,variableCosts:2850,contribution:6112.5}))assert.ok(Math.abs(r.projected[k]-v)<1e-8,k);
 for(const [k,v] of Object.entries({success:50,collected:500,totalFees:-37.5,netCash:537.5,variableCosts:150,contribution:387.5}))assert.ok(Math.abs(r.delta[k]-v)<1e-8,k);
 const zero=m.paymentFeeBridge({...input,target:.8});assert.ok(Object.values(zero.delta).every(v=>v===0));
 const recovered=m.paymentFeeBridge({...input,recovery:1});assert.equal(recovered.delta.collected,0);assert.ok(recovered.delta.totalFees<0);
 assert.throws(()=>m.paymentFeeBridge({...input,avgRetries:.4}));
 assert.ok(m.paymentFeeBridge({...input,variableCost:20}).delta.contribution<0);
});
test('default canonical subscriptions reconcile volume, ticket, lifetime and incremental cash without recognized revenue',()=>{
 const input={attempts:1200000,price:14,current:.88,target:.92,recovery:.35,avgRetries:2.4,feeRate:.029,fixedFee:.3,failedFeeMultiplier:0,variableCost:4.2};
 const c=m.canonicalSubscription({...input,voluntary:.042,passive:.065});
 assert.ok(Math.abs(c.annualSuccessfulVolume-185875200)<1e-6);
 assert.equal(c.atv,14);assert.equal(c.annualRecognizedRevenue,null);assert.equal(c.cohort.uncappedExpectedMonths.toFixed(2),'9.35');
 const r=m.paymentFeeBridge(input);
 for(const [k,v] of Object.entries({success:31200,collected:436800,totalFees:22027.2,netCash:414772.8,variableCosts:131040,contribution:283732.8}))assert.ok(Math.abs(r.delta[k]-v)<1e-6,k);
 assert.ok(Math.abs(r.baseline.totalFees*12-9373420.8)<1e-5);
 assert.ok(Math.abs(r.baseline.collected*12-c.annualSuccessfulVolume)<1e-5);
 assert.equal(m.billingScope({...input,processed:c.annualSuccessfulVolume,revenue:null}).revenue,null);
});

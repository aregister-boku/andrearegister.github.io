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

const {test}=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const vm=require('node:vm');
const read=p=>readFileSync(p,'utf8');
const html=read('payments-os.html');
test('inline app compiles and loads deterministic model before app',()=>{
  assert.ok(html.indexOf('src="'+require('../revenue-os-release.json').modelScript+'"')<html.indexOf('<script>'));
  assert.ok(html.includes('src="'+require('../revenue-os-release.json').modelScript+'"'));
  new vm.Script(html.split('<script>')[1].split('</script>')[0]);
});
test('portfolio hero uses estimated actual hours, never achieved 40',()=>{
  const home=read('index.html');
  assert.match(home,/20–30 hrs\/wk/);
  assert.doesNotMatch(home,/40\s*(?:hrs|hours)\s*\/\s*wk/i);
  assert.match(read('program-control-center.html'),/40-hour target/);
  assert.match(read('operational-design.html'),/future target, not an achieved result/);
});
test('known unsupported combined rollups and garbled share parser removed',()=>{
  assert.doesNotMatch(html,/totalRevRisk|totalPLBenefit|totalSavings|totalOpp|_csRaw2|fmt\(top3rev\)|fmt\(total\)/);
  assert.match(html,/Combined financial impact: not validated/);
  assert.match(html,/Market-specific eligible checkout/);
  assert.match(html,/Do not sum standalone estimates/);
});
test('candidate activation is an explicit input, not navigation history',()=>{
  assert.doesNotMatch(html,/OS\.touched/);
  assert.match(html,/id="bp-review-candidates" type="checkbox"/);
  assert.match(html,/function rebuildCandidateLedger\(\)/);
  const nav=html.slice(html.indexOf('function toggleLayer'),html.indexOf('function initLayer'));
  assert.doesNotMatch(nav,/initLayer\(|addFinding\(|rebuildCandidateLedger\(/);
  assert.match(html,/id="pmp-stack-confirm"/);
});
test('anomaly examples do not contain actual issuer claims, dollars or live timestamps',()=>{
  const fixture=html.slice(html.indexOf('var anomalies='),html.indexOf('var selected=null;'));
  assert.doesNotMatch(fixture,/\$|€|revRisk|Boku|Wells Fargo|Itaú|ago|immediately/i);
  assert.equal((fixture.match(/"Financial impact"/g)||[]).length,10);
  assert.match(html,/Static synthetic fixture · no live updates/);
});

test('profile scope wording does not promise universal cascade',()=>{assert.doesNotMatch(html,/used everywhere|cascade as defaults into every module/i);assert.match(html,/Planner, Acquisition, Issuer and Anomaly have separate scopes/);});

test('default and recalculation share one projection; no module reads form on startup',()=>{assert.match(html,/profile: defaultProfile\(\)/);assert.match(html,/OS\.profile=deriveProfile\(proposed\)/);assert.equal((html.match(/syncProfile\(\)/g)||[]).length,2);assert.match(html,/Reset shared profile &amp; billthrough target/);assert.doesNotMatch(html,/findings feed the Revenue Action Engine automatically/);});

test('synthetic demo policy and versioned model manifest enforce release boundaries',()=>{const release=require('../revenue-os-release.json');assert.equal(release.syntheticDemoApproved,true);assert.equal(release.financialUseApproved,false);assert.equal(release.exportsEnabled,false);assert.match(html,/Synthetic portfolio demonstration/);assert.match(html,/return false; \/\/ Public demo/);assert.doesNotMatch(html,/Staging R0.1 — financial model under validation/);assert.match(html,/pros_demo_tracking_v1/);assert.doesNotMatch(html,/'pros_tracking'|'pros_staging_tracking'/);});

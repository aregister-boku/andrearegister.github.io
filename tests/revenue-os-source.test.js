const {test}=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const vm=require('node:vm');
const read=p=>readFileSync(p,'utf8');
const html=read('payments-os.html');
test('inline app compiles and loads deterministic model before app',()=>{
  assert.ok(html.indexOf('src="revenue-os-model.js"')<html.indexOf('<script>'));
  assert.ok(html.includes('src="revenue-os-model.js"'));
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

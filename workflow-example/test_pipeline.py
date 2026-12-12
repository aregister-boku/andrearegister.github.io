"""Independent regression fixtures; execute with python -m unittest -v."""
import csv, tempfile, shutil, unittest
from pathlib import Path
from unittest.mock import patch
import run_pipeline as p

class PipelineTests(unittest.TestCase):
    def setUp(self):
        self.temp=tempfile.TemporaryDirectory(); self.root=Path(self.temp.name); self.out=self.root/'out'; self.src=self.root/'2026-12-12'; shutil.copytree(p.ROOT/'inputs/2026-12-12',self.src)
    def tearDown(self):self.temp.cleanup()
    def mutate(self,filename,fn):
        path=self.src/filename
        with path.open(newline='') as f:rows=list(csv.DictReader(f))
        fn(rows)
        p.write_csv(path,rows,p.FIELDS)
    def run_example(self):return p.execute(self.src,self.out)
    def reject(self, r, owner):
        self.assertEqual(r['status'],'Failed'); self.assertEqual(r['escalation']['owner'],owner);self.assertFalse(r['outputs']);self.assertFalse((self.out/self.src.name).exists())
    def test_baseline(self):
        r=self.run_example();self.assertEqual(r['status'],'Published');self.assertEqual(r['metrics'],{'input_rows':26,'removed_rows':2,'planned':574,'completed':357});self.assertEqual(len(r['records']),24);self.assertEqual(len(r['checks']),7)
    def test_missing_region(self):
        (self.src/'east-results.csv').unlink();self.reject(self.run_example(),'Data owner')
    def test_wrong_region(self):
        self.mutate('east-results.csv',lambda r:r[0].update(region='West'));self.reject(self.run_example(),'Data owner')
    def test_invalid_quantity(self):
        self.mutate('east-results.csv',lambda r:r[0].update(completed='999'));self.reject(self.run_example(),'Data owner')
    def test_future_revision(self):
        self.mutate('east-results.csv',lambda r:r[0].update(updated_date='2026-12-13'));self.reject(self.run_example(),'Data owner')
    def test_same_date_conflict(self):
        self.mutate('east-results.csv',lambda r:r.append(dict(r[0],completed='1')));self.reject(self.run_example(),'Data owner with regional delivery lead')
    def test_status_and_overdue(self):
        r=self.run_example();a={x['work_id']:x for x in r['records']};self.assertEqual(a['WR-003']['status'],'Blocked');self.assertTrue(a['WR-003']['overdue']);self.assertEqual(a['WR-007']['status'],'Complete');self.assertFalse(a['WR-007']['overdue'])
    def test_readback_corruption(self):
        original=p.write_csv
        def altered(path,rows,fields):
            actual=original(path,rows,fields)
            if path.name=='compiled-register.csv':actual[0]['completed']='999'
            return actual
        with patch.object(p,'write_csv',side_effect=altered):self.reject(self.run_example(),'Data owner and program owner')
    def test_idempotent_replay(self):
        a=self.run_example();b=self.run_example();self.assertEqual(b['status'],'Published');self.assertEqual(a['outputs'],b['outputs'])
    def test_changed_same_date_protects_output(self):
        a=self.run_example();path=self.out/self.src.name/'compiled-register.csv';before=path.read_bytes();self.mutate('east-results.csv',lambda r:r[0].update(completed='11'));b=self.run_example();self.assertEqual(b['status'],'Failed');self.assertEqual(path.read_bytes(),before);self.assertFalse(b['outputs'])
    def test_failed_latest_retains_accepted(self):
        r=p.build_report(p.ROOT/'inputs',self.out);self.assertEqual(r['latest_accepted'],'2026-12-15');self.assertEqual(r['runs'][-1]['status'],'Failed');self.assertFalse((self.out/'2026-12-16').exists())
    def test_no_accepted_does_not_replace_report(self):
        empty=self.root/'empty';empty.mkdir();self.out.mkdir();target=self.out/'reporting-snapshot.json';target.write_text('prior report');
        with self.assertRaises(ValueError):p.build_report(empty,self.out)
        self.assertEqual(target.read_text(),'prior report')

"""Public synthetic reference implementation; no live AI or connectors."""
from pathlib import Path
from datetime import date
import csv, json, hashlib, tempfile, shutil
ROOT=Path(__file__).resolve().parent
CONFIG=json.loads((ROOT/'design-config.json').read_text())
FIELDS=CONFIG['required_fields']; OUT=ROOT/'published'

def require(ok, reason):
    if not ok: raise ValueError(reason)

def write_csv(path,rows,fields):
    with path.open('w',newline='',encoding='utf-8') as f:
        w=csv.DictWriter(f,fieldnames=fields);w.writeheader();w.writerows(rows)
    with path.open(newline='',encoding='utf-8') as f:return list(csv.DictReader(f))

def execute(folder,out=OUT):
    folder=Path(folder); out=Path(out); out.mkdir(parents=True,exist_ok=True)
    run={'id':folder.name,'as_of':folder.name,'trigger':'Scheduled (illustrative)','status':'Failed','files':[],'steps':[],'outputs':[],'error':'','spec_version':CONFIG['spec_version'],'checks':[],'escalation':None}
    rows=[]; unique={}; removed=[]; stage='intake'; role='input_schema'; tmp=None
    def check(id,ok,detail):
        run['checks'].append({'id':id,'status':'Passed' if ok else 'Failed','detail':detail});require(ok,detail)
    def step(name,detail):run['steps'].append({'name':name,'status':'Passed','detail':detail})
    try:
        asof=date.fromisoformat(folder.name)
        expected={r.lower()+'-results.csv':r for r in CONFIG['expected_regions']}
        found={f.name for f in folder.glob('*.csv')}
        check('R-01',found==set(expected),f'Expected regional file set; missing {sorted(set(expected)-found)}; unexpected {sorted(found-set(expected))}')
        for f in sorted(folder.glob('*.csv')):
            detail={'name':f.name,'rows':0,'status':'Accepted','message':'Schema and row checks passed'};run['files'].append(detail)
            try:
                with f.open(newline='',encoding='utf-8') as h:
                    rd=csv.DictReader(h);require(rd.fieldnames==FIELDS,'Unexpected columns');rr=list(rd);detail['rows']=len(rr)
                require(bool(rr),'Empty source file')
                for i,r in enumerate(rr,2):
                    require(None not in r and all(v is not None for v in r.values()),f'Row {i}: column count mismatch')
                    require(all(r[k].strip() for k in ('work_id','site','region','owner','due_date','updated_date')),f'Row {i}: missing required field')
                    require(r['region']==expected[f.name],f'Row {i}: region mismatch')
                    date.fromisoformat(r['due_date']);require(date.fromisoformat(r['updated_date'])<=asof,f'Row {i}: future revision')
                    a,b=int(r['planned']),int(r['completed']);require(0<=b<=a and a>0,f'Row {i}: completed units outside planned units')
                    r['planned']=a;r['completed']=b
                rows.extend(rr)
            except (ValueError,KeyError,TypeError,OSError) as x:
                detail['status']='Rejected';detail['message']=str(x);run['checks'].append({'id':'R-02','status':'Failed','detail':f'{f.name}: {x}'});raise ValueError(f'{f.name}: {x}')
        check('R-02',True,f'{len(rows)} rows validated across {len(run["files"])} sources')
        step('Intake skill',f'{len(rows)} rows validated');stage='compilation';role='record_conflict'
        # Detect conflicts across every revision, even revisions later superseded.
        revisions={}
        for r in rows:
            k=(r['work_id'],r['updated_date']);old=revisions.get(k)
            if old is not None and old!=r:check('R-03',False,'Conflicting same-date revision: '+r['work_id'])
            revisions[k]=r
            old=unique.get(r['work_id'])
            if not old:unique[r['work_id']]=r
            elif r['updated_date']>old['updated_date']:removed.append(old);unique[r['work_id']]=r
            else:removed.append(r)
        ledger=[dict(r) for r in sorted(unique.values(),key=lambda r:r['work_id'])]
        check('R-03',True,f'{len(ledger)} unique batches; {len(removed)} excluded rows')
        step('Compilation skill',f'{len(ledger)} unique batches; {len(removed)} duplicate or superseded rows removed')
        stage='status';role='delivery_exception'
        for r in ledger:
            r['status']='Complete' if r['completed']==r['planned'] else 'Blocked' if r['blocker'] else 'In progress' if r['completed'] else 'Not started'
            r['overdue']=r['status']!='Complete' and r['due_date']<folder.name
        exceptions=[r for r in ledger if r['status']=='Blocked' or r['overdue']]
        check('R-04',True,f'{len(exceptions)} blocked or overdue batches routed to regional delivery leads')
        step('Status & exception skill',f'{len(exceptions)} batches requiring attention')
        stage='reconciliation';role='control_total';tmp=Path(tempfile.mkdtemp(prefix='.candidate-',dir=out))
        fields=FIELDS+['status','overdue'];readback=write_csv(tmp/'compiled-register.csv',ledger,fields);readex=write_csv(tmp/'exception-register.csv',exceptions,fields)
        totals={k:sum(r[k] for r in ledger) for k in ('planned','completed')}
        # Account for actual excluded rows, not just a calculated difference.
        check('R-05',len(rows)==len(ledger)+len(removed) and all(sum(r[k] for r in rows)-sum(r[k] for r in removed)==totals[k] for k in totals),f'{len(rows)} input − {len(removed)} excluded = {len(ledger)} retained; planned and completed units reconcile after exclusions')
        expected_ledger=[{k:str(v) for k,v in r.items()} for r in ledger];expected_ex=[{k:str(v) for k,v in r.items()} for r in exceptions]
        check('R-06',readback==expected_ledger and readex==expected_ex,f'Saved-file readback: {len(readback)} ledger rows; {len(readex)} exception rows; {totals["completed"]}/{totals["planned"]} units; zero tolerance')
        step('Reconciliation skill',f'{len(rows)} input − {len(removed)} removed = {len(ledger)} published; {totals["completed"]}/{totals["planned"]} units reconcile on file readback')
        stage='publication';role='technical_failure';target=out/folder.name
        # Immutable dated outputs; identical reruns are accepted, differing same-day artifacts rejected.
        names=['compiled-register.csv','exception-register.csv']
        if target.exists():
            check('R-07',all((target/n).is_file() and (target/n).read_bytes()==(tmp/n).read_bytes() for n in names),'Existing dated outputs must be byte-identical for replay; changed outputs require an approved new snapshot')
        else:tmp.rename(target);tmp=None;check('R-07',True,'Validated artifacts committed to new dated output directory')
        for name in names:
            q=target/name;run['outputs'].append({'name':name,'path':f'workflow-example/published/{folder.name}/{name}','sha256':hashlib.sha256(q.read_bytes()).hexdigest(),'rows':len(ledger) if name.startswith('compiled') else len(exceptions)})
        step('Publication skill','External outputs saved; reporting snapshot prepared')
        run['status']='Published';run['metrics']={'input_rows':len(rows),'removed_rows':len(removed),**totals};run['records']=ledger
    except (ValueError,KeyError,TypeError,OSError) as x:
        run['error']=str(x);run['escalation']={'stage':stage,'owner':CONFIG['decision_roles'][role],'decision':'Investigate and approve corrected input or rule change; no automatic override'}
        run['steps'].append({'name':'Validation gate','status':'Failed','detail':str(x)})
        run['steps'].append({'name':'Dependent skills / publication','status':'Skipped','detail':'Last accepted reporting snapshot retained'})
        for f in sorted(folder.glob('*.csv')):
            if f.name not in {v['name'] for v in run['files']}:run['files'].append({'name':f.name,'rows':None,'status':'Skipped','message':'Upstream validation failure'})
    finally:
        if tmp is not None and tmp.exists():shutil.rmtree(tmp)
    return run

def build_report(root=ROOT/'inputs',out=OUT):
    runs=[execute(x,out) for x in sorted(Path(root).iterdir()) if x.is_dir()]
    accepted=[r for r in runs if r['status']=='Published'];require(bool(accepted),'No accepted snapshot; existing report unchanged')
    report={'demo':True,'scenario':CONFIG['scenario'],'spec_version':CONFIG['spec_version'],'latest_accepted':accepted[-1]['id'],'runs':runs}
    target=Path(out)/'reporting-snapshot.json';tmp=target.with_suffix('.tmp');tmp.write_text(json.dumps(report,indent=2));tmp.replace(target)
    return report

if __name__=='__main__':
    report=build_report();print('Latest accepted:',report['latest_accepted'],'|',[(r['id'],r['status']) for r in report['runs']])

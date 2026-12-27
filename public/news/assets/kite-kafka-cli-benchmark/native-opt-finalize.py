#!/usr/bin/env python3
"""Validate data, generate summary, and describe whole executable bundles."""
import csv,json,statistics as st,hashlib,re,sys
from pathlib import Path
root=Path.cwd()
raw=root/'benchmark-native-optimize.csv'
rows=list(csv.DictReader(raw.open()))
clients=list(dict.fromkeys(r['client'] for r in rows))
assert len(rows)==3*len(clients) and len(set(r['topic'] for r in rows))==len(rows)
assert all(sum(r['client']==c for r in rows)==3 for c in clients)
assert all(r['records']==r['broker_end_offset']=='1000000' and r['stdout_bytes']=='127000000' and r['produce_exit_code']==r['consume_exit_code']=='0' and r['sha256']=='da768b892493e05b2b051b2c4c8248532592754fe9babf7f5345e6d7250518b2' for r in rows)
def sha(p):
    with p.open('rb') as f:return hashlib.file_digest(f,'sha256').hexdigest()
def clean(s):
    if isinstance(s,list):return [clean(x) for x in s]
    if isinstance(s,str):
        s=re.sub(r'/Users/[^/]+/Library/Java/JavaVirtualMachines/graalvm-ce-25\.jdk/Contents/Home', '$JAVA_HOME_CE25_0_2',s)
        return s.replace(str(root.resolve()),'$PWD')
    return s
builds={}
for path in sorted(root.glob('*build.json')):
    i=json.loads(path.read_text())
    name='kafka-buffered-native' if path.name=='native-build.json' else path.name.removesuffix('-build.json')
    i['command']=clean(i['command'])
    pathdir=root/'images'/name
    if i['exit_code']==0:
        bundle=[dict(name=p.name,bytes=p.stat().st_size,sha256=sha(p)) for p in sorted(pathdir.iterdir()) if p.is_file()]
        assert next(p['sha256'] for p in bundle if p['name']==name)==i['binary_sha256']
        i['bundle_components']=bundle
        i['total_bundle_bytes']=sum(p['bytes'] for p in bundle)
    builds[name]=i
metadata={'broker_image':'sha256:833b867a9585a141da455dc2b57431c65cbccb27f11c91f694444cca9f777e0f',
'old_jdk':'GraalVM CE 25.0.2+10.1','ce_jdk':'GraalVM CE 25.6.5.1+2.1 (OpenJDK 25.0.5.1+2)','oracle_jdk':'Oracle GraalVM 25.6.5.1+4.1 (Oracle JDK 25.0.5.1+4-LTS)','ce_download_sha256':sha(next(root.glob('graalvm-community-*-bin.tar.gz'),next(root.glob('graalvm-community-*_bin.tar.gz')))) if list(root.glob('graalvm-community-*_bin.tar.gz')) else None,'oracle_download_sha256':sha(root/'oracle.tar.gz'),'oracle_publisher_checksum_available':False,'source_sha256':sha(root/'KafkaBuffered.java'),'source_change':'Only hard-coded loopback port 19092 -> 19095','jar_sha256':sha(root/'buffered.jar'),'fixture_sha256':sha(root/'records-million.tsv'),'fixture_bytes':(root/'records-million.tsv').stat().st_size,'producer_aot_cache_bytes':(root/'produce-buffered.aot').stat().st_size,'consumer_aot_cache_bytes':(root/'consume-buffered.aot').stat().st_size,'random_seed':2026122703,'rounds':3,'builds':builds}
(root/'native-opt-builds.json').write_text(json.dumps(metadata,indent=2)+'\n')
fields=['produce_wall_ms','consume_wall_ms','consume_first_record_ms','consume_last_record_ms','produce_peak_rss_bytes','consume_peak_rss_bytes']
with (root/'benchmark-native-optimize-summary.csv').open('w',newline='') as f:
    w=csv.writer(f,lineterminator='\n')
    w.writerow(['client','trials']+[f'{n}_{op}' for n in fields for op in ['median','min','max']]+['produce_median_records_per_second','consume_median_records_per_second'])
    for client in clients:
        rs=[r for r in rows if r['client']==client]
        x=[[float(r[n]) for r in rs] for n in fields]
        row=[client,len(rs)]+[op(v) for v in x for op in [st.median,min,max]]+[1e9/st.median(x[0]),1e9/st.median(x[1])]
        w.writerow(row); print(client,*(round(st.median(v),3) for v in x),round(row[-2]),round(row[-1]))
print('Build packages:',[(k,i.get('binary_bytes'),i.get('total_bundle_bytes'),i['build_wall_seconds'],i['exit_code']) for k,i in builds.items()])

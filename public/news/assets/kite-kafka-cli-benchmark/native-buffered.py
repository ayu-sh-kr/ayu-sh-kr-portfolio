#!/usr/bin/env python3
"""Repeat the buffered Java Kafka experiment in a matched JVM AOT/native-image cohort."""
from pathlib import Path
import os, subprocess, csv, random, json, sys, time, hashlib, statistics
exec(Path('tuning-helpers.py').read_text())
assert EXPECTED_SHA == 'da768b892493e05b2b051b2c4c8248532592754fe9babf7f5345e6d7250518b2'
assert EXPECTED.stat().st_size == 127_000_000
jar=ROOT/'buffered.jar'
cp=str(jar)+':'+str(ROOT/'kafka/libs/*')
flags=['-Xms32m','-Xmx512m','-XX:+UseCompactObjectHeaders','--add-modules=jdk.internal.vm.ci,jdk.management.agent','-Xlog:disable','-Xlog:all=warning:stderr','-Xlog:aot=info:stderr']
def direct(mode,topic,opts):
    return [JAVA,*flags,*opts,'-cp',cp,'KafkaBuffered',mode,topic,'platform']
def create(topic):
    control([KAFKA_TOPICS,'--bootstrap-server',BROKER,'--create','--topic',topic,'--partitions','1','--replication-factor','1'])
def offset(topic):
    return int(control([OFFSETS,'--bootstrap-server',BROKER,'--topic',topic,'--time','-1']).rsplit(':',1)[-1])
def verify_train(cmd,mode,logname):
    with EXPECTED.open('rb') as data, (ROOT/logname).open('wb') as log:
        if mode=='produce':
            result=subprocess.run(cmd,stdin=data,stdout=subprocess.DEVNULL,stderr=log,env=ENV,check=True,timeout=120,cwd=ROOT)
        else:
            # Training must read exactly the same bytes, but is excluded from timing.
            out=ROOT/'train-out.tsv'
            with out.open('wb') as f:
                subprocess.run(cmd,stdout=f,stderr=log,env=ENV,check=True,timeout=120,cwd=ROOT)
            assert out.stat().st_size==EXPECTED.stat().st_size
            with out.open('rb') as f: assert hashlib.file_digest(f,'sha256').hexdigest()==EXPECTED_SHA
            out.unlink()
def prep():
    topic='native-training'
    # The setup creates this topic. Trace both roles without changing the client or protocol.
    metadata=ROOT/'metadata'
    for mode in ('produce','consume'):
        agent=f'-agentlib:native-image-agent=config-{"output" if mode=="produce" else "merge"}-dir={metadata}'
        verify_train(direct(mode,topic,[agent]),mode,mode+'-trace.log')
        assert offset(topic)==COUNT
        print('trace',mode,'verified',flush=True)
    topic='native-aot-training'
    create(topic)
    for mode in ('produce','consume'):
        config=ROOT/f'{mode}-buffered.config'; cache=ROOT/f'{mode}-buffered.aot'
        verify_train(direct(mode,topic,['-XX:AOTMode=record',f'-XX:AOTConfiguration={config}']),mode,mode+'-aot-record.log')
        assert offset(topic)==COUNT
        with (ROOT/f'{mode}-aot-create.log').open('wb') as log:
            subprocess.run(direct(mode,topic,['-XX:AOTMode=create',f'-XX:AOTConfiguration={config}',f'-XX:AOTCache={cache}']),stdout=subprocess.DEVNULL,stderr=log,env=ENV,check=True,timeout=120,cwd=ROOT)
        print('cache',mode,cache.stat().st_size,flush=True)
def build():
    cmd=[str(Path(JAVA).with_name('native-image')),'--no-fallback','-O3','-march=native','--gc=serial','--parallelism=4','-J-Xmx6g',f'-H:ConfigurationFileDirectories={ROOT/"metadata"}','-cp',cp,'KafkaBuffered','kafka-buffered-native']
    started=time.perf_counter_ns()
    with (ROOT/'native-build.log').open('wb') as log:
        result=subprocess.run(cmd,stdout=log,stderr=subprocess.STDOUT,env=ENV,timeout=480,cwd=ROOT)
    elapsed=(time.perf_counter_ns()-started)/1e9
    info={'command':cmd,'build_wall_seconds':elapsed,'exit_code':result.returncode}
    image=ROOT/'kafka-buffered-native'
    if image.exists():
        info['binary_bytes']=image.stat().st_size
        with image.open('rb') as f: info['binary_sha256']=hashlib.file_digest(f,'sha256').hexdigest()
    (ROOT/'native-build.json').write_text(json.dumps(info,indent=2)+'\n')
    print(info,flush=True)
    result.check_returncode()
def native(mode,topic):
    return [str(ROOT/'kafka-buffered-native'),'-Xms32m','-Xmx512m',mode,topic,'platform']
def aot(mode,topic):
    return direct(mode,topic,['-XX:AOTMode=on',f'-XX:AOTCache={ROOT/f"{mode}-buffered.aot"}'])
def check_native():
    topic='native-smoke'
    create(topic)
    verify_train(native('produce',topic),'produce','native-smoke-produce.log')
    assert offset(topic)==COUNT
    verify_train(native('consume',topic),'consume','native-smoke-consume.log')
    print('native million-record smoke passed',flush=True)
def measure():
    with (ROOT/'benchmark-native-buffered.csv').open('w',newline='') as f:
        writer=csv.writer(f)
        writer.writerow(['records','round','order','client','topic','produce_wall_ms','produce_peak_rss_bytes','produce_exit_code','broker_end_offset','consume_first_record_ms','consume_last_record_ms','consume_wall_ms','consume_peak_rss_bytes','stdout_bytes','sha256','consume_exit_code'])
        rng=random.Random(20261227)
        for round_no in range(1,6):
            order=['buffered-jvm-aot','buffered-native'];rng.shuffle(order)
            for slot,client in enumerate(order,1):
                topic=f'native-round-{round_no}-{client}'
                create(topic)
                cmd=aot if client=='buffered-jvm-aot' else native
                written=produce(cmd('produce',topic),ENV)
                end=offset(topic)
                if end!=COUNT: raise RuntimeError(f'{topic}: {end} != {COUNT}')
                read=consume(cmd('consume',topic),ENV,EXPECTED,COUNT)
                writer.writerow([COUNT,round_no,slot,client,topic,*written,end,*read]);f.flush()
                print(round_no,client,written[0],read[2],read[0],written[1],read[3],flush=True)
if __name__=='__main__':
    for action in sys.argv[1:]:
        {'prep':prep,'build':build,'smoke':check_native,'measure':measure}[action]()

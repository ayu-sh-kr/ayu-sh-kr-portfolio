from pathlib import Path
import os, subprocess, csv, random
# Load only the validated helpers and not the measured loop.
exec(Path('tuning.py').read_text().split('rng=random.Random(129)')[0])
jar=ROOT/'buffered.jar'
subprocess.run([str(Path(JAVA).with_name('jar')),'--create','--file',str(jar),'KafkaBuffered.class'],check=True)
cp=str(jar)+':'+str(ROOT/'kafka/libs/*')
flags=['-Xms32m','-Xmx512m','-XX:+UseCompactObjectHeaders','--add-modules=jdk.internal.vm.ci,jdk.management.agent','-Xlog:disable','-Xlog:all=warning:stderr','-Xlog:aot=info:stderr']
def direct(mode,topic,opts):
    return [JAVA,*flags,*opts,'-cp',cp,'KafkaBuffered',mode,topic,'platform']
def create(topic):
    control([KAFKA_TOPICS,'--bootstrap-server',BROKER,'--create','--topic',topic,'--partitions','1','--replication-factor','1'])
topic='jvm-aot-training'
create(topic)
for mode in ('produce','consume'):
    config=ROOT/f'{mode}-buffered.config'; cache=ROOT/f'{mode}-buffered.aot'
    with EXPECTED.open('rb') as data, (ROOT/f'{mode}-train.log').open('wb') as log:
        subprocess.run(direct(mode,topic,['-XX:AOTMode=record',f'-XX:AOTConfiguration={config}']),stdin=data,stdout=subprocess.DEVNULL,stderr=log,check=True,timeout=120)
    with (ROOT/f'{mode}-create.log').open('wb') as log:
        subprocess.run(direct(mode,topic,['-XX:AOTMode=create',f'-XX:AOTConfiguration={config}',f'-XX:AOTCache={cache}']),stdout=subprocess.DEVNULL,stderr=log,check=True,timeout=120)
    print(mode,'cache',cache.stat().st_size,flush=True)
with (ROOT/'benchmark-jvm-aot-buffered.csv').open('w',newline='') as f:
    writer=csv.writer(f)
    writer.writerow(['records','round','order','client','topic','produce_wall_ms','produce_peak_rss_bytes','produce_exit_code','broker_end_offset','consume_first_record_ms','consume_last_record_ms','consume_wall_ms','consume_peak_rss_bytes','stdout_bytes','sha256','consume_exit_code'])
    rng=random.Random(130)
    for round_no in range(1,4):
        order=['buffered-compact-g1','buffered-compact-g1-aot'];rng.shuffle(order)
        for slot,client in enumerate(order,1):
            topic=f'jvm-buffered-aot-{round_no}-{client}'
            create(topic)
            def opts(mode):
                return ['-XX:AOTMode=on',f'-XX:AOTCache={ROOT/f"{mode}-buffered.aot"}'] if client.endswith('-aot') else []
            written=produce(direct('produce',topic,opts('produce')),ENV)
            offset=int(control([OFFSETS,'--bootstrap-server',BROKER,'--topic',topic,'--time','-1']).rsplit(':',1)[-1])
            if offset != COUNT: raise RuntimeError(str(offset))
            read=consume(direct('consume',topic,opts('consume')),ENV,EXPECTED,COUNT)
            writer.writerow([COUNT,round_no,slot,client,topic,*written,offset,*read]);f.flush()
            print(round_no,client,written[0],read[2],flush=True)

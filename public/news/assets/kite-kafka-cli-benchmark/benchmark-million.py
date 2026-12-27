#!/usr/bin/env python3
"""Compare one-million-record production and consumption on fresh Kafka topics."""
import csv
import hashlib
import os
from pathlib import Path
import random
import re
import selectors
import subprocess
import tempfile
import time

ROOT = Path(__file__).resolve().parent
BROKER = "127.0.0.1:19092"
COUNT = 1_000_000
EXPECTED = ROOT / "records-million.tsv"
EXPECTED_SHA = hashlib.file_digest(EXPECTED.open("rb"), "sha256").hexdigest()
ENV = dict(os.environ, HOME=str(ROOT / "home"), XDG_CONFIG_HOME=str(ROOT / "home"))
for variable in ("KAFKA_OPTS","KAFKA_HEAP_OPTS","KAFKA_JVM_PERFORMANCE_OPTS","KITE_TARGET","KAFKA_PROPERTIES","JAVA_TOOL_OPTIONS","JDK_JAVA_OPTIONS","_JAVA_OPTIONS"):
    ENV.pop(variable, None)
KITE = str(ROOT / "kite")
KCAT = str(ROOT / "kcat-1.7.0/kcat")
JAVA_PRODUCER = str(ROOT / "kafka/bin/kafka-console-producer.sh")
JAVA_CONSUMER = str(ROOT / "kafka/bin/kafka-console-consumer.sh")
KAFKA_TOPICS = str(ROOT / "kafka/bin/kafka-topics.sh")
OFFSETS = str(ROOT / "kafka/bin/kafka-get-offsets.sh")
TUNED = "-Xlog:disable -Xlog:all=warning:stderr --add-modules=jdk.internal.vm.ci,jdk.management.agent -XX:AOTMode=on"

def producers(topic):
    common = ["acks=all","enable.idempotence=true","compression.type=none","batch.size=65536","linger.ms=5"]
    java = [JAVA_PRODUCER,"--bootstrap-server",BROKER,"--topic",topic,"--reader-property","parse.key=true","--reader-property","key.separator=\t"]
    for setting in common:
        java += ["--command-property",setting]
    kcat = [KCAT,"-P","-b",BROKER,"-t",topic,"-p","0","-K","\t","-q","-F","/dev/null"]
    for setting in common:
        kcat += ["-X",setting]
    kite = [KITE,"produce","-b",BROKER,"--config",str(ROOT/"kite-producer.properties"),"--require-existing","--format","tsv","--quiet",topic]
    return {"kite": (kite,ENV), "kcat": (kcat,ENV), "kafka": (java,ENV), "kafka-aot": (java,dict(ENV,KAFKA_OPTS=f"{TUNED} -XX:AOTCache={ROOT/'producer-tuned.aot'}"))}

def consumers(topic, count, unbuffered=False):
    java = [JAVA_CONSUMER,"--bootstrap-server",BROKER,"--topic",topic,"--partition","0","--offset","earliest","--max-messages",str(count),"--timeout-ms","30000","--formatter-property","print.key=true","--formatter-property","key.separator=\t","--command-property","isolation.level=read_uncommitted"]
    kcat = [KCAT,"-C","-b",BROKER,"-t",topic,"-p","0","-o","beginning","-c",str(count),"-f","%k\\t%s\\n","-q","-X","isolation.level=read_uncommitted","-F","/dev/null"]
    if unbuffered:
        kcat += ["-u"]
    kite = [KITE,"consume","-b",BROKER,"--partition","0","-o","start","-n",str(count),"--idle","30s","--format","tsv","--quiet","--read-uncommitted",topic]
    return {"kite": (kite,ENV), "kcat": (kcat,ENV), "kafka": (java,ENV), "kafka-aot": (java,dict(ENV,KAFKA_OPTS=f"{TUNED} -XX:AOTCache={ROOT/'consumer-tuned.aot'}"))}

def rss(stderr):
    found = re.search(r"(\d+)\s+maximum resident set size", stderr)
    if not found:
        raise RuntimeError("Missing RSS: "+stderr[-1000:])
    return int(found[1])

def control(cmd):
    return subprocess.run(cmd,check=True,capture_output=True,text=True,env=ENV,timeout=60).stdout.strip()

def produce(command, env):
    with EXPECTED.open("rb") as fixture:
        started = time.perf_counter_ns()
        result = subprocess.run(["/usr/bin/time","-l",*command],stdin=fixture,capture_output=True,env=env,timeout=300,cwd=ROOT)
        elapsed = (time.perf_counter_ns()-started)/1e6
    diagnostics = result.stderr.decode(errors="replace")
    if result.returncode:
        raise RuntimeError(f"Producer failed {result.returncode}: {diagnostics[-1800:]}")
    return round(elapsed,3),rss(diagnostics),result.returncode

def consume(command, env, expected_path, count):
    checksum = hashlib.sha256()
    first = None
    last = None
    records = bytes_read = 0
    started = time.perf_counter_ns()
    with tempfile.TemporaryFile() as diagnostics:
        proc = subprocess.Popen(["/usr/bin/time","-l",*command],stdout=subprocess.PIPE,stderr=diagnostics,cwd=ROOT,env=env)
        selector = selectors.DefaultSelector()
        selector.register(proc.stdout, selectors.EVENT_READ)
        try:
            while True:
                remaining=300-(time.perf_counter_ns()-started)/1e9
                if remaining<=0 or not selector.select(remaining):
                    raise TimeoutError(command)
                chunk=os.read(proc.stdout.fileno(),65536)
                if not chunk:
                    break
                now=time.perf_counter_ns()
                if first is None and b"\n" in chunk:
                    first=now
                last=now
                checksum.update(chunk)
                records+=chunk.count(b"\n")
                bytes_read+=len(chunk)
            exit_code=proc.wait(timeout=10)
            elapsed=(time.perf_counter_ns()-started)/1e6
        finally:
            selector.close()
            if proc.poll() is None:
                proc.kill()
                proc.wait()
            proc.stdout.close()
        diagnostics.seek(0)
        stderr=diagnostics.read().decode(errors="replace")
    with expected_path.open("rb") as handle:
        expect_sha=hashlib.file_digest(handle,"sha256").hexdigest()
    if exit_code or first is None or records!=count or checksum.hexdigest()!=expect_sha or bytes_read!=expected_path.stat().st_size:
        raise RuntimeError(f"Consumer mismatch: {records} records/{bytes_read} bytes/{checksum.hexdigest()}, exit {exit_code}, {stderr[-1500:]}")
    return round((first-started)/1e6,3),round((last-started)/1e6,3),round(elapsed,3),rss(stderr),bytes_read,checksum.hexdigest(),exit_code

# The AOT cache was trained on the independent 10k-record topic. Rerun short
# workloads with all four clients, using the same unbuffered kcat setting.
rng=random.Random(128)
with (ROOT/"benchmark-aot.csv").open("w",newline="") as f:
    writer=csv.writer(f)
    writer.writerow(["records","round","order","client","first_record_ms","last_record_ms","wall_ms","peak_rss_bytes","stdout_bytes","sha256","exit_code"])
    for n,topic,filename in [(100,"kitebench","records.tsv"),(10000,"kitebench-large","records-large.tsv")]:
        path=ROOT/filename
        cmds=consumers(topic,n,True)
        for _ in range(2):
            for cmd,env in cmds.values():
                consume(cmd,env,path,n)
        for round_no in range(1,11):
            order=list(cmds)
            rng.shuffle(order)
            for slot,client in enumerate(order,1):
                cmd,env=cmds[client]
                writer.writerow([n,round_no,slot,client,*consume(cmd,env,path,n)])
                f.flush()
            print(f"short AOT comparison: {n} records, round {round_no}/10",flush=True)
# Each producer writes a fresh one-partition topic, then its matching consumer
# reads it immediately. All inputs/outputs are verified against the same file.
with (ROOT/"benchmark-million.csv").open("w",newline="") as f:
    writer=csv.writer(f)
    writer.writerow(["records","round","order","client","topic","produce_wall_ms","produce_peak_rss_bytes","produce_exit_code","broker_end_offset","consume_first_record_ms","consume_last_record_ms","consume_wall_ms","consume_peak_rss_bytes","stdout_bytes","sha256","consume_exit_code"])
    for round_no in range(1,4):
        order=list(producers("unused"))
        rng.shuffle(order)
        for slot,client in enumerate(order,1):
            topic=f"kitebench-million-{round_no}-{client}"
            control([KAFKA_TOPICS,"--bootstrap-server",BROKER,"--create","--topic",topic,"--partitions","1","--replication-factor","1"])
            producer_cmd,producer_env=producers(topic)[client]
            written=produce(producer_cmd,producer_env)
            end=control([OFFSETS,"--bootstrap-server",BROKER,"--topic",topic,"--time","-1"])
            offset=int(end.rsplit(":",1)[-1])
            if offset!=COUNT:
                raise RuntimeError(f"{topic} end offset {offset} != {COUNT}")
            consumer_cmd,consumer_env=consumers(topic,COUNT)[client]
            read=consume(consumer_cmd,consumer_env,EXPECTED,COUNT)
            writer.writerow([COUNT,round_no,slot,client,topic,*written,offset,*read])
            f.flush()
            print(f"million: round {round_no}/3, {client}: produced {written[0]} ms; consumed {read[2]} ms, {EXPECTED_SHA}",flush=True)

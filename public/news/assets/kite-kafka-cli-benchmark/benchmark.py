#!/usr/bin/env python3
"""Measure native macOS Kafka consumers against pre-seeded single-partition topics."""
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
ENV = dict(os.environ, HOME=str(ROOT / "home"), XDG_CONFIG_HOME=str(ROOT / "home"))
(ROOT / "home").mkdir(exist_ok=True)
ENV.pop("KAFKA_OPTS", None)
ENV.pop("KAFKA_HEAP_OPTS", None)
ENV.pop("KAFKA_JVM_PERFORMANCE_OPTS", None)
ENV.pop("KITE_TARGET", None)
ENV.pop("KAFKA_PROPERTIES", None)

def commands(topic, count):
    return {
        "kite": [str(ROOT / "kite"), "consume", "-b", BROKER, "--partition", "0", "-o", "start", "-n", str(count), "--idle", "10s", "--format", "tsv", "--quiet", "--read-uncommitted", topic],
        "kcat": [str(ROOT / "kcat-1.7.0/kcat"), "-C", "-b", BROKER, "-t", topic, "-p", "0", "-o", "beginning", "-c", str(count), "-f", "%k\\t%s\\n", "-q", "-u", "-X", "isolation.level=read_uncommitted", "-F", "/dev/null"],
        "kafka": [str(ROOT / "kafka/bin/kafka-console-consumer.sh"), "--bootstrap-server", BROKER, "--topic", topic, "--partition", "0", "--offset", "earliest", "--max-messages", str(count), "--timeout-ms", "10000", "--formatter-property", "print.key=true", "--formatter-property", "key.separator=\t", "--command-property", "isolation.level=read_uncommitted"],
    }

def measure(cmd, expected):
    with tempfile.TemporaryFile() as diagnostics:
        started = time.perf_counter_ns()
        proc = subprocess.Popen(["/usr/bin/time", "-l", *cmd], stdout=subprocess.PIPE, stderr=diagnostics, cwd=ROOT, env=ENV)
        first = None
        chunks = []
        selector = selectors.DefaultSelector()
        selector.register(proc.stdout, selectors.EVENT_READ)
        try:
            while True:
                remaining = 30 - (time.perf_counter_ns() - started) / 1e9
                if remaining <= 0 or not selector.select(remaining):
                    raise TimeoutError(cmd)
                chunk = os.read(proc.stdout.fileno(), 65536)
                if not chunk:
                    break
                chunks.append(chunk)
                if first is None and b"\n" in chunk:
                    first = time.perf_counter_ns()
            exit_code = proc.wait(timeout=5)
            elapsed = time.perf_counter_ns() - started
        finally:
            selector.close()
            if proc.poll() is None:
                proc.kill()
                proc.wait()
            proc.stdout.close()
        diagnostics.seek(0)
        stderr = diagnostics.read().decode(errors="replace")
        rss = re.search(r"(\d+)\s+maximum resident set size", stderr)
        actual = b"".join(chunks)
        if exit_code or actual != expected or not rss or first is None:
            raise RuntimeError(f"{cmd[0]}: exit={exit_code}, records={actual.count(bytes([10]))}; stderr={stderr[:1500]}")
        return (round((first-started)/1e6, 3), round(elapsed/1e6, 3), int(rss[1]), len(actual), hashlib.sha256(actual).hexdigest(), exit_code)

rng = random.Random(27)
with (ROOT / "benchmark.csv").open("w", newline="") as target:
    writer = csv.writer(target)
    writer.writerow(["records","round","order","client","first_record_ms","wall_ms","peak_rss_bytes","stdout_bytes","sha256","exit_code"])
    for count, topic, fixture, trials in [(100,"kitebench","records.tsv",20),(10000,"kitebench-large","records-large.tsv",10)]:
        expected = (ROOT / fixture).read_bytes()
        clients = commands(topic, count)
        for _ in range(2):
            for cmd in clients.values():
                measure(cmd, expected)
        for round_no in range(1, trials+1):
            order = list(clients)
            rng.shuffle(order)
            for slot, client in enumerate(order, 1):
                result = measure(clients[client], expected)
                writer.writerow([count, round_no, slot, client, *result])
                target.flush()
            print(f"{count}: round {round_no}/{trials} verified", flush=True)

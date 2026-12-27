#!/usr/bin/env python3
"""Matched, randomized million-record Kafka producer/consumer ladder."""
from pathlib import Path
from native_buffered import *  # filename normalized solely for import
import argparse
def peers(client, mode, topic):
    return (producers(topic) if mode=='produce' else consumers(topic,COUNT))[client]
VARIANT_LIST=['console-g1','console-compact','console-compact-parallel','buffered-platform-g1','buffered-platform-compact-parallel','buffered-virtual-compact-parallel','buffered-platform-compact-g1','buffered-jvm-aot','buffered-native']
def variant(client,mode,topic):
    if client in ('kite','kcat'):
        return peers(client,mode,topic)
    if client.startswith('console-'):
        return commands(client,topic,mode)
    if client=='buffered-jvm-aot':
        return aot(mode,topic),ENV
    if client=='buffered-native':
        return native(mode,topic),ENV
    if client=='buffered-platform-compact-g1':
        return direct(mode,topic,[]),ENV
    kind, opts=VARIANTS[client]
    return [JAVA,'-Xms32m','-Xmx512m',*opts.split(),'-cp',cp,'KafkaBuffered',mode,topic,kind],ENV
def ladder(include_peers=False):
    clients=[*VARIANT_LIST,*(['kite','kcat'] if include_peers else [])]
    rng=random.Random(2026122702)
    with (ROOT/'benchmark-java-ladder.csv').open('w',newline='') as f:
        writer=csv.writer(f)
        writer.writerow(['records','round','order','client','topic','produce_wall_ms','produce_peak_rss_bytes','produce_exit_code','broker_end_offset','consume_first_record_ms','consume_last_record_ms','consume_wall_ms','consume_peak_rss_bytes','stdout_bytes','sha256','consume_exit_code'])
        for round_no in range(1,4):
            order=clients[:]; rng.shuffle(order)
            for slot,client in enumerate(order,1):
                topic=f'ladder-{round_no}-{client}'
                create(topic)
                written=produce(*variant(client,'produce',topic))
                end=offset(topic)
                if end!=COUNT: raise RuntimeError(f'{topic}: {end} != {COUNT}')
                read=consume(*variant(client,'consume',topic),EXPECTED,COUNT)
                writer.writerow([COUNT,round_no,slot,client,topic,*written,end,*read]); f.flush()
                print(round_no,client,written[0],read[2],read[0],written[1],read[3],flush=True)
if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--peers',action='store_true')
    ladder(parser.parse_args().peers)

#!/usr/bin/env python3
"""Matched controls and Native Image layout/heap tuning on the same Java client."""
from native_buffered import *
import argparse
latest=ROOT/'graalvm-community-25.6.5.1+2.1/Contents/Home/bin/native-image'
def sha(path):
    with path.open('rb') as f:return hashlib.file_digest(f,'sha256').hexdigest()
def build_variant(name,compiler,gc,extra=()):
    cmd=[str(compiler),'--no-fallback','-O3','-march=native',f'--gc={gc}','--parallelism=4','-J-Xmx6g',f'-H:ConfigurationFileDirectories={ROOT/"metadata"}',*extra,'-cp',cp,'KafkaBuffered','-o',name]
    output=ROOT/'images'/name
    output.mkdir(parents=True,exist_ok=True)
    cmd[-1]=str(output/name)
    started=time.perf_counter_ns()
    with (ROOT/f'{name}-build.log').open('wb') as log:
        result=subprocess.run(cmd,stdout=log,stderr=subprocess.STDOUT,env=ENV,timeout=480,cwd=ROOT)
    info={'command':cmd,'build_wall_seconds':(time.perf_counter_ns()-started)/1e9,'exit_code':result.returncode}
    file=output/name
    if result.returncode==0 and file.exists():
        info.update(binary_bytes=file.stat().st_size,binary_sha256=sha(file))
    (ROOT/f'{name}-build.json').write_text(json.dumps(info,indent=2)+'\n')
    print(name,info,flush=True)
    return result.returncode==0 and file.exists()
def native_cmd(name,mode,topic,heap=(),diagnostics=()):
    image=ROOT/'images'/name/name
    if not image.is_file():image=ROOT/name
    return [str(image),'-Xms32m','-Xmx512m',*heap,*diagnostics,mode,topic,'platform']
def smoke(name):
    topic='native-opt-smoke-'+name
    create(topic)
    verify_train(native_cmd(name,'produce',topic),'produce',name+'-smoke-produce.log')
    assert offset(topic)==COUNT
    verify_train(native_cmd(name,'consume',topic),'consume',name+'-smoke-consume.log')
    print(name,'smoke verified',flush=True)
def ce_builds():
    for name,extra in [('ce25i6-default',()),('ce25i6-no-optional-identity',('-H:+UnlockExperimentalVMOptions','-H:-OptionalIdentityHashCodes','-H:-UnlockExperimentalVMOptions')),('ce25i6-no-compressed-refs',('-H:+UnlockExperimentalVMOptions','-H:-UseCompressedReferences','-H:-UnlockExperimentalVMOptions'))]:
        if build_variant(name,latest,'serial',extra):smoke(name)
        else: print(name,'not usable',flush=True)
def oracle_builds():
    path=next((ROOT/'oracle-jdk').glob('*/Contents/Home/bin/native-image'))
    for name,gc in [('oracle25i6-serial','serial'),('oracle25i6-g1','G1')]:
        if build_variant(name,path,gc):smoke(name)
        else:print(name,'not usable',flush=True)
def configs():
    variants={'console-compact-parallel':'console','jvm-aot-ce25.0.2':None,'native-ce25.0.2':('kafka-buffered-native',()),'ce25i6-default':('ce25i6-default',()),'ce25i6-young128m':('ce25i6-default',('-Xmn128m',)),'ce25i6-young256m':('ce25i6-default',('-Xmn256m',))}
    for name in ['ce25i6-no-optional-identity','ce25i6-no-compressed-refs','oracle25i6-serial','oracle25i6-g1']:
        if ((ROOT/name).is_file() or (ROOT/'images'/name/name).is_file()) and (ROOT/f'{name}-smoke-consume.log').is_file():
            variants[name]=(name,())
    return variants
def invocation(config,mode,topic,diagnostics=()):
    if config=='console':
        cmd,env=commands('console-compact-parallel',topic,mode)
        if diagnostics: env=dict(env,KAFKA_OPTS=env.get('KAFKA_OPTS','')+' '+' '.join(diagnostics))
        return cmd,env
    if config is None:
        cmd=aot(mode,topic)
        cmd[cmd.index('-cp'):cmd.index('-cp')]=diagnostics
        return cmd,ENV
    return native_cmd(config[0],mode,topic,config[1],diagnostics),ENV
def measure():
    variants=configs()
    with (ROOT/'benchmark-native-optimize.csv').open('w',newline='') as f:
        writer=csv.writer(f)
        writer.writerow(['records','round','order','client','topic','produce_wall_ms','produce_peak_rss_bytes','produce_exit_code','broker_end_offset','consume_first_record_ms','consume_last_record_ms','consume_wall_ms','consume_peak_rss_bytes','stdout_bytes','sha256','consume_exit_code'])
        rng=random.Random(2026122703)
        for round_no in range(1,4):
            order=list(variants);rng.shuffle(order)
            for slot,client in enumerate(order,1):
                topic=f'opt-{round_no}-{client}';create(topic)
                config=variants[client]
                written=produce(*invocation(config,'produce',topic))
                end=offset(topic);assert end==COUNT
                read=consume(*invocation(config,'consume',topic),EXPECTED,COUNT)
                writer.writerow([COUNT,round_no,slot,client,topic,*written,end,*read]);f.flush()
                print(round_no,client,written[0],read[2],read[0],written[1],read[3],flush=True)
def diagnostic():
    for client,config in configs().items():
        topic='opt-gc-'+client;create(topic)
        for mode in ['produce','consume']:
            extra=['-Xlog:gc=info:stderr'] if config is None or config=='console' else ['-XX:+PrintGC']
            cmd,env=invocation(config,mode,topic,extra)
            mixed=client=='oracle25i6-g1'
            out=ROOT/'diagnostic-out.tsv'
            logfile=ROOT/f'{client}-gc-{mode}.log'
            with EXPECTED.open('rb') as data,logfile.open('wb') as log:
                if mode=='produce' and not mixed:
                    subprocess.run(cmd,stdin=data,stdout=subprocess.DEVNULL,stderr=log,env=env,check=True,timeout=120,cwd=ROOT)
                else:
                    with out.open('wb') as f:subprocess.run(cmd,stdin=data if mode=='produce' else subprocess.DEVNULL,stdout=f,stderr=subprocess.DEVNULL if mixed else log,env=env,check=True,timeout=120,cwd=ROOT)
            if mixed:
                h=hashlib.sha256(); count=size=0
                with out.open('rb') as file,logfile.open('wb') as gc:
                    for line in file:
                        if re.match(rb'^\[\d+\.\d+s\]\[info\]\[gc\] ',line):gc.write(line)
                        else:h.update(line);count+=1;size+=len(line)
                if mode=='consume':assert (count,size,h.hexdigest())==(COUNT,EXPECTED.stat().st_size,EXPECTED_SHA)
                else:assert count==0
                out.unlink()
            elif mode=='consume':
                assert out.stat().st_size==EXPECTED.stat().st_size and sha(out)==EXPECTED_SHA
                out.unlink()
            assert offset(topic)==COUNT
            print('diagnostic',client,mode,'verified',flush=True)
if __name__=='__main__':
    for action in sys.argv[1:]:
        {'ce':ce_builds,'oracle':oracle_builds,'measure':measure,'diagnostic':diagnostic}[action]()

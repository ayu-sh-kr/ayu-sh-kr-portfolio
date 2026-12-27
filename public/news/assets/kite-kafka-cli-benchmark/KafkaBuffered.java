import java.io.*;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.*;
import java.util.concurrent.atomic.AtomicReference;
import org.apache.kafka.clients.producer.*;
import org.apache.kafka.clients.consumer.*;
import org.apache.kafka.common.TopicPartition;
import org.apache.kafka.common.serialization.*;
public class KafkaBuffered {
  static final int N = 1_000_000;
  static final String B = "127.0.0.1:19092";
  static void produce(String topic) throws Exception {
    var p = new Properties();
    p.put("bootstrap.servers",B);
    p.put("acks","all"); p.put("enable.idempotence","true"); p.put("compression.type","none");
    p.put("batch.size","65536"); p.put("linger.ms","5"); p.put("buffer.memory","33554432");
    var error = new AtomicReference<Exception>();
    Callback cb = (m,e)->{ if (e!=null) error.compareAndSet(null,e); };
    try(var producer = new KafkaProducer<byte[],byte[]>(p,new ByteArraySerializer(),new ByteArraySerializer());
        var in = new BufferedReader(new InputStreamReader(System.in,StandardCharsets.UTF_8),65536)){
      String line; int count=0;
      while((line=in.readLine())!=null){
        int sep=line.indexOf('\t');
        if(sep<0) throw new IOException("Missing separator");
        producer.send(new ProducerRecord<>(topic,0,line.substring(0,sep).getBytes(StandardCharsets.UTF_8),line.substring(sep+1).getBytes(StandardCharsets.UTF_8)),cb);
        count++;
      }
      producer.flush();
      if(error.get()!=null) throw error.get();
      if(count!=N) throw new IOException("wrong input count");
    }
  }
  static void consume(String topic) throws Exception {
    var p = new Properties();
    p.put("bootstrap.servers",B); p.put("enable.auto.commit","false");
    p.put("isolation.level","read_uncommitted");
    p.put("max.poll.records","10000"); p.put("fetch.min.bytes","1");
    p.put("max.partition.fetch.bytes","4194304");
    p.put("fetch.max.bytes","52428800");
    try(var consumer = new KafkaConsumer<byte[],byte[]>(p,new ByteArrayDeserializer(),new ByteArrayDeserializer());
        var out = new BufferedOutputStream(System.out,65536)){
      var tp = new TopicPartition(topic,0);
      consumer.assign(List.of(tp)); consumer.seek(tp,0);
      int count=0; long until=System.nanoTime()+30_000_000_000L;
      while(count<N){
        if(System.nanoTime()>until) throw new IOException("poll timeout");
        for(var r:consumer.poll(Duration.ofMillis(500))){
          if(count>=N) throw new IOException("extra records");
          if(r.offset()!=count) throw new IOException("unexpected offset");
          out.write(r.key()); out.write('\t'); out.write(r.value()); out.write('\n');
          count++;
        }
      }
      out.flush();
    }
  }
  public static void main(String[] args) throws Exception {
    var failure = new AtomicReference<Throwable>();
    Runnable task=()->{try{if(args[0].equals("produce")) produce(args[1]); else consume(args[1]);}catch(Throwable e){failure.set(e);}};
    Thread worker = (args[2].equals("virtual") ? Thread.ofVirtual() : Thread.ofPlatform()).start(task);
    worker.join(); if(failure.get()!=null) throw new RuntimeException(failure.get());
  }
}

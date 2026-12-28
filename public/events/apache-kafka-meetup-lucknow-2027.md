# Apache Kafka Meetup Lucknow 2027 at Kaleidoscope, Gomti Nagar

Backend developers in Lucknow can get an introduction to **Apache Kafka** on **Sunday, 3 January 2027**. EtriqAI Developers and Confluent will cover how applications publish events and how several services can act on the same stream of data.

The meetup runs from **12:00 to 15:00 IST** at Kaleidoscope, Kisaan Bazar, Vibhuti Khand, Gomti Nagar, Lucknow 226010. Admission is free. [Request a place on Luma](https://luma.com/9497iqly) and wait for the hosts to approve your registration before heading to the venue.

## Who reads an event after it arrives?

Consider an online shop that publishes an event when a customer places an order. The warehouse needs to pack it, and the sales dashboard needs to count it. What happens if the dashboard goes offline for an hour?

With [separate Kafka consumer groups](https://kafka.apache.org/41/design/design/), each service tracks its own position in the stream. The warehouse can keep processing orders. When the dashboard comes back, it can resume from its last saved position, provided Kafka still holds those records.

That example illustrates the event-driven architecture on the programme. The organisers also plan to discuss industry uses of Kafka and leave time to meet other developers. As of 28 December 2026, they have yet to publish individual talk times or a speaker list.

## A question for the meetup

How quickly should a consumer catch up after an outage? The [Kafka CLI benchmark comparing Kite, kcat and Java](/news/kite-kafka-cli-benchmark/) measures both the wait for the first record and the time to read a million. For a dashboard an hour behind, the key question is whether it can process old orders faster than new ones arrive.

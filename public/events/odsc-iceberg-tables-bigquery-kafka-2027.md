# ODSC AI shows how to build real-time Iceberg tables in BigQuery with Kafka

How soon after a payment reaches Kafka can a risk analyst see it in BigQuery? In **Build Real-Time Iceberg Tables in BigQuery**, ODSC AI will follow a fictional payments processor from the first event to a question about a customer’s exposure.

[Watch free on StreamYard](https://streamyard.com/watch/YhU9hsJMcRuQ) on **Wednesday, 27 January 2027, from 18:00 to 19:00 GMT**. The first 15 minutes cover where overnight batch updates leave gaps. Join at **18:15** for the live build or **18:45** for questions.

## From a payment to a risk score

The [Kafka meetup in Lucknow](/events/apache-kafka-meetup-lucknow-2027/) introduces how several services can read the same stream. Here, the next step is to turn that stream into a table an analyst can query.

Payment events arrive in Apache Kafka on Confluent Cloud alongside changes that Debezium captures from PostgreSQL. Apache Flink processes the streams to update risk scores and customer exposure. Confluent Tableflow makes the results available to BigQuery as Apache Iceberg tables.

The [ODSC AI programme](https://www.meetup.com/odsc-hyderabad-data-science/events/317789511/) sets a **five-minute freshness target** for those tables. The demo ends with Gemini Data Agents answering questions about risk. If a payment has just arrived, the answer depends on whether the latest table snapshot includes it.

## A question for the speakers

ODSC AI is hosting with support from Confluent, Google Cloud and IBM. As of 30 December, the programme names **Kasun Indrasiri Gamage**, senior product manager at Confluent. Google Cloud’s speaker is still to be announced.

When does the five-minute clock start? Ask whether it includes the time between a change in PostgreSQL and its arrival in Kafka.

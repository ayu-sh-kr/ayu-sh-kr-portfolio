# ODSC AI shows how Kafka streams become Iceberg tables in BigQuery

How soon can a risk analyst see the effect of a new payment in BigQuery? In **Build Real-Time Iceberg Tables in BigQuery**, ODSC AI will show how a payments processor can update its tables throughout the day instead of waiting for an overnight batch.

[Watch the free webinar on StreamYard](https://streamyard.com/watch/YhU9hsJMcRuQ) on **Wednesday, 27 January 2027**, from **18:00 to 19:00 GMT**. Join at **18:15** for the live demo or **18:45** for the Q&A.

Confluent senior product manager **Kasun Indrasiri Gamage** is one of the speakers. Google Cloud, IBM and Confluent are supporting the webinar.

## From a payment to an Iceberg table

In the demo, a fictional payments company publishes events to [Apache Kafka](/events/apache-kafka-meetup-lucknow-2027/) on Confluent Cloud. Debezium captures changes in PostgreSQL and sends them to Kafka as a second stream.

Apache Flink processes both streams to update risk scores and track the company’s exposure to each customer. Confluent Tableflow publishes the results as **Apache Iceberg tables** that analysts can query in BigQuery.

The presenters will then use Gemini Data Agents to ask about risk in plain language.

## How fresh is the data in BigQuery?

The [ODSC AI programme](https://www.meetup.com/odsc-hyderabad-data-science/events/317789511/) sets a **five-minute freshness target** for the tables. Flink can recalculate a risk score before the dashboard shows it. The score becomes visible to the analyst when BigQuery reads an [Iceberg snapshot](/news/cloudflare-basin-sql-iceberg-metadata-cache/) that includes the update.

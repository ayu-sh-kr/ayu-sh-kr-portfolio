# Apache Pinot 2026 Year in Review: APAC Meetup

At Blinkit, engineers ran the same query against three copies of a table after a restart. Two showed no duplicate keys. The third showed **493**. Akshay Upadhyay traced the difference to a missing snapshot during Apache Pinot’s APAC year in review.

The online meetup brought together teams using **Apache Pinot**, a database designed to answer analytical queries as new data arrives. Their talks ranged from tracking readership in a newsroom to investigating a drop in orders during a sale.

## Watch the APAC recording

StarTree’s Apache Pinot Bengaluru group [scheduled the meetup](https://www.meetup.com/apache-pinot-bengaluru-by-startree/events/317400077/) for **Thursday, 10 December, from 15:00 to 16:30 India time**. The [two-hour APAC replay](https://www.youtube.com/watch?v=zyuX6UOejmA) includes the audience discussion. The [Apache Pinot recap](https://pinot.apache.org/blog/2026/12/11/Year-in-Review-2026/) links to individual talks in both the APAC and US recordings.

## Talks in the APAC replay

| Team | Speaker and topic |
| --- | --- |
| Amar Ujala | Dhanesh Dhakrey on live readership reports |
| Zenarate | Yashwant Keswani on coaching dashboards |
| Meesho | Sundaresan A Udayasankar on investigating sale-day orders |
| Blinkit | Akshay Upadhyay on conflicting query results |
| MiQ | Bikash Singh on calculating campaign metrics on demand |

## What editors and analysts could see

**Amar Ujala** editors used to wait 15 to 20 hours for some reports. Dhakrey said they now see which stories are drawing readers within minutes. The publisher also uses that activity to adjust the order of stories in its feed.

At **Meesho**, a summary could show a fall in orders. Finding where shoppers dropped out sometimes required a breakdown the team hadn’t prepared. Keeping the original events in Pinot let analysts ask that follow-up question using the reporting tool they already knew.

## Why Blinkit’s replicas disagreed

The affected copy had missed a snapshot but saved a cutoff time that told Pinot it could skip older data during recovery. After the restart, Pinot skipped records it needed to rebuild the table’s state. Blinkit contributed a fix that holds the cutoff back so the missing data can be recovered.

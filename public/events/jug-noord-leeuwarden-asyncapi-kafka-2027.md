# JUG Noord in Leeuwarden pairs on-premises AI with AsyncAPI for Kafka

The Dutch National Police has been testing what coding agents can do when the models run inside its own data centre. **Miel van Welzen** will share the pilot’s results at JUG Noord in Leeuwarden on **Tuesday, 12 January 2027**. After a break for food and drinks, Michel Schudel will build a pair of Spring Boot services that exchange messages over Kafka.

Both talks are in English. Doors open at **16:30 CET** at ING’s new office, Hazel, Reviusstraat 2, 8913 HT Leeuwarden. The first talk starts at **17:00** and the evening ends at **20:00**.

[Sign up with JUG Noord](https://www.meetup.com/en-au/jug-noord/events/317745863/) before you go. Registration is required for entry. If your Meetup name differs from the name on your ID, send your full name to Johan, one of the organisers.

## What it costs to run coding agents in-house

For developers working with sensitive code, choosing a model is only part of the decision. How well does it handle a coding task, and how much does it cost to keep it available to a team?

Van Welzen, an engineer at JPoint, will share performance measurements and running costs from the police pilot. He’ll also explain how the team deployed open-weight models on its existing Kubernetes infrastructure and used LiteLLM, OpenCode and OpenSpec for development.

## One AsyncAPI contract for two Spring Boot services

If a producer changes the shape of a Kafka message, the consumer and its documentation can fall behind. **Michel Schudel** of Craftsmen will start with the description of the message itself.

AsyncAPI lets teams describe channels, messages and the operations that send or receive them in a machine-readable file. Schudel will generate the producer, consumer, Java message classes and documentation from that file, then send a message from one service to the other.

The following evening, [Amsterdam JUG at Picnic](/events/amsterdam-jug-picnic-java-robotics-2027/) looks at how Java services handle delayed updates from warehouse robots.

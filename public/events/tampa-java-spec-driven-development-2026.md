# Spec Driven Development with Java & AI

An AI coding assistant can implement a Java feature from a ticket, but the ticket rarely says how to prove the feature works. At the Tampa Java User Group, the starting point is a Cucumber scenario: a description of what the user should see that the team can also run as a test. The meetup follows one feature from that scenario through the Java implementation and the checks that keep it in line with the application’s architecture.

## Thursday evening in Tampa

| Tampa (EST), Thu 10 Dec | India (IST), Fri 11 Dec | Programme |
| --- | --- | --- |
| 17:30–18:00 | 04:00–04:30 | Food and networking |
| 18:00–19:20 | 04:30–05:50 | Introductions and the Java walkthrough |
| 19:30 | 06:00 | Meetup ends |

## What the walkthrough covers

**Start with behaviour.** A Cucumber scenario describes the starting conditions, the action a user takes and the result they should get. The meetup uses those steps to guide implementation in IntelliJ. It also covers keeping architecture and domain notes alongside the work so the next change has more context than the original ticket alone.

**Check the feature at more than one level.** Cucumber follows the scenario from the user’s point of view. JUnit checks Java code in smaller pieces, REST Assured checks what the HTTP endpoint returns, and ArchUnit tests rules such as which packages may depend on each other. The programme also includes property-based testing, which checks that a rule still holds across a range of inputs instead of relying on a single example.

The talk is a useful pick for Java teams deciding what evidence to ask for before merging agent-written code. Watch for which checks would catch a correct-looking response implemented in the wrong layer. That’s where the acceptance scenario and the architecture test answer different questions.

Ammar Y. and Christopher S. are listed as hosts. The meetup is at the Entrepreneur Collaborative Center, 2101 E Palm Ave, Tampa. Use the [Tampa Java User Group’s agenda and RSVP](https://www.meetup.com/tampa-jug/events/317461969/) for the in-person session.

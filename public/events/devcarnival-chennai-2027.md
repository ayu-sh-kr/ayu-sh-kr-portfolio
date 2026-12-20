# DevCarnival 2027 in Chennai: Java warmup or container internals?

Java services and container images take different paths to a running application. At **DevCarnival in Chennai on 8–9 January 2027**, developers can follow either path, but not both: the two Friday talks begin at **10:00** in different halls at Ramakrishna Mission Vivekananda College (Autonomous).

## Friday: choose a room before 10:00

| Chennai time, 8 January | Room | What the speakers will show |
| --- | --- | --- |
| 10:00–10:40 | Subramania Bharathi Hall | Azul’s Tarun Lalwani on reusing a JVM profile with ReadyNow |
| 10:00–10:40 | Sarada Hall | Adobe’s Nishant Kumar Thakur and Aishwarya Mathuria on running one container image on three runtimes |

Pick [Lalwani’s session](https://devcarnival.com/session/eliminating-java-warmup-delays-fast-startup-and-peak-performance-with-azul-readynow/) if your service accepts requests before the JVM has finished warming up. ReadyNow can carry profiling information from one run into the next. That’s a different approach from the [Leyden cache and GraalVM native build compared here](/blog/java-native-builds-graalvm-vs-leyden/).

In the [container demonstration](https://devcarnival.com/session/whats-inside-a-container-image-run-it-on-three-runtimes-and-find-out/), the speakers keep the image fixed and switch what runs it: Docker Engine under Lima, containerd using nerdctl, then Apple’s container tool. They unpack the image to show which files make that portability possible.

## Saturday: when a retry writes twice

At **15:30–16:10 on 9 January** in Subramania Bharathi Hall, Srinithi Loganathan follows an agent’s request through to the database. A write can succeed even if the caller times out; repeat it and the application may record it twice. Her [transaction walkthrough](https://devcarnival.com/session/the-agent-said-it-succeeded-database-says-otherwise/) tests the stored result independently of the agent’s reply.

The [conference programme](https://devcarnival.com/schedule/) groups sessions by hall. Select Friday or Saturday before choosing a room; both days use the same venue.

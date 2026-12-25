# AI & Cloud London January 2027: GitOps promotion with Kargo and Argo CD

AI & Cloud London, formerly Cloud Native London, returns on **Wednesday, 13 January 2027**, with a talk from Akuity on release promotion. The focus is a problem platform teams encounter as more developers share the same infrastructure: how to move a tested release into production without every team inventing its own process.

The meetup runs from 18:00 to 20:30 GMT at Just Eat London, Fleet Place House, 2 Fleet Place, London EC4M 7RF. [In-person registration](https://www.meetup.com/cloud-native-london/events/316885247/) closes at 10:00 GMT that morning. The organiser also announces YouTube and LinkedIn streaming, including a [YouTube livestream link](https://www.youtube.com/watch?v=lPfnGmHze9E).

## What Kargo adds to GitOps

Graziano Casto, developer advocate at Akuity and CNCF ambassador, will speak at 20:00 GMT about **promotion across many teams** using Kargo and Argo CD.

Argo CD reconciles deployed applications with the desired configuration in Git. Choosing when a new artifact should become the desired version for the next environment is a separate decision.

In [Kargo’s documented workflow](https://docs.akuity.io/tutorials/kargo-quickstart/), a pipeline can model development, staging and production as stages. A team can promote a version between those stages while checking the earlier stage and applying its own verification requirements. Argo CD then reconciles the resulting desired state. For example, a platform team could allow one application to move automatically after staging checks while requiring an approval for another.

Casto’s session looks at how those rules can be established centrally while leaving individual teams responsible for their releases.

## Sessions and livestream

<div class="event-table" role="region" aria-label="AI and Cloud London January schedule in GMT" tabindex="0">

| London time | Programme |
| :--- | :--- |
| 18:00 | Food and networking |
| 18:30 | Welcome |
| 18:45 | Cloudsmith session |
| 19:15 | SUSE session |
| 19:45 | Break |
| 20:00 | Graziano Casto, Akuity — managing promotion across teams |
| 20:30 | Closing |

</div>

Cloudsmith and SUSE are listed in the programme, but their speakers and topics remain unconfirmed as of 25 December 2026. If you are joining remotely mainly for GitOps, the 20:00 session is the one to catch.

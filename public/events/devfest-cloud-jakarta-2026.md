# DevFest Cloud Jakarta 2026

One of the teams speaking at DevFest Cloud Jakarta caught a Terraform plan that would have replaced the images on 30 live Cloud Run services with a placeholder. The customer owned the Google Cloud project, but the team’s platform was generating and applying the configuration. On Saturday, Muhammad Indrawan walks through that near miss and what it taught the team about deploying into someone else’s cloud.

## Saturday at fX Sudirman

| Jakarta (WIB), Sat 12 Dec | India (IST) | Selected sessions |
| --- | --- | --- |
| 08:30 | 07:00 | Registration |
| 09:40 | 08:10 | Danang Juffry’s keynote |
| 10:05 | 08:35 | Muhammad Ghifary on running visual AI models with TorchTPU |
| 11:10 | 09:40 | Panel on engineering with agents |
| 14:05 | 12:35 | Imre Nagi on running agents in isolated Kubernetes sandboxes |
| 16:20 | 14:50 | Muhammad Indrawan on Terraform in customer GCP projects |
| 17:15 | 15:45 | Main-stage closing |

## Three sessions worth planning around

**Visual models on TPUs.** Muhammad Ghifary opens the technical programme with TorchTPU. This is the morning talk to pick if you already work with PyTorch and want to see how a visual generative model runs on Google’s accelerators.

**Isolation for agents.** Imre Nagi takes up what happens after an application starts executing code on behalf of an agent. The session looks at Agent Substrate on Kubernetes and how it keeps those workloads separated. It’s a useful pairing with the morning panel, which brings together speakers from Bukalapak, GoTo Financial and agent security research.

**Terraform for a cloud you don’t own.** Indrawan’s session follows the near miss with two other cases: a recovery after live Pub/Sub schemas were deleted and two apply runs that arrived almost together. The cases give teams a concrete way to review their own deployment pipeline. Start with how generated configuration takes over existing resources, then check what protects those resources when the configuration changes.

The main stage is one of four listed programme tracks at fX Sudirman. Use the other agenda tabs to compare workshops and auditorium sessions before choosing a ticket. [GDG Cloud Jakarta’s full agenda and tickets](https://gdg.community.dev/events/details/google-gdg-cloud-jakarta-presents-devfest-cloud-jakarta-2026/)

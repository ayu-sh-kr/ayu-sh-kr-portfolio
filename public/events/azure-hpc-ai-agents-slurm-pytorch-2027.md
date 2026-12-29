# Azure HPC Meets AI Agents shows how to delegate Slurm jobs

How much of a training run can an AI agent manage? On **Thursday, 14 January 2027**, Microsoft Reactor’s **Deploy, Train, Delegate – Azure HPC Meets AI Agents** follows a PyTorch workload from cluster setup to the point where an agent can submit a job on a researcher’s behalf.

The English-language episode of *The New Breakpoint* streams from **01:00 to 02:00 UTC**. [Register with Microsoft Reactor](https://developer.microsoft.com/en-us/reactor/events/27979/) using an email address or a Microsoft account. Microsoft’s Michelle Sandford hosts Dr Victor Olet, a supercomputing applications specialist at the Pawsey Supercomputing Research Centre.

## What changes on a second node?

Sandford and Olet will provision a high-performance computing cluster from code using Azure CycleCloud and Slurm, the scheduler that allocates resources to jobs. They’ll then compare training on one node with a distributed PyTorch run.

One detail to look for in the performance figures is how much work each node can do independently. In [PyTorch’s distributed data parallel approach](https://docs.pytorch.org/docs/stable/generated/torch.nn.parallel.DistributedDataParallel.html), for example, workers process different batches of data but have to exchange gradients to keep their copies of the model in step. That communication takes time.

## What the agent can do after approval

The final demonstration gives an agent permission to prepare, submit and monitor Slurm jobs from a request in plain language. It also covers human approval and the audit log that records the agent’s actions.

[Slurm can return a job ID](https://slurm.schedmd.com/sbatch.html) while the job is still waiting for machines. An agent reporting back to the researcher needs to tell them whether the scheduler accepted the request, whether training has started and, eventually, whether it finished.

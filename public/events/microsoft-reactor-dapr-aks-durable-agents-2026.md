# Microsoft Reactor: Durable AI Agents with Dapr on AKS

An AI agent can spend several minutes gathering information and generating a response, only to lose that work when its process stops. Restarting the process brings the agent back online. How does it pick up where it left off?

On **Wednesday, 16 December**, Diagrid co-founders **Mark Fussell** and **Yaron Schneider** will demonstrate how to preserve an agent’s progress in a Microsoft Reactor livestream.

## How the agent remembers its progress

The demo uses **Microsoft Agent Framework** to build the workflow and **Dapr** to save a record of each step. That record, called a checkpoint, lets the workflow recover its state after a restart.

For an agent that has already received a model response, recovering the saved result can avoid another call to the model. That saves both the time spent waiting for a reply and the cost of generating it again.

## Running the workflow on Kubernetes

The presenters will also show how agents exchange messages. One agent publishes a message to a topic, and other agents that subscribe to that topic receive it. The sender can pass work along without having to know which instance of another agent is running.

Fussell and Schneider will then deploy the workflow to **Azure Kubernetes Service (AKS)**.

## Watch the livestream

The English-language session runs from **19:00 to 20:00 UTC**. [Register with Microsoft Reactor](https://developer.microsoft.com/en-us/reactor/events/27766/) using a Microsoft account or an email address.

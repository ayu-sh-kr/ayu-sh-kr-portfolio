# Qeep trains neural networks in Go and saves their weights

A handwritten-digit classifier learns from thousands of labeled images before it can read a new one. With **Qeep 0.7.0**, a Go training job can save what the classifier learned to a `.qeep` file and hand it to the program that makes predictions.

Qeep is an open-source deep learning framework with CPU and CUDA backends. Its MNIST example runs on the CPU and follows the whole handoff, from training a network to checking a fresh copy loaded from disk.

## How Qeep learns from an image batch

The example uses Qeep’s `stream` API to wire together fully connected layers, with batch normalization and dropout between them. The final layer produces a score for each of the ten digits. Softmax turns those scores into probabilities, and cross-entropy loss measures how far the predictions are from the labels.

Qeep records the operations that produced the loss. During **backpropagation**, it traces those operations backwards to calculate gradients, which show how each weight affects the error. The Adam optimizer uses those gradients to update the weights before the next batch. The example makes five passes through the training data, using batches of 64 and checking validation accuracy after each pass.

The handoff starts after the last pass. The trained values go into an archive, ready for a fresh copy of the same network.

![Isometric diagram of Qeep’s MNIST workflow. Labeled images enter the Go training loop, which saves a .qeep weight archive. A fresh copy of the same Go network loads the archive and makes predictions.](/news/assets/qeep-go-deep-learning/training-and-inference.svg)

## From a weight archive to predictions

The training function calls `SaveWeights` to write `mnist_model.qeep`. The inference function calls the same `prepareModel` function to rebuild the layer graph, then `LoadWeights` to fill in its parameters. Finally, `Eval` checks the reloaded network against the held-out test images.

A separate Go program can follow the same pattern. It builds the network, loads the archive at startup and calls `Predict` when an image arrives. The Go code defines how the layers connect, and the archive supplies their trained values.

## What the maintainer’s examples report

Qeep maintainer Sahand Safizadeh records the best scores alongside the example code. The settings below are the defaults in v0.7.1. Each epoch is one pass through the training data.

| Workload | Default training setup | Score in the example |
| --- | --- | --- |
| MNIST digit recognition | CPU · 5 epochs · batch of 64 | 98% accuracy |
| Breast cancer classification | CPU · 200 epochs · batch of 32 | 99% accuracy |
| Iris classification | CPU · 50 epochs · batch of 16 | 100% accuracy |
| Boston housing price prediction | CPU · 500 epochs · batch of 32 | 6.98 mean squared error |
| CIFAR-10 image classification | CUDA · 10 epochs · batch of 128 | 50% expected accuracy |

In his launch post, Safizadeh also reports writing **3,700 test scenarios** that run on CPU and CUDA. He estimates that testing took more than 75% of his time on the project.

When the digit classifier is retrained, the prediction program can load the new archive the next time it starts. The same Go model definition connects the network you evaluated to the one that reads the next image.

## Sources

- [Qeep v0.7.0 release notes](https://github.com/sahandsafizadeh/qeep/releases/tag/v0.7.0)
- [Qeep’s training, weight loading and prediction implementation](https://github.com/sahandsafizadeh/qeep/blob/v0.7.1/model/model.go)
- [MNIST](https://github.com/sahandsafizadeh/qeep/blob/v0.7.1/examples/04-mnist/main.go), [breast cancer](https://github.com/sahandsafizadeh/qeep/blob/v0.7.1/examples/02-breast-cancer/main.go), [Iris](https://github.com/sahandsafizadeh/qeep/blob/v0.7.1/examples/03-iris/main.go), [Boston housing](https://github.com/sahandsafizadeh/qeep/blob/v0.7.1/examples/01-boston-housing/main.go) and [CIFAR-10](https://github.com/sahandsafizadeh/qeep/blob/v0.7.1/examples/05-cifar-10/main.go) examples
- [Sahand Safizadeh’s Qeep launch post](https://news.ycombinator.com/item?id=50854032)

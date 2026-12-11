# Qeep trains neural networks in Go and saves the learned weights

If you train a handwritten-digit classifier in Go, what do you need to carry from the training job into the program that makes predictions? Qeep’s [December 10 release](https://github.com/sahandsafizadeh/qeep/releases/tag/v0.7.0) makes the split concrete: write the network in Go, train it, then save the learned weights to a file that another Go program can load. Version [0.7.1](https://github.com/sahandsafizadeh/qeep/releases/tag/v0.7.1) followed with documentation changes, and the maintainer [showed the project on Hacker News](https://news.ycombinator.com/item?id=50854032).

Qeep is an MIT-licensed deep-learning framework with multidimensional arrays called **tensors**, automatic differentiation, and a CUDA backend. Its digit-recognition example runs on the CPU by default, so you can read through the complete workflow without setting up a GPU.

## What happens during one training batch

The [MNIST example](https://github.com/sahandsafizadeh/qeep/blob/v0.7.1/examples/04-mnist/main.go) connects an input to fully connected layers, with normalization and dropout along the way. The last layer produces ten scores, one for each digit. Softmax turns those scores into a probability distribution. The example trains in batches of 64 and evaluates the reconstructed model on a separate test set.

In Qeep’s [training implementation](https://github.com/sahandsafizadeh/qeep/blob/v0.7.1/model/model.go), one batch goes through three steps. The model computes predictions, the loss function measures the error against the known digits, and backpropagation calculates how changes to the weights would affect that error. That last calculation is what **automatic differentiation** handles. The optimizer uses the resulting gradients to update the weights before the next batch.

## What you carry into a second program

The example calls `SaveWeights` after training and writes `mnist_model.qeep`. Its evaluation function then builds the same network again, calls `LoadWeights`, and checks accuracy on the held-out images. That second construction matters: the archive provides the values the model learned, while the Go code still defines how its layers connect.

> Keep the model definition and the weights together when handing off a Qeep model.

The versioned code documents that loading assumes the same network structure and that a failed load may leave the model partially updated. A service that reloads weights can build and validate a fresh instance before swapping it in, leaving the previous model available if the new load fails.

The CPU example is the useful first check: can the same Go model definition train, save, and load without carrying the training loop into your prediction path? If that works for your model, you can decide whether the CUDA path is worth testing on your own workload. The [CUDA setup](https://github.com/sahandsafizadeh/qeep/blob/v0.7.1/README.md#running-on-gpu) requires a compatible GPU, the CUDA Toolkit, and cgo.

## Sources

- [Qeep v0.7.0 release notes](https://github.com/sahandsafizadeh/qeep/releases/tag/v0.7.0)
- [Qeep v0.7.1 documentation and source](https://github.com/sahandsafizadeh/qeep/tree/v0.7.1)
- [The maintainer’s Show HN post](https://news.ycombinator.com/item?id=50854032)

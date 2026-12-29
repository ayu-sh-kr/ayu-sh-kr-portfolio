# NeuroLens 0.2.0 lets you patch individual attention heads in PyTorch

[NeuroLens 0.2.0](https://github.com/akshitsrivastava04/NeuroLens/releases/tag/v0.2.0) gives researchers a way to test how much a single **attention head** or neuron influences a language model’s next prediction. The open-source PyTorch library lets them inspect and change the values a model computes as it processes a prompt.

A transformer layer runs several attention heads in parallel. Each head weighs information from earlier tokens, and the layer combines their outputs. [Earlier versions of NeuroLens](https://github.com/akshitsrivastava04/NeuroLens/blob/v0.1.1/README.md#quickstart) exposed that combined result. Version 0.2.0 lets researchers change one head’s output while leaving the others untouched.

An attention map shows which tokens a head focused on. How much did that focus matter to the final prediction? With [**activation patching**](https://github.com/akshitsrivastava04/NeuroLens/blob/v0.2.0/examples/ioi.ipynb), researchers can substitute the same head’s output from a different prompt and measure how the scores for the likely next tokens change.

## How NeuroLens works without PyTorch hooks

A PyTorch forward hook runs a callback when a module produces its output. NeuroLens uses `torch.export` to capture the model’s operations, then [rewrites the graph](https://github.com/akshitsrivastava04/NeuroLens/blob/v0.2.0/src/neurolens/core/runtime.py) to return the selected values alongside the predictions.

The graph takes replacement values as inputs. Researchers using `torch.compile` can try different values at the same location without recompiling the model each time.

## Which models does the release support?

NeuroLens 0.2.0 adds **GPT-2, Gemma 2, text-only Gemma 3, dense Qwen3 and Mistral** alongside Qwen2.5 and Llama. On Mistral, the attention viewer can show incorrect patterns when a prompt exceeds the model’s sliding window.

For Qwen and Llama users, the project recommends rerunning **edge attribution patching** experiments from versions 0.1.0 and 0.1.1. A [bug fixed in this release](https://github.com/akshitsrivastava04/NeuroLens/pull/32) let changes intended for attention or feed-forward layers spill into the path that bypasses them, skewing the scores.

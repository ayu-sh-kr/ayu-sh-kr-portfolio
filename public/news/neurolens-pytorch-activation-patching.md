# NeuroLens 0.2.0 lets you patch individual attention heads in PyTorch

[NeuroLens 0.2.0](https://github.com/akshitsrivastava04/NeuroLens/releases/tag/v0.2.0) lets researchers read and replace the output of a single **attention head** or neuron in supported Hugging Face language models. They can now test how much that one change affects which word the model predicts next.

The project’s [Qwen2.5-0.5B-Instruct notebook](https://github.com/akshitsrivastava04/NeuroLens/blob/v0.2.0/examples/ioi.ipynb) asks the model to finish a sentence.

> When Mary and John went to the store, John gave a drink to …

Qwen favours **Mary** over John. Yet the head that contributes most to Mary’s lead pays the most attention to the second occurrence of **John**.

## What happens if you swap one head’s output?

The notebook changes the ending to “Mary gave a drink to” and saves the output of head 9 in layer 20. It then runs the original sentence again, substituting the saved output for that head alone.

This technique is called **activation patching**. Mary still leads, but the gap between the two names’ raw prediction scores, or logits, falls from **5.76 to 2.63**.

Why did a head focused on John favour Mary? It pushed John’s score down. Across five variations of the sentence, the same head lowered the repeated name’s score relative to three names absent from the prompt.

## How NeuroLens works without PyTorch hooks

A PyTorch forward hook runs a callback when a module produces its output. NeuroLens uses `torch.export` to capture the model’s operations, then [rewrites the graph](https://github.com/akshitsrivastava04/NeuroLens/blob/v0.2.0/src/neurolens/core/runtime.py) to return selected activations alongside the predictions.

The graph accepts replacement values as inputs. With `torch.compile`, researchers can try different values at the same location without recompiling the model each time.

The release also [fixes a scoring error](https://github.com/akshitsrivastava04/NeuroLens/pull/32) in **edge attribution patching**. In 0.1.0 and 0.1.1, edits meant for attention or feed-forward layers could also affect the path that bypasses them. The project recommends rerunning those experiments on Qwen and Llama.

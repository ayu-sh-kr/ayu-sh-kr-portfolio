# Alibaba releases Qwen4-35B-A3B with open weights and a million-token context

Alibaba’s Qwen 4 can read an appliance manual alongside a photo of the control panel. You can ask which setting the manual recommends and have the model point you to the relevant passage. With the December 4 release of **Qwen4-35B-A3B**, you can try that on your own hardware. Alibaba published the weights on Hugging Face and ModelScope under the Apache 2.0 license.

When Alibaba introduced **Qwen4-Max** on November 16, readers could use the flagship through its apps and API. Alibaba also promised smaller models that developers could download. This is the first of those releases. [Alibaba’s November announcement](https://data.alibabagroup.com/ecms-files/1532295521/cecc5998-4c9c-4267-9e18-dafbfe2aa10f/%5BPress%20Release%5D%20Alibaba%20Unveils%20Qwen4-Max.pdf)

## How Qwen 4 reads a long document

The model accepts text, images and video, and answers in text. Its **one-million-token context window** is the space it has to work with in a single request. For the appliance question, that leaves room to send the full manual even if you have no idea which chapter describes the setting.

Reading that much material gets expensive if the model has to revisit every earlier word at every step. Qwen uses a repeating pattern. Three layers keep a compact running record as they read. A fourth can reach back across the input and select individual passages for a closer look. That gives the model a way to recover a detail from an early page when the question comes much later. [Hugging Face’s architecture walkthrough](https://huggingface.co/blog/qwen4)

The results vary with the reading task. In Qwen’s launch comparison, the new model scored **52.9** on VideoIndex, up from **51.9** for Qwen3.8-27B. On Chartography, which tests chart reading, the two tied at **27.8**. [Qwen’s benchmark chart and results](https://i10x.ai/news/qwen4-35b-a3b-open-model-benchmarks-price-hardware)

## What fits on a local machine?

The **35B** in the name describes the main network. Qwen divides part of that network into groups called experts and selects a few for each token. Hugging Face puts the active count at about **3.8 billion parameters per token**. The download also includes a separate table with about 20.5 billion parameters for short token sequences.

For anyone who followed [Qwen3.8-27B and its community builds](/news/qwen-inkling-2-hugging-face-open-weight-models/), there’s a practical number to look for before downloading. The llama.cpp team lists its **4-bit model file at 32.9 GB**. The runtime can read the lookup table from disk as needed. Working memory also depends on how much material you include, and image input needs a separate vision file. [GGUF files and runtime notes](https://huggingface.co/ggml-org/Qwen4-35B-A3B-GGUF)

You can also try the manual and a photo through QwenCloud. At launch, Alibaba lists **$0.06 per million uncached input tokens** and **$0.36 per million output tokens**. At those rates, a request with 50,000 input tokens and 1,000 billed output tokens costs about a third of a US cent. That makes it inexpensive to check whether Qwen can find the right page before setting aside disk space for a local copy. [QwenCloud model and API pricing](https://www.qwencloud.com/models/qwen4-35b-a3b)

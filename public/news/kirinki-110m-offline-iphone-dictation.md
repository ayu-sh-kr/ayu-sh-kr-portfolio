# Kirinki-110M cleans up iPhone dictation without an LLM

On December 19, Feanor Labs [released Kirinki-110M](https://huggingface.co/FeanorLabs/Kirinki-110M/tree/main), the English speech recognition model it built for Auri Keyboard. Paired with a small editing model, it lets people dictate on an iPhone and correct themselves mid-sentence without sending audio to a server.

In one of the lab’s test recordings, a speaker says “build four point two wait, no, four point three.” The transcript keeps **build 4.3**.

## How Kirinki decides what to keep

Like [Phonon-2](/news/phonon-2-small-local-speech-recognition/), Kirinki-110M builds on NVIDIA’s Parakeet family of speech models. The speech recognizer captures both version numbers.

A second model, **Kirinki-Edit-14M**, marks words to keep or delete in a single pass. It drops the first version number along with “wait, no.” Formatting rules turn the remaining number into digits. The keyboard can do all of this without asking a large language model to rewrite the sentence.

The editor can also adjust punctuation and capitalization, but it can’t write new words. When the recognizer heard “spare key” as “Spirake” in another recording, the mistake survived the edit.

## What takes 1.3 milliseconds

On an iPhone 15 Pro, Feanor Labs measured a median of **45 ms for transcription**, 1.29 ms for editing and 0.74 ms for formatting. The lab used clips lasting 17 to 32 seconds. At the measured throughput of 506.5 seconds of audio per second, an hour of audio would take about 7.1 seconds to transcribe.

The team also ran Kirinki offline on a 2019 iPhone 11 Pro. Using the CPU alone, the older phone took a median of 288.5 ms to transcribe a clip and 8.14 ms to edit it.

To keep the Core ML download to **74 MB**, Feanor Labs stored the recognizer’s weights at either four or six bits each. In a separate test on an Apple Silicon Mac, Feanor Labs measured a peak memory footprint of 27.3 MB for the process. Including the weights on the Neural Engine brought total memory use to 121.4 MB.

## Where Kirinki beat Whisper

Feanor Labs compared its Mac results with published Whisper large-v3 scores on the same seven English test sets in [Open ASR](https://github.com/huggingface/open_asr_leaderboard) v1.13.2. Kirinki recorded a lower **word error rate** on three of the seven. The two earnings call datasets show why the choice of test matters.

<div class="benchmark-table">

| Test set | Kirinki | Whisper |
| :--- | :--- | :--- |
| SPGISpeech | 2.61% | 2.71% |
| Earnings22 | 10.13% | 7.99% |
| AMI meetings | 12.97% | 13.63% |
| VoxPopuli | 3.89% | 4.53% |
| LibriSpeech clean | 2.54% | 1.56% |
| LibriSpeech other | 5.41% | 3.52% |
| GigaSpeech | 9.49% | 8.35% |
| **Seven-set mean** | **6.72%** | **6.04%** |

</div>

Kirinki edged out Whisper on SPGISpeech by 0.10 percentage points. On Earnings22, Whisper led by 2.14 points and had the lower average across all seven sets.

The [launch announcement](https://x.com/max_grev/status/2134084930712093089) also reports **55–65% fewer errors** than Whisper tiny.en. That comparison covers the two LibriSpeech tests and SPGISpeech, the three sets that stayed the same between benchmark versions.

## What the editor adds

Open ASR strips out “um” and “uh” before scoring. To see how often Kirinki left them in, Feanor Labs also scored 250 clips from DisfluencySpeech against edited transcripts, counting stray fillers as errors. Turning on the editor brought the word error rate down from **12.86% to 10.08%**.

In [Auri Keyboard 4.2.5](https://apps.apple.com/us/app/auri-ai-keyboard-assistant/id6444628302), a [long press on the microphone](https://www.auri.ai/guides/faster-iphone-replies-voice-draft-polish/) lets you choose what lands in the message. Raw keeps both build numbers. Clean keeps the correction.

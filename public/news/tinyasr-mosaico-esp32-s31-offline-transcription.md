# TinyASR-Mosaico brings offline speech recognition to an ESP32-S31

An independent [TinyASR-Mosaico prototype](https://github.com/Brisk4t/TinyASR-Mosaico/blob/f69ac60a813726676184841868c6199abef7c6cc/README.md), documented on 31 December, runs a version of Telegram's speech recogniser on Espressif's ESP-Mosaico development board. Its creator reduced the English model to 23.6 MB and brought the time to transcribe a 6.9-second recording down from 23.3 seconds to 7.35 seconds.

Unlike a laptop running a local model such as [Phonon-2](/news/phonon-2-small-local-speech-recognition/), the ESP32-S31 has two 320 MHz RISC-V cores and very little memory on the processor itself. Speech recognition has to fit alongside the screen, audio buffers and storage driver.

## Squeezing the model into memory

The port uses a C inference engine and a mixed-precision version of [Telegram's TinyASR model](https://huggingface.co/TelegramMessenger/TinyASR). It discards non-English vocabulary entries and stores selected encoder weights at two bits, leaving other parts at four or eight bits.

The board in the developer's test has 32 MB of PSRAM, the external working memory used to hold most of the model. Espressif's [ESP-Mosaico specification](https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32s31/esp-mosaico/user_guide.html) lists a 16 MB retail configuration. The reported model therefore won't fit unchanged on that standard board.

## Approaching real-time transcription

These are the developer's timings on the same 6.9-second audio clip.

| Optimisation stage | Processing time |
| --- | ---: |
| Initial working implementation | 23.30 s |
| Both cores plus changes to arithmetic and data access | 15.10 s |
| Unrolled loops | 12.00 s |
| Final generated vector kernels and packing changes | 7.35 s |

The final run is about **3.17× as fast** as the initial one, or 1.06 seconds of processing per second of audio. The implementation buffers audio in a 30-second ring and processes shorter segments so text can appear during recording. The creator identifies memory bandwidth and the remaining RAM as important constraints; the timing is close to, but not faster than, real time.

The source and build instructions are available under Apache 2.0. The experiment shows how far quantisation and hardware-specific inference can bring a speech model down in size. The next challenge is sustaining transcription on a long recording and fitting it onto hardware with less PSRAM.

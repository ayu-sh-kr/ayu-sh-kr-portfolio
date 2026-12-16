# Caramel-2 turns written dialogue into human-sounding speech on a Mac

When Naklecha shared a preview of Caramel-2, one listener asked which voice was the AI. Cloudy says it generated every voice in the launch video. On December 15, the team released the code and weights behind it. **Caramel-2 is a text-to-speech model**. Someone writes both sides of the exchange, and the model supplies the voices, down to a hesitation or a breath between words.

## What makes the voices sound conversational?

One pair of clips on [Cloudy’s demo page](https://cloudy.so/caramel) uses the same five words twice. In a happy tone, “I can’t believe you remembered” takes 1.8 seconds. In a serious tone, it takes 3 seconds. The words stay the same, but the extra beat changes how the listener might take the remark.

The 1.1-billion-parameter model runs locally on Apple Silicon and has two English voices. A writer can type a repeated word or mark where a speaker should pause. The pause also shapes how the speaker resumes. Cloudy says the model can add a breath or laugh on its own. By default, the software generates four takes and picks one using cues that include voice consistency and pace. Cloudy also handpicked the clips on the launch page.

The earlier model had a different job. November’s **Caramel-1** learned from speech recordings and could exchange audio with another copy of itself, though its creator said the dialogue often made little sense. Caramel-2 gives the writer control over what each speaker says.

## What have people actually tried?

The December 13 preview drew both praise and jokes. Zhizheng Wu said the clip sounded human. Krish Sharma wondered whether it could say “yeah no worries” while sounding worried. Seungheon Oh asked whether it could listen while speaking. Those replies were reactions to a recording, before the weights came out.

After release, GitHub contributor **sdz-1997** proposed a Windows port and reported running the same weights on an **RTX 5070 Ti**. They generated five lines across both voices and four tones. Whisper, a speech recognition model, transcribed every word correctly. The contributor’s test shows that the released weights produced intelligible speech on a second platform. Whisper checked the words. It took no account of how believable the voices sounded.

Cloudy’s own results explain why that distinction matters. Across 90 passages per voice, the team measured a **3.6% word error rate**. On strings of numbers and letters it reached **10.2%**. The team describes Caramel as state of the art based on its own listening and says it has yet to compare it side by side with other models. For a reader curious about the human-sounding claim, the paired recordings offer the clearest place to start. Listen to what happens to the same sentence when the speaker has another second to say it.

## Sources

- [Cloudy’s launch, audio samples and evaluation](https://cloudy.so/caramel)
- [Caramel-2 inference code and benchmark details](https://github.com/naklecha/caramel-2)
- [Caramel-2 model weights](https://huggingface.co/naklecha/caramel-2)
- [Caramel-1 model card](https://huggingface.co/naklecha/caramel-1)
- [Naklecha’s December 13 preview and listener replies](https://x.com/naklecha/status/2131937574793212255)
- [Contributor’s Windows port and five-line transcription test](https://github.com/naklecha/caramel-2/pull/1)

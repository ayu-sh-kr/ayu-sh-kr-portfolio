# Caramel-2 adds an unscripted laugh to a scripted phone call

Thirty-seven seconds into Cloudy’s demo, a son laughs as he tells his mother he never got to break the news himself. The script has him say “I didn’t” twice. The laugh came from **Caramel-2**, the text-to-speech model Cloudy released on December 15. It plays both parts in the call and runs offline on a Mac with Apple Silicon.

Even the mother cutting across her son has a story. Cloudy generated their lines separately, then started her announcement about the twins roughly a third of a second before he finished speaking. The timing was an edit. How the son sounded as he stumbled over his words was up to the model. [Watch Cloudy’s phone-call demo](https://cloudy.so/caramel).

## Two English voices and six ways to read a line

Cloudy’s earlier experiment, **Caramel-1**, learned entirely from recorded speech. Two copies could take turns talking, though the exchanges often wandered into nonsense. With Caramel-2, a writer supplies the dialogue, chooses one of two English voices and can steer the delivery with a tone or a pause.

Cloudy gives one voice the line **“I can’t believe you remembered.”** In the happy take, the words come out in 1.8 seconds. The serious reading stretches the same sentence to three.

<figure>
  <figcaption>Happy · 1.8 seconds</figcaption>
  <audio controls preload="none" aria-label="Happy reading of I can’t believe you remembered" src="https://cloudy.so/caramel/remembered-happy.mp3" style="max-width: 100%"></audio>
</figure>

<figure>
  <figcaption>Serious · 3 seconds</figcaption>
  <audio controls preload="none" aria-label="Serious reading of I can’t believe you remembered" src="https://cloudy.so/caramel/remembered-serious.mp3" style="max-width: 100%"></audio>
</figure>

By default, the software generates four takes of each line and picks one. Cloudy selected both recordings for its [Caramel-2 audio demo](https://cloudy.so/caramel#tone).

## From the preview to a Windows test

When Naklecha shared the preview on December 13, one listener asked which voice was AI. Another, Krish Sharma, wanted to hear it say “yeah no worries” when there were clearly several worries. Once Cloudy published the weights, developers could give it lines of their own.

On Windows 11, GitHub contributor **sdz-1997** ran a proposed port on an RTX 5070 Ti. They tried five lines across both voices and four tones, and reported that Whisper transcribed every word correctly. Cloudy’s longer test, covering 90 passages per voice, put the overall word error rate at 3.6%. Strings of letters and numbers proved harder at 10.2%.

Sharma’s joke gets at something a transcription score misses. A voice can get every word of “yeah no worries” right. Whether anyone believes the reassurance depends on how it says them.

## Sources

- [Cloudy’s launch, audio samples and evaluation](https://cloudy.so/caramel)
- [Caramel-2 inference code and benchmark details](https://github.com/naklecha/caramel-2)
- [Caramel-2 model weights](https://huggingface.co/naklecha/caramel-2)
- [Caramel-1 model card](https://huggingface.co/naklecha/caramel-1)
- [Naklecha’s December 13 preview and listener replies](https://x.com/naklecha/status/2131937574793212255)
- [Contributor’s Windows port and five-line transcription test](https://github.com/naklecha/caramel-2/pull/1)

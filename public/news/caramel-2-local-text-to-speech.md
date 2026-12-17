# Caramel-2 adds an unscripted laugh to a scripted phone call

Thirty-seven seconds into a phone call, a son tries to tell his mother he never got to share the news himself. He starts again halfway through the sentence and laughs. Cloudy wrote “I didn’t” into the script twice. The laugh was Caramel-2’s own addition.

## How Caramel-2 reads dialogue

Cloudy released **Caramel-2** on December 15. It’s a text-to-speech model that runs offline on Apple Silicon. A writer supplies the lines, picks one of two English voices and chooses how each line should sound. Its predecessor, Caramel-1, learned from recordings of people talking. Two copies could carry on an exchange, though even its creator found much of the dialogue hard to follow.

Cloudy gave one voice the same five words twice. The happy take lasts less than two seconds. With the tone set to serious, the speaker takes a full three.

<figure class="voice-samples">
  <figcaption>“I can’t believe you remembered.”</figcaption>
  <div class="voice-sample">
    <a class="voice-sample-control" href="https://cloudy.so/caramel/remembered-happy.mp3" aria-label="Play the happy reading"><span class="voice-sample-icon" aria-hidden="true"></span><span class="voice-sample-name">Happy</span><span class="voice-sample-wave" style="--waveform: url('/news/assets/caramel-2-local-text-to-speech/happy.svg')" aria-hidden="true"></span><span class="voice-sample-duration">1.8 s</span></a>
    <audio preload="none" src="https://cloudy.so/caramel/remembered-happy.mp3"></audio>
  </div>
  <div class="voice-sample">
    <a class="voice-sample-control" href="https://cloudy.so/caramel/remembered-serious.mp3" aria-label="Play the serious reading"><span class="voice-sample-icon" aria-hidden="true"></span><span class="voice-sample-name">Serious</span><span class="voice-sample-wave" style="--waveform: url('/news/assets/caramel-2-local-text-to-speech/serious.svg')" aria-hidden="true"></span><span class="voice-sample-duration">3.0 s</span></a>
    <audio preload="none" src="https://cloudy.so/caramel/remembered-serious.mp3"></audio>
  </div>
</figure>

The recordings are [Cloudy’s selections from its audio demo](https://cloudy.so/caramel#tone). By default, the software generates four takes of a line and picks one. A writer can also repeat a word or mark a pause in the script. The voice can add a breath or a laugh as it speaks.

## What listeners heard and one developer tested

When Naklecha posted the preview, one listener asked which voice was AI. Another, Krish Sharma, wondered whether it could say “yeah no worries” while sounding worried. After the release, developers began reporting what they heard on their own machines.

GitHub contributor **sdz-1997** ran the model on Windows 11 with an RTX 5070 Ti. They tried five lines across both voices and four tones and reported that Whisper, a speech recognizer, transcribed every word correctly. In Cloudy’s own test of 90 passages per voice, the overall word error rate was 3.6%. On strings of letters and numbers, it rose to 10.2%.

Those tests measure how faithfully Caramel reads a script. The [family phone call](https://cloudy.so/caramel) shows how much happens around the words. Cloudy generated the mother’s and son’s lines separately and brought her voice in a third of a second early to interrupt him. An editor decided when she would cut in. The small laugh as he tried to finish his sentence came from the model.

## Sources

- [Cloudy’s launch, audio samples and evaluation](https://cloudy.so/caramel)
- [Caramel-2 inference code and benchmark details](https://github.com/naklecha/caramel-2)
- [Caramel-2 model weights](https://huggingface.co/naklecha/caramel-2)
- [Caramel-1 model card](https://huggingface.co/naklecha/caramel-1)
- [Naklecha’s December 13 preview and listener replies](https://x.com/naklecha/status/2131937574793212255)
- [Contributor’s Windows port and five-line transcription test](https://github.com/naklecha/caramel-2/pull/1)

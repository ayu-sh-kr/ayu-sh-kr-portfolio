# Caramel-2 brings offline text-to-speech to Apple Silicon

Thirty-seven seconds into a phone call, a son tries to tell his mother he never got to share the news himself. He starts again halfway through the sentence and laughs. Cloudy wrote “I didn’t” into the script twice. The laugh was Caramel-2’s own addition.

## How Caramel-2 voices scripted dialogue on a Mac

Cloudy released **Caramel-2** on December 15. It’s a text-to-speech model that runs offline on Apple Silicon. A writer supplies the lines, picks one of two English voices and chooses how each line should sound. Its predecessor, Caramel-1, learned from recordings of people talking. Two copies could carry on an exchange, though even its creator found much of the dialogue hard to follow.

Listen for how long the speaker holds the last word in each sample. If you’re fitting a line into a fixed gap in a video, changing the tone alone can put the next speaker’s cue out of time.

Cloudy gave one voice the same five words twice. The happy take lasts less than two seconds. With the tone set to serious, the speaker takes a full three.

<figure class="voice-samples">
  <figcaption>
    <span class="voice-sample-transcript">“I can’t believe you remembered.”</span>
    <span class="voice-sample-caption-actions">
      <a class="voice-sample-credit" href="https://cloudy.so/caramel#tone">Cloudy’s demo <span aria-hidden="true">↗</span></a>
      <button class="voice-sample-compare" type="button" hidden>Play both</button>
    </span>
  </figcaption>
  <div class="voice-sample">
    <a class="voice-sample-control" href="https://cloudy.so/caramel/remembered-happy.mp3" aria-label="Play the happy reading"><span class="voice-sample-icon" aria-hidden="true"></span>
      <span class="voice-sample-label"><span class="voice-sample-name">Happy</span><span class="voice-sample-duration">1.8 s</span></span>
      <span class="voice-sample-track" aria-hidden="true"><span class="voice-sample-take" style="width: 55%">
      <svg class="voice-sample-wave" viewBox="0 0 144 32" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false">
        <path d="M2 13.8v4.4"/><path d="M6 13.8v4.4"/><path d="M10 14.7v2.6"/><path d="M14 12.8v6.4"/>
        <path d="M18 13.3v5.4"/><path d="M22 8.3v15.4"/><path d="M26 14.2v3.6"/><path d="M30 12.8v6.4"/>
        <path d="M34 2.8v26.4"/><path d="M38 14.2v3.6"/><path d="M42 15.5v1.0"/><path d="M46 10.4v11.2"/>
        <path d="M50 7.0v18.0"/><path d="M54 4.9v22.2"/><path d="M58 2.8v26.4"/><path d="M62 2.1v27.8"/>
        <path d="M66 2.1v27.8"/><path d="M70 6.8v18.4"/><path d="M74 3.3v25.4"/><path d="M78 4.9v22.2"/>
        <path d="M82 5.5v21.0"/><path d="M86 11.5v9.0"/><path d="M90 10.4v11.2"/><path d="M94 10.3v11.4"/>
        <path d="M98 11.8v8.4"/><path d="M102 15.5v1.0"/><path d="M106 13.3v5.4"/><path d="M110 14.9v2.2"/>
        <path d="M114 3.1v25.8"/><path d="M118 11.8v8.4"/><path d="M122 13.9v4.2"/><path d="M126 15.5v1.0"/>
        <path d="M130 15.5v1.0"/><path d="M134 15.5v1.0"/><path d="M138 15.5v1.0"/><path d="M142 15.5v1.0"/>
      </svg>
      </span></span>
    </a>
    <audio preload="none" src="https://cloudy.so/caramel/remembered-happy.mp3"></audio>
  </div>
  <div class="voice-sample">
    <a class="voice-sample-control" href="https://cloudy.so/caramel/remembered-serious.mp3" aria-label="Play the serious reading"><span class="voice-sample-icon" aria-hidden="true"></span>
      <span class="voice-sample-label"><span class="voice-sample-name">Serious</span><span class="voice-sample-duration">3.0 s</span></span>
      <span class="voice-sample-track" aria-hidden="true"><span class="voice-sample-take" style="width: 95%">
      <svg class="voice-sample-wave" viewBox="0 0 144 32" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false">
        <path d="M2 10.0v12.0"/><path d="M6 10.8v10.4"/><path d="M10 11.5v9.0"/><path d="M14 13.9v4.2"/>
        <path d="M18 15.5v1.0"/><path d="M22 15.5v1.0"/><path d="M26 15.5v1.0"/><path d="M30 15.5v1.0"/>
        <path d="M34 15.5v1.0"/><path d="M38 15.5v1.0"/><path d="M42 15.5v1.0"/><path d="M46 15.5v1.0"/>
        <path d="M50 15.5v1.0"/><path d="M54 4.4v23.2"/><path d="M58 11.7v8.6"/><path d="M62 14.7v2.6"/>
        <path d="M66 5.4v21.2"/><path d="M70 10.5v11.0"/><path d="M74 9.4v13.2"/><path d="M78 4.2v23.6"/>
        <path d="M82 4.5v23.0"/><path d="M86 14.6v2.8"/><path d="M90 3.3v25.4"/><path d="M94 11.8v8.4"/>
        <path d="M98 4.4v23.2"/><path d="M102 3.3v25.4"/><path d="M106 2.3v27.4"/><path d="M110 2.4v27.2"/>
        <path d="M114 3.0v26.0"/><path d="M118 4.2v23.6"/><path d="M122 4.5v23.0"/><path d="M126 12.1v7.8"/>
        <path d="M130 15.5v1.0"/><path d="M134 15.5v1.0"/><path d="M138 15.5v1.0"/><path d="M142 15.5v1.0"/>
      </svg>
      </span></span>
    </a>
    <audio preload="none" src="https://cloudy.so/caramel/remembered-serious.mp3"></audio>
  </div>
  <div class="voice-sample-ruler" aria-hidden="true"><span>0 s</span><span>1 s</span><span>2 s</span><span>3 s</span></div>
</figure>

Cloudy chose both recordings for the demo. By default, the software generates four takes of a line and picks one. A writer can also repeat a word or mark a pause in the script. The voice can add a breath or a laugh as it speaks.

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

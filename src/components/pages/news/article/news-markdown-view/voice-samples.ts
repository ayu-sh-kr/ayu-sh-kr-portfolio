/**
 * Upgrades the audio links in a rendered Dispatch figure to inline play/pause
 * buttons. The links also work in the static page and after a media failure.
 */
export function enhanceVoiceSamples(root: ParentNode): IntersectionObserver | undefined {
  const groups = root.querySelectorAll<HTMLElement>(".voice-samples");
  if (!groups.length) return;

  const observer = typeof IntersectionObserver === "undefined" ? undefined : new IntersectionObserver(entries => {
    for (const entry of entries) {
      const inView = entry.intersectionRatio >= 0.15;
      if (inView) {
        for (const button of entry.target.querySelectorAll("[data-interacted]:not([data-playing])")) {
          button.removeAttribute("data-interacted");
        }
      }
      entry.target.toggleAttribute("data-in-view", inView);
    }
  }, {threshold: 0.15});

  for (const group of groups) {
    enablePairedPlayback(group);
    if (observer) observer.observe(group);
    else group.setAttribute("data-in-view", "");
    for (const link of group.querySelectorAll<HTMLAnchorElement>("a.voice-sample-control")) {
      const audio = link.parentElement?.querySelector("audio");
      if (!audio) continue;

      const button = document.createElement("button");
      button.type = "button";
      button.className = link.className;
      button.append(...Array.from(link.childNodes, node => node.cloneNode(true)));
      const tone = link.querySelector(".voice-sample-name")?.textContent ?? "voice";

      const bars = button.querySelectorAll<SVGPathElement>(".voice-sample-wave path");
      bars.forEach((bar, index) => bar.style.setProperty("--bar-index", String(index)));

      let frame = 0;
      let playedBars = -1;
      const reflectProgress = () => {
        const fraction = !audio.ended && audio.duration > 0 ? Math.min(1, audio.currentTime / audio.duration) : 0;
        button.toggleAttribute("data-positioned", fraction > 0);
        button.style.setProperty("--playhead", `${fraction * 100}%`);
        const count = Math.ceil(fraction * bars.length);
        if (count !== playedBars) {
          bars.forEach((bar, index) => bar.toggleAttribute("data-played", index < count));
          playedBars = count;
        }
      };
      const advancePlayhead = () => {
        reflectProgress();
        if (!audio.paused && !audio.ended && button.isConnected) frame = requestAnimationFrame(advancePlayhead);
      };

      const reflectPlayback = () => {
        cancelAnimationFrame(frame);
        const playing = !audio.paused && !audio.ended;
        button.setAttribute("aria-label", `${playing ? "Pause" : "Play"} the ${tone.toLowerCase()} reading`);
        button.toggleAttribute("data-playing", playing);
        if (playing) button.setAttribute("data-interacted", "");
        if (playing) advancePlayhead();
      };
      const restoreLink = () => {
        if (!button.isConnected) return;
        const hadFocus = document.activeElement === button;
        button.replaceWith(link);
        if (hadFocus) link.focus();
      };

      button.addEventListener("click", () => {
        if (!audio.paused) {
          audio.pause();
          return;
        }
        for (const other of group.querySelectorAll("audio")) {
          if (other !== audio && !other.paused) other.pause();
        }
        void audio.play().catch((error: DOMException) => {
          if (error.name !== "AbortError" && button.isConnected) restoreLink();
        });
      });
      for (const event of ["play", "pause", "ended"]) audio.addEventListener(event, reflectPlayback);
      audio.addEventListener("timeupdate", reflectProgress);
      audio.addEventListener("ended", reflectProgress);
      audio.addEventListener("error", restoreLink, {once: true});
      reflectPlayback();
      link.replaceWith(button);
    }
  }
  return observer;
}

/** Plays the samples once in reading order. Choosing a row returns control to that row. */
function enablePairedPlayback(group: HTMLElement): void {
  const compare = group.querySelector<HTMLButtonElement>(".voice-sample-compare[hidden]:not([data-ready])");
  const clips = Array.from(group.querySelectorAll<HTMLAudioElement>("audio"));
  if (!compare || clips.length < 2) return;

  let current: HTMLAudioElement | undefined;
  const finish = () => {
    current = undefined;
    compare.removeAttribute("data-active");
    compare.textContent = "Play both";
  };

  const start = (audio: HTMLAudioElement) => {
    current = audio;
    audio.currentTime = 0;
    void audio.play().catch(() => {
      if (current === audio && audio.paused) finish();
    });
  };

  clips.forEach((clip, index) => {
    clip.addEventListener("ended", () => {
      if (current !== clip) return;
      const next = clips[index + 1];
      if (next && group.isConnected) start(next);
      else finish();
    });
    clip.addEventListener("error", () => {
      finish();
      compare.hidden = true;
    });
    clip.addEventListener("pause", () => {
      if (current === clip && clip.paused && !clip.ended) finish();
    });
  });

  group.addEventListener("click", event => {
    if (current && event.target instanceof Element && event.target.closest(".voice-sample-control")) finish();
  }, true);

  compare.addEventListener("click", () => {
    if (current) {
      current.pause();
      finish();
      return;
    }
    for (const clip of clips) clip.pause();
    compare.setAttribute("data-active", "");
    compare.textContent = "Stop";
    start(clips[0]);
  });

  compare.setAttribute("data-ready", "");
  compare.hidden = false;
}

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

      const reflectPlayback = () => {
        const playing = !audio.paused && !audio.ended;
        button.setAttribute("aria-label", `${playing ? "Pause" : "Play"} the ${tone.toLowerCase()} reading`);
        button.toggleAttribute("data-playing", playing);
        if (playing) button.setAttribute("data-interacted", "");
      };
      const reflectProgress = () => {
        const fraction = !audio.ended && audio.duration > 0 ? audio.currentTime / audio.duration : 0;
        const count = Math.ceil(Math.min(1, fraction) * bars.length);
        bars.forEach((bar, index) => bar.toggleAttribute("data-played", index < count));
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

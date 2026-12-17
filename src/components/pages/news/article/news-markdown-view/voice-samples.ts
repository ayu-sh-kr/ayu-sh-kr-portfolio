/**
 * Upgrades the audio links in a rendered Dispatch figure to inline play/pause
 * buttons. The links also work in the static page and after a media failure.
 */
export function enhanceVoiceSamples(root: ParentNode): void {
  for (const group of root.querySelectorAll<HTMLElement>(".voice-samples")) {
    for (const link of group.querySelectorAll<HTMLAnchorElement>("a.voice-sample-control")) {
      const audio = link.parentElement?.querySelector("audio");
      if (!audio) continue;

      const button = document.createElement("button");
      button.type = "button";
      button.className = link.className;
      button.append(...Array.from(link.childNodes, node => node.cloneNode(true)));
      const tone = link.querySelector(".voice-sample-name")?.textContent ?? "voice";

      const reflectPlayback = () => {
        const playing = !audio.paused && !audio.ended;
        button.setAttribute("aria-label", `${playing ? "Pause" : "Play"} the ${tone.toLowerCase()} reading`);
        button.toggleAttribute("data-playing", playing);
      };
      const reflectProgress = () => {
        const fraction = !audio.ended && audio.duration > 0 ? audio.currentTime / audio.duration : 0;
        button.style.setProperty("--voice-progress", `${Math.min(1, fraction) * 100}%`);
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
}

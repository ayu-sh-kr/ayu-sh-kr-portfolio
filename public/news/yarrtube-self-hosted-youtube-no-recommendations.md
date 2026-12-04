# Yarrtube replaces YouTube recommendations with a feed you choose

Follow a few YouTube channels for recipes or tutorials and their uploads can be hard to spot among everything else the home feed suggests. [Yarrtube](https://github.com/sergigp/yarrtube), an open-source project by Sergi González, gives those channels a place of their own. You choose the channels or playlists, and a service you run at home brings their videos into one library.

## The library starts with the channels you follow

YouTube’s recommendations can introduce you to creators you wouldn’t have searched for. Yarrtube serves a different purpose: its library grows from **the channels and public playlists you add**. A household can use it to keep a collection of tutorials together or set up a smaller feed for children.

## Your server keeps the library in sync

Yarrtube is written in **Rust** and is designed to run as a Docker service on a NAS, though it can also run on a laptop. It uses YouTube's API to check tracked channels and playlists, then calls `yt-dlp` to fetch video files and thumbnails. Its web app presents the local collection on desktop and mobile, and integrations can organise it in Plex, Kodi, or Jellyfin.

Setup takes Docker, a YouTube Data API v3 key, and space for the downloaded videos. The service checks sources on a schedule, so a new upload appears after the next sync and download.

On November 28, Yarrtube [added favorites](https://github.com/sergigp/yarrtube/commit/17e7eb2). If you keep the ten latest uploads from a cooking channel, you can star the bread recipe you return to and keep it when the next batch of videos arrives. Plex watch-state sync lets you pick up playback there after starting in the web player.

You can group several channels into a category. An optional AI filter can narrow the videos in that category to a topic you describe, drawing from the sources you already added.

## A smaller feed means more control and more upkeep

A local library is useful when you know whose work you want to keep watching. You trade some of YouTube’s discovery for disk space, a server to maintain and the occasional update when YouTube changes. In return, the bread recipe is still waiting in the same place the next time you want it.

Sources: [Yarrtube project and setup](https://github.com/sergigp/yarrtube), [architecture and channel sync](https://github.com/sergigp/yarrtube/blob/main/doc/ARCHITECTURE.md), [installation guide](https://github.com/sergigp/yarrtube/blob/main/doc/INSTALLATION.md).

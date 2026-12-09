# Gelato 0.6 installs Scoop packages in parallel

Setting up a Windows dev machine usually means installing the same handful of tools before you can get to work. **Gelato 0.6** can install up to four independent apps at once using Scoop’s package definitions. If you use Scoop for per-user installs, Gelato can work with your existing setup without reinstalling your apps. The [0.6 release notes](https://github.com/usegelato/gelato/releases/tag/v0.6.0) cover what changed.

## From a Scoop package to a terminal command

Gelato is a Windows package manager written in Rust. It reads Scoop’s **buckets**, repositories of package definitions, but runs the install itself. It can reuse Scoop’s folder, buckets and configuration, or start with its own setup on a machine without Scoop.

If you’re trying Gelato alongside Scoop, start in a clean Windows VM or use a separate install folder. On a shared setup, [Gelato’s update or cleanup](https://github.com/usegelato/gelato/blob/v0.6.0/docs/DESIGN.md#L44-L45) replaces Scoop’s `current` link with a regular folder and removes older version folders.

Take ripgrep, one of the five apps in Gelato’s benchmark. Its [Scoop manifest](https://github.com/ScoopInstaller/Main/blob/master/bucket/ripgrep.json) lists the ZIP and expected hash for each Windows architecture. Gelato selects the right ZIP, checks it against that hash and unpacks it into a staging folder. Once the files are ready, it moves them into the app’s `current` directory and creates a **shim**, a small launcher on PATH that makes `rg` work from the terminal.

## What can run side by side

Ripgrep can unpack while another independent app is doing the same. Gelato waits when an app depends on another package or an unpacking helper. It also runs Windows installers one at a time and takes turns when changing shared state such as PATH or the launcher for a command.

For packages that ship a Windows Installer file rather than a ZIP, the [0.6 implementation](https://github.com/usegelato/gelato/pull/14/files) can unpack supported MSI files directly in Rust and fall back to Windows Installer when needed. It also decodes 7z archive blocks in parallel. So the batch can finish sooner both because independent apps overlap and because some archives take less time to unpack.

## Gelato vs. Scoop: five-app install benchmark

The [maintainer’s comparison](https://github.com/usegelato/gelato/pull/14) timed a batch of Git, Node.js LTS, Python, ripgrep and 7-Zip on a four-thread runner. Each row pairs Gelato with the Scoop time reported for that run.

| Install comparison | Gelato | Scoop |
| --- | ---: | ---: |
| Gelato 0.6 | 11.4 s | 31.7 s |
| Earlier Gelato 0.5 comparison | 24.1 s | 26.0 s |

If you regularly set up per-user developer tools, try the same batch on a clean Windows VM once Gelato is installed: `gelato --verbose install git nodejs-lts python ripgrep 7zip` breaks down where time is spent. Compare it with Scoop from an equivalent snapshot, using the same package versions and download-cache conditions. Check that `rg --version` and the other commands work in a new terminal. If your setup relies on machine-wide installs or `app@version`, stay with Scoop for those workflows; Gelato doesn’t support them yet.

## Sources

- [Gelato usage and Scoop migration](https://github.com/usegelato/gelato#coming-from-scoop)
- [Gelato 0.6 design notes](https://github.com/usegelato/gelato/blob/v0.6.0/docs/DESIGN.md)

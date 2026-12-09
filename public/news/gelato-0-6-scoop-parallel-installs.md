# Gelato 0.6 runs Scoop installs in parallel

Setting up a Windows dev machine usually means installing the same handful of tools before you can get to work. **Gelato 0.6** can install up to four independent apps at once, using the same package definitions as Scoop. If you already use Scoop for per-user installs, you can try Gelato against that setup without reinstalling your apps. The [0.6 release notes](https://github.com/usegelato/gelato/releases/tag/v0.6.0) link to the implementation and the project’s measurements.

## What carries over from Scoop

Gelato is a Windows package manager written in Rust. It reads Scoop’s **buckets**, repositories of package definitions. Each definition, or manifest, tells Gelato where to download the app, how to check the file it receives and what it needs to do to make the app usable. Gelato can use an existing Scoop folder, buckets and config, or create its own setup without Scoop installed. Existing apps stay in place until Gelato updates them. If your setup depends on machine-wide installs or `app@version` syntax, the project lists both as unsupported.

## Where one batch gets faster

Start with the project’s own five-app batch: Git, Node.js LTS, Python, ripgrep and 7-Zip. Gelato can download and unpack independent packages side by side. A package that needs an unpacking tool waits for that tool. Gelato still runs Windows installers one at a time and serializes changes to shared state such as PATH and the shortcuts that make commands available. Packages that expose the same command also wait for one another.

The [release’s implementation](https://github.com/usegelato/gelato/pull/14/files) shows another change inside the unpacking step. Gelato can extract files from supported MSI packages directly in Rust instead of launching Windows Installer to unpack them. If it cannot handle an MSI, it falls back to Windows Installer. It also decodes blocks of 7z archives in parallel. That gives a batch two ways to save time: more than one app can make progress, and some individual archives take less time to unpack.

## What the five-app run tells you

On the maintainer’s four-thread benchmark runner, the batch took **11.4 seconds in Gelato 0.6 and 31.7 seconds in Scoop**. The maintainer also reported 13.5 seconds versus 34.8 seconds for the update test. The five-app mix matters: it gives Gelato independent work and includes packages that exercise the new extraction paths.

If that batch looks like your own setup, try it on a fresh Windows profile. Once Gelato is installed, `gelato --verbose install git nodejs-lts python ripgrep 7zip` shows where the install spends its time. Restore the clean profile before running the same list with Scoop, and check that the commands work in a new terminal after each run. If you also want to try an update, Gelato’s rollback command, introduced in 0.5, can restore and hold the previous app version after a successful update. For a machine you set up more than once, a quicker batch matters most when the tools are ready to use as soon as it finishes.

## Sources

- [Gelato usage and Scoop migration](https://github.com/usegelato/gelato#coming-from-scoop)
- [Maintainer’s benchmark and release changes](https://github.com/usegelato/gelato/pull/14)

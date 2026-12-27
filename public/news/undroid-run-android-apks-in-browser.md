# Undroid lets you test Android APKs locally in a browser

[Undroid](https://michidk.github.io/undroid/) turns a link to an Android build into a demo someone can open in a browser tab. The app runs on the reviewer's own machine without requiring Android Studio or a separate emulator installation.

In a current Chromium browser such as Chrome, choose **An app**, paste a direct HTTPS link to the APK and select **Copy configuration link**. Opening the shared link starts the download while Android 17 boots. Undroid then installs and opens the app. Each reviewer gets the same settings and a separate session.

## What runs in the tab?

[Michael Lohr](https://news.ycombinator.com/item?id=51072928) built Undroid on **Unkernel**, the same technology that lets [k8s.now run Kubernetes in a browser](/news/k8s-now-kubernetes-in-browser/). A Linux kernel compiled to WebAssembly manages Android's processes and memory. An ARM64 emulator runs the Android framework and the app itself.

The [graphics layer](https://github.com/michidk/undroid#how-it-works) sends drawing commands through a virtual GPU to WebGL 2. App logic and screen layout still run on the emulated CPU.

Each session reserves **2 GiB of RAM**. The first boot can take several minutes, and Undroid asks you to keep the tab visible while it starts.

## Which APKs work?

Undroid accepts **ARM64 or universal APKs** in a single file. Split APK bundles are unsupported. The Android image ships without Google Play services, so features that rely on them can fail even when the app installs successfully.

With internet access enabled, Android traffic passes through a configurable [WISP relay](https://github.com/michidk/undroid#internet-access). To see how an app handles its first launch without a connection, select **Offline**, boot to the home screen and load a local APK. The device controls can also simulate a low battery or switch Android to dark mode.

Pressing **Stop** clears the apps you installed and their data. Undroid can reuse cached Android files on the next launch, while a fresh install lets you repeat the same permission prompts and onboarding screens with the network turned back on.

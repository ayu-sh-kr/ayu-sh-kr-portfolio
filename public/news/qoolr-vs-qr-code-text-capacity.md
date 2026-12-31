# qoolr uses colour and compression to fit more text than a QR code

Max Woolf has released [qoolr 0.1.0](https://github.com/minimaxir/qoolr/releases/tag/v0.1.0), an open-source colour barcode format for storing text and files on a label. Woolf estimates that qoolr can hold [about ten times as much English text](https://github.com/minimaxir/qoolr/blob/main/QR_COMPARISON.md) as a QR code of similar size.

Standard QR scanners **can’t read qoolr codes**. The release includes an [offline web reader](https://qoolr.minimaxir.com/) that works with a phone camera, alongside Rust, Python and JavaScript libraries for developers building their own scanners.

The gap reached **11.5×** in a test with the Markdown from the [Browsernetes Dispatch](/news/browsernetes-kubernetes-browser-tabs/). A 58×58 qoolr grid stored 1,730 bytes of the article, compared with 151 bytes in a [57×57 QR code](https://www.qrcode.com/en/about/version.html).

## Colour accounts for part of the gain

With eight colours, each data square in qoolr carries three bits. A black or white QR square carries one. [Woolf’s encoder](https://github.com/minimaxir/qoolr#how-it-works) also compresses the text before it assigns colours to the grid. Its compression model learns from examples of links, contact details and notes.

With pseudorandom data, the model had little to compress. The same grids held 562 bytes for qoolr and 151 for QR, narrowing the gap to **3.7×**. Both comparisons used qoolr’s high error correction setting and QR byte mode at level Q.

On a shipping label, the extra capacity leaves room for a packing list that warehouse staff can read offline. A [sample CSV](/news/assets/qoolr-vs-qr-code-text-capacity/packing.csv) with the design, colour, dimensions and storage bin for 40 rugs fit in a [40×40 qoolr code](/news/assets/qoolr-vs-qr-code-text-capacity/packing.png). The same file needed 145×145 squares in QR, or [93×93 with gzip compression](/news/assets/qoolr-vs-qr-code-text-capacity/packing-gzip.png).

[![A dense black and white QR code on the left and an eight-colour qoolr code on the right, each containing the same 40-row packing list.](/news/assets/qoolr-vs-qr-code-text-capacity/packing-list.png)](/news/assets/qoolr-vs-qr-code-text-capacity/packing-list.png)

*The standard QR code on the left and the qoolr code on the right both yielded the full 1,109-byte packing list.*

## A cropped label can still carry the full list

QR readers locate a code by the three large squares near its corners. Woolf’s design distributes smaller markers across the grid. It also reserves squares of known colours so the reader can tell how lighting has altered the image.

The qoolr reader recovered the full list from **25 of 32 digital crops** of the compact label. It succeeded with [30% missing from the left](/news/assets/qoolr-vs-qr-code-text-capacity/cropped.png), yet failed when just 5% was missing from the right. [jsQR](https://github.com/cozmo/jsQR) read the intact QR label but none of the cropped versions.

Moving the same list to a [58×58 qoolr grid](/news/assets/qoolr-vs-qr-code-text-capacity/packing-58.png) raised the share of the code devoted to error correction from 62.5% to 81.3%. The reader recovered every byte from all 32 crops, even when 40% of the label was missing from one edge.

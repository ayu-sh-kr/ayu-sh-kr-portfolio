# How much more text can qoolr store than a QR code?

Max Woolf has released [qoolr 0.1.0](https://github.com/minimaxir/qoolr/releases/tag/v0.1.0), an open-source format that uses colour and compression to fit more text on a label. Woolf estimates that it can hold [about ten times as much English text](https://github.com/minimaxir/qoolr/blob/main/QR_COMPARISON.md) as a QR code of similar dimensions.

At nearly the same grid size, qoolr held **11.5 times as much text** from an earlier Dispatch. With pseudorandom bytes, the advantage fell to **3.7 times**.

## A packing list you can read offline

Both codes below contain the same [sample packing list](/news/assets/qoolr-vs-qr-code-text-capacity/packing.csv) for 40 rolled rugs. Scan either label and the last row tells you that R1040 is a rust-coloured Vale rug, 120 × 180 cm, headed for bin A4. The entire list travels with the shipment, so it’s available even when the warehouse server is offline.

[![A dense black and white QR code on the left and an eight-colour qoolr code on the right, each containing the same 40-row packing list.](/news/assets/qoolr-vs-qr-code-text-capacity/packing-list.png)](/news/assets/qoolr-vs-qr-code-text-capacity/packing-list.png)

*Both readers recovered all 1,109 bytes. The QR code on the left uses 145 squares per side. The qoolr code on the right uses 40.*

The CSV repeats design names, colours and sizes. Compressing it with gzip first brought the [QR code](/news/assets/qoolr-vs-qr-code-text-capacity/packing-gzip.png) down to 93 squares per side. The receiving app then has to unpack the 395 bytes it scans. With qoolr, the reader handles decompression automatically.

## Where the extra capacity comes from

A black or white square carries one bit. With eight colours, each data square can carry three. Before drawing the grid, qoolr also shrinks the message with a [compression model](https://github.com/minimaxir/qoolr#how-it-works) that predicts which characters are likely to come next.

For a closer comparison, the test fixed qoolr at 58 squares per side and [QR version 10](https://www.qrcode.com/en/about/version.html) at 57, excluding the margins. It used qoolr’s eight-colour Viridis palette with high error correction and QR byte mode at level Q. These settings leave roughly half of each grid for error correction at capacity.

<div class="dependency-table" role="region" aria-label="Bytes recovered from nearly equal grids" tabindex="0">

| Input | QR | qoolr |
| :--- | :--- | :--- |
| Dispatch Markdown | 151 bytes | 1,730 bytes |
| Pseudorandom bytes | 151 bytes | 562 bytes |

</div>

The text came from the start of the [Browsernetes Dispatch](/news/browsernetes-kubernetes-browser-tabs/), including its links and Markdown syntax. Each reader returned the original bytes. Adding one more byte to each sample exceeded the corresponding limit.

## What survives a cropped label?

QR readers look for three large squares near the corners. qoolr repeats smaller markers across the grid, so a reader can still find its bearings when an edge goes missing.

The crop test removed a strip from one edge of the original PNG at a time. Eight cuts per edge, ranging from 5% to 40% of the grid width, gave each reader 32 images to decode. The qoolr reader recovered the full list from **25 of 32** crops of the 40×40 label. It survived a [30% cut from the left](/news/assets/qoolr-vs-qr-code-text-capacity/cropped.png) but missed a 5% cut from the right.

Giving the same list a 58×58 grid raised the share available for error correction from 62.5% to 81.3%. The reader recovered the list from all 32 crops of [the larger label](/news/assets/qoolr-vs-qr-code-text-capacity/packing-58.png). The [jsQR reader](https://github.com/cozmo/jsQR) decoded the intact QR label but failed on all 32 crops.

A warehouse can build qoolr into its scanning app with the Rust, Python or JavaScript library. For a link on a shop window, a standard QR code is easier to open with a phone’s camera.

To read the list yourself, save the [colour label](/news/assets/qoolr-vs-qr-code-text-capacity/packing.png) and open it in [qoolr’s web reader](https://qoolr.minimaxir.com/). Once loaded, the reader works offline.

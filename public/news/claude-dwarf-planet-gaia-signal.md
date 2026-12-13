# Claude’s dwarf planet candidate and Gaia’s 865.68 nm signal

The strongest evidence Nolan Koblischke had for a new world beyond Neptune came from a photograph taken seven years earlier. He could say where a faint dot should be **before he opened the image**.

Koblischke, an astrophysics PhD student at the University of Toronto, had asked Claude to find Planet Nine. That hypothetical planet remains elusive. What Claude helped him find was a dwarf planet candidate. He [described the search on December 8](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data).

Five days later, Cameron Buccellato [proposed a much stranger explanation](https://x.com/vibecadding/status/2131925470107357308) for a pattern he found with Google’s Gemini in another telescope archive. Could a civilization about 1,120 light-years away be using a laser to transmit power?

Two spikes in the European Space Agency’s Gaia data prompted the laser hypothesis. Their cause is still unknown. I pulled the 42 observations behind the claim to see what happens when you combine them. The very thing that helped bring a distant world into view almost erases the feature that caught Buccellato’s eye.

## How Claude found a dwarf planet candidate beyond Neptune

Imagine taking a thousand photos of the same patch of sky over a month. A distant object reflects a little sunlight into your camera each time. In any one picture, the random variations in brightness from one pixel to the next can easily exceed the contribution from the object.

Averaging the pictures helps. A pixel that happens to be unusually bright in one exposure might be unusually dark in the next. Given enough exposures, those fluctuations tend to cancel out. There’s a catch. By the time you take the last picture, the object has moved across the frame.

Astronomers call the workaround **shift and stack**. Slide each picture just far enough to put the moving object back in the same place, then combine them. In this simulation, the circles show where to look in three of the 48 exposures. Try picking out the object in the bottom left before looking at the right.

![Three grainy frames track a moving source. Stacking the same 48 simulated exposures along its path reveals a point of light.](/news/assets/claude-dwarf-planet-gaia-signal/shift-and-stack.svg)

The circles give away the hardest part of the search. Which way do you slide each picture, and by how much?

NASA’s TESS space telescope can take over a thousand images of a field in 27 days. For each patch of sky, Claude’s software tried up to **25,000 possible paths**. Even spending one second inspecting each finished stack would take a person nearly seven hours for that patch alone. And that assumes someone has already gathered the images, lined them up and removed the background stars.

Astronomers have long automated that arithmetic. In Koblischke’s experiment, Claude Fable 5.2 also designed and ran much of the search. Claude wrote the software, picked crowded fields in the Milky Way and tested ways of subtracting starlight. To see which method worked, it planted artificial objects in real exposures and tried to recover them.

Koblischke says the candidate emerged in under five hours. With that many paths to choose from, an unlucky arrangement of leftover starlight can look convincing too.

## The photograph Claude hadn’t used

The trail led from December 2019 TESS images to observations in 2022 and 2023, then back through ground-based surveys as far as 2010. Those positions gave Koblischke an orbit. Where would that orbit have put the object on December 3, 2019?

The Subaru Telescope in Hawaii had photographed the right patch of sky that day. Its image had played no part in calculating the orbit. There was the dot, right where the calculation put it.

[Te Han’s team at MIT](https://arxiv.org/abs/2611.18452) independently found the same object, **TESS TNO-2**, about 57 times as far from the Sun as Earth. The two searches shared some telescope data. Subaru supplied a separate test.

Koblischke estimates a diameter of 700 to 900 kilometres, depending on how reflective the surface is. Whether its own gravity has pulled it into a nearly round shape, a requirement for dwarf planet status, remains an open question.

## What Gaia recorded at 865.68 nm

To see what caught Buccellato’s attention, picture a rainbow with a ruler laid along it. Gaia’s spectrometer spread starlight into its component colours and measured the brightness at each mark. Plot those measurements side by side and you get a **spectrum**. A narrow spike means extra light in a small slice of that spectrum. The star’s overall brightness could barely change.

Buccellato says he used Gemini Neon in Antigravity as his main research tool. [His report](https://skydex.org/pr/975) describes a search through 16.39 million spectra from 628,969 stars. The trick here was to keep each visit separate and look for a narrow peak that came back at the same wavelength. One star in Aquarius, TYC 5808-328-1, stood out on November 14 and December 31, 2016, **46.8 days apart**.

Why compare colours so precisely? As Gaia moves towards or away from a star, the wavelengths it measures shift slightly, much as a passing siren changes pitch. Astronomers correct for that motion so they can compare visits. On [Gaia’s published wavelength grid](https://gea.esac.esa.int/archive/documentation/GDR4/Gaia_archive/chap_datamodel/sec_dm_spectroscopy/ssec_dm_rvs_epoch_spectrum.html), both peaks reach their highest sample at 865.575 nanometres. Accounting for the star’s own motion puts the feature near **865.68 nm** in the star’s frame, just beyond visible red.

I extracted that one sample from each visit in [ESA’s Gaia DR4 file](https://cdn.gea.esac.esa.int/Gaia/gdr4/Golden_sample/RvsEpochSpectrumGoldenSample/data/region=B313/sector_001/RvsEpochSpectrumGoldenSample_B313_001_005.parquet) (300 MB). The Gaia Data Processing and Analysis Consortium puts the star’s usual light level near 1 on this scale. The two readings came in at **1.249 and 1.352**. Give every visit equal weight and the average is **1.011**.

![Relative brightness in 42 Gaia visits. The November and December 2016 readings rise about 25% and 35% above the reference level. Visit 37 also stands out.](/news/assets/claude-dwarf-planet-gaia-signal/gaia-visits.svg)

That average is a useful answer to “What does this star usually look like?” It’s a poor answer to “Did anything unusual happen on a particular night?”

And what about visit 37? At 1.217 it looks like a plausible third hit. Move just one step to the right in the spectrum and it drops to 0.828. The two 2016 peaks stay elevated across neighbouring samples. You can see the difference in the [13 samples per visit in this CSV](/news/assets/claude-dwarf-planet-gaia-signal/gaia-42-visits.csv).

![The November and December peaks extend across several adjacent wavelength samples. Visit 37 has a single high point followed by a dip.](/news/assets/claude-dwarf-planet-gaia-signal/gaia-neighbours.svg)

Even light of a single wavelength spreads over several samples as it passes through the instrument. That gives a search program a shape to look for. Visit 37 also had only two detectors contributing to the spectrum. Buccellato’s search required three.

## Does the pattern point to an alien laser?

A laser concentrates light into a very narrow range of wavelengths. Buccellato also noticed that engineers on Earth can turn light near this wavelength into electricity very efficiently. [Fraunhofer researchers demonstrated that at 858 nm](https://www.ise.fraunhofer.de/en/press-media/press-releases/2021/record-efficiency-68-9-percent-for-gaas-thin-film-photovoltaic-cell.html) with a cell made of gallium arsenide. Perhaps someone was beaming power to a distant receiver.

But how many other colours would have suggested the same story? In [Varun Mathur’s follow-up calculation](https://github.com/macrogrants/skydex/blob/main/findings/followups/tyc-5808-328-1-gaia-dr4-865nm-transient/865nm-spikes-match-documented-rvs-artefacts.md), **all 961 wavelengths** on Gaia’s published grid fall within about 1% of the theoretical efficiency peak for that material at room temperature. A spike anywhere in the instrument’s range would have sounded like a remarkable match.

Buccellato also ran 100,000 simulations using a set of suspected particle hits. He put the chance of a match in wavelength and shape anywhere in his search at **0.38%**. He measured the gap between the peaks at just 0.0039 nm. How much does the result depend on what counts as a match?

Imagine dealing the observed spikes back out to stars at random. How often would at least one star end up with a pair as close in wavelength and as strong as this one?

[Craig Vander Galien’s AI-assisted analysis repeated that shuffle 50,000 times](https://github.com/macrogrants/skydex/blob/main/findings/followups/tyc-5808-328-1-gaia-dr4-865nm-transient/independent-check-significance.md) in a separate sample of 74,000 stars. He recovered both peaks but measured a gap of 0.0074 nm between their centres, with an uncertainty of 0.0109 nm. The uncertainty is larger than the gap itself, so the two peaks could still share a wavelength.

Under Vander Galien’s selection rules, a qualifying pair turned up in **3.11%** of shuffles. [Joshua Wolk showed how that rate changes](https://github.com/macrogrants/skydex/blob/main/findings/followups/tyc-5808-328-1-gaia-dr4-865nm-transient/pair-selection-audit.md) if a stronger pair can be a little farther apart.

> The shuffle tells us how often a search could turn up a coincidence. It can’t tell us the odds that someone built a laser.

## How early detection could change the search

Buccellato has called on the Gaia team to check the six individual detector readings behind the two combined spectra. A cosmic ray striking one chip can leave a bright mark that [survives data cleaning](https://arxiv.org/abs/2612.05093). Light that lasted throughout the crossing should leave a consistent trace on all three. A repeat at another observatory would strengthen the case that the light came from the sky. Even then, we’d need evidence that distinguishes a laser from a natural source of light.

There’s a cost to finding these things years later. Han’s team recovered a different object, 2026 ED138, in images TESS had taken **6.8 years before its discovery**. An earlier search might have given astronomers years to refine its orbit.

For a short-lived flash, even six weeks could matter. Imagine a future survey that can analyse each observation as it arrives. An AI assistant could pull up the star’s history and check other stars from the same scan for similar glitches. If a November spike still stood out, astronomers could tell a second observatory exactly which star and wavelength to watch in December. They’d have a chance to catch a repeat before anyone knew there would be one.

Koblischke was lucky. The second telescope had already taken the photograph he needed.

# Claude’s dwarf planet candidate and Gaia’s 865.68 nm signal

How long does it take to discover a world after you’ve already photographed it?

For one small world beyond Neptune, it took about **sixteen years**. Then, in November 2026, it turned up in two searches at once. A PhD student in Toronto and a team at MIT had followed the same faint dot through years of telescope pictures. Neither knew the other was looking for it.

NASA’s TESS space telescope had recorded the object’s light. In any one of its images, though, a random fluctuation in the background could look just as bright.

This December, the student in Toronto described how he used Claude to trace that moving dot. A separate search with Gemini turned up two unusual readings in the light of a distant star. The person who found them wondered whether we’d caught a glimpse of another civilization.

What if we could spot those patterns while there’s still time to point another telescope at them?

## Part one. Two searches for a world beyond Neptune

Both searches started with a different world. In October, astronomers at the Vera C. Rubin Observatory announced they’d found a dwarf planet candidate called 2026 ED138. Te Han and his colleagues at MIT went looking for it in older TESS images. Sure enough, [TESS had photographed it nearly seven years earlier](https://arxiv.org/abs/2610.40106).

Nolan Koblischke, an astrophysics PhD student at the University of Toronto, read their paper. He usually studied galaxies. Now he had a question about our own solar system. If you could work backwards from a known object to find it in old pictures, could you start with the pictures and discover something new?

Han’s team was already trying to do exactly that.

### Can you spot the moving dot?

Before getting into how they searched, take a look at what both searches eventually found. These are three photographs taken by the Pan-STARRS1 telescope in Hawaii on December 3, 2014.

**Where to look.** Find the bright white star on the right. Now look left, between the two short vertical marks. As the clock advances from 09:29 to 10:19, a softer dot slips to the right, a little closer to the star. Watch it through one more loop.

<figure class="dispatch-figure">
  <a class="dispatch-zoom" href="https://assets.claude.com/a3fe3ab239465365f0dd8896d8385530183aae86.gif" target="_blank" rel="noopener" aria-label="Open the complete Pan-STARRS1 animation with orbit and size comparisons">
    <img src="/news/assets/claude-dwarf-planet-gaia-signal/panstarrs.gif" alt="In three exposures over 50 minutes, the faint object starts between two ticks and shifts right towards a brighter, stationary star.">
  </a>
  <figcaption>Three Pan-STARRS1 exposures over 50 minutes. Detail from <a href="https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data">Nolan Koblischke’s animation for Anthropic</a>. Tap the image for the full view.</figcaption>
</figure>

That little movement is how you can tell something nearby from the much more distant stars behind it. But we have an enormous advantage here. Someone has already told us where to look.

### How a faint signal emerges from the noise

In early November, Koblischke opened his request to Claude with four words. “Please find Planet 9.”

Planet Nine is the name given to a large planet some astronomers suspect might orbit the Sun far beyond Neptune. Koblischke gave Claude a second goal, too. Could it find a smaller world that might qualify as a dwarf planet, like Pluto?

In the Pan-STARRS sequence, you can follow the object from one frame to the next. In a single TESS exposure, even knowing where to look wouldn’t have been enough.

Each pixel in the telescope’s detector records light from a small patch of sky. Even under steady illumination, the number of photons, or particles of light, reaching a pixel varies slightly from one exposure to the next. The detector introduces small variations of its own. Astronomers call these fluctuations **noise**.

If a source stays in the same position, its light keeps falling on the same pixels. Random fluctuations tend to cancel out. When astronomers [average 100 comparable exposures](https://people.csail.mit.edu/fredo/comp-photo-book/02-fundamentals-06-noise-signal-to-noise-ratio-and-dynamic-range.html), the source retains its brightness while the noise falls to about a tenth of its original level, assuming the fluctuations are independent from one exposure to the next.

Over several weeks, the object beyond Neptune moved across the detector. Averaging the images as they were would spread its light into a faint streak.

To compensate for that motion, astronomers use a technique called **shift and stack**. For each possible path, the software shifts the images to bring the object’s predicted positions into alignment. When the path matches the actual motion, the light combines into a distinct point.

TESS can take more than a thousand pictures of a patch of sky in 27 days. Claude’s software tested up to **25,000 paths per patch**. Even if someone handed you the finished stacks, inspecting each for a single second would take nearly seven hours.

> **Why TESS had these pictures.** NASA built [TESS](https://science.nasa.gov/mission/tess/) to find planets around other stars. It watches the same stars repeatedly for the slight dip in brightness when a planet passes in front. Those repeated views also happen to record objects moving through our own solar system.

Computers have helped astronomers stack pictures for years. What caught my attention in [Koblischke’s account](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data) was how Claude tested its own search.

It chose a crowded stretch of the Milky Way. Traces of starlight left behind after subtracting the background stars could line up by chance and resemble a moving object. So Claude planted artificial moving objects in real pictures, tried different ways of removing the stars and checked how often it could recover the objects it had planted.

In under five hours, Koblischke says, the search turned up a promising dot in TESS images from December 2019.

### Nine years of movement in 25 seconds

The trail led forward to TESS pictures from 2022 and 2023, then back through other telescopes’ archives to 2010. You can follow it in Koblischke’s video.

**Watch the upper right** as the view zooms in. Around nine seconds in, the first dated photograph appears. Follow the little loop of light as it works its way left. Each time a photograph appears below, the telescope caught the object at another point on its journey.

<figure class="dispatch-figure">
  <video controls playsinline preload="none" width="1280" height="720" poster="/news/assets/claude-dwarf-planet-gaia-signal/path-poster.png" src="/news/assets/claude-dwarf-planet-gaia-signal/path.mp4" aria-label="The candidate’s apparent path across the Milky Way, with Pan-STARRS1 observations in 2010, 2013 and 2014 and a Subaru observation in 2019."></video>
  <figcaption>Sky track and archive images from Pan-STARRS1 and Subaru. <a href="https://assets.claude.com/65040097c167a95bbee8c126debe898ffd59cbc6.mp4">Video by Nolan Koblischke, published by Anthropic</a>.</figcaption>
</figure>

<details class="dispatch-epochs">
  <summary>See the four photographs in date order</summary>
  <div style="--archive-frame: url('/news/assets/claude-dwarf-planet-gaia-signal/path-poster.png')">
    <span><span role="img" aria-label="The 2010 Pan-STARRS1 image with a faint smudge at the guide marks" style="background-position-x: 91%"></span>17 Nov 2010</span>
    <span><span role="img" aria-label="The 2013 Pan-STARRS1 image, with the object just below the vertical mark" style="background-position-x: 70.5%"></span>18 Jan 2013</span>
    <span><span role="img" aria-label="The 2014 Pan-STARRS1 image with a bright star to the right of the object" style="background-position-x: 50%"></span>3 Dec 2014</span>
    <span><span role="img" aria-label="The 2019 Subaru image with a bright dot between the guide marks" style="background-position-x: 10.6%"></span>3 Dec 2019</span>
  </div>
  <small>Look where the two short marks would meet. Each close-up centres on the moving object, so the stars around it change. The first three views are from Pan-STARRS1 and the last is from Subaru, as shown in Koblischke’s video above.</small>
</details>

> **Why does the trail double back?** As Earth orbits the Sun, we see the object from a different angle each month. That changing viewpoint makes it appear to shift back and forth against the distant stars. Astronomers call this effect *parallax*.

The last photograph in the video mattered most. Koblischke had enough positions and dates to estimate an orbit. He could say where the object should have been on December 3, 2019, before checking a picture the Subaru Telescope had taken that day.

**Compare the two marked spots.** Find the bright star near the right edge of each picture. The smaller white dot where the two short marks would meet appears only in Subaru’s picture, just where the orbit put it.

<figure class="dispatch-figure">
  <img width="2048" height="1093" src="/news/assets/claude-dwarf-planet-gaia-signal/subaru.png" alt="At the marked position, the combined 2010–2014 Pan-STARRS1 image is empty. The December 2019 Subaru image shows a bright point.">
  <figcaption>Pan-STARRS1 on the left and Subaru’s Hyper Suprime-Cam on the right. <a href="https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data">Comparison by Nolan Koblischke for Anthropic</a>. The star colours in the Subaru view come from Pan-STARRS.</figcaption>
</figure>

If you spotted the dot in the 2014 animation, you might wonder why it’s missing from the earlier picture here. That first close-up followed the object. These two pictures stay fixed on the patch of sky it would reach in 2019.

### The second object on MIT’s list

On November 16, a week after giving Claude its assignment, Koblischke came across [a new paper from Han’s team](https://arxiv.org/abs/2611.18452). They’d searched eight years of TESS images and found eleven objects beyond Neptune.

He started reading down the list.

**Number two was his.**

The name in the paper was **TESS TNO-2**. TNO is short for *trans-Neptunian object*, something that orbits the Sun beyond Neptune. Here’s what the MIT team saw.

<figure class="dispatch-figure">
  <img width="1200" height="536" src="/news/assets/claude-dwarf-planet-gaia-signal/han-tess.png" alt="MIT’s three TESS stacks from December 2019, 2022 and 2023 each show a red patch at the centre.">
  <figcaption>Te Han and colleagues, <a href="https://arxiv.org/pdf/2611.18452#page=7">Figure 2, TESS TNO-2 row</a>. Each panel combines NASA TESS images from a different observing period. Red marks a stronger signal.</figcaption>
</figure>

The red peak sits at the centre of all three panels, even though the object had moved across the sky between observations. Han’s team aligned each set of exposures along the object’s orbit. That central peak is what the search was designed to reveal.

> **Reading the labels.** S19, S59 and S73 identify the three periods when TESS observed this region. S/N is the *signal-to-noise ratio*. A value of 10 means the signal is about ten times the typical fluctuation in the background.

Both searches drew on the same TESS archive and the method in Han’s earlier paper. At MIT, the astronomers directed the search, with help from Claude and Codex on code and figures. In Toronto, Koblischke let Claude choose where to look and how to run the search. Each side had to decide for itself which dots to keep and which ones were noise. **Working independently, they traced the same object through all three sets of TESS pictures.**

When they compared notes, Koblischke had five observations from Subaru and the Isaac Newton Telescope that the MIT team hadn’t used. Putting their measurements together made the orbit estimate about **four times as precise**, Koblischke says. Han’s team invited him to join the paper as a co-author.

**Find the blue 2 near the top.** The dots and crosses just below it mark actual sightings. Follow the blue curve out to the right to see how far the team expects this world to travel. The gold star is our Sun.

<figure class="dispatch-figure">
  <a href="/news/assets/claude-dwarf-planet-gaia-signal/han-orbits.png" target="_blank" rel="noopener" aria-label="Enlarge the MIT team’s orbital plot">
    <img width="1500" height="1125" src="/news/assets/claude-dwarf-planet-gaia-signal/han-orbits.png" alt="The blue orbit labelled 2 extends far to the right of the Sun. Observations cover only a short stretch near the top of the orbit.">
  </a>
  <figcaption>The eleven orbits seen from above, from <a href="https://arxiv.org/pdf/2611.18452#page=2">Te Han and colleagues, Figure 1a</a>. Dots mark TESS detections and crosses mark ground observations. The curves are the team’s original orbital estimates.</figcaption>
</figure>

Koblischke’s search for Planet Nine had led him to a much smaller world, about 57 times as far from the Sun as Earth is. Depending on how much sunlight its surface reflects, Koblischke estimates it could be 700 to 900 kilometres across.

Why do astronomers still call it a *candidate*? Like Pluto, it orbits the Sun in a neighbourhood it shares with other bodies. The open question is whether its own gravity has pulled it into a nearly round shape. We can trace this world’s path across years of pictures and still have no clear view of its shape.

## Part two. Did Gaia see a laser from another civilization?

On November 14, 2016, the European Space Agency’s Gaia spacecraft scanned a star in Aquarius, about 1,120 light-years away. The instrument recorded a little extra light in one very narrow range of colour. On December 31, almost seven weeks later, it recorded something similar.

Ten years later, on December 13, 2026, [Cameron Buccellato suggested](https://x.com/vibecadding/status/2131925470107357308) that the two readings might have come from a laser being used to send power across another solar system. He said he used Google’s Gemini Neon in Antigravity as his main tool to investigate the data.

With the world beyond Neptune, two searches had led to the same orbit. What would it take to get that kind of confidence about two brief spikes in starlight?

### What was unusual about the light?

Gaia’s spectrometer separated the star’s light into its component wavelengths and measured the brightness at each one. The resulting record is called a **spectrum**. This instrument covered a narrow band of infrared light, just beyond the red our eyes can see.

A laser puts much of its light into an exceptionally narrow range of colour. If a distant beam happened to reach us, one place to look for it would be a thin, bright peak in a star’s spectrum.

[Buccellato’s search](https://skydex.org/pr/975) covered more than 16 million spectra from nearly 629,000 stars. He was looking for a peak that came back at the same colour on a later visit.

As Gaia moved towards or away from the star, the colour it measured shifted slightly, much as a passing siren changes pitch. After correcting for motion, the two peaks from the star in Aquarius lined up remarkably closely.

We describe a colour by its **wavelength**, the distance between successive crests of a light wave. If we were travelling alongside the star, the peaks would fall near **865.68 nanometres**.

I pulled all 42 observations of this star, TYC 5808-328-1, from [Gaia’s public archive](https://cdn.gea.esac.esa.int/Gaia/gdr4/Golden_sample/RvsEpochSpectrumGoldenSample/data/region=B313/sector_001/RvsEpochSpectrumGoldenSample_B313_001_005.parquet). Follow the green band down the chart. At that one colour, Gaia recorded about 25% more light than usual in November and 35% more in December. Only a tiny slice of the star’s light showed that jump.

![Two peaks line up in the same narrow band of infrared light. The November reading is 25% above the reference level and December’s is 35% above. The average across 42 visits is just 1% above.](/news/assets/claude-dwarf-planet-gaia-signal/gaia-visits.svg)

For the bottom line, I gave each visit equal weight. The two peaks all but disappear. At the same spot, the average is barely 1% above the usual level. The [readings for all 42 visits](/news/assets/claude-dwarf-planet-gaia-signal/gaia-42-visits.csv) are available as a CSV.

Think back to the moving dot. That world kept reflecting sunlight, so each picture added a little more evidence. With a brief flash, every quiet visit you mix in makes the flash harder to see.

### Why did he think someone was sending power?

Imagine a spacecraft travelling in the dark. Instead of carrying all its energy with it, it could receive a laser beam and turn the light into electricity, much as a solar panel does with sunlight.

We can already [convert laser light into electricity](https://www.ise.fraunhofer.de/en/press-media/press-releases/2021/record-efficiency-68-9-percent-for-gaas-thin-film-photovoltaic-cell.html) efficiently on Earth. Buccellato noticed that the colour he’d found was particularly well suited to a material used in those receivers, gallium arsenide. That coincidence helped persuade him.

Then [Varun Mathur asked a useful question](https://github.com/macrogrants/skydex/blob/main/findings/followups/tyc-5808-328-1-gaia-dr4-865nm-transient/865nm-spikes-match-documented-rvs-artefacts.md). What if the peak had turned up somewhere else on the chart?

By his calculation, **every wavelength in Gaia’s published spectrum** would work almost as well with that material. The resemblance to our technology tells us very little about who, if anyone, produced the light.

### Did the extra light come from the star?

Search enough stars and even an unlikely coincidence gets millions of chances to happen. [Craig Vander Galien recovered both peaks](https://github.com/macrogrants/skydex/blob/main/findings/followups/tyc-5808-328-1-gaia-dr4-865nm-transient/independent-check-significance.md), then tried shuffling peaks among stars in a separate sample. Sometimes two landed together by chance and looked as convincing as this pair.

One way to investigate further is to take each observation apart. On both dates, the star’s light crossed three electronic detectors in succession. [Gaia combined their readings](https://gea.esac.esa.int/archive/documentation/GDR4/Gaia_archive/chap_datamodel/sec_dm_spectroscopy/ssec_dm_rvs_epoch_spectrum.html) into the record we can download. Here’s how two very different events could leave the same average.

![In a simplified example, readings of 100, 190 and 100 average to 130. Three readings of 130 give the same average.](/news/assets/claude-dwarf-planet-gaia-signal/gaia-detectors.svg)

A high-energy particle from space can strike one detector and [leave a bright mark](https://arxiv.org/abs/2612.05093). Light that lasted through the whole crossing should show up on all three. That’s why Buccellato has asked the Gaia team to examine the individual readings.

If all three agreed, we’d have a better reason to look for the light in the sky. A second observatory catching it again would give us the kind of check that Subaru gave Koblischke. Then we could begin to ask what could produce it naturally and what, if anything, points to a civilization.

### What if we had noticed in November?

Nearly seven weeks separated those two readings. We can’t go back to 2016 and ask another observatory to watch that star. But the next time a telescope records something odd, we might have that chance.

Imagine a future survey where an AI assistant can pull together years of observations the evening a strange reading arrives. It could check whether other stars in the same scan showed similar spikes and flag anything unusual while there’s still time to follow up.

If the first reading held up, an astronomer could call another observatory with the exact star and colour to watch for.

For Han and Koblischke, a photograph taken sixteen years earlier was still useful. They could follow the object forward in time and see where it went.

For a flash of light, the difference between finding it in November and finding it ten years later is the chance to be watching in December.

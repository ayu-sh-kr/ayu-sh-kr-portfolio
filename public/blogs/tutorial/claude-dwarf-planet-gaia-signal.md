# How Claude helped find TESS TNO-2, a dwarf planet candidate

Claude helped find **TESS TNO-2**, a possible dwarf planet beyond Neptune. The first clue you can check for yourself is motion. A dot that shifts against the same background stars gives astronomers a path to follow. Its shape, which matters for dwarf planet status, is much harder to establish.

On December 3, 2014, the Pan-STARRS1 telescope in Hawaii photographed the same patch of sky three times in 50 minutes. In the 09:29 image, a faint dot sits between two short marks to the left of a bright star. As you switch to 09:45 and then 10:19, watch the gap between them.

<figure class="astronomy-figure">
  <div class="astronomy-sky" role="group" aria-label="Compare three Pan-STARRS1 exposures in Universal Time">
    <div class="astronomy-times segmented-control" role="radiogroup" aria-label="Exposure time">
      <segment-thumb aria-hidden="true"></segment-thumb>
      <input type="radio" name="panstarrs" id="sky-first" checked>
      <label for="sky-first">09:29</label>
      <input type="radio" name="panstarrs" id="sky-middle">
      <label for="sky-middle">09:45</label>
      <input type="radio" name="panstarrs" id="sky-last">
      <label for="sky-last">10:19</label>
      <input type="radio" name="panstarrs" id="sky-loop">
      <label for="sky-loop">Loop</label>
    </div>
    <label class="astronomy-guide">Labels<input type="checkbox" role="switch" aria-label="Show labels"></label>
    <div class="astronomy-window">
      <div class="astronomy-strip">
        <div class="astronomy-exposure" style="--object-x: 18.5%">
          <img width="1024" height="1070" src="/blogs/tutorial/assets/claude-dwarf-planet-gaia-signal/panstarrs-0.png" alt="09:29. A faint point lies between the two ticks, to the left of a bright star.">
          <time datetime="2014-12-03T09:29:00Z">09:29 UT</time>
          <span class="astronomy-reference" aria-hidden="true" data-label="Star"></span>
          <span class="astronomy-object" aria-hidden="true" data-label="Moving object"></span>
        </div>
        <div class="astronomy-exposure" style="--object-x: 24%">
          <img width="1024" height="1070" src="/blogs/tutorial/assets/claude-dwarf-planet-gaia-signal/panstarrs-1.png" alt="09:45. The faint point has moved just to the right of the ticks.">
          <time datetime="2014-12-03T09:45:00Z">09:45 UT</time>
          <span class="astronomy-reference" aria-hidden="true" data-label="Star"></span>
          <span class="astronomy-object" aria-hidden="true" data-label="Moving object"></span>
        </div>
        <div class="astronomy-exposure" style="--object-x: 32%">
          <img width="1024" height="1070" src="/blogs/tutorial/assets/claude-dwarf-planet-gaia-signal/panstarrs-2.png" alt="10:19. The point is closer to the bright star. The star is in the same place in all three exposures.">
          <time datetime="2014-12-03T10:19:00Z">10:19 UT</time>
          <span class="astronomy-reference" aria-hidden="true" data-label="Star"></span>
          <span class="astronomy-object" aria-hidden="true" data-label="Moving object"></span>
        </div>
      </div>
    </div>
  </div>
  <figcaption>Pan-STARRS1 exposures, shown in Universal Time. Images and guide marks from <a href="https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data">Nolan Koblischke for Anthropic</a>. <a href="/blogs/tutorial/assets/claude-dwarf-planet-gaia-signal/panstarrs.gif" target="_blank" rel="noopener">View the full animation</a>.</figcaption>
</figure>

The gap narrows. The star barely shifts, but the dot moves a little to the right, then farther in the same direction.

The grainy background changes too. Even when a star shines steadily, the amount of light reaching each pixel varies slightly between exposures. The detector adds fluctuations of its own. Astronomers call this variation *noise*. A fluctuation can resemble a faint dot in one picture. It’s much less likely to trace a steady path through three.

That movement is a clue that we’re looking at something in our solar system. Nearly twelve years passed before researchers connected these photographs to a world beyond Neptune.

Telescope archives are full of observations made for one purpose that can answer a different question years later. In the search for this world, and in a separate investigation of two unusual readings from a distant star, AI helped researchers decide which of those observations deserved a second look.

<div class="astronomy-part blog-eyebrow">Part I</div>

## How two searches picked up TESS TNO-2 beyond Neptune

In November 2026, Nolan Koblischke, an astrophysics PhD student at the University of Toronto, [asked Claude to find Planet Nine](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data), a large planet some astronomers suspect orbits far beyond Neptune. He also asked it to look for smaller worlds that might qualify as dwarf planets.

He’d just read a paper by Te Han and colleagues at MIT. They’d taken the orbit of a newly discovered dwarf planet candidate, 2026 ED138, and worked backwards. NASA’s TESS space telescope [had photographed it nearly seven years before its discovery](https://arxiv.org/abs/2610.40106).

Koblischke wanted to see if Claude could start with the pictures alone and find a world whose orbit nobody knew. At MIT, Han’s team had already begun an independent search through the same archive.

### Following a dot too faint to see

[NASA built TESS](https://science.nasa.gov/mission/tess/) to watch for the slight dip in a star’s brightness as a planet passes in front of it. In 27 days it can take more than a thousand pictures of the same patch of sky.

Pan-STARRS1 could pick up the moving dot in each of the photographs we started with. In a single TESS exposure, the same object was too faint to distinguish from the background.

To see a faint star more clearly, astronomers can line up the pictures so its light falls in the same place each time. When they average the images, random fluctuations tend to cancel out and the star becomes easier to see.

Now picture those first three photographs lined up on the bright star. The fainter dot would be in three different places. Over several weeks its light would spread into a streak.

Astronomers get around this by shifting each picture a little before combining them. If the shifts follow the object’s path, its light collects in one spot. The technique is called **shift and stack**.

Without a known orbit to follow, the software Claude wrote tested up to **25,000 possible paths per patch of sky**. Even with the images already lined up and combined, a person spending one second on each result would need nearly seven hours to inspect a single patch.

In the crowded stretch of the Milky Way that Claude chose to search, traces of starlight could line up by accident. Claude tested ways to remove that interference by adding artificial moving objects to real images and checking how often the search recovered them.

Koblischke says that in under five hours the search picked out a promising point of light in TESS images from December 2019.

### A photograph the search hadn’t used

The trail led forward to TESS observations from 2022 and 2023, then back through other telescopes’ archives to 2010. About nine seconds into Koblischke’s video, the first dated photograph appears below the looping path.

<figure class="astronomy-figure">
  <video controls playsinline preload="none" width="1280" height="720" poster="/blogs/tutorial/assets/claude-dwarf-planet-gaia-signal/path-poster.png" src="/blogs/tutorial/assets/claude-dwarf-planet-gaia-signal/path.mp4" aria-label="The candidate’s apparent path across the Milky Way, with Pan-STARRS1 observations in 2010, 2013 and 2014 and a Subaru observation in 2019."></video>
  <figcaption>Sky track and archive images from Pan-STARRS1 and Subaru. <a href="https://assets.claude.com/65040097c167a95bbee8c126debe898ffd59cbc6.mp4">Video by Nolan Koblischke, published by Anthropic</a>.</figcaption>
</figure>

<figure class="astronomy-epochs" aria-label="Four photographs, 2010–2019">
  <div style="--archive-frame: url('/blogs/tutorial/assets/claude-dwarf-planet-gaia-signal/path-poster.png')">
    <span><span role="img" aria-label="The 2010 Pan-STARRS1 image with a faint smudge at the guide marks" style="background-position-x: 91%"></span>17 Nov 2010</span>
    <span><span role="img" aria-label="The 2013 Pan-STARRS1 image, with the object just below the vertical mark" style="background-position-x: 70.5%"></span>18 Jan 2013</span>
    <span><span role="img" aria-label="The 2014 Pan-STARRS1 image with a bright star to the right of the object" style="background-position-x: 50%"></span>3 Dec 2014</span>
    <span><span role="img" aria-label="The 2019 Subaru image with a bright dot between the guide marks" style="background-position-x: 10.6%"></span>3 Dec 2019</span>
  </div>
  <figcaption>The short marks point to the same object in all four photographs. The stars around it change as it moves across the sky. The first three images are from Pan-STARRS1 and the last is from Subaru, all taken from Nolan Koblischke’s video above.</figcaption>
</figure>

> The trail doubles back because Earth is moving too. As we orbit the Sun, our changing viewpoint makes the object appear to shift back and forth against the distant stars. Astronomers call this effect *parallax*.

The last photograph gave Koblischke a way to test the orbit he’d calculated. He could predict where the object should have been on December 3, 2019, before looking at an image the Subaru Telescope had taken that day.

Both pictures below show the patch of sky the object would reach five years after the opening photographs. Between the short marks, the earlier Pan-STARRS1 image shows empty sky. Subaru’s image shows a small white dot.

<figure class="astronomy-figure">
  <img width="2048" height="1093" src="/blogs/tutorial/assets/claude-dwarf-planet-gaia-signal/subaru.png" alt="At the marked position, the combined 2010–2014 Pan-STARRS1 image is empty. The December 2019 Subaru image shows a bright point.">
  <figcaption>Pan-STARRS1 on the left and Subaru’s Hyper Suprime-Cam on the right. <a href="https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data">Comparison by Nolan Koblischke for Anthropic</a>. The star colours in the Subaru view come from Pan-STARRS.</figcaption>
</figure>

### The second object on MIT’s list

On November 16, Koblischke came across [a new paper from Han’s team](https://arxiv.org/abs/2611.18452). They’d searched eight years of TESS images and found eleven previously unreported objects beyond Neptune.

He recognised the second one. Working independently, the two searches had picked out the same world in all three sets of TESS observations. Han’s team called it **TESS TNO-2**. The initials stand for *trans-Neptunian object*, a body that orbits the Sun beyond Neptune.

<figure class="astronomy-figure">
  <img width="1200" height="536" src="/blogs/tutorial/assets/claude-dwarf-planet-gaia-signal/han-tess.png" alt="MIT’s three TESS stacks from December 2019, 2022 and 2023 each show a red patch at the centre.">
  <figcaption>Te Han and colleagues, <a href="https://arxiv.org/pdf/2611.18452#page=7">Figure 2, TESS TNO-2 row</a>. Each panel combines NASA TESS images from a different observing period. Red marks a stronger signal.</figcaption>
</figure>

The panels show TESS observations from 2019, 2022 and 2023. The red peak appears at the centre each time because the team shifted the pictures to follow the object.

> S19, S59 and S73 identify the three observing periods. S/N is the *signal-to-noise ratio*. A value of 10 means the signal is about ten times the typical fluctuation in the background.

The two searches shared the same TESS archive and the method in Han’s earlier paper. When they compared notes, Koblischke had five observations from Subaru and the Isaac Newton Telescope that Han’s team hadn’t used. He says combining their measurements made the orbit estimate about four times as precise.

The orbit also helped establish that the object was new. Two worlds can cross the same patch of sky years apart. Han’s team checked which known objects should have been there on the dates TESS took the pictures. They also [compared the eleven paths with 9,423 catalogued orbits](https://arxiv.org/pdf/2611.18452#page=6). None matched.

The dots and crosses below the blue 2 show the short stretch of TESS TNO-2’s orbit that telescopes have recorded. The blue curve shows the rest of its predicted path.

<figure class="astronomy-figure">
  <a href="/blogs/tutorial/assets/claude-dwarf-planet-gaia-signal/han-orbits.png" target="_blank" rel="noopener" aria-label="Enlarge the MIT team’s orbital plot">
    <img width="1500" height="1125" src="/blogs/tutorial/assets/claude-dwarf-planet-gaia-signal/han-orbits.png" alt="The blue orbit labelled 2 extends far to the right of the Sun. Observations cover only a short stretch near the top of the orbit.">
  </a>
  <figcaption>The eleven orbits seen from above, from <a href="https://arxiv.org/pdf/2611.18452#page=2">Te Han and colleagues, Figure 1a</a>. Dots mark TESS detections and crosses mark ground observations. The curves are the team’s original orbital estimates.</figcaption>
</figure>

TESS TNO-2 is much smaller than the proposed Planet Nine. Koblischke estimates it could be 700 to 900 kilometres across, depending on how much sunlight it reflects. It remains a dwarf planet *candidate* because the images can’t yet tell us whether gravity has pulled it into a nearly round shape.

<div class="astronomy-part blog-eyebrow">Part II</div>

## What could explain the two peaks at 865.68 nm in Gaia’s archive?

For the moving world, each photograph added a little more light to the same spot once the images were aligned. In Gaia’s archive, averaging the observations of one star would have made the most interesting detail almost disappear.

On November 14, 2016, the European Space Agency’s Gaia spacecraft scanned a star in Aquarius called TYC 5808-328-1. It recorded a little extra light in a narrow band of infrared, just beyond the red our eyes can see. On December 31, almost seven weeks later, it recorded a similar peak.

Ten years later, Cameron Buccellato [reported the pair](https://x.com/vibecadding/status/2131925470107357308). He said he used Google’s Gemini Neon to help investigate the data.

### What the two visits had in common

Gaia separated the star’s light by wavelength, measuring how bright it was at each colour. The resulting record is called a *spectrum*. Each visit gave astronomers another spectrum to compare with the others.

[Buccellato’s search](https://skydex.org/pr/975) covered more than 16 million spectra from nearly 629,000 stars. He was looking for a narrow peak that returned at the same wavelength on a later visit.

Motion between Gaia and the star shifts the wavelengths the spacecraft measures. After correcting for that motion, Buccellato placed both peaks near **865.68 nanometres**. Because lasers concentrate light in a narrow band, he suggested that a civilization elsewhere might have produced the peaks. The public data let us check how closely the peaks line up. Their origin is still uncertain.

The chart below uses [Gaia’s public observations](https://cdn.gea.esac.esa.int/Gaia/gdr4/Golden_sample/RvsEpochSpectrumGoldenSample/data/region=B313/sector_001/RvsEpochSpectrumGoldenSample_B313_001_005.parquet) of that star. In the green band, the November reading rises about 25% above the reference level and the December reading about 35%. Those percentages apply only to that narrow slice of the spectrum.

![Two peaks line up in the same narrow band of infrared light. The November reading is 25% above the reference level and December’s is 35% above. The average across 42 visits is just 1% above.](/blogs/tutorial/assets/claude-dwarf-planet-gaia-signal/gaia-visits.svg)

The bottom row gives each of the [42 visits](/blogs/tutorial/assets/claude-dwarf-planet-gaia-signal/gaia-42-visits.csv) equal weight. At the same spot, the average is barely 1% above the reference level. Someone looking only at the average would have little reason to single out this star.

### What the archive can tell us

[Craig Vander Galien found both peaks](https://github.com/macrogrants/skydex/blob/main/findings/followups/tyc-5808-328-1-gaia-dr4-865nm-transient/independent-check-significance.md) in the public data. He also shuffled peaks among stars in a separate sample and sometimes got pairs that looked just as convincing. With millions of observations to search, even a close match can happen by chance.

To work out whether the peaks came from the sky or from the instrument itself, it helps to look at how Gaia recorded each visit.

On each visit the star’s light crossed three detectors in succession. [Gaia combined their readings](https://gea.esac.esa.int/archive/documentation/GDR4/Gaia_archive/chap_datamodel/sec_dm_spectroscopy/ssec_dm_rvs_epoch_spectrum.html) into the spectrum we can download. The example below shows how much information that step can hide.

![In a simplified example, readings of 100, 190 and 100 average to 130. Three readings of 130 give the same average.](/blogs/tutorial/assets/claude-dwarf-planet-gaia-signal/gaia-detectors.svg)

A high-energy particle can strike one detector and [leave a bright mark](https://arxiv.org/abs/2612.05093). Light that persisted through the whole crossing should register on all three. Buccellato asked the Gaia team to examine the individual readings. The public spectra alone can’t settle where the peaks came from.

### A chance to look again

Nearly seven weeks separated Gaia’s two readings. Had the first come to someone’s attention that November, another observatory might have been watching the star in December. One promise of using AI to search these archives is that astronomers could spot a pattern while there’s still time to follow up.

Sometimes the follow-up observation has already happened. The photograph that let Koblischke test his prediction had been sitting in Subaru’s archive for nearly seven years.

For Gaia, the next clue may be in the handful of readings behind those two peaks. Looking at them separately could tell us whether one detector registered the excess or all three did.

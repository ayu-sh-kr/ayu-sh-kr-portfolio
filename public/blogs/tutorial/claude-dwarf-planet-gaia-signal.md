# Claude’s dwarf planet candidate and Gaia’s 865.68 nm signal

Is that faint point of light a star, a planet or just noise? And if it’s a world orbiting the Sun, how do you know someone hasn’t already found it?

In a single photograph, a distant planet can look much like a star. On December 3, 2014, the Pan-STARRS1 telescope in Hawaii photographed the same patch of sky three times in 50 minutes.

In the 09:29 image, a faint dot sits between two short marks, well to the left of a bright star. As you switch to 09:45 and then 10:19, what happens to the gap between the dot and the star?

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

The gap narrows. At 09:45 the dot has moved just past the marks. By 10:19 it’s closer still to the star, which has barely shifted in any of the three images.

The grainy background changes too. Even when a star shines steadily, the amount of light reaching each pixel varies slightly from one exposure to the next. The detector adds small fluctuations of its own. Astronomers call these variations *noise*. A random fluctuation can look like a faint dot in one picture. It’s much less likely to reappear along a steady path in the next two.

The motion suggests we’re looking at an object in our solar system. An asteroid could move like this too. To narrow down what it might be and check whether anyone has seen it before, we need to predict where it will appear on another night.

<div class="astronomy-part blog-eyebrow">Part I</div>

## Two searches for a world beyond Neptune

In November 2026, two searches independently traced that dot to the same world beyond Neptune. One was led by a PhD student in Toronto working with Claude, the other by a team of astronomers at MIT. By then, the earliest picture of their dwarf planet candidate was **sixteen years old**.

Both searches began with a different world. In October, astronomers at the Vera C. Rubin Observatory announced a dwarf planet candidate called 2026 ED138. Knowing its orbit, Te Han and his colleagues at MIT could work backwards to see where it should have been in older images from NASA’s TESS space telescope. [TESS had photographed it nearly seven years earlier](https://arxiv.org/abs/2610.40106).

Nolan Koblischke, an astrophysics PhD student at the University of Toronto, read their paper. He usually studied galaxies. What interested him here was the possibility of running the search in reverse. Could you start with the pictures, with no orbit to guide you, and discover a new world?

Han’s team was already trying to do exactly that.

### How a faint signal emerges from the noise

In early November, Koblischke opened his request to Claude with four words. “Please find Planet 9.”

Planet Nine is the name given to a large planet some astronomers suspect might orbit the Sun far beyond Neptune. Koblischke gave Claude a second goal, too. Could it find a smaller world that might qualify as a dwarf planet, like Pluto?

We had two advantages when we picked out the moving dot. We knew which patch of sky to watch, and Pan-STARRS1 picked up enough light to show the object in each exposure. In a single TESS image, that same object was lost in the noise.

For a star, there’s a straightforward way to see a little deeper. Align the pictures so the star falls in the same place each time, then average them. The star keeps its brightness while random fluctuations tend to cancel out. With [100 comparable exposures](https://people.csail.mit.edu/fredo/comp-photo-book/02-fundamentals-06-noise-signal-to-noise-ratio-and-dynamic-range.html), the noise falls to about a tenth of its original level if those fluctuations are independent.

The fainter dot on the left presents a problem. Even in 50 minutes, its light falls in three different places. Over several weeks, averaging the images this way would spread its light into a faint streak.

To compensate for that motion, astronomers use a technique called **shift and stack**. For each possible path, the software shifts the images to bring the object’s predicted positions into alignment. When the path matches the actual motion, the light combines into a distinct point.

TESS can take more than a thousand pictures of a patch of sky in 27 days. The software Claude wrote had to group the exposures by time, line them up and test up to **25,000 paths per patch**. Even with all that work done, a person spending just one second inspecting each of 25,000 stacks would need nearly seven hours for that patch alone.

> NASA built [TESS](https://science.nasa.gov/mission/tess/) to find planets around other stars. It watches the same stars repeatedly for a slight dip in brightness as a planet passes in front. Those repeated views also record objects moving through our own solar system.

Computers have helped astronomers stack pictures for years. What caught my attention in [Koblischke’s account](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data) was how Claude tested its own search.

It chose a crowded stretch of the Milky Way. Traces of starlight left behind after subtracting the background stars could line up by chance and resemble a moving object. So Claude planted artificial moving objects in real pictures, tried different ways of removing the stars and checked how often it could recover the objects it had planted.

In under five hours, Koblischke says, the search turned up a promising dot in TESS images from December 2019.

### Nine years of movement in 25 seconds

The trail led forward to TESS pictures from 2022 and 2023, then back through other telescopes’ archives to 2010. You can follow it in Koblischke’s video.

About nine seconds into the video, the first dated photograph appears below the looping path in the upper right. As the trail extends to the left, each new photograph shows where a telescope caught the object on that date.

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

> The trail doubles back because Earth is moving too. As we orbit the Sun, we see the object from a different angle each month. That makes it appear to shift back and forth against the distant stars, an effect astronomers call *parallax*.

The last photograph in the video mattered most. Koblischke had enough positions and dates to estimate an orbit. He could say where the object should have been on December 3, 2019, before checking a picture the Subaru Telescope had taken that day.

The same bright star appears near the right edge of both images below. Between the two short marks, though, the earlier image shows empty sky. In Subaru’s photograph, a small white dot sits exactly where Koblischke predicted it would be.

<figure class="astronomy-figure">
  <img width="2048" height="1093" src="/blogs/tutorial/assets/claude-dwarf-planet-gaia-signal/subaru.png" alt="At the marked position, the combined 2010–2014 Pan-STARRS1 image is empty. The December 2019 Subaru image shows a bright point.">
  <figcaption>Pan-STARRS1 on the left and Subaru’s Hyper Suprime-Cam on the right. <a href="https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data">Comparison by Nolan Koblischke for Anthropic</a>. The star colours in the Subaru view come from Pan-STARRS.</figcaption>
</figure>

Why is the dot missing from the Pan-STARRS1 view when we could see it so clearly in 2014? The opening photographs show where the object was that morning. These two pictures show the patch of sky it would reach five years later.

### The second object on MIT’s list

On November 16, a week after giving Claude its assignment, Koblischke came across [a new paper from Han’s team](https://arxiv.org/abs/2611.18452). They’d searched eight years of TESS images and found eleven objects beyond Neptune.

Koblischke recognised the second object on their list. He and the MIT team had independently found the same world.

Han’s team called it **TESS TNO-2**. The initials stand for *trans-Neptunian object*, a body that orbits the Sun beyond Neptune. The three images below show how it appeared in the MIT team’s analysis.

<figure class="astronomy-figure">
  <img width="1200" height="536" src="/blogs/tutorial/assets/claude-dwarf-planet-gaia-signal/han-tess.png" alt="MIT’s three TESS stacks from December 2019, 2022 and 2023 each show a red patch at the centre.">
  <figcaption>Te Han and colleagues, <a href="https://arxiv.org/pdf/2611.18452#page=7">Figure 2, TESS TNO-2 row</a>. Each panel combines NASA TESS images from a different observing period. Red marks a stronger signal.</figcaption>
</figure>

The red peak sits at the centre of all three panels, even though the object had moved across the sky between observations. Han’s team aligned each set of exposures along the object’s orbit. That central peak is what the search was designed to reveal.

> The labels S19, S59 and S73 refer to the three periods when TESS observed this region. S/N stands for *signal-to-noise ratio*. A value of 10 means the signal is about ten times the typical fluctuation in the background.

Both searches drew on the same TESS archive and the method in Han’s earlier paper. At MIT, the astronomers directed the search, with help from Claude and Codex on code and figures. In Toronto, Koblischke let Claude choose where to look and how to run the search. Both searches picked out the same object in all three sets of TESS pictures.

When they compared notes, Koblischke had five observations from Subaru and the Isaac Newton Telescope that the MIT team hadn’t used. Putting their measurements together made the orbit estimate about **four times as precise**, Koblischke says. Han’s team invited him to join the paper as a co-author.

### Had anyone already found it?

Remember 2026 ED138, the world that got both searches started? Han’s team found it again in their wider search. It was one of **314 known objects** they picked up, including the dwarf planets Eris and Haumea.

Looking up a set of sky coordinates would tell you very little. Two worlds might cross the same patch of sky years apart. A catalogue of orbits lets you work out which one should have been there *on the night the photograph was taken*.

For the eleven objects that looked new, Han’s team checked where NASA’s Jet Propulsion Laboratory predicted known objects would be on the dates TESS saw them. They also [compared the eleven paths with 9,423 catalogued orbits](https://arxiv.org/pdf/2611.18452#page=6). They found no match for the dot in our opening photographs, or for the other ten.

That’s how a telescope can photograph a world in 2010 and leave it for someone to discover in 2026. The pictures were there. What was missing was the connection between them.

The blue 2 near the top of the diagram marks TESS TNO-2. The dots and crosses clustered just below it show how little of its orbit we’ve actually seen. The long blue curve extending to the right shows the rest of its predicted path around the Sun, marked by the gold star.

<figure class="astronomy-figure">
  <a href="/blogs/tutorial/assets/claude-dwarf-planet-gaia-signal/han-orbits.png" target="_blank" rel="noopener" aria-label="Enlarge the MIT team’s orbital plot">
    <img width="1500" height="1125" src="/blogs/tutorial/assets/claude-dwarf-planet-gaia-signal/han-orbits.png" alt="The blue orbit labelled 2 extends far to the right of the Sun. Observations cover only a short stretch near the top of the orbit.">
  </a>
  <figcaption>The eleven orbits seen from above, from <a href="https://arxiv.org/pdf/2611.18452#page=2">Te Han and colleagues, Figure 1a</a>. Dots mark TESS detections and crosses mark ground observations. The curves are the team’s original orbital estimates.</figcaption>
</figure>

Koblischke’s search for Planet Nine had led him to a much smaller world, about 57 times as far from the Sun as Earth is. Depending on how much sunlight its surface reflects, Koblischke estimates it could be 700 to 900 kilometres across.

Why do astronomers still call it a *candidate*? Like Pluto, it orbits the Sun in a neighbourhood it shares with other bodies. The open question is whether its own gravity has pulled it into a nearly round shape. We can trace this world’s path across years of pictures and still have no clear view of its shape.

<div class="astronomy-part blog-eyebrow">Part II</div>

## Did Gaia see a laser from another civilization?

In the opening photographs, the star on the right gave us a fixed point. But even when a star stays in place, does its light stay the same?

On November 14, 2016, the European Space Agency’s Gaia spacecraft scanned a different star in Aquarius, about 1,120 light-years away. The instrument recorded a little extra light in one very narrow range of colour. On December 31, almost seven weeks later, it recorded something similar.

Ten years later, on December 13, 2026, [Cameron Buccellato suggested](https://x.com/vibecadding/status/2131925470107357308) that the two readings might have come from a laser being used to send power across another solar system. He said he used Google’s Gemini Neon in Antigravity as his main tool to investigate the data.

### What was unusual about the light?

Gaia’s spectrometer separated the star’s light into its component wavelengths and measured the brightness at each one. The resulting record is called a **spectrum**. This instrument covered a narrow band of infrared light, just beyond the red our eyes can see.

A laser puts much of its light into an exceptionally narrow range of colour. If a distant beam happened to reach us, one place to look for it would be a thin, bright peak in a star’s spectrum.

[Buccellato’s search](https://skydex.org/pr/975) covered more than 16 million spectra from nearly 629,000 stars. He was looking for a peak that came back at the same colour on a later visit.

As Gaia moved towards or away from the star, the colour it measured shifted slightly, much as a passing siren changes pitch. After correcting for motion, the two peaks from the star in Aquarius lined up remarkably closely.

We describe a colour by its **wavelength**, the distance between successive crests of a light wave. If we were travelling alongside the star, the peaks would fall near **865.68 nanometres**.

I pulled all 42 observations of this star, TYC 5808-328-1, from [Gaia’s public archive](https://cdn.gea.esac.esa.int/Gaia/gdr4/Golden_sample/RvsEpochSpectrumGoldenSample/data/region=B313/sector_001/RvsEpochSpectrumGoldenSample_B313_001_005.parquet). The green band in the chart marks the wavelength where the two peaks line up. There, Gaia recorded about 25% more light than usual in November and 35% more in December. Only a tiny slice of the star’s light showed that jump.

![Two peaks line up in the same narrow band of infrared light. The November reading is 25% above the reference level and December’s is 35% above. The average across 42 visits is just 1% above.](/blogs/tutorial/assets/claude-dwarf-planet-gaia-signal/gaia-visits.svg)

For the bottom line, I gave each visit equal weight. The two peaks all but disappear. At the same spot, the average is barely 1% above the usual level. The [readings for all 42 visits](/blogs/tutorial/assets/claude-dwarf-planet-gaia-signal/gaia-42-visits.csv) are available as a CSV.

Here the trick that helped reveal the moving world works against us. That world kept reflecting sunlight, so each picture aligned along its path added a little more evidence. For a brief spike, every quiet visit we mix in makes it harder to see.

### Why did he think someone was sending power?

Imagine a spacecraft travelling in the dark. Instead of carrying all its energy with it, it could receive a laser beam and turn the light into electricity, much as a solar panel does with sunlight.

We can already [convert laser light into electricity](https://www.ise.fraunhofer.de/en/press-media/press-releases/2021/record-efficiency-68-9-percent-for-gaas-thin-film-photovoltaic-cell.html) efficiently on Earth. Buccellato noticed that the colour he’d found was particularly well suited to a material used in those receivers, gallium arsenide. That coincidence helped persuade him.

Then [Varun Mathur asked a useful question](https://github.com/macrogrants/skydex/blob/main/findings/followups/tyc-5808-328-1-gaia-dr4-865nm-transient/865nm-spikes-match-documented-rvs-artefacts.md). What if the peak had turned up somewhere else on the chart?

By his calculation, **every wavelength in Gaia’s published spectrum** would work almost as well with that material. The resemblance to our technology tells us very little about who, if anyone, produced the light.

### Did the extra light come from the star?

Search enough stars and even an unlikely coincidence gets millions of chances to happen. [Craig Vander Galien recovered both peaks](https://github.com/macrogrants/skydex/blob/main/findings/followups/tyc-5808-328-1-gaia-dr4-865nm-transient/independent-check-significance.md), then tried shuffling peaks among stars in a separate sample. Sometimes two landed together by chance and looked as convincing as this pair.

One way to investigate further is to take each observation apart. On both dates, the star’s light crossed three electronic detectors in succession. [Gaia combined their readings](https://gea.esac.esa.int/archive/documentation/GDR4/Gaia_archive/chap_datamodel/sec_dm_spectroscopy/ssec_dm_rvs_epoch_spectrum.html) into the record we can download. Here’s how two very different events could leave the same average.

![In a simplified example, readings of 100, 190 and 100 average to 130. Three readings of 130 give the same average.](/blogs/tutorial/assets/claude-dwarf-planet-gaia-signal/gaia-detectors.svg)

A high-energy particle from space can strike one detector and [leave a bright mark](https://arxiv.org/abs/2612.05093). Light that lasted through the whole crossing should show up on all three. That’s why Buccellato has asked the Gaia team to examine the individual readings.

If all three agreed, we’d have a better reason to look for the light in the sky. A second observatory catching it again would give us the kind of check that Subaru gave Koblischke. Then we could begin to ask what could produce it naturally and what, if anything, points to a civilization.

### What if we had noticed in November?

Nearly seven weeks separated those two readings. We can’t go back to 2016 and ask another observatory to watch that star. But the next time a telescope records something odd, we might have that chance.

Imagine a future survey where an AI assistant can pull together years of observations the evening a strange reading arrives. It could check whether other stars in the same scan showed similar spikes and flag anything unusual while there’s still time to follow up.

If the first reading held up, an astronomer could call another observatory with the exact star and colour to watch for.

A second look at the patch of sky we started with took just sixteen minutes. It gave us the first hint of motion. The third photograph told us the dot was still moving the same way.

For a flash of light, the difference between finding it in November and finding it ten years later is the chance to be watching in December.

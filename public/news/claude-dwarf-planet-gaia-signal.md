# Claude’s dwarf planet candidate and Gaia’s 865.68 nm signal

How long does it take to discover a world after you’ve already photographed it?

For one small world beyond Neptune, it took about **sixteen years**. Telescopes had been picking up its light since 2010. Two separate searches finally put the sightings together in November 2026.

To make that discovery, someone had to gather pictures taken years apart and recognise the same moving dot among thousands of stars. In many of those pictures, the dot was lost in the noise.

This December, two people described how they used AI to look for patterns in that noise. Claude helped one of them find a dwarf planet candidate. A search with Gemini led the other to ask whether a telescope had picked up light from another civilization.

What if we could spot those patterns while there’s still time to point another telescope at them?

## Part one. The world hiding beyond Neptune

In November, Nolan Koblischke, an astrophysics PhD student at the University of Toronto, gave Claude a short assignment. “Please find Planet 9.”

Planet Nine is a large planet some astronomers suspect might be orbiting the Sun far beyond Neptune. Nobody has confirmed that it exists. Koblischke gave Claude a second goal in case that search came up empty. Could it find a smaller world that might qualify as a dwarf planet, like Pluto?

A team at MIT had recently traced a known object back through old telescope images. Koblischke wondered whether the same technique could turn up a world nobody knew to look for.

### What would a planet look like in a photograph?

Think of the pictures of Pluto that show mountains and broad plains of ice. Now take away the spacecraft that flew close enough to photograph them. From this far away, a world hundreds of kilometres across can leave us with a few slightly brighter pixels.

You’ve probably seen the problem in a photo taken on your phone at night. Zoom in on a dark wall and it looks speckled. Take another photo and some of the speckles change places. That variation is one kind of **noise**.

If you took a hundred pictures of the wall and averaged them, much of that grain would fade. A tiny light on the wall would keep brightening the same spot in every picture. Eventually you could make it out.

Now imagine a firefly moving across the wall. Where would you line up the pictures?

That was the problem with the images from NASA’s TESS space telescope. Over the course of a month, a nearby world appears to move against the distant stars. Line up the stars and the little light you have from that world gets spread along its path.

In the illustration below, the green dot is deliberately enlarged. Follow it through five pictures, then see what happens when you slide each picture until the dot lands in the same place.

![Five green dots trace one object’s movement against the stars. Shifting the pictures to follow it brings all five dots together into one bright point.](/news/assets/claude-dwarf-planet-gaia-signal/shift-and-stack.svg)

Astronomers call this **shift and stack**. The difficult part is that the real dot is too faint to follow by eye. You have to guess which way it moved and how fast, combine the pictures, then try another path.

### How Claude narrowed the search

TESS can take more than a thousand pictures of one patch of sky in 27 days. The software Claude wrote tried up to 25,000 paths per patch. At one second per stack, you’d spend nearly seven hours reviewing a single patch. That’s after someone has gathered the pictures and done all the calculations.

Computers have helped astronomers do this work for years. What caught my attention in [Koblischke’s December 8 account](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data) was how Claude tested its own search.

It chose a crowded stretch of the Milky Way where bright stars made faint objects particularly hard to pick out. Removing the stars could leave little smudges behind. A few smudges in the right places could add up to a very convincing dot.

So Claude planted artificial moving objects in real telescope pictures. Since it knew where it had put them, it could try different ways of removing the stars and see which ones let it find the objects again.

Koblischke says the search took under five hours to turn up a promising dot in images from December 2019.

### How could he tell if the dot was real?

The search picked up the dot again in TESS images from 2022 and 2023. Older pictures from telescopes on the ground extended the trail back to 2010. With enough positions and dates, Koblischke could work out a likely orbit around the Sun.

That orbit gave him a prediction he could test. On December 3, 2019, the Subaru Telescope in Hawaii had photographed the area. That picture had played no part in calculating the orbit. Koblischke could mark where the dot ought to be before opening it.

There it was.

[Te Han and his team at MIT](https://arxiv.org/abs/2611.18452) had independently picked up the same object. They called it **TESS TNO-2**. It was about 57 times as far from the Sun as Earth is.

So, did Claude find Planet Nine? No. This world is much smaller, perhaps 700 to 900 kilometres across.

A **dwarf planet** orbits the Sun and shares its neighbourhood with other objects. Its gravity must also be strong enough to pull it into a nearly round shape. That last part is why TESS TNO-2 remains a candidate. We can trace its path across years of pictures and still have no clear view of its shape.

## Part two. Did Gaia see a laser from another civilization?

On November 14, 2016, the European Space Agency’s Gaia spacecraft scanned a star in Aquarius, about 1,120 light-years away. The instrument recorded a little extra light in one very narrow range of colour. On December 31, almost seven weeks later, it recorded something similar.

Ten years later, on December 13, 2026, [Cameron Buccellato suggested](https://x.com/vibecadding/status/2131925470107357308) that the two readings might have come from a laser being used to send power across another solar system. He said he used Google’s Gemini Neon in Antigravity as his main tool to investigate the data.

The two readings are there in the public data. Whether the extra light even came from that star is still an open question.

### What was unusual about the light?

Picture the rainbow a prism makes on a wall. Now imagine measuring how bright every thin strip of that rainbow is. The resulting record is called a **spectrum**. Gaia’s instrument did this for a small range of infrared light, just beyond the red our eyes can see.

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

Even if all three agreed, we’d still need to explain what produced the light. So far, the evidence gives us a reason to look again. It doesn’t establish that another civilization is there.

### What if we had noticed in November?

Nearly seven weeks separated those two readings. We can’t go back to 2016 and ask another observatory to watch that star. But the next time a telescope records something odd, we might have that chance.

Imagine a future survey where an AI assistant can pull together years of observations the evening a strange reading arrives. It could compare the star with its neighbours, check whether the same detector had been misbehaving and flag the observation while there’s still time to follow up.

If the first reading held up, an astronomer could call another observatory with the exact star and colour to watch for.

Koblischke could afford to be sixteen years late. The world was still there, and another telescope had already taken the photograph he needed.

For a flash of light, the difference between finding it in November and finding it ten years later is the chance to be watching in December.

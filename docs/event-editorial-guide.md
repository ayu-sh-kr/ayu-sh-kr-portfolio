# Writing an event brief

Write for a reader deciding whether to attend, which day to reserve, or which talk to follow remotely. A good brief answers those questions from several organiser pages in a few minutes of reading.

## Build the reporting notes

Start with the current edition and city. Save the official overview, detailed programme, speaker abstracts, venue guide and any workshop pages linked by the organiser. For each fact you plan to use, note its source, date checked, site, local time zone and scope. A keynote page can establish who speaks. A venue guide can establish where. Combining them is appropriate when the edition, city and session match.

| Reader question | Evidence to collect | Editorial decision |
| --- | --- | --- |
| What is the event about? | Recurring problems in session abstracts, plus two concrete examples. | Lead with a question or decision that connects the examples. Explain what someone working in the field could learn. |
| How broad is it? | An organiser count with a unit, geography and publication status. | Write “48 workshops accepted for Sydney.” Keep a separate count for invited talks. If the host gives no topic total, describe the subjects represented or explicitly call them your editorial grouping. |
| Who is speaking? | Session listing, name, relevant role, subject, day and time. | Select speakers whose contributions explain the programme. Attribute opinions and predictions to the speaker. A sponsor, organiser or staffed stand alone does not establish a talk. |
| Where and when? | Venue, campus or building, date range, local time zone, and separate online arrangements where applicable. | Give the location once, then flag exceptions beside the session. Distinguish a venue opening time from a talk’s start time. |
| How do the days differ? | A dated programme for every day, including any formally separate pre-event activity. | Give each day a row or short paragraph. Pick one or two representative items and explain their significance. Identify parallel sessions as choices. |

## Turn the sources into an original article

Write the card summary in one or two sentences. Use the event name as the Markdown H1 so the article matches its catalogue entry. In the opening paragraph, connect the subject, audience and scale. Follow with practical attendance details and the day-by-day programme. Use full dates or day-and-date labels and a single explicit time zone for the schedule.

Draft from your reporting notes after closing the source text. Preserve proper names, numbers and times. Reorganise the material around the reader’s decisions and describe the substance of each talk in your own words. A speaker’s job title can explain their perspective, but it cannot supply a missing abstract.

For example, a workshop announcement may give a city-wide total while an individual workshop page gives the day and subject. Put the total in the opening and the named example on its verified day. Avoid dividing the total by two to invent a daily count.

## Write attribution and place links

Use the voice you would use to help someone plan their visit. Give the practical detail first. Routine facts such as talk times can carry a link on the words a reader would naturally follow. Skip sentences written just to announce where you found those facts. Name the organiser or speaker when it matters who made a claim, gave an estimate or flagged a possible change.

For example, write “Several workshops run at the same time. Browse the Friday programme to see what else is on during your session.” Make “Friday programme” a hyperlink to that day’s official schedule. The sentence still helps someone reading it aloud.

When a source fits naturally into a paragraph, hyperlink the relevant words there. Collect remaining references under a **Sources** heading at the end of the article, one descriptive link per bullet. Avoid strings of links after a paragraph and repeating an inline link in Sources. Omit the heading when every reference is already linked in context.

## Handle an incomplete or changing programme

Say which details are confirmed and date the check. If the host has published only scheduling windows, label them as planning windows. If speaker names or session times are pending, say so once, link the official programme and record the organiser’s next update milestone where one exists. For an ongoing event, use the schedule to describe billed sessions. Claims about what a speaker actually announced need a recording, transcript or organiser recap.

## Publish and review

- Keep the article in `public/events/<slug>.md`. Put accompanying media under `public/events/assets/<slug>/` and use root-relative asset paths.
- In `src/configs/events.config.ts`, check the title, summary, keywords, document path, venue, time zone, start and exclusive end. Use the card summary as a standfirst that can also serve as the search description.
- Align the discovery entry in `public/llms.txt` and the canonical route in `public/sitemap.xml`. Run the production build and open the rendered article. Check the single H1, heading order, schedule legibility, source links and social description.
- Before publication, recheck the high-change details against the organiser: speaker substitutions, session times, rooms, streams and the publication status of provisional schedules.

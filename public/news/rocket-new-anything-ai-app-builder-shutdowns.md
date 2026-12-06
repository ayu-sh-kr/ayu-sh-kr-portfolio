# How to migrate your app before Rocket.new and Anything end hosting

A customer who booked an appointment last week expects the same link to work next week. For businesses that built their booking page with Rocket.new or Anything, keeping that promise now means moving the app, its records and its web address. The two builders are ending hosting days apart. If you already have your export, [jump to the builders that can open it](#ai-app-builders-that-can-import-your-existing-code).

## <span data-migration-help>Why Rocket.new is closing and how to export your app</span>

Rocket began in Surat as DhiWise, a developer-tools company. It launched its AI app builder in June 2025 and raised $15 million that September in a round led by Salesforce Ventures. Across its funding rounds, the company raised **$25.2 million** in equity, according to Tracxn figures reported by TechCrunch.

The round that mattered this autumn was the one Rocket couldn’t close. A spokesperson told TechCrunch that investors pulled out after **co-founder and CEO Vishal Virani became seriously ill** and his return was uncertain. Rocket said it had about two months of cash left. Moneycontrol separately reported that investors reviewing the business had questioned its revenue figures. Rocket disputed that account and said the financial review was unfinished.

Rocket told customers on November 28 that it would wind down. December 5 was the last day to use credits to build. Sites hosted by Rocket go offline when the platform closes on **December 31, 2026**, including sites using a domain their owner bought separately.

Owners can download a ZIP to keep the source code or sync it to a GitHub repository they control. To keep a web app running, Rocket’s migration guide shows how to deploy that repository to the owner’s Vercel account. If the app already uses a Supabase project the owner controls, the new deployment can connect to the same database, sign-in service and uploaded files. An owner who only wants to archive the project should save those records separately from the code.

## Anything’s shutdown dates and export options

Anything grew out of Create, a tool for generating app components. Its users wanted to do more than design a screen, so the team built in databases, sign-in, payments and hosting. An $11 million round led by Footwork in September 2025 brought its reported funding to **$19.5 million**.

In an email to customers, Anything said it was taking the company in a new direction. The message announced the end of its app builder and hosting service and left its next product unspecified.

Anything’s editor closes on **December 11, 2026**. Published apps stay online until **January 4, 2027**. Owners on free and paid plans have two options at [Anything’s migration page](https://www.anything.com/migrate). For the guided move to Replit, import one project at a time, run the setup prompt Anything supplies, then publish it. To use another builder or work with a developer, choose the full export. It includes the code, database, uploaded files and credentials for connected services. Owners can still retrieve that archive after hosting ends, until Anything deletes the remaining data on **March 4, 2027**.

Two details matter for a live business. Owners who bought a domain through Anything can request a free move to their own Name.com account by December 11, or start an eligible transfer to another registrar by December 28. If the app takes payments, Anything says to release the Stripe account only after the replacement app is live.

## <span data-migration-help>AI app builders that can import your existing code</span>

The choice depends on what the original builder generated. Rocket uses Next.js for web apps and Flutter for mobile. Anything’s mobile exports use Expo and React Native. If you downloaded Anything’s full archive, set aside the database, uploads and credentials first. Give the new builder the source code, then reconnect the services that code needs.

| Builder | Which export fits | How to keep building |
| --- | --- | --- |
| **v0 by Vercel** | A React web app, including a Next.js site from Rocket | Upload a code ZIP or import the GitHub repository. With repository access, v0 edits the existing files on a branch. You can preview a change and merge it through a pull request. |
| **Bolt.new** | A JavaScript web app or an Expo mobile project from Anything | Put the source in a GitHub repository you can push to, then select it from Bolt’s home page. Bolt opens the files as a project and syncs edits back to GitHub. For a compatible Expo app, you can scan a QR code to try the change on your phone. |
| **Dreamflow** | A Rocket mobile app with its Flutter source | On Pro or higher, choose **Clone Codebase** and open the Flutter repository. You can ask the agent to change a screen and push the edits back to Git. The repository must contain a single Flutter app that runs in a web preview. A mobile-only plugin can prevent the preview from loading. |

**Lovable offers a different route for a web app.** Its *Upload code* option accepts a source ZIP up to 250 MB. Lovable reads the project and rebuilds its pages and behavior on TanStack Start. You can keep developing that version in Lovable. If you move customer accounts to its backend, upload the records separately and tell users they’ll need to verify their email and choose a new password.

## Get help moving your app

If you’re choosing a new host or working out how to move customer accounts, tell me which builder you used and what your app needs to keep doing. I can help you choose a destination and plan the move.

<a data-migration-email href="mailto:hello@ayu-sh-kr.com?subject=Moving%20my%20app%20from%20Rocket.new%20or%20Anything&amp;body=Hi%20Ayush%2C%0D%0A%0D%0AI%20built%20my%20app%20with%20%5BRocket.new%20or%20Anything%5D.%20It%20handles%20%5Bwhat%20the%20app%20does%5D.%0D%0AThe%20part%20I%20need%20help%20moving%20is%20%5Bcode%2C%20customer%20data%2C%20sign-in%20or%20payments%5D.">Email Ayush about your migration</a>.

## How to check the app before switching your domain

Before switching the booking page’s address, the owner can open the new deployment, find an existing appointment and make a fresh booking. Once both work, they can point their domain to the new host or send customers a replacement link.

For someone who booked an appointment, the move belongs to the business that runs the page. A customer can save their confirmation while the app is available and ask the business whether the same link will still work. If the owner keeps the domain and carries the records over, the customer can return to the familiar address and find their booking.

## Sources

- [TechCrunch’s interview with Rocket about the wind-down](https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/)
- [Moneycontrol on Rocket’s funding talks and customer shutdown notice](https://www.moneycontrol.com/news/business/startup/ai-vibe-coding-startup-rocket-new-informs-users-it-is-shutting-down-by-end-of-year-14091142.html)
- [Rocket’s guide to moving a web project to your own Vercel account](https://docs.rocket.new/help/migrate-to-vercel/code-download/)
- [Rocket’s guide to its hosting and backend services](https://docs.rocket.new/help/faq/)
- [Anything’s account of its origins and Series A](https://www.createanything.com/blog/anything-series-a)
- [Tech Funding News on Anything’s total funding](https://techfundingnews.com/anything-raises-11m-series-a-no-code-ai-app-development/)
- [Excerpt from Anything’s customer email](https://news.ycombinator.com/item?id=50767181)
- [Anything’s closure dates and project migration guide](https://www.create.xyz/docs/closure)
- [v0’s ZIP upload and GitHub import options](https://v0.app/docs/faqs)
- [How v0 edits an imported repository](https://v0.app/docs/git-import)
- [Bolt’s GitHub import and sync](https://support.bolt.new/integrations/git) and [Expo device preview](https://support.bolt.new/integrations/expo)
- [Anything’s Expo and React Native source exports](https://tpc.anything.com/task/blog/ai-app-builder-full-source-code-export)
- [Dreamflow’s Flutter import requirements and Git plans](https://docs.dreamflow.com/integrations/git/)
- [How Lovable rebuilds an app from a source ZIP](https://docs.lovable.dev/features/projects/import-project)

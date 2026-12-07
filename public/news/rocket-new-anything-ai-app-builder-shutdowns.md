# How to migrate your app before Rocket.new and Anything end hosting

A customer opens last week’s confirmation email to reschedule an appointment. For that link to work after a hosting change, it has to reach the new site, and the site has to find the original booking. Businesses that built their apps on Rocket.new or Anything have a few weeks to make that move before the two platforms end hosting.

Both builders let owners take their work with them. What comes with the export depends on where the app keeps its data. If you already have your files, [compare the builders that can open your project](#ai-app-builders-that-can-import-your-existing-code).

## Rocket.new’s wind-down and what owners can take with them

Rocket began in Surat as DhiWise and launched its AI app builder in June 2025. The platform generated Next.js sites and Flutter mobile apps. That September, Salesforce Ventures led a $15 million funding round. Rocket raised $25.2 million in equity overall, according to Tracxn figures reported by TechCrunch.

A Rocket spokesperson told TechCrunch that investors withdrew from a planned round after **co-founder and CEO Vishal Virani became seriously ill**. The company said it had about two months of cash left. Moneycontrol separately reported that prospective investors had questioned Rocket’s revenue figures. Rocket disputed that account and said the financial review was still underway.

Rocket notified customers on November 28. December 5 was the last day to use build credits. Owners have until the platform closes on **December 31, 2026** to download their code as a ZIP or sync it to a GitHub repository they control.

For a web app, Rocket’s guide walks through deploying that repository to a personal Vercel account. If you already own the Supabase project behind the app, you can connect the new deployment to the same database, sign-in service and file storage. Those records live in Supabase, so an offline archive needs a separate copy of them. A custom domain can move with the site once you point it at the new host.

## Anything’s editor, hosting and export deadlines

Anything grew out of Create, a tool for generating app components. It brought databases, sign-in, payments and hosting into the builder so users could publish a working app from the editor. An $11 million round led by Footwork in September 2025 brought its reported funding to $19.5 million. In its shutdown email, Anything told customers it was taking the company in a new direction.

The editor closes on **December 11, 2026**. Published apps run until **January 4, 2027**, and exports remain available until **March 4, 2027**, when Anything deletes the remaining project data.

Free and paid accounts can use [Anything’s migration page](https://www.anything.com/migrate). The guided Replit move handles one project at a time. Import the project, give Replit Agent the setup prompt Anything supplies, then publish. If you want to use another builder or hand the app to a developer, choose the full export. Anything emails you a ZIP containing the code, database, uploaded files and credentials for connected services.

If you bought your domain through Anything, request a free move to your own Name.com account by December 11. For a domain at least 60 days old, you can also start a transfer to another registrar by December 28. If the app takes payments, release the Stripe account after the replacement is live. Releasing it stops payment requests through Anything.

## AI app builders that can import your existing code

Start with the framework in your export. Rocket generates Next.js for the web and Flutter for mobile. Anything’s mobile projects use Expo and React Native. For an Anything archive, extract the source for the builder and keep the database, uploads and credentials separate so you can reconnect them to the new app.

| Builder | Which export fits | How to keep building |
| --- | --- | --- |
| **v0 by Vercel** | A React web app, including a Next.js site from Rocket | Upload a source ZIP or import a GitHub repository. With GitHub connected, v0 edits the files on a branch so you can preview changes and merge them through a pull request. |
| **Bolt.new** | A JavaScript web app or an Expo mobile project from Anything | Import a GitHub repository you can push to. Bolt syncs your edits back to GitHub. For a compatible Expo app, scan the preview’s QR code to try a change on your phone. |
| **Dreamflow** | A Rocket mobile app with Flutter source | On Pro or higher, use **Clone Codebase** to open the repository, edit the app and push changes back to Git. The repository must contain one Flutter app that runs in a web preview. A mobile-only plugin can prevent that preview from loading. |

**Lovable** takes a different approach. Upload a source ZIP of up to 250 MB and it rebuilds the web app on TanStack Start. You can continue editing that version in Lovable. If you move customer accounts to its backend, import the records separately and let users know they’ll need to verify their email and choose a new password.

## Get help moving your app

If you need a hand choosing a host or moving customer accounts, tell me which builder you used and what the app does for your customers.

<a data-migration-email href="mailto:hello@ayu-sh-kr.com?subject=Moving%20my%20app%20from%20Rocket.new%20or%20Anything&amp;body=Hi%20Ayush%2C%0D%0A%0D%0AI%20built%20my%20app%20with%20%5BRocket.new%20or%20Anything%5D.%20It%20handles%20%5Bwhat%20the%20app%20does%5D.%0D%0AThe%20part%20I%20need%20help%20moving%20is%20%5Bcode%2C%20customer%20data%2C%20sign-in%20or%20payments%5D.">Email Ayush about your migration</a>.

## Before you switch the address

For the booking page, start on the new host with an appointment made before the move. Open it, reschedule it and check that the new time appears when you reopen it. Then make a new booking and check that it appears alongside the old ones.

If customers already use your own domain, keep the booking page at the same path, point the domain at the tested deployment and open a link from an old confirmation email. If they use an address supplied by the builder, send them the replacement link before hosting ends. Either way, a customer with an appointment can pick up where they left off.

## Sources

- [TechCrunch’s interview with Rocket about the wind-down](https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/)
- [Moneycontrol on Rocket’s funding talks and customer shutdown notice](https://www.moneycontrol.com/news/business/startup/ai-vibe-coding-startup-rocket-new-informs-users-it-is-shutting-down-by-end-of-year-14091142.html)
- [Rocket’s guide to moving a web project to your own Vercel account](https://docs.rocket.new/help/migrate-to-vercel/code-download/)
- [Rocket’s guide to its hosting and backend services](https://docs.rocket.new/help/faq/)
- [Anything’s account of its origins and Series A](https://www.createanything.com/blog/anything-series-a)
- [Tech Funding News on Anything’s total funding](https://techfundingnews.com/anything-raises-11m-series-a-no-code-ai-app-development/)
- [Excerpt from Anything’s customer email](https://news.ycombinator.com/item?id=50767181)
- [Anything’s closure dates and project migration guide](https://www.anything.com/docs/closure)
- [v0’s ZIP upload and GitHub import options](https://v0.app/docs/faqs)
- [How v0 edits an imported repository](https://v0.app/docs/git-import)
- [Bolt’s GitHub import and sync](https://support.bolt.new/integrations/git) and [Expo device preview](https://support.bolt.new/integrations/expo)
- [Anything’s Expo and React Native source exports](https://tpc.anything.com/task/blog/ai-app-builder-full-source-code-export)
- [Dreamflow’s Flutter import requirements and Git plans](https://docs.dreamflow.com/integrations/git/)
- [How Lovable rebuilds an app from a source ZIP](https://docs.lovable.dev/features/projects/import-project)

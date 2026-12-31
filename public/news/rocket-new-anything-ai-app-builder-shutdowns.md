# How to migrate your app from Rocket.new or Anything

<div class="migration-checklist">

## Migration checklist

1. Export from [Rocket.new](#how-to-recover-a-rocket.new-project) or [Anything](#where-to-move-an-anything-app).
2. Back up data, files and keys.
3. Deploy and test sign-in and checkout.
4. Update your [domain’s DNS](#how-to-check-the-app-before-switching-your-domain).

</div>

## How to recover a Rocket.new project

In its November 28 [shutdown notice](https://www.moneycontrol.com/news/business/startup/ai-vibe-coding-startup-rocket-new-informs-users-it-is-shutting-down-by-end-of-year-14091142.html), Rocket.new said it would close on **December 31, 2026**. Owners lose access to projects when the platform closes. Sites that Rocket hosts go offline even if you bought the domain yourself.

If the dashboard still opens, go to **Preview → … → Code** in a browser and [download the project ZIP](https://docs.rocket.new/help/migrate-to-vercel/code-download/). You can also [sync the project to GitHub](https://docs.rocket.new/help/migrate-to-vercel/github-sync/). [Rocket’s FAQ](https://docs.rocket.new/help/faq/) lists both options as paid features.

If you’ve lost access, look for the most recent copy in your downloads or GitHub history. Check that it includes your last published change before you deploy it.

### Deploy a Rocket.new web app on Vercel

If you have a ZIP, extract it and upload the source to a private GitHub repository. Leave out any credentials. In your own Vercel account, import that repository.

Rocket’s [exported environment files contain placeholders](https://docs.rocket.new/build/editor/code/). Get the real keys from each service and set them as environment variables on the host.

If you control the original Supabase project, reconnect the app to it. That keeps your accounts, records and uploaded files in place. Check that the sign-in redirect points to the new site.

### Replace Rocket’s AI services in a mobile app

In a Flutter app, check `env.json` for AI features that call Rocket’s servers. Those calls will fail even on a phone that already has the app installed. [Rocket’s mobile migration guide](https://docs.rocket.new/help/migrate-mobile-app/) shows how to host the functions yourself. Replace their URLs and ship an update.

## Where to move an Anything app

Anything closed its editor on December 11, 2026. Published apps go offline on **January 4, 2027**. You can still [export your projects](https://www.anything.com/migrate) after that date. Download them before **March 4, 2027**, when Anything permanently deletes the remaining projects, databases, assets and secrets.

Anything’s [closure guide](https://www.anything.com/docs/closure#move-your-app) now lists **Vibecode** alongside Replit and the full file export. All three routes are open to free and paid accounts. The upload limits apply to one project ZIP at a time.

<div class="schema-comparison">

| Destination | Best fit | What to import |
| --- | --- | --- |
| [Replit](https://replit.com/import) | Web or mobile app | Anything ZIP up to **200 MB** |
| [Vibecode](https://www.vibecodeapp.com/anything) | Mobile app, especially one already in stores | Anything ZIP up to **5 GB** |
| Your own host | A custom deployment or a handoff to a developer | Full export, with separate setup for data and services |

</div>

### How to move from Anything to Replit

On Anything’s migration page, choose **Replit → Continue to Replit**. Export one project and copy the setup prompt.

**If the ZIP exceeds 200 MB**, follow [Replit’s instructions for large exports](https://docs.replit.com/build/import-from-providers). Export the code and secrets first, then download the database and assets separately.

In Replit’s importer, select **Anything**, upload your ZIP and paste the prompt into Replit Agent. Restore the records and files, then add any missing keys in Secrets. If you use Stripe, [reconnect it manually](#when-to-release-stripe-on-anything).

### Moving a published mobile app to Vibecode

Vibecode accepts up to **5 GB** per ZIP. For a 600 MB mobile project, that means one upload on Vibecode or separate exports for Replit.

Choose **Export** in Anything, download the ZIP and open it in Vibecode’s importer. Follow the setup prompts and test sign-in on a phone.

An installed app can still open after January 4 while requests to Anything’s servers fail. To keep the existing iOS listing, use the same bundle ID and submit the new build as an update in the original App Store Connect record.

### A full backup for another host

Choose **Export → Continue to export**, select the projects and click **Export selected**. Anything emails a download link. Open the ZIP and check for source code, database files, uploads and secrets. Keep this archive private. The Code tab’s **Download Project** option only gives you the code.

## AI app builders that can import your existing code

If you want to keep editing the source, check the framework first. Rocket generates Next.js web apps and Flutter mobile apps. [Anything’s mobile projects use Expo and React Native](https://tpc.anything.com/task/blog/ai-app-builder-full-source-code-export). Before uploading code to one of these builders, remove credentials and customer data from the copy you share.

<div class="schema-comparison">

| Builder | Source | What happens next |
| --- | --- | --- |
| [v0 by Vercel](https://v0.app/docs/faqs) | React or Next.js ZIP or GitHub repository | With write access, v0 puts changes on a [separate branch](https://v0.app/docs/git-import) for review. |
| [Bolt.new](https://support.bolt.new/integrations/git) | JavaScript or Expo repository you can push to | Bolt syncs edits to GitHub. You can preview compatible apps in [Expo Go](https://support.bolt.new/integrations/expo). |
| [Dreamflow](https://docs.dreamflow.com/integrations/git/) | One Flutter app in a Git repository | On Pro or higher, use **Clone Codebase**. Mobile-only plugins can break the web preview. |
| [Lovable](https://docs.lovable.dev/features/projects/import-project) | Web source ZIP up to 250 MB | Lovable rebuilds the app on TanStack Start. Import records separately. Users you move to its backend need new passwords. |

</div>

## How to check the app before switching your domain

Use an existing account on the new deployment. For a booking app, check that an old appointment still appears. Make a test booking, sign out and sign back in. You should see both appointments exactly once.

If you copied the database, check for bookings that arrived after the export. Pause new bookings briefly while you bring those last records across.

Update your domain’s DNS records to point to the new host. If customers use a `.created.app` address, send them the replacement link before January 4. The old link can stop working that day.

If you bought your domain through Anything, its recommended dates for a move to Name.com (December 21) or another registrar (December 28) have passed. Check **Domains** in your team account and contact Anything if you still lack access.

## When to release Stripe on Anything

Anything’s built-in payment connection doesn’t transfer in the ZIP. Reconnect Stripe manually on Replit and [test checkout in a Stripe sandbox](https://docs.stripe.com/testing). Check that the app marks the order as paid.

**Release Stripe last.** Wait until the new app is live and verified. Then return to Anything’s migration page and choose **Payments → Release Stripe account**. That stops Anything from processing new charges. [Replit warns](https://docs.replit.com/build/import-from-anything) that payments may pause briefly during the switch.

## Get help moving your app

If you’re choosing a new host or working out how to move customer accounts, tell me which builder you used and what your app needs to keep doing. I can help you choose a destination and plan the move.

<a data-migration-email href="mailto:hello@ayu-sh-kr.com?subject=Moving%20my%20app%20from%20Rocket.new%20or%20Anything&amp;body=Hi%20Ayush%2C%0D%0A%0D%0AI%20built%20my%20app%20with%20%5BRocket.new%20or%20Anything%5D.%20It%20handles%20%5Bwhat%20the%20app%20does%5D.%0D%0AThe%20part%20I%20need%20help%20moving%20is%20%5Bcode%2C%20customer%20data%2C%20sign-in%20or%20payments%5D.">Email Ayush about your migration</a>.

Please leave ZIP files, passwords and customer records out of the email. You can also review my [consulting options and pricing](/pricing/).

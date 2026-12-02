# Subscriber.dev runs email workflows through your own provider

An email provider can deliver a welcome message. Your app still has to decide who gets it, when the follow-up goes out, and whether anything has changed since it was scheduled. The maker of Kan [introduced Subscriber.dev](https://news.ycombinator.com/item?id=50715512) after looking for a less expensive way to run onboarding emails and a monthly changelog. He wanted something he could self-host and connect to a sending account he already used.

Subscriber.dev puts those rules in one place. It runs **lifecycle emails**, such as a welcome sequence triggered by a signup, and one-off broadcasts, such as a changelog sent to a selected group. The app supplies the event; Subscriber.dev keeps track of the emails still due.

## What happens when a trial turns into a subscription?

A new trial starts a sequence: send a welcome email today and a reminder before the trial ends. If the customer subscribes before the reminder is due, Stripe sends a conversion event. Subscriber.dev matches that event to a **stop rule** and cancels the pending reminder. Instead of writing a scheduled job that checks who has paid before each send, the developer sets that rule in the workflow. The run history shows which emails went out and which were skipped.

## What stays with your email provider?

Subscriber.dev decides **what to send and when**. Your connected Resend, Postmark, Amazon SES, Cloudflare Email or SMTP account delivers it. The [self-hosted community edition](https://github.com/kanbn/subscriber.dev#self-hosting) is AGPL-licensed and adds a Subscriber.dev footer to emails. Paid hosted plans charge for running the workflows; delivery is billed separately by your provider.

If all you send is a weekly roundup, a scheduled send may be enough. The value shows up when the next message depends on what the customer does between emails.

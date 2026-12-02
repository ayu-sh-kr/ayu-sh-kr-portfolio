# Subscriber.dev runs email workflows through your own provider

A trial reminder makes sense until the customer pays. After that, the app has to know to cancel it. The maker of Kan [introduced Subscriber.dev](https://news.ycombinator.com/item?id=50715512) on December 1 to handle that kind of **lifecycle email**: messages triggered by what someone does in your product.

## A Stripe event can stop the next email

An app can start a workflow through the API when someone signs up. The workflow sends a welcome email, waits a few days, then queues the next message. If Stripe reports that the trial converted, an **exit condition** cancels the remaining steps. The run history shows what went out and why the rest stopped.

The same tool can send a one-off broadcast to subscribers who match a tag or attribute. Developers can manage workflows from the CLI or API, and use the web editor for email copy.

## Keep your email provider

Subscriber.dev handles the audience, timing and workflow rules. **Resend, Postmark, Amazon SES, Cloudflare Email or your SMTP server** handles delivery through the account you connect. With the [AGPL-licensed community edition](https://github.com/kanbn/subscriber.dev#self-hosting), you run the workflow service yourself and its emails carry a Subscriber.dev footer. On the paid hosted plans, Subscriber.dev charges for the workflow service and your provider bills separately for delivery.

If your app sends a weekly roundup, a scheduled send may be all you need. Subscriber.dev makes more sense when the next email depends on what the customer does between sends, like paying for a trial before the reminder goes out.

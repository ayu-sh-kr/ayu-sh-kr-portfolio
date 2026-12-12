# Haraka v4 saves mail before saying it was accepted

An application hands a receipt to its mail server. The server answers `250`, and the application moves on. If the destination mail server is temporarily unavailable, the relay still has a job to do: keep that receipt and try again. **Haraka v4**, now in alpha, makes the queue write durable before it sends that first success reply. The same release line also adds a separate package for teams that want to host the mailbox where a message is read.

## What happens between acceptance and delivery

Haraka is a Node.js mail server that uses SMTP to receive and forward messages. Its plugins run at points such as recipient validation and message acceptance. After the server accepts the recipient and receives the message body, the default v4 relay path saves the message to a queue and syncs that write to disk before replying `250`. A delivery worker then takes the message from the queue and contacts the destination server. A temporary failure leaves the message queued for a later attempt.

![Haraka accepts an SMTP submission after saving it to a durable queue. A delivery worker tries the destination separately and retries temporary failures.](/news/assets/haraka-v4-durable-smtp-mail-suite/smtp-acceptance.svg)

That first reply tells the application that its relay has taken responsibility. The destination server's reply comes later. Track the two separately when an application needs to distinguish mail it handed off from mail the relay actually delivered.

## A relay and a mailbox suite

The [v4 branch](https://github.com/haraka/Haraka/tree/v4) packages the TypeScript rewrite in two parts. The standalone SMTP server is on npm as `haraka@next`, alongside the stable 3.x line. The `haraka-suite` package is available at the same v4 alpha version and adds local mail storage and delivery, Sieve filtering rules, mailbox access through IMAP and JMAP, and a webmail and admin interface. A team sending application receipts can evaluate the relay on its own. A team hosting inboxes can use the suite to receive messages and let people read them.

## What syncing the queue costs

Haraka's [maintainer benchmark](https://github.com/haraka/Haraka/blob/v4/docs/BENCHMARKS.md#smtp-in--spool--relay-to-the-sink-2-kb-50-sessions-100-messages-per-session) relayed 2 KB messages to a controlled sink over 50 sessions. It ran on a pair of AWS c7i.4xlarge instances with gp3 storage and no spam or authentication filtering. These are median rates from the project's runs.

| Relay configuration | Accepted per second | Delivered per second |
| --- | ---: | ---: |
| Haraka v4, disk sync on | 2,765 | 2,612 |
| Haraka v4, disk sync off | 8,879 | 8,471 |
| Postfix, disk sync on | 3,825 | 3,040 |

Turning off disk sync raised throughput in that setup, but a power loss can then discard recently acknowledged messages. For the receipt in the opening, the useful staging test is to have a test destination defer it once, restart the relay, and check that the queued message reaches the destination when it becomes available. That tests the responsibility the first `250` handed over.

## Sources

- [Haraka v4 changelog and alpha release dates](https://github.com/haraka/Haraka/blob/v4/CHANGELOG.md)
- [Standalone package versions](https://www.npmjs.com/package/haraka?activeTab=versions) and [mail suite on npm](https://www.npmjs.com/package/haraka-suite)
- [Haraka v4 durability and local delivery](https://github.com/haraka/Haraka/blob/v4/docs/guide/README.md#durability-fsync)
- [Haraka's relay benchmark and test setup](https://github.com/haraka/Haraka/blob/v4/docs/BENCHMARKS.md)

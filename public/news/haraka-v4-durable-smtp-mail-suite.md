# When Haraka v4 sends SMTP 250 and what it means for queued mail

An order receipt can still be waiting in a mail queue after the shop’s app gets a success reply. If the recipient’s mail server is temporarily unavailable, the relay holds the receipt and tries again. **Haraka v4**, now in alpha, syncs the queued message to disk before sending that first success reply.

## What does SMTP 250 confirm in Haraka v4?

Haraka is a Node.js SMTP server. Plugins can run at points such as recipient validation and message acceptance. Once the relay receives the full message, it writes it to the on-disk queue, syncs the file and its directory, and then replies with SMTP status `250`.

![A receipt enters Haraka’s SMTP listener and is synced to the disk queue before the relay returns 250. The delivery worker keeps the receipt queued after a temporary failure and relays it on the retry.](/news/assets/haraka-v4-durable-smtp-mail-suite/smtp-acceptance.svg)

A delivery worker then contacts the recipient’s mail server. On a temporary failure, the message stays queued for another attempt. The first `250` means Haraka has taken responsibility for the message. A later success reply from the destination confirms that the next server accepted it.

If a customer asks where the receipt went and your app recorded that first `250`, check the relay’s most recent delivery attempt. Sending a second receipt at this point risks a duplicate if the first one is still queued.

## The SMTP server and mailbox suite

The v4 branch splits the TypeScript rewrite into two packages. The standalone SMTP server is available as `haraka@next`, with the stable 3.x line on npm’s default tag. For teams hosting inboxes, `haraka-suite` adds local mail storage and delivery, Sieve rules for filtering mail, IMAP and JMAP access for clients, and webmail and admin interfaces. Both packages are available at `4.0.0-alpha.3`.

## What syncing the queue costs

Haraka’s maintainers relayed 2 KB messages over 50 SMTP sessions, with 100 messages per session. They used a pair of AWS c7i.4xlarge instances with gp3 storage and ran with mail filtering off. The acceptance rate counts successful SMTP acknowledgements during the load. The relay rate covers the time from the start of the load until the last message reaches the receiving test server.

| Relay configuration | Accepted (msg/s) | Relayed (msg/s) |
| --- | ---: | ---: |
| Haraka v4, disk sync on | 2,765 | 2,612 |
| Haraka v4, disk sync off | 8,879 | 8,471 |
| Postfix, disk sync on | 3,825 | 3,040 |

With disk sync off, Haraka accepted just over three times as many messages per second in this test. The relay can acknowledge a message while its queue entry is still in the operating system’s cache, so a power loss can erase a receipt the app has already handed off. For that receipt, a useful staging check is to have the destination defer it once, restart Haraka, and confirm that the relay picks up the queued message and tries again.

## Sources

- [Haraka v4 changelog](https://github.com/haraka/Haraka/blob/v4/CHANGELOG.md)
- [Haraka on npm](https://www.npmjs.com/package/haraka?activeTab=versions) and [Haraka Suite on npm](https://www.npmjs.com/package/haraka-suite)
- [Haraka v4 queue and mailbox durability](https://github.com/haraka/Haraka/blob/v4/docs/guide/README.md#durability-fsync)
- [Maintainer measurements and relay test setup](https://github.com/haraka/Haraka/blob/v4/docs/BENCHMARKS.md#smtp-in--spool--relay-to-the-sink-2-kb-50-sessions-100-messages-per-session)

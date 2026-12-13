# Cloud Native Prague #34: AI Requests and Observability

When an AI assistant takes ten seconds to reply, how much of that time did the model spend generating the answer? The application may also have searched for documents, called another service or retried a failed request.

On **Monday, 14 December**, Cloud Native Prague will look at that delay from two angles. The first talk follows the work behind a single request. The second explores how engineers can tell what happened while the user waited.

## Programme at Prusalab

| Prague time (CET) | Session |
| --- | --- |
| 17:30 | Doors open |
| 18:00–18:10 | Welcome |
| 18:10–19:00 | How AI is changing the shape of a request |
| 19:00–19:45 | Observability for AI systems |

## Following a request

A server log might show that the request succeeded and took ten seconds. A trace breaks that time down by operation. It can show when the search finished, when the model started responding and whether the application had to call a tool twice.

That sequence matters when two equally slow replies have different causes. A faster model might help with one, while the other spends most of its time waiting for a search result.

## Attend in Prague or online

Both talks are in English at **Prusalab, Partyzánská 188/7**. [Get a free ticket](https://ocgroups.dev/cncf/group/tcpxnxq/event/gpau385) to attend in person or receive the YouTube livestream link. The chapter will also publish recordings on its YouTube channel.

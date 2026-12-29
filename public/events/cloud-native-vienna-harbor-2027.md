# Cloud Native Vienna explores image signing and scanning with Harbor

If you’re coming to **Cloud Native Vienna** for the Harbor session, set aside **19:00–19:45 CET on Wednesday, 20 January 2027**. David Hondl of Dynatrace will follow the container images that travel from a build pipeline to a deployment.

[RSVP on Meetup](https://www.meetup.com/cloud-native-computing-vienna/events/317918642/) for the evening at PDTS GmbH, Moeringgasse 20, 1150 Vienna. Doors open at 17:30, with a welcome at 17:55. As of 28 December 2026, the organisers have yet to announce the speaker and topic for the 18:00 talk. A break at 18:45 separates the two sessions.

## What can a registry tell you about an image?

Hondl’s talk, *Find Your Safe Harbor*, explores how teams distribute Open Container Initiative (OCI) artifacts through Harbor, a registry that stores images and their signatures.

An image can carry a valid signature and still contain a vulnerable package. [Verifying the signature](https://goharbor.io/docs/main/working-with-projects/working-with-images/sign-images/) helps establish that the image matches what a trusted signer signed. A [vulnerability scan](https://goharbor.io/docs/main/administration/vulnerability-scanning/) checks its contents against known issues. A new disclosure can change the scan result even when the image itself hasn’t changed.

Networking follows Hondl’s talk at 19:45. The meetup ends at 21:30 CET.

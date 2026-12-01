# CIRG reviews Anthropic’s quantum attack on lattice cryptography

On November 30, the **Cryptography Incident Review Group** (CIRG) published its first assessment. Anthropic found a new theoretical quantum attack on a family of mathematical problems behind several post-quantum standards. For the versions in use today, CIRG says the new attack would take far more computation than the best known alternatives, which are themselves out of practical reach.

## What changes for ML-KEM and ML-DSA

[ML-KEM](https://csrc.nist.gov/pubs/fips/203/final) helps two systems establish a shared secret; [ML-DSA](https://csrc.nist.gov/pubs/fips/204/final) lets them create and verify digital signatures. Both NIST standards rely on structured lattices. CIRG says the result changes how quickly researchers expect security to rise if those mathematical problems are scaled up in a particular way. Whether later work can turn that insight into a faster attack on the standards as deployed is still open.

Anthropic reported no improvement in attacks on mainstream lattice systems using ordinary computers. CIRG also pointed to separate results that support the security of systems built on **unstructured lattices**, a different family.

## From private review to public guidance

CIRG says Anthropic shared the findings with several of its members on November 16, the day the [Lattice Frontier Workshop](https://latticefrontier.org/#program) began at MIT. The public assessment now explains what the reviewers found and what operators should do. That is the role of the [independent group](https://cirg.org/): help researchers disclose findings and give affected teams enough context to respond.

For teams moving to post-quantum cryptography, CIRG’s advice is to **keep migrating**. It recommends choosing the highest security level the application can support, considering hybrids that combine different mathematical approaches, and making algorithms replaceable. For a service that signs software updates, that last point means planning for both the signer and the clients that verify its signatures to adopt a replacement.

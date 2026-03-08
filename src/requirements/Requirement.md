### Requirement

A statement of intent for an asset, ideally in the form "The asset MUST..."

- …be reviewed every 6 months
- …be scanned by DAST tooling
- …have a P99 response time under 2000ms
- …pass associated unit tests

It’s worth noting some of these _Requirements_ are ‘version specific’ and some
are ‘version agnostic’ (and instead based on time)

These _Requirements_ MUST be proven / disproven by a single piece of evidence;
allowing for a clear view on wether a requirement is currently met, or not met.

Complex _Requirements_ SHOULD be decomposed and expressed as a series of smaller
statements in order to allow for better evidencing

_Requirements_ SHOULD be tied to a behavior of the system, and business logic
should instead be included in _Policies_

```jsonc
:[Requirement Type Definition](./requirement.jtd.jsonc)
```

A few example requirements can be found below

```yaml
:[Biyearly Review](./biyearly-review.yaml)
---
:[Response Time](./response-time.yaml)
---
:[Storage account replication](./storage-account-geo.yaml)
```

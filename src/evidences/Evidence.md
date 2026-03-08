### Evidence

Evidence is an assertion that a specific requirement is met (or not) for a
specific asset (and OPTIONALLY version) at a specific time.

For example:

- Unit tests passing on a CI pipeline
- A health check responding successfully
- A digital sign off on a document

In the event that _Evidence_ is created for an asset that doesn't exist,
implementations MUST create an orphaned asset with no metadata, rather than
rejecting the _Evidence_.

In the event that _Evidence_ is created for a _Requirement_ that doesn't exist,
implementations MUST reject the _Evidence_, this is to help find problems where
effort is expended proving that a _Requirement_ is met, but the _Requirement_
isn't actually needed.

```jsonc
:[Evidence Type Definition](./evidence.jtd.jsonc)
```

A few example evidences can be found below

```yaml
:[Storage Account Geo](./storage-account-geo.example.yaml)
---
:[Response Time P99](./response-time-p99.example.yaml)
---
:[Bi-Yearly Review](./biyearly-review.example.yaml)
---
:[Orphan Asset](./orphan-asset.example.yaml)
```

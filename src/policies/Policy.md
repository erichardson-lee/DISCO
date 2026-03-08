### Policy

A policy is simply a collection of requirements; as dictated by business needs.
This is to simplify in the administration of assigning requirements to assets.

For example:

- All SOPs must
  - Have changes approved by a human reviewer
  - Pass a spell check
  - Be reviewed every 6 months

- All applications must
  - Pass DAST scans
  - Not use packages with CVEs
  - Have a P99 response time under 2s
  - Pass unit tests
  - Pass an external Pen Test every 6 months

Where requirements live as their own "absolute" things (e.g. A document is
reviewed, or it isn't), policies instead encapsulate the business logic
surrounding a set of requirements.

```jsonc
:[Policy Type Definition](./policy.jtd.jsonc)
```

A few example policies can be found below

```yaml
:[ISMS Documents](./isms-document.example.yaml)
---
:[IBS Storage Account](./storage-account.example.yaml)
```

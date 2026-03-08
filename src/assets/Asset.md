### Asset

An _Asset_ is a thing, it can be physical, digital, logical etc. that needs
security compliance checks tab against it.

For example:

- A standard operating procedure
- An application
- An external service
- Development tooling

As far as other Objects are concerned, an _Asset_ is just an opaque identifier;
the _Asset_ object is simply a container for metadata that can be consumed by
clients.

Implementations MUST allow _Evidence_ to be linked to _Assets_ that don't yet
exist; if a non-existent _Asset_ is referenced, the implementations MUST create
an _Asset_ for future usage

```jsonc
:[Asset Type Definition](./asset.jtd.jsonc)
```

A few example assets can be found below

```yaml
:[Storage Account Example](./storage-account.example.yaml)
---
:[Orphan Example](./orphan.example.yaml)
---
:[Procedure Example](./procedure.example.yaml)
```

As addressed before, assets exist outside the context of DISCO, and as such
implementations MUST NOT draw any meaning from the identifier in use.

That said, it is RECOMMENDED that consumers create a standard naming scheme
internally and stick to it, implementations MAY provide tools to aid in this.

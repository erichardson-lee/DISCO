# Digital Infrastructure Security & Compliance Objects ${VERSION}

> [!IMPORTANT]
> I (Edward) wrote this version 0.1 pretty much as a stream of conciousness
> directly to markdown.
>
> Please consider this as an draft, and I very much would appreciate comments.

## Overview

As the name implies, DISCO is a standardised object model for digitally
representing security & compliance in a computer readable format.

```mermaid
---
title: DISCO overview
---
erDiagram
  Asset }o--o{ Policy : "Asset Policies"
  Requirement }o--o{ Policy : "Policy Requirements"
  Evidence }o--|| Asset : "Evidence Asset"
  Evidence }o--|| Requirement : "Evidence Requirement"
```

## Object Specifications

> The key words "MUST", "MUST NOT", "REQUIRED", "SHALL", "SHALL NOT", "SHOULD",
> "SHOULD NOT", "RECOMMENDED", "MAY", and "OPTIONAL" in this document are to be
> interpreted as described in [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119)

When defining the structure of an object, I have decided to use
[RFC 8927](https://www.rfc-editor.org/info/rfc8927) JSON Type Definitons this is
due to it's relative simiplicity when compared to JSON Schema, and it's closer
mapping to the underlying data structures that will be used when implementing
the code

In addition, the urn namespace `urn:disco` is in use in this document for the
ids of various objects, while RECOMMENDED, the use of this urn scheme MUST NOT
be enforced by implementations, and instead implementations MUST treat the IDs
as opaque strings

:[Asset Specification](./assets/Asset.md)

:[Requirement Specification](./requirements/Requirement.md)

:[Policy Specification](./policies/Policy.md)

:[Evidence Specification](./evidences/Evidence.md)

## Metadata

As you may have noticed by now, every object has a "metadata" object, this is to
allow for the extensions on this specification for additional information.

For example, asset ownership could be handled in an extension; or the concept of
policies having conditional requirements, all driven through these metadata
fields.

For now, however, these SHOULD be treated as just a dictionary of string,string
pairs.

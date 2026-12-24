---
title: Base42 Persian
description: A compact encoding experiment using the Persian alphabet and digits.
tags: [Encoding, Python, Algorithms]
order: 8
status: Open source
repository: https://github.com/QM4RS/Base42-Persian
---
## Concept

Base42 Persian explores a textual representation using 32 Persian alphabet characters and 10 digits. The alphabet supplies 42 symbols for a radix-42 representation.

## Logic

Encoding maps a numerical representation to radix-42 digits using the project's alphabet; decoding reverses the mapping. The alphabet order is part of the encoding format and must be kept consistent.

```text
Input representation → radix conversion → Persian symbols
Persian symbols → inverse mapping → original representation
```

## Trade-offs

A non-ASCII alphabet offers a distinctive visual representation but introduces Unicode normalization, font rendering and right-to-left display considerations. Encoding is not encryption, authentication or compression by itself. Use established cryptographic primitives for confidentiality or integrity.

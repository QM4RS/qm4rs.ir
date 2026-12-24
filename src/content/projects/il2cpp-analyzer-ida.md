---
title: Il2CppAnalyzer-IDA
description: IDAPython automation for restoring class-aware symbols from Unity IL2CPP metadata dumps.
tags: [Reverse engineering, IDAPython, Unity]
featured: true
order: 3
status: Open source
repository: https://github.com/QM4RS/Il2CppAnalyzer-IDA
---
## Problem

Unity IL2CPP native binaries may be difficult to navigate when source-level class and method names are absent. This tool connects the analyst's existing dump.cs metadata with native function locations in IDA.

## Architecture and data flow

```text
dump.cs metadata → class/method parser → address mapping
                                          │
                                          ▼
                                IDA names and comments
```

The parser extracts class context, method declarations and offset information. The mapping layer associates the recorded method offset with the corresponding location in the loaded binary. IDAPython applies names and argument annotations in the analysis database, preserving a connection between decompiled metadata and native functions.

## Design decisions

Class-aware naming reduces ambiguity when methods share names. Argument comments provide semantic context without pretending to recover original source code. The utility augments the existing IDA workflow rather than replacing native analysis.

## Constraints and attribution

The metadata and loaded binary must correspond to the same build. Address mapping, duplicate names, missing information and stripped or obfuscated metadata can limit results. Validate mapped functions before drawing conclusions. The repository acknowledges upstream tools and work by vfsfitvnm.

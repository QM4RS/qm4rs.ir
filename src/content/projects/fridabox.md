---
title: FridaBox
description: A virtual Android dynamic-analysis workspace for original APKs, with optional Frida instrumentation.
tags: [Android, Kotlin, Java, Frida]
featured: true
order: 1
status: Research release
repository: https://github.com/QM4RS/FridaBox
---
## Problem and scope

Dynamic analysis often involves changing an APK or rooting the test device. That changes the environment being measured and complicates repeatability. FridaBox explores a third approach: importing the original APK into a private virtual environment and optionally instrumenting its guest runtime without repacking or resigning the source file.

The first end-to-end tests were reported on a real Android 16 device. The project is experimental, not a substitute for an unmodified physical-device test or a universal compatibility guarantee.

## Architecture

```text
Original APK
    │
    ▼
Host workspace ── import / metadata / launch mode
    │
    ▼
Private virtual package + runtime (Bcore)
    │
    ├── Guest process / class loader
    │
    └── Optional Frida Gadget
            ├── On-device agent
            └── Desktop analysis controller
```

The host owns the workspace and the import lifecycle. The virtualization runtime provides the guest package and process model. Frida integration is separated from clean launches so an analyst can compare observations across modes.

| Layer | Responsibility |
| --- | --- |
| app | Workspace, package selection and lifecycle control |
| Bcore | Guest virtualization and package/runtime services |
| black-reflection / compiler | Runtime compatibility and reflection support |
| sample-guest | Controlled validation application |
| scripts / tools | Research, development and test workflows |

The runtime follows the BlackBox/NewBlackbox project lineage; this case study does not present inherited virtualization work as entirely original.

## Import and lifecycle

The imported APK is kept as a private source artifact. Hashing and ZIP metadata inspection identify the artifact and available native ABIs before a virtual package is prepared. Keeping the original separate from runtime state supports comparison and repeatable observations.

Guest execution uses the virtual package environment and its own class loading context. Instrumentation state is process-local, so changing launch mode may require recycling the guest process rather than assuming an already running process can be reconfigured cleanly.

## Analysis modes

- Clean: start the guest without instrumentation and use it as an observation baseline.
- On-device: run an analyst-provided JavaScript agent within an authorized lab setup.
- Desktop: attach an analysis controller from a workstation to the test environment.

These modes are intended for owned applications and authorized analysis. The virtualization layer itself can affect behavior, so observations should be corroborated where possible.

## Validation and limitations

The documented target spans Android 12–16 and ARM64, with first end-to-end validation reported on Android 16. OEM modifications, native libraries, framework assumptions and guest compatibility may affect results. A clean virtual launch is not equivalent to a native installation. No claim is made that every application or anti-tamper mechanism is supported.

## Engineering rationale

Separating import, virtualization, instrumentation and controller responsibilities makes failures easier to isolate. Treating launch modes as separate experimental conditions is valuable for dynamic-analysis reproducibility. The repository contains current setup instructions, source code and architecture details.

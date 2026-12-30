# Aura DCM Roadmap

## Status legend

- **Completed:** implemented and verified in the repository.
- **In progress:** active implementation work.
- **Planned:** accepted direction, not yet implemented.
- **Experimental:** available for evaluation, not production-guaranteed.

## Modernization phases

| Phase | Scope | Exit criteria | Status |
|---|---|---|---|
| P0 | Baseline and provenance | Existing behavior and inherited notices documented | In progress |
| P1 | Security core | Policy enforcement, canonical path checks and security tests | In progress |
| P2 | Execution core | Terminal, filesystem, process and session contracts preserved behind policy | Planned |
| P3 | MCP and LMLM adapters | Stable protocol contracts and model-agnostic integration | Planned |
| P4 | CLI and desktop | Unified user-facing controls and approval UX | Planned |
| P5 | Production engineering | Cross-platform CI, supply-chain checks and release evidence | Planned |

## P0 — Baseline

- Record upstream provenance and license obligations.
- Map existing modules and public tool contracts.
- Identify security and privacy behavior inherited from the current codebase.
- Establish Markdown documentation and contribution standards.

## P1 — Security core

- [x] Introduce a canonical filesystem path resolver for existing and not-yet-created paths.
- [x] Resolve configured roots and targets through real paths before containment checks.
- [x] Deny filesystem access when no usable allowed root is configured.
- [x] Add regression coverage for traversal, out-of-root paths and symlink escapes.
- [ ] Extend centralized authorization to terminal, process and configuration operations.
- [ ] Add platform-specific sandbox enforcement and approval gates.

Remaining P1 work:

- Introduce capability-based authorization.
- Resolve and validate filesystem paths safely.
- Replace shell-string blacklist assumptions with structured execution policy.
- Add approval gates for sensitive operations.
- Apply output, time and resource limits.
- Add security regression tests.

## P2 — Execution core

- Preserve terminal and interactive session functionality.
- Normalize process lifecycle and cancellation.
- Separate tool adapters from policy enforcement.
- Ensure every execution path passes through the same authorization boundary.

## P3 — Agent integration

- Maintain MCP compatibility.
- Add a dedicated LMLM adapter.
- Keep the execution core independent of any single model.
- Return structured errors and execution metadata.

## P4 — Interfaces

- CLI for local administration and diagnostics.
- MCP server for agent tool access.
- Desktop interface for permissions, approvals, sessions and audit review.

## P5 — Production readiness

- Cross-platform automated testing.
- Dependency and software supply-chain review.
- Threat-model verification.
- Installation and upgrade validation.
- Versioned release notes and migration guidance.

## Non-goals for the first modernization

- Premature microservice decomposition.
- Unrestricted remote desktop control.
- Treating model-generated intent as authorization.
- Claiming containerization alone provides complete isolation.

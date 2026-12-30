# Aura DCM Documentation

Welcome to the documentation for **Aura DCM (Desktop Control Manager)**.

Aura DCM is being evolved from the existing Desktop Commander MCP codebase into a local-first, policy-governed execution layer for AI agents and human-operated tools.

> **Implementation status:** This branch establishes the architecture and security documentation baseline. The design described as planned or proposed is not a claim that the corresponding runtime capability has already shipped.

## Documentation map

| Area | Description |
|---|---|
| [Architecture overview](architecture/overview.md) | System boundaries, components and execution flow |
| [Threat model](security/threat-model.md) | Assets, trust boundaries, threats and mitigations |
| [Permission model](security/permission-model.md) | Capability grants, approvals and policy decisions |
| [Testing strategy](development/testing.md) | Verification layers and release gates |
| [Roadmap](roadmap.md) | Phased modernization plan |

## Documentation conventions

- Use Markdown headings in a strict hierarchy.
- Label capabilities as **Implemented**, **In progress**, **Planned**, or **Experimental**.
- Include prerequisites and expected results in command examples.
- Document security limitations explicitly.
- Keep architecture diagrams in Mermaid where they improve clarity.
- Link to canonical documents instead of duplicating long explanations.

## Project principles

1. Local-first execution.
2. Explicit, least-privilege permissions.
3. Policy enforcement before execution.
4. Human approval for sensitive actions.
5. Auditable execution outcomes.
6. Model-agnostic agent interfaces.
7. Cross-platform behavior with platform-specific controls where required.

## Related documents

- [Repository README](../README.md)
- [Security policy](../SECURITY.md)
- [Privacy policy](../PRIVACY.md)

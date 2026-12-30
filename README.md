# Aura DCM

**Aura DCM (Desktop Control Manager)** is the modernization direction for this repository: a local-first, MCP-native execution layer that lets authorized AI agents and human users interact with local tools through explicit policy controls.

The repository currently contains an inherited Desktop Commander MCP implementation. Aura DCM is being developed incrementally from that baseline, preserving useful capabilities while strengthening security, architecture and documentation. Existing upstream attribution and MIT license obligations must be retained.

> **Status:** Architecture and security documentation baseline. Do not assume that proposed Aura capabilities are implemented until they are present in the runtime and covered by tests.

## Project goals

- Governed terminal, filesystem, process and session operations.
- Capability-based permissions and default-deny policy evaluation.
- Explicit human approval for sensitive operations.
- MCP compatibility and a dedicated LMLM integration adapter.
- Local-first execution with configurable OS-level isolation.
- Structured audit events, diagnostics and bounded resource usage.
- Unified MCP server, CLI and desktop experience.

## Architecture

```mermaid
flowchart TD
    A["LMLM / MCP Client"] --> B["DCM Agent Interface"]
    B --> C["Identity and Capabilities"]
    C --> D["Policy Engine"]
    D --> E{"Authorized?"}
    E -->|No| F["Deny"]
    E -->|Approval| G["Human Approval"]
    G -->|Approved| H["Execution Boundary"]
    E -->|Yes| H
    H --> I["Execution Core"]
    I --> J["Terminal"]
    I --> K["Filesystem"]
    I --> L["Process and Sessions"]
    J --> M["Audit and Observability"]
    K --> M
    L --> M
```

See [Architecture Overview](docs/architecture/overview.md) for component responsibilities and execution lifecycle.

## Documentation

Start with the [documentation index](docs/README.md).

| Document | Purpose |
|---|---|
| [Architecture](docs/architecture/overview.md) | System boundaries and components |
| [Threat model](docs/security/threat-model.md) | Security risks and mitigations |
| [Permission model](docs/security/permission-model.md) | Capability grants and approvals |
| [Testing](docs/development/testing.md) | Verification strategy |
| [Roadmap](docs/roadmap.md) | Modernization phases |
| [Security policy](SECURITY.md) | Reporting and security posture |
| [Privacy policy](PRIVACY.md) | Existing telemetry disclosure |

## Development

The current project is TypeScript-based and requires Node.js 18 or later according to the existing package manifest.

```bash
npm install
npm run build
npm test
npm run validate:tools
```

Run commands from the repository root. These commands are the existing package scripts; successful execution must be verified in a local development environment before a change is considered tested.

## Security posture

The inherited implementation documents limitations in its directory and command restrictions. Treat those controls as guardrails, not as a hardened sandbox. Do not use the current implementation for untrusted workloads that require strict host confinement until the relevant controls are implemented and verified.

See [SECURITY.md](SECURITY.md) and the [threat model](docs/security/threat-model.md). Containerization is defense in depth, not a guarantee of complete isolation.

## Compatibility and provenance

This repository contains code and metadata associated with the upstream Desktop Commander project. Preserve applicable MIT license notices, copyright attribution and provenance when modifying or redistributing inherited code. The Aura DCM modernization does not imply ownership of upstream contributions.

## Roadmap

The staged plan is documented in [docs/roadmap.md](docs/roadmap.md). The initial strategy is a modular monolith with stable package boundaries, not premature microservices.

## Contributing

Contributions should include tests and Markdown documentation for behavior changes. Security-sensitive changes must include negative tests demonstrating that unauthorized operations are denied. See the [testing strategy](docs/development/testing.md).

## License

This repository currently declares the MIT license. See [LICENSE](LICENSE) and preserve all applicable upstream notices.

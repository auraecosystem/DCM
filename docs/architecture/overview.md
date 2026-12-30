# Aura DCM Architecture Overview

## 1. Purpose

Aura DCM is intended to provide a controlled execution boundary between AI agents and the local operating environment. It exposes capabilities through MCP and other adapters while retaining authorization, policy evaluation and execution control inside DCM.

## 2. Architectural principles

- **Local-first:** execution is performed on the host or in an explicitly configured sandbox.
- **Policy before execution:** tool arguments are validated and authorized before an operation begins.
- **Least privilege:** each adapter and tool receives only the capabilities it requires.
- **Separation of concerns:** model reasoning does not grant operating-system permissions.
- **Observable execution:** operations produce structured outcomes and audit events.
- **Model independence:** LMLM is a first-class adapter, not a hard dependency of the execution core.

## 3. Logical architecture

```mermaid
flowchart TD
    A["LMLM / Other Agent"] --> B["Agent Interface"]
    B --> C["Identity and Capability Checks"]
    C --> D["Policy Engine"]
    D --> E{"Decision"}
    E -->|Deny| F["Structured Denial"]
    E -->|Approval required| G["Approval Manager"]
    G -->|Approved| H["Execution Boundary"]
    G -->|Rejected| F
    E -->|Allow| H
    H --> I["Execution Core"]
    I --> J["Terminal Adapter"]
    I --> K["Filesystem Adapter"]
    I --> L["Process Adapter"]
    I --> M["Session Manager"]
    J --> N["Audit and Observability"]
    K --> N
    L --> N
    M --> N
    N --> O["Structured Result"]
    O --> B
```

## 4. Component responsibilities

| Component | Responsibility |
|---|---|
| Agent interface | Normalizes requests from MCP and other supported clients |
| Identity manager | Establishes the requesting client or local principal |
| Capability manager | Resolves granted tool and resource capabilities |
| Policy engine | Evaluates operation, resource, arguments and execution context |
| Approval manager | Obtains explicit human approval for configured sensitive actions |
| Execution boundary | Applies OS/container isolation and resource limits |
| Execution core | Coordinates terminal, filesystem, process and session operations |
| Audit engine | Records policy decisions and execution outcomes |
| Observability | Exposes diagnostics without leaking secrets |

## 5. Request lifecycle

1. Receive a structured tool request.
2. Validate its schema and normalize paths and arguments.
3. Identify the requesting client and its granted capabilities.
4. Evaluate policy against the requested operation and target resource.
5. Deny, allow, or request approval.
6. Execute permitted work within the configured boundary.
7. Enforce timeout, output and resource limits.
8. Record the decision and outcome.
9. Return a structured result.

## 6. Trust boundaries

The model, MCP client, DCM process, operating system and any sandbox are separate trust domains. A successful schema validation is not authorization. A policy allow decision is not a substitute for OS-level isolation. Containerization is useful defense in depth, but its protection depends on runtime configuration, mounted paths, privileges, host access and exposed credentials.

## 7. Package direction

The target is a modular monolith with independently testable packages:

- `core`: shared contracts and lifecycle.
- `protocol`: MCP transport and tool registration.
- `security`: identity, capabilities and approvals.
- `policy-engine`: policy evaluation.
- `execution`: process and resource control.
- `filesystem`, `terminal`, `process-manager`, `session-manager`: execution capabilities.
- `observability`: audit and diagnostics.
- `adapters`: LMLM and other client integrations.

This is a target design. Existing source modules will be mapped into these boundaries incrementally to avoid a disruptive rewrite.

## 8. Compatibility and migration

The first modernization stages should preserve existing MCP tool names and behavior where safe. Any incompatible change must be documented with migration instructions. Legacy behavior that violates the new security model must be deprecated or restricted rather than silently retained.

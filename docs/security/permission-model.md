# Aura DCM Permission Model

## 1. Objective

DCM permissions define what a client may request. The model is capability-based and should default to deny.

## 2. Capability structure

A capability grant should identify:

- **Principal:** the local client or adapter receiving the grant.
- **Action:** the operation being requested, such as `filesystem.read` or `process.spawn`.
- **Resource:** the permitted path, process scope or resource identifier.
- **Constraints:** read/write mode, executable allowlist, limits and expiry.
- **Approval mode:** whether human confirmation is required.

## 3. Illustrative capability names

| Capability | Scope |
|---|---|
| `filesystem.read` | Read files under explicitly granted roots |
| `filesystem.write` | Create or modify files under explicitly granted roots |
| `terminal.execute` | Execute approved programs with validated arguments |
| `process.list` | Inspect process metadata |
| `process.signal` | Send approved signals to permitted processes |
| `session.manage` | Create, inspect and terminate DCM-managed sessions |
| `config.read` | Read non-secret configuration |
| `config.write` | Change protected configuration; approval required |

These names describe the target permission vocabulary. They do not imply that every capability is currently implemented.

## 4. Decision outcomes

- **Allow:** the request matches a valid grant and all constraints.
- **Deny:** the request is outside the grant or violates policy.
- **Approval required:** the action is potentially permitted but requires explicit human approval.

Missing identity, invalid policy, unresolved resource identity or policy-engine errors must result in denial.

## 5. Evaluation sequence

```mermaid
flowchart TD
    A["Request"] --> B["Validate Schema"]
    B --> C["Resolve Principal and Resource"]
    C --> D["Find Capability Grant"]
    D --> E{"Grant valid?"}
    E -->|No| F["Deny"]
    E -->|Yes| G["Evaluate Constraints"]
    G --> H{"Sensitive action?"}
    H -->|Yes| I["Human Approval"]
    I -->|Rejected| F
    I -->|Approved| J["Execute"]
    H -->|No| J
    J --> K["Audit Result"]
    F --> K
```

## 6. Approval requirements

Approval should be specific, time-bounded and non-transferable. The approval prompt should identify the operation, target resource, relevant arguments and expected impact. A general approval to "use the terminal" must not authorize arbitrary future commands.

## 7. Revocation

Capability grants must be revocable. Revocation should prevent new operations immediately and define how active sessions are handled. Sensitive grants should support expiry.

## 8. Policy storage

Policy configuration must be validated against a versioned schema. Configuration writes require a separate administrative capability. Corrupt or unknown policy versions must not silently fall back to permissive defaults.

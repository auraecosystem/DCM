# Aura DCM Threat Model

## Status

**Status:** Proposed baseline for the modernization. Controls listed as targets are not evidence that they are already enforced by the current runtime.

## 1. Security objective

Prevent an AI agent, MCP client, malformed request or compromised process from performing local operations beyond the permissions explicitly granted by the user and the configured execution policy.

## 2. Assets

- User files and project data.
- Credentials, tokens, SSH keys and environment secrets.
- Running processes and interactive sessions.
- Operating-system integrity and availability.
- DCM configuration and policy.
- Audit records and execution results.

## 3. Trust boundaries

| Boundary | Security concern |
|---|---|
| Agent to DCM | Prompt injection, malicious or malformed tool arguments |
| MCP client to server | Client identity, transport trust and request authorization |
| DCM to filesystem | Path traversal, symlink escape and unauthorized writes |
| DCM to shell | Shell expansion, command injection and inherited environment |
| DCM to processes | Unauthorized spawn, signal, attach or resource exhaustion |
| DCM to sandbox | Over-privileged container, dangerous mounts and host escape |
| DCM to telemetry | Unnecessary disclosure of operational metadata |

## 4. Threat scenarios

| Threat | Example | Required mitigation |
|---|---|---|
| Path escape | Traversal or symlink points outside an allowed root | Canonical path resolution, no-follow handling where available, and OS-level restrictions |
| Command injection | Untrusted input changes shell interpretation | Prefer direct executable invocation with argument arrays; avoid shell interpolation |
| Permission escalation | A low-privilege tool changes policy or configuration | Separate administrative capabilities and require explicit authorization |
| Secret disclosure | Environment variables or command output contain credentials | Environment allowlists, redaction and output handling |
| Process abuse | Agent launches unbounded or persistent processes | Timeouts, process groups, quotas and cleanup |
| Audit tampering | A process modifies local audit files | Restricted write access and optional remote/append-only sink |
| Resource exhaustion | Large output, CPU or memory use | Output caps, deadlines and resource limits |
| Unsafe mounts | Container receives sensitive host directories | Minimal read-only mounts and no privileged mode by default |

## 5. Security invariants

1. No tool executes before schema validation and policy evaluation.
2. A denied operation must not produce side effects.
3. Filesystem authorization must be based on resolved resource identity, not string-prefix checks alone.
4. Shell text must never be treated as a safe substitute for structured executable and argument validation.
5. Secrets must not be written to ordinary logs.
6. Approval must be bound to the exact operation and resource being approved.
7. Timeouts and cancellation must clean up child processes and sessions where possible.
8. The system must fail closed when authorization state is missing or invalid.

## 6. Defense in depth

Application checks are necessary but insufficient. Use OS-level users, filesystem permissions, namespaces or platform sandbox facilities, restricted containers, minimal mounts and resource controls where available. Do not describe Docker as complete isolation: container security depends on configuration and host hardening.

## 7. Current baseline and known limitations

The modernization branch now includes an initial canonical path resolver used by filesystem path validation. It resolves existing targets and the nearest existing ancestor for new targets, then checks containment against canonical allowed roots. An empty or unusable allowed-root configuration denies access. Regression tests cover ordinary out-of-root access, traversal and symlink escape.

This application-level control does not eliminate time-of-check/time-of-use races and is not a substitute for operating-system isolation. Terminal and process execution are not yet governed by a centralized capability policy.

The inherited repository's existing security policy describes directory and command restrictions as model guardrails rather than hardened security boundaries. It also documents bypasses involving symlinks and terminal commands. These limitations must be treated as release blockers for deployments that require strict confinement until mitigations are implemented and verified.

## 8. Verification

Security tests must include traversal, symlink escape, shell metacharacters, command substitution, environment leakage, permission escalation, process cleanup, output exhaustion and malformed policy configuration.

## 9. Reporting

Until an Aura-specific private disclosure channel is established, follow the repository's currently configured security contact process. Do not publish exploit details in public issues before maintainers have assessed the report.

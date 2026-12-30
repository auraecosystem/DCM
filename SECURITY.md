# Security Policy

## Security posture

Aura DCM is being modernized from an inherited Desktop Commander MCP implementation. The existing implementation documents limitations in directory restrictions and command blocking. Those controls must be treated as **application guardrails, not hardened security boundaries**.

Do not rely on the current implementation to confine untrusted workloads or protect a host from malicious commands. The modernization aims to add capability-based authorization, policy enforcement, safe path resolution, approval gates and OS-level defense in depth. These are targets until implemented and verified.

## Reporting a vulnerability

Please do not publish exploitable details in a public issue before maintainers have had an opportunity to assess the report.

Use the repository's configured private security reporting mechanism when available. If GitHub private vulnerability reporting is not enabled, contact the repository maintainers through an existing trusted channel and request a private disclosure route.

A useful report includes:

- Affected version, branch or commit.
- Platform and relevant runtime configuration.
- Impact and security boundary crossed.
- Minimal reproduction steps.
- Logs or proof of concept with secrets and personal data removed.

## Security principles

1. Default-deny authorization.
2. Validate and normalize requests before policy evaluation.
3. Resolve filesystem paths safely, including symlink behavior.
4. Prefer structured process invocation over interpolated shell commands.
5. Require explicit approval for sensitive operations.
6. Apply execution deadlines, output limits and process cleanup.
7. Redact secrets from logs and diagnostics.
8. Verify security controls with negative tests.

## Deployment guidance

- Run with the least-privileged operating-system account practical.
- Grant only the filesystem roots and capabilities required.
- Avoid privileged containers and broad host mounts.
- Do not mount credentials or sensitive directories unless required.
- Treat Docker as one layer of defense in depth; its protection depends on configuration and does not guarantee complete isolation.
- Do not expose the MCP server to untrusted networks without an authenticated and appropriately secured transport.

## Verification status

Security claims must be tied to implementation and test evidence. See [the threat model](docs/security/threat-model.md), [permission model](docs/security/permission-model.md) and [testing strategy](docs/development/testing.md).

A feature must not be described as production-secure solely because schema validation, command filtering or containerization is present.

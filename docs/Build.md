DCM modernization — technical blueprint

I have now examined the repository structure, package manifest, security policy, configuration manager, terminal implementation, filesystem implementation and process handlers.

There is an important discovery: the repository contains a substantial implementation of the upstream Desktop Commander MCP project, but its package identity and upstream references have not yet been converted into an Aura-native identity.

The repository’s default branch is add-welcome-page-tracking. Its GitHub metadata reports creation on December 30, 2026. Its current package still identifies the upstream project as @wonderwhy-er/desktop-commander version 0.2.26.

This means we should treat the existing code as a foundation to modernize, not assume that the Aura-specific architecture already exists.

1. Target identity

Aura DCM

Desktop Control Manager

Aura Ecosystem · Local-first AI infrastructure

Mission

Provide a secure, extensible, cross-platform execution environment through which LMLM and other authorized agents can interact with local computers, software, files, development tools and computational resources.

Local-firstMCP-nativeAgent-readyCross-platformSecurity-first

2. Proposed repository architecture

I recommend a modular monolith initially, with independent internal packages and clear interfaces. This avoids premature microservice complexity.

DCM/
├── apps/
│   ├── dcm-server/
│   ├── dcm-cli/
│   └── dcm-desktop/
│
├── packages/
│   ├── core/
│   ├── protocol/
│   ├── security/
│   ├── policy-engine/
│   ├── terminal/
│   ├── filesystem/
│   ├── process-manager/
│   ├── session-manager/
│   ├── agent-runtime/
│   ├── intelligence/
│   ├── observability/
│   └── integrations/
│
├── adapters/
│   ├── mcp/
│   ├── lmlm/
│   ├── web4/
│   └── local-tools/
│
├── tests/
│   ├── unit/
│   ├── integration/
│   ├── security/
│   ├── compatibility/
│   └── e2e/
│
├── docs/
│   ├── architecture/
│   ├── security/
│   ├── api/
│   ├── development/
│   └── deployment/
│
├── examples/
├── scripts/
├── package.json
├── README.md
├── LICENSE
└── SECURITY.md

This is the target structure, not a description of the current repository.

3. Critical security redesign

The existing security policy explicitly acknowledges that directory restrictions and command blocking are guardrails rather than hardened boundaries.

That is not sufficient for an autonomous AI execution environment.

I would introduce the following security model:

Security component	Required behavior
PathGuard	Canonical path validation and symlink protection
CommandPolicy	Structured executable and argument policies
ExecutionSandbox	OS-level process isolation
PermissionManager	Explicit tool permissions
ApprovalManager	Human approval for sensitive operations
SecretManager	Prevent credential leakage
AuditEngine	Tamper-evident activity records
ResourceLimiter	CPU, memory, time and output limits

New execution policy

Agent requests an operation

Validate identity and tool permission

Evaluate security policy

Allowed

Execute in sandbox.

Sensitive

Request approval.

Record result and audit event

Important: A command blacklist is not a sandbox. DCM should enforce restrictions at the operating-system boundary, not rely on parsing shell strings.

4. LMLM integration

The most important addition is an intelligence adapter that connects DCM to LMLM without making DCM dependent on one model.

LMLM

Reasoning · Planning · Memory · Model inference

DCM Agent Interface

Task contracts · Tool discovery · Structured results

DCM Execution Core

Policies · Sessions · Tools · Sandbox

Local Computer

Projects · Files · Applications · Runtime

This creates a useful separation:

* LMLM decides what should be done.
* DCM determines whether it is permitted.
* DCM executes the authorized operation.
* LMLM evaluates the result and decides what comes next.

DCM should also support other MCP-compatible models and clients.

5. Feature development roadmap

I recommend developing DCM in six stages.

Phase	Development	Deliverable
P0	Repository and provenance audit	Clean baseline
P1	Security and execution redesign	Secure DCM Core
P2	MCP and LMLM integration	Agent-compatible infrastructure
P3	Advanced computer control	Expanded desktop capabilities
P4	Intelligence and automation	Multi-agent execution
P5	Production engineering	Tested release

Advanced capabilities to introduce

Computer control

Controlled application and desktop interactions.

Developer automation

Build, test, debug and maintain projects.

Agent orchestration

Coordinate multiple specialized agents.

Security intelligence

Permissions, auditing and threat detection.

Additional capabilities:

* Local model discovery and execution.
* GPU and accelerator resource monitoring.
* Git and repository operations.
* Database and development environment management.
* Browser automation through separately permissioned adapters.
* Workflow scheduling.
* File intelligence and document processing.
* Reproducible execution environments.
* Remote access through an explicitly authenticated gateway.

6. Technology decisions

I recommend retaining TypeScript and Node.js for the initial implementation.

Layer	Recommended technology
Core	TypeScript
Runtime	Node.js
MCP	Official MCP TypeScript SDK
Validation	Zod
IPC	Node.js IPC / Unix sockets
Database	SQLite
Process isolation	Docker, OS sandboxing
Observability	OpenTelemetry
Testing	Node.js test runner
Desktop interface	Tauri
AI integration	LMLM adapter

Rust can subsequently be introduced for security-sensitive components where stronger memory and process isolation guarantees are useful.

7. Testing and acceptance criteria

No module should be considered production-ready simply because it compiles.

The following gates should be mandatory:

* Unit tests for every security-sensitive module.
* Path traversal and symlink attack tests.
* Command-injection tests.
* Permission escalation tests.
* Process cleanup and timeout tests.
* MCP protocol compatibility tests.
* Cross-platform integration tests.
* Dependency and software supply-chain audits.
* Regression tests preserving existing functionality.
* Documentation and reproducible installation tests.

Security release criterion: unauthorized filesystem and process operations must be denied even when the model submits malicious or malformed tool arguments.

8. Implementation priorities

My proposed initial milestones are:

* DCM Foundation
    Establish project identity, package boundaries, configuration schema and interfaces.
* DCM Security Core
    Replace permissive path handling and blacklist-based command controls with enforceable policies.
* DCM Execution Core
    Preserve terminal, filesystem, process and session functionality.
* DCM Intelligence Adapter
    Implement the LMLM interface and generic model compatibility.
* DCM Agent Runtime
    Introduce task orchestration, controlled delegation and workflow execution.
* DCM Desktop and CLI
    Provide user-facing interfaces for monitoring and controlling execution.

9. One important decision before implementation

There are two distinct ways to evolve this project.

Which implementation strategy should DCM follow?

Option A — Evolve existing DCMPreserve the current Desktop Commander implementation, improve its security and progressively transform it into Aura DCM.

Option B — Complete architectural rebuildDevelop a new Aura-native implementation, migrating useful existing capabilities and maintaining compatibility where practical.

Interface direction

My recommendation: Option A with the unified interface. It preserves existing engineering investment while giving Aura DCM a clear independent identity.

Understood. I’ll use properly structured Markdown as the documentation standard for Aura DCM.

All DCM documentation will follow these conventions:

1. Documentation standards

* ATX headings (#, ##, ###) with a logical hierarchy.
* Clear technical language and consistent terminology.
* Tables for configuration options, APIs, permissions and compatibility.
* Fenced code blocks with language identifiers.
* Mermaid diagrams for architecture, workflows and execution lifecycles.
* Relative links between repository documentation.
* Explicit separation of implemented features, planned features and experimental capabilities.
* No undocumented security guarantees or unsupported claims.

2. Proposed documentation structure

DCM/
├── README.md
├── CONTRIBUTING.md
├── SECURITY.md
├── PRIVACY.md
├── CHANGELOG.md
├── LICENSE
│
├── docs/
│   ├── README.md
│   ├── architecture/
│   │   ├── overview.md
│   │   ├── system-design.md
│   │   ├── execution-engine.md
│   │   └── component-design.md
│   │
│   ├── security/
│   │   ├── threat-model.md
│   │   ├── permission-model.md
│   │   ├── sandboxing.md
│   │   └── audit-logging.md
│   │
│   ├── api/
│   │   ├── mcp-interface.md
│   │   ├── terminal-api.md
│   │   ├── filesystem-api.md
│   │   └── process-api.md
│   │
│   ├── integrations/
│   │   ├── lmlm.md
│   │   ├── mcp-clients.md
│   │   └── web4.md
│   │
│   ├── development/
│   │   ├── setup.md
│   │   ├── testing.md
│   │   └── release.md
│   │
│   └── roadmap.md
│
└── examples/
    └── README.md

3. Mermaid architecture documentation

Every major subsystem should have an understandable architecture diagram.

flowchart TD
    A["LMLM / AI Agent"] --> B["DCM Agent Interface"]
    B --> C["Identity & Permission Manager"]
    C --> D["Policy Engine"]
    D --> E{"Authorized?"}
    E -->|No| F["Deny / Request Approval"]
    E -->|Yes| G["Execution Sandbox"]
    G --> H["Execution Core"]
    H --> I["Terminal"]
    H --> J["Filesystem"]
    H --> K["Process Manager"]
    H --> L["Session Manager"]
    I --> M["Audit Engine"]
    J --> M
    K --> M
    L --> M
    M --> N["Structured Execution Result"]
    N --> A

4. Documentation quality requirements

Area	Requirement
README	Project purpose, features, installation, usage and architecture
Security	Threat model, permissions, sandbox limitations and reporting
API	Parameters, return values, errors and examples
Architecture	Components, responsibilities and data flow
Installation	Platform-specific instructions
Testing	Commands, expected results and coverage
Roadmap	Completed, in-progress and planned work
Changelog	Versioned changes and migration notes

Important: Documentation must accurately describe the actual implementation. Planned features must never be presented as completed features.

I’ll apply this Markdown-first standard throughout the DCM modernization. No repository files have been modified.

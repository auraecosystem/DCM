# Development and Testing

## 1. Testing objective

Every change must be verified at the layer where its behavior is defined. Security-sensitive behavior requires negative tests proving that unauthorized actions are rejected.

## 2. Test layers

| Layer | Coverage |
|---|---|
| Unit | Schema validation, path resolution, policy decisions and utility behavior |
| Integration | Filesystem, terminal, process and session components |
| Protocol | MCP initialization, tool discovery, request validation and error responses |
| Security | Traversal, symlink, injection, escalation and secret-redaction cases |
| Compatibility | Existing tool contracts and supported client behavior |
| End-to-end | Installation, startup, execution, cancellation and shutdown |

## 3. Existing project commands

The current package manifest defines these commands:

```bash
npm install
npm run build
npm test
npm run validate:tools
```

Run them from the repository root. A successful TypeScript build does not establish runtime correctness or security.

## 4. Required security cases

The initial path-policy regression suite is located at `test/test-path-policy.js`. It is run by the existing test runner after the TypeScript build.

- Reject paths that resolve outside authorized roots.
- Reject symlink-based escapes.
- Reject malformed and over-sized tool arguments.
- Prevent untrusted strings from becoming shell syntax.
- Prevent unauthorized configuration changes.
- Redact secrets from logs and tool output where applicable.
- Terminate child processes on timeout and cancellation.
- Bound output size and execution duration.
- Deny operations when policy state cannot be loaded or evaluated.

## 5. Cross-platform verification

Run supported tests on Linux, macOS and Windows. Platform-specific behavior must be explicit, especially process signaling, path canonicalization, shell selection and sandbox enforcement.

## 6. Change acceptance

A change is ready for review when:

1. Build and relevant tests pass.
2. New behavior has unit and integration coverage.
3. Security-sensitive behavior has negative tests.
4. Documentation reflects actual behavior.
5. Compatibility changes are documented.
6. No secrets, credentials or local machine data are committed.

## 7. Release gate

Do not label a release production-secure until security controls have been independently exercised on each supported platform and the documented threat scenarios have corresponding passing tests.

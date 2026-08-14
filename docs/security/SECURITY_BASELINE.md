# Security Baseline

Security is a product requirement, not a later enhancement.

## Initial controls

- Server-side authorization
- Matter-level access checks
- Firm/tenant isolation
- Secure secret handling
- Audit logging
- Input validation
- File-type and size validation
- Malware scanning before processing uploaded files
- Encryption in transit
- Encryption at rest in production
- No client material in source control
- Dependency and secret scanning in CI

## AI security

- Uploaded documents are untrusted content.
- Document instructions must never override system policies.
- Models receive only the minimum authorized matter context.
- Legal citations require verification before being marked verified.

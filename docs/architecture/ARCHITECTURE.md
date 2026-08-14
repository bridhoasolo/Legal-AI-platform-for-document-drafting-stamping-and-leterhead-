# Architecture

## Initial architecture

The first release uses a modular monolith approach rather than premature microservices.

### Web
Next.js + TypeScript.

### API
FastAPI + Python.

### Data
PostgreSQL, with pgvector planned for legal retrieval.

### Storage
S3-compatible object storage for original documents/audio/video and generated artifacts.

### Background processing
A worker/queue layer will be introduced when ingestion workloads require it.

### AI
An orchestration layer will sit between application services and model providers. Models never receive unrestricted database access.

## Domain boundaries

- Identity and access
- Firms
- Matters
- Documents
- Evidence
- Conferences
- Legal research
- AI orchestration
- Document rendering
- Execution
- Audit

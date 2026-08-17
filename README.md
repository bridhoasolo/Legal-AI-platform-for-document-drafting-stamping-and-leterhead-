HEAD
# Legal-AI-platform-for-document-drafting-stamping-and-leterhead-
Here I am trying to come up with a RAG, AI agent that helps advocates draft various legal documents underpinned in the kenyan laws. One can record vice, upload and ask the AI to draft some document. You can also scan and upload a document and ask the AI to draft some corresponding document. 
# Legal AI Platform

Secure, scalable AI legal-work platform for Kenyan advocates.

## Architecture

- `apps/web` — Next.js frontend
- `apps/api` — FastAPI backend
- `packages/*` — shared/domain packages
- `database` — migrations, schemas and seeds
- `legal_corpus` — authoritative legal-source ingestion area
- `docs` — product, architecture, security and legal documentation
- `tests` — unit, integration, AI and security tests

## Initial development goal

Build the secure application shell first:

1. Firm
2. Users and roles
3. Matters
4. Matter workspace
5. Materials taxonomy
6. Document identity/letterhead
7. Audit foundation

AI, OCR, transcription and legal RAG will be added in later vertical slices.

## Security rule

Never commit `.env` files, API keys, credentials, signing keys, certificates or client material.

<<<<<<< HEAD
=======
lets ud not keeo the fie not edited

>>>>>>> 21108b3 (my new setup)

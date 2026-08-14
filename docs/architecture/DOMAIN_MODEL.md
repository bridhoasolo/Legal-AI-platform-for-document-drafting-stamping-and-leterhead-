# Legal AI Platform — Domain Model

## 1. Purpose

The Legal AI Platform is organized around the concept of a legal matter.

A matter is the primary container for the legal, factual, procedural,
documentary, evidentiary, and AI-generated information associated with
a client's legal issue.

All AI processing should preserve its relationship to the relevant
firm, user, client, and matter.

---

## 2. Core Domain

### 2.1 Firm

Represents a law firm or legal practice using the platform.

A firm is a security boundary (tenant).

Key attributes:

- id
- name
- registration/details
- contact information
- created_at
- updated_at

---

### 2.2 User

Represents a person authorized to use the platform.

Examples:

- Advocate
- Administrator
- Legal clerk
- Researcher
- Other authorized staff

Key attributes:

- id
- firm_id
- name
- email
- role
- status
- created_at
- updated_at

---

### 2.3 Party

Represents a person or organization involved in a matter.

A party may participate in multiple matters.

Examples of party roles include:

- Client
- Plaintiff
- Defendant
- Applicant
- Respondent
- Petitioner
- Interested Party
- Third Party
- Witness
- Other

Key attributes:

- id
- firm_id
- party_type
- name
- contact information
- reference
- created_at
- updated_at

The role of a party is determined by its relationship to a specific matter,
rather than being permanently defined on the party itself.

---

### 2.4 Matter Party

Represents the relationship between a party and a matter.

A matter may have multiple parties, and a party may participate in
multiple matters.

Key attributes:

- id
- matter_id
- party_id
- role
- is_primary
- created_at
- updated_at

### 2.5 Legal Representative

Represents an advocate or other authorized legal representative
associated with a party in a matter.

A matter may have multiple legal representatives.

Key attributes:

- id
- firm_id
- name
- organization
- email
- telephone
- postal/contact information
- created_at
- updated_at

---

### 2.6 Matter Representative

Represents the relationship between a legal representative, a party,
and a matter.

This allows different parties in the same matter to have different
legal representatives.

Key attributes:

- id
- matter_id
- party_id
- representative_id
- role
- is_primary
- created_at
- updated_at

### 2.7 Matter

The central domain entity.

A matter represents a specific legal engagement or dispute.

Key attributes:

- id
- firm_id
- matter_number
- title
- matter_type
- status
- description
- opened_at
- closed_at
- created_at
- updated_at

A matter may be associated with:

- multiple parties
- multiple legal representatives
- multiple proceedings
- multiple courts
- case numbers
- legal issues
- conferences
- evidence
- research
- materials
- drafts
- final documents
- procedural events

---

### 2.8 Proceeding

Represents a specific court or tribunal proceeding associated with a
matter.

A matter may have multiple proceedings during its lifetime.

Key attributes:

- id
- matter_id
- court_id
- case_number
- proceeding_type
- division
- station
- status
- filed_at
- closed_at
- created_at
- updated_at

A proceeding may contain:

- court events
- filings
- orders
- rulings
- judgments
- mentions
- hearings
- deadlines
- directions

### 2.9 Court Event

Represents a procedural or substantive event associated with a
proceeding.

Examples:

- Mention
- Hearing
- Ruling
- Judgment
- Order
- Directions
- Filing
- Other procedural event

Key attributes:

- id
- proceeding_id
- event_type
- event_date
- description
- outcome
- source_document_id
- created_at
- updated_at

### 2.10 Court

Represents the court or tribunal associated with a matter.

Key attributes:

- id
- name
- court_level
- division
- station
- jurisdiction

A matter may have one or more court/proceeding records over its lifetime.

---

### 2.11 Conference

Represents a meeting or consultation involving the advocate and/or client.

A conference may contain:

- audio
- video
- transcript
- participants
- date/time
- notes
- AI analysis
- identified facts
- identified issues
- identified evidence
- recommended next steps

---

### 2.12 Evidence

Represents material relevant to a matter.

Examples:

- photographs
- PDFs
- contracts
- receipts
- correspondence
- screenshots
- scanned documents
- audio
- video

Evidence must preserve:

- original file
- metadata
- source
- upload information
- chain-of-custody information where applicable
- processing history

---

### 2.13 Legal Issue

Represents a legal question or issue identified within a matter.

Examples:

- breach of contract
- limitation
- negligence
- jurisdiction
- admissibility
- constitutional issue

A matter may contain multiple legal issues.

Each issue may be connected to:

- facts
- evidence
- legislation
- constitutional provisions
- case law
- arguments
- generated materials

---

### 2.14 Legal Research

Represents legal research performed in relation to a matter.

Research may reference:

- Constitution of Kenya
- Acts of Parliament
- Regulations
- Rules of court
- subsidiary legislation
- judicial decisions
- other authoritative legal sources

Research must preserve the source and citation used by the AI.

The platform should distinguish authoritative source material from
AI-generated analysis.

---

### 2.15 Material

Represents a legal material that may be prepared for a matter.

Examples include:

- letters
- notices
- pleadings
- applications
- affidavits
- submissions
- legal opinions
- correspondence
- witness-related materials
- court documents

Materials may exist in draft, reviewed, approved, or finalized states.

---

### 2.16 Draft

Represents an editable version of a legal material.

A matter may have multiple versions of a draft.

The platform should preserve version history rather than silently
overwriting previous versions.

---

### 2.17 Document

Represents a generated or uploaded document.

Documents may include:

- DOCX
- PDF
- scanned documents
- images
- other supported formats

Generated documents may contain:

- firm letterhead
- advocate details
- signature
- stamp
- document number
- date
- recipient information
- legal citations

---

### 2.18 Audit Event

Represents a security-relevant or material activity performed within
the platform.

Examples:

- user login
- matter creation
- file upload
- file access
- document generation
- document download
- document approval
- permission change
- AI processing
- deletion
- export

Audit events should be append-oriented and protected against
unauthorized modification.

---

## 3. Security Boundary

The firm is the primary tenant boundary.

Every matter-related resource must be associated with a firm.

Authorization must be enforced server-side.

A user must never gain access to another firm's data merely by
changing an identifier in a request.

Client-side authorization is not sufficient.

---

## 4. AI Processing Principle

AI processing must always retain matter context.

Example:

Conference
→ Transcript
→ Facts
→ Legal issues
→ Evidence references
→ Legal research
→ Recommended material
→ Draft
→ Advocate review
→ Final document

AI-generated content must be distinguishable from authoritative
source material and human-approved content.

---

## 5. Document Lifecycle

Draft
→ AI Generated
→ Advocate Reviewed
→ Approved
→ Finalized
→ Exported

Finalized documents should not be silently modified.

A new version should be created when substantive changes are made.

---

## 6. Evidence Lifecycle

Uploaded
→ Stored
→ Integrity recorded
→ Processed
→ Analyzed
→ Referenced

The original evidence file must remain preserved.

Derived artifacts such as OCR text, transcripts, thumbnails,
embeddings, or AI summaries must not replace the original.

---

## 7. Design Principles


1. Security by design.
2. Tenant isolation by design.
3. Preserve original evidence.
4. Preserve document history.
5. Maintain auditability.
6. Separate source material from AI-generated reasoning.
7. Require human review for consequential legal output.
8. Prefer explicit relationships over hidden AI context.
9. Keep domain modules independently maintainable.
10. Design for future horizontal scaling without prematurely
   introducing unnecessary distributed complexity.
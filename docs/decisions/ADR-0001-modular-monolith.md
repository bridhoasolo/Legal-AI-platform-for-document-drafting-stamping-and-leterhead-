# ADR-0001: Start with a Modular Monolith

## Decision

Start with a modular monolith for the application and API.

## Why

The product is complex, but the first version does not need distributed microservices. Clear domain boundaries inside one deployable backend will make the system easier to develop, test and maintain.

We can extract services later when there is a measured operational reason.

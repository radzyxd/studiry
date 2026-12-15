# Studiry architecture rules

## Required

- Keep the modular monolith organized around domain responsibilities. Use strict TypeScript and separate server code from client-facing code.
- Give each business decision one owner. Reuse that operation across screens, reports and tools. Compose existing behavior before adding another abstraction.
- Explain what a new dependency would add to the existing tools. Microservices, Kubernetes, Kafka and Redis require a concrete use case and a founder decision.

## Proposed

The [module boundaries](../ARCHITECTURE.md) and [tool candidates](../../README.md) guide discussion. Directory layout, package versions and the deployment topology remain open.

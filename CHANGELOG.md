# Changelog

All notable changes to this package are documented here.

## Unreleased

- The `@cinatra-ai/email:sent-email` claim declares its record identity (`x-cinatra-identity`: the idempotency key) and names `providerPackageName`, `threadId`, `submissionId` and `draftId`, so the application can register the type from this claim.
- Remove the two step screens the agents no longer name: the Gmail sender picker (`@cinatra-ai/email-outreach-agent:gmail-sender`) and the send confirmation (`@cinatra-ai/email-delivery-agent:output`), with their `cinatra.fieldRenderers` entries, their published module paths and their tests. The pack now declares no `fieldRenderers`; an agent step is drawn by the application from the step's own data.

## v0.1.4 — 2026-10-21

- Take the design primitives from the host (@cinatra-ai/design-primitives) and drop the nine copies under src/components/ui/.
- Remove the radix-ui and class-variance-authority dependencies, which only the copies used.

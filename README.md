# Email Artifacts

The merged email artifacts pack for Cinatra. It holds the reusable body of an email message alongside the operational records of what was actually sent and received — sent-email records, received-reply observations, and run-scoped recipient snapshots — so proven message language stays searchable and every send and reply is an addressable artifact in the library.

Install this pack via the Cinatra marketplace. Once installed, upload a Markdown or plain-text file to the library and the declared `email-body-matcher` skill classifies message-shaped documents as an email body automatically (confidence floor 0.7); the sent-email, received-reply, and recipient records are written by the email send and reply-watching machinery during a campaign run. Recipient snapshots are minimal, run-scoped delivery targets — never a person or contact record — and their addresses are kept out of the derived search index. Every pull request runs the shared extension conformance check (the `extension-conformance-gate` workflow); confirm it passes before submitting to the marketplace.

The pack ships no agent step screens. It declares no `cinatra.fieldRenderers`: the application draws an agent's steps from their own data, and this package supplies only the artifact displays (the mail detail pane and the library-row glyph).

The pack ships no agent step screens. It declares no `cinatra.fieldRenderers`: the application draws an agent's steps from their own data, and this package supplies only the artifact displays (the mail detail pane and the library-row glyph).

## Works with

- Email Drafting agent
- Email Outreach agent
- Email Delivery agent
- Email Follow-up agent
- Email Recipient Selection agent

## Capabilities

- Save the body of a real or template email for future reuse and drafting
- Search past messages to find proven language for a new draft
- Keep an addressable record of every meaningful send and inbound reply
- Snapshot the confirmed delivery targets of a campaign run without writing back to a CRM
- Attach any email artifact as reference context when briefing a drafting agent
- Name the account that will send a draft, a name and an address, in one comment line marked `email-sender` before its message, written by the agent that writes the draft; the mail pane draws it as the sender block and writes it back as filed on an edit in place, and a draft without it stays valid and draws the state without a sender
- Edit the subject of a draft in place on the artifact's own page, like its message, and store it as the artifact's title; on a review target the subject is read only

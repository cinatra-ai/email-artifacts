# Email Artifacts

The merged email artifacts pack for Cinatra. It holds the reusable body of an email message and the records of what was sent and received, so proven message language stays searchable and every send and reply is an addressable artifact in the library.

It declares four artifact types: `@cinatra-ai/email:body` (the reusable message, with its subject), `@cinatra-ai/email:sent-email` (the record of a send), `@cinatra-ai/email:received-reply` (the record of a reply) and `@cinatra-ai/email:recipient`. Sent and reply records are kept as read-only records; a body can be drafted, pinned and edited in place. A recipient is a minimal, run-scoped delivery target, never a contact record, and its address stays out of the search index.

Install the pack from the Cinatra marketplace; it needs a Cinatra instance with artifact extensions and the `@cinatra-ai/email-body-matcher-skill` skill, which is installed with it. Upload a Markdown or plain-text file to the library and the `email-body-matcher` skill classifies message-shaped documents as an email body (confidence floor 0.7). The send and reply-watching machinery writes the other records during a campaign run. The pack ships the mail detail pane and the library-row glyph, and no agent step screens.

## Works with

- Email Drafting agent
- Email Outreach agent
- Email Delivery agent
- Email Follow-up agent
- Email Recipient Selection agent

## Capabilities

- Save an email body for reuse and drafting
- Search past messages for proven language
- Keep a record of every send and inbound reply
- Snapshot the delivery targets of a run without writing back to a CRM
- Attach an email artifact as reference context for a drafting agent
- Name the sending account in a comment line marked `email-sender` before the message; the pane draws it as the sender block, and a draft without it stays valid
- Edit a draft's subject in place on its page; on a review target it is read only

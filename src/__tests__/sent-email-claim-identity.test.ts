import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import { emailArtifactsManifest } from "../index";

// The sent-mail claim declares the record identity, so the application can
// register the type from this claim.

const SENT_TYPE = "@cinatra-ai/email:sent-email";
const KEYWORD = "x-cinatra-identity";

type Claim = { type: string; schema?: Record<string, any> };
const pkg = JSON.parse(readFileSync(resolve(process.cwd(), "package.json"), "utf8"));
const sent = (claims: Claim[]) => claims.find((c) => c.type === SENT_TYPE)?.schema;

describe("the sent-mail claim's identity declaration", () => {
  const shipped = sent(pkg.cinatra.artifact.objectTypes);
  const typed = sent((emailArtifactsManifest.objectTypes ?? []) as Claim[]);

  it("declares the idempotency key as the record identity", () => {
    expect(shipped?.[KEYWORD]).toEqual(["idempotencyKey"]);
    expect(shipped?.required).toContain("idempotencyKey");
    expect(Object.hasOwn(shipped?.properties ?? {}, "idempotencyKey")).toBe(true);
  });

  it("names every field the application writes on a sent record, each as text", () => {
    const written = [
      "auditId",
      "idempotencyKey",
      "connectorId",
      "providerPackageName",
      "fromEmail",
      "toEmail",
      "subject",
      "providerMessageId",
      "providerThreadId",
      "internetMessageId",
      "sentAt",
      "threadId",
      "campaignId",
      "contactId",
      "runId",
      "submissionId",
      "draftId",
    ];
    expect(Object.keys(shipped?.properties ?? {}).sort()).toEqual([...written].sort());
    for (const field of written) {
      expect(shipped?.properties?.[field]?.type, field).toBe("string");
    }
  });

  it("the typed manifest declares the same schema", () => {
    expect(typed).toEqual(shipped);
  });
});

import { describe, it, expect } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

// The list step's binding, as this package declares it (cinatra-ai/cinatra#3562).
//
// The account scope step of the email outreach run is drawn by the component
// this package ships. Its binding keeps the id the runs already carry
// (`@cinatra-ai/email-outreach-agent:list-picker`), as this package's other
// review screens keep the ids of the agents whose steps they draw. The agents
// name the id in their flows and declare no binding of it, so this package is
// its one declarer, and the binding's params are the words the step shows: the
// question it asks and the message a person reads when there is nothing to pick.
// The behaviour of the component is read in list-picker.test.ts.

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const pkg = JSON.parse(readFileSync(path.join(root, "package.json"), "utf8"));

const LIST_PICKER_ID = "@cinatra-ai/email-outreach-agent:list-picker";
const ENTRY = "./src/renderers/list-picker.ts";
const PARAMS = {
  selection: "multiple",
  minSelected: 1,
  question: "Which views or lists in your CRM should this run take its recipients from?",
  emptyState: "There are no views or lists in Twenty CRM to pick from yet. Create one in Twenty CRM.",
  refreshValue: "refresh",
};

const bindings = (pkg.cinatra.fieldRenderers ?? []).filter((r: { id?: unknown }) => r.id === LIST_PICKER_ID);
const binding = bindings[0];

describe("the list step's binding", () => {
  it("is declared once, with its kind, priority, params and component, and nothing else", () => {
    expect(bindings).toHaveLength(1);
    expect(binding).toEqual({
      id: LIST_PICKER_ID,
      kind: "list-picker",
      priority: 90,
      params: PARAMS,
      component: { entry: ENTRY, propsApiVersion: 1 },
    });
    expect(Object.keys(binding.params)).toEqual(Object.keys(PARAMS));
  });

  it("names a component entry that is a file of this package, published and exported", () => {
    expect(existsSync(path.join(root, ENTRY))).toBe(true);
    expect(pkg.exports["./src/renderers/list-picker"]).toBe(ENTRY);
    expect(pkg.files).toContain("src");
  });

  it("names a component that imports nothing but react", () => {
    const source = readFileSync(path.join(root, ENTRY), "utf8");
    const specifiers = [...source.matchAll(/\b(?:import|export)\b[^;]*?\bfrom\s*["']([^"']+)["']/g)].map((m) => m[1]);
    const bare = [...source.matchAll(/\bimport\s*["']([^"']+)["']/g)].map((m) => m[1]);
    const dynamic = [...source.matchAll(/\bimport\s*\(\s*["']([^"']+)["']\s*\)/g)].map((m) => m[1]);
    expect([...new Set([...specifiers, ...bare, ...dynamic])]).toEqual(["react"]);
    expect(/\brequire\s*\(/.test(source)).toBe(false);
  });

  it("declares plain words that name no route or package and fit the params budget", () => {
    for (const key of ["question", "emptyState"] as const) {
      const value = binding.params[key];
      expect(typeof value).toBe("string");
      expect(value.length).toBeGreaterThan(0);
      expect(value).toBe(value.trim());
      expect(/(^|\s)\//.test(value)).toBe(false);
      expect(value.includes("http")).toBe(false);
      expect(value.includes("@cinatra-ai/")).toBe(false);
    }
    expect(binding.params.question.includes("Twenty")).toBe(false);
    expect(binding.params.question.endsWith("?")).toBe(true);
    expect(Buffer.byteLength(JSON.stringify(binding.params), "utf8")).toBeLessThanOrEqual(2048);
  });
});

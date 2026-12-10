// The test-only double of the host-shared design primitives
// (tests/doubles/design-primitives.tsx), pinned to the behaviour the renderer
// tests rely on: plain elements, the real roles, the props passed through,
// and no class strings of its own (it is not a copy of a product primitive).
//
// The double is imported by its path, not by the module id, so these
// assertions read the double even where the id resolves to the real module.
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import {
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../tests/doubles/design-primitives";

afterEach(() => cleanup());

describe("test double of @cinatra-ai/design-primitives", () => {
  it("renders the label text of Label", () => {
    render(<Label htmlFor="a">Sender email</Label>);
    expect(screen.getByText("Sender email").tagName).toBe("LABEL");
  });

  it("renders the SelectValue placeholder and the children of the select parts", () => {
    render(
      <Select value="a">
        <SelectTrigger>
          <SelectValue placeholder="Select a sender address" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="a">first@example.test</SelectItem>
        </SelectContent>
      </Select>,
    );
    expect(screen.getByRole("combobox").textContent).toBe("Select a sender address");
    expect(screen.getByRole("option").textContent).toBe("first@example.test");
  });
});

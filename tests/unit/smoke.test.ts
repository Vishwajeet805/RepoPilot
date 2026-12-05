import { describe, expect, it } from "vitest";

describe("RepoPilot foundation", () => {
  it("runs the test suite", () => {
    expect("RepoPilot").toBe("RepoPilot");
  });

  it("keeps the implementation workflow testable", () => {
    const workflow = ["analyze", "plan", "implement", "test", "review", "pull-request"];
    expect(workflow).toContain("test");
    expect(workflow.at(-1)).toBe("pull-request");
  });
});

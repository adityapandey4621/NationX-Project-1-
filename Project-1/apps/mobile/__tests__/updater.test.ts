import { compareVersions } from "../src/lib/updater";

describe("updater: semantic version comparison", () => {
  it("detects when remote version is higher (major, minor, patch)", () => {
    expect(compareVersions("1.0.1", "1.0.0")).toBeGreaterThan(0);
    expect(compareVersions("1.1.0", "1.0.9")).toBeGreaterThan(0);
    expect(compareVersions("2.0.0", "1.9.9")).toBeGreaterThan(0);
  });

  it("detects when remote version is equal or lower", () => {
    expect(compareVersions("1.0.0", "1.0.0")).toBe(0);
    expect(compareVersions("1.0.0", "1.0.1")).toBeLessThan(0);
    expect(compareVersions("0.9.5", "1.0.0")).toBeLessThan(0);
  });

  it("handles malformed or short version strings safely", () => {
    expect(compareVersions("1.1", "1.1.0")).toBe(0);
    expect(compareVersions("2", "1.9.5")).toBeGreaterThan(0);
  });
});


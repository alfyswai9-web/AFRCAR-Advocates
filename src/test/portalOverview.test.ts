import { describe, expect, it } from "vitest";
import { eatDateToISO, portalOverview, toEATInput } from "@/data/portalOverview";

describe("portal overview", () => {
  it("excludes closed matters from active matters", () => {
    expect(portalOverview([{ status: "closed" }, { status: "received" }, { status: "in_progress" }], [], []).active).toBe(2);
  });
  it("counts matters waiting for client input", () => {
    expect(portalOverview([{ status: "awaiting_client" }, { status: "under_review" }], [], []).awaiting).toBe(1);
  });
  it("counts available documents and timeline updates", () => {
    expect(portalOverview([], [{}, {}], [{}])).toEqual({ active: 0, awaiting: 0, documents: 2, updates: 1 });
  });
  it("stores Dar es Salaam dates in UTC and restores the same appointment time", () => {
    expect(eatDateToISO("2026-12-10T09:30")).toBe("2026-12-10T06:30:00.000Z");
    expect(toEATInput("2026-12-10T06:30:00.000Z")).toBe("2026-12-10T09:30");
  });
});
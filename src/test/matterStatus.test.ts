import { describe, it, expect } from "vitest";
import { documentPath, MAX_UPLOAD_BYTES, statusLabel, statusStep } from "@/data/matterStatus";

describe("client portal rules", () => {
  it("stores documents inside the matter's folder", () => {
    expect(documentPath("abc", "my file (1).pdf", 5)).toBe("abc/5-my_file_1_.pdf");
  });
  it("limits uploads to 20 MB", () => {
    expect(MAX_UPLOAD_BYTES).toBe(20971520);
  });
  it("shows a readable status to clients", () => {
    expect(statusLabel("awaiting_client")).toBe("Waiting for your input");
  });
  it("starts received matters at the first timeline stage", () => {
    expect(statusStep("received")).toBe(1);
  });
});

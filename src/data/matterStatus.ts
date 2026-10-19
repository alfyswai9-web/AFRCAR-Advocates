export const matterStatuses = [
  { value: "received", label: "Enquiry received", step: 1 },
  { value: "under_review", label: "Under review", step: 2 },
  { value: "in_progress", label: "In progress", step: 3 },
  { value: "awaiting_client", label: "Waiting for your input", step: 3 },
  { value: "closed", label: "Closed", step: 4 },
] as const;

export type MatterStatus = (typeof matterStatuses)[number]["value"];

export const statusLabel = (s: string) =>
  matterStatuses.find((m) => m.value === s)?.label ?? s;

export const statusStep = (s: string) =>
  matterStatuses.find((m) => m.value === s)?.step ?? 1;

export const MAX_UPLOAD_BYTES = 20 * 1024 * 1024;

/** Storage path for a matter document: always inside the matter's own folder. */
export const documentPath = (matterId: string, fileName: string, now = Date.now()) =>
  `${matterId}/${now}-${fileName.replace(/[^\w.\-]+/g, "_").slice(-120)}`;

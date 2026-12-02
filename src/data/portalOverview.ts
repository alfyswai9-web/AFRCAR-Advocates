export const portalOverview = (
  matters: { status: string }[],
  documents: unknown[],
  updates: unknown[],
) => ({
  active: matters.filter((matter) => matter.status !== "closed").length,
  awaiting: matters.filter((matter) => matter.status === "awaiting_client").length,
  documents: documents.length,
  updates: updates.length,
});

export const eatDateToISO = (value: string) => {
  const date = new Date(`${value}:00+03:00`);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
};

export const toEATInput = (value: string) =>
  new Date(new Date(value).getTime() + 3 * 60 * 60 * 1000).toISOString().slice(0, 16);

export const portalDate = (value: string) => new Date(value).toLocaleString("en-GB", {
  timeZone: "Africa/Dar_es_Salaam", dateStyle: "medium", timeStyle: "short",
});
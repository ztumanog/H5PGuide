export const DEFAULT_ORGANIZATION_CODE = "GEN";
export const DEFAULT_UNIT = "01";
export const DEFAULT_ACTIVITY = "CVE";

export function dialogCardsFilename({
  organizationCode = DEFAULT_ORGANIZATION_CODE,
  unit = DEFAULT_UNIT,
  activity = DEFAULT_ACTIVITY,
  title = "dialog-cards"
} = {}) {
  const ts = new Date().toISOString().replace(/[:-]/g, "").replace(/\..+$/, "");
  const sanitizedTitle = sanitizeFilename(title);

  return `${organizationCode}-${unit}-${activity}-${sanitizedTitle}-${ts}.json`;
}

export function sanitizeFilename(name = "") {
  return name.replace(/[^a-z0-9.-]/gi, "-").toLowerCase();
}

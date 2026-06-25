const TRUE_VALUES = new Set(["1", "true", "yes", "on"]);
const FALSE_VALUES = new Set(["0", "false", "no", "off"]);

function readFlag(value: string | undefined): boolean | null {
  if (!value) return null;
  const normalized = value.trim().toLowerCase();
  if (TRUE_VALUES.has(normalized)) return true;
  if (FALSE_VALUES.has(normalized)) return false;
  return null;
}

export function isDemoMode(): boolean {
  const explicitDemoMode = readFlag(
    process.env.MEKTEK_CRM_DEMO_MODE || process.env.NEXTCRM_DEMO_MODE
  );
  if (explicitDemoMode !== null) return explicitDemoMode;

  const prototypeMode = readFlag(
    process.env.MEKTEK_CRM_PROTOTYPE_MODE || process.env.NEXTCRM_PROTOTYPE_MODE
  );
  if (prototypeMode !== null) return prototypeMode;

  return !process.env.DATABASE_URL;
}

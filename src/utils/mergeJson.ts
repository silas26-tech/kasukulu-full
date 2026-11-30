// Combines the data saved on this phone with the data saved on the account, so nothing is lost.
// Numbers keep the larger value, lists are joined (no repeats), yes/no flags keep any "yes",
// and for plain text this phone's value wins.

function isObj(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function itemKey(x: unknown): string {
  if (isObj(x) && (typeof x.id === "string" || typeof x.id === "number")) return "id:" + String(x.id);
  return "j:" + JSON.stringify(x);
}

export function mergeJson(local: unknown, cloud: unknown): unknown {
  if (local === undefined || local === null) return cloud;
  if (cloud === undefined || cloud === null) return local;
  if (typeof local === "number" && typeof cloud === "number") return Math.max(local, cloud);
  if (typeof local === "boolean" && typeof cloud === "boolean") return local || cloud;
  if (Array.isArray(local) && Array.isArray(cloud)) {
    const seen = new Map<string, unknown>();
    for (const x of local) seen.set(itemKey(x), x);
    for (const x of cloud) {
      const k = itemKey(x);
      if (!seen.has(k)) seen.set(k, x);
      else if (isObj(x)) seen.set(k, mergeJson(seen.get(k), x));
    }
    return Array.from(seen.values());
  }
  if (isObj(local) && isObj(cloud)) {
    const out: Record<string, unknown> = {};
    for (const k of Object.keys(local)) out[k] = k in cloud ? mergeJson(local[k], cloud[k]) : local[k];
    for (const k of Object.keys(cloud)) if (!(k in local)) out[k] = cloud[k];
    return out;
  }
  return local;
}

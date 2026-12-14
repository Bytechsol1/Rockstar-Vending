type Entry = { value: string; expires: number };
const memory = new Map<string, Entry>();
const isProduction = () => process.env.NODE_ENV === "production";
export function sharedStoreConfigured() { return Boolean(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN); }
async function redis(command: (string | number)[]) {
  const url = process.env.UPSTASH_REDIS_REST_URL!;
  if (new URL(url).protocol !== "https:") throw new Error("Invalid store configuration");
  const response = await fetch(url, { method: "POST", redirect: "error", headers: { Authorization: `Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN}`, "Content-Type": "application/json" }, body: JSON.stringify(command), cache: "no-store", signal: AbortSignal.timeout(4000) });
  if (!response.ok) throw new Error("Store unavailable");
  const data = await response.json(); if (data.error) throw new Error("Store unavailable"); return data.result;
}
function readMemory(key: string) { const entry = memory.get(key); if (entry && entry.expires > Date.now()) return entry.value; memory.delete(key); return null; }
export async function get(key: string): Promise<string | null> { if (sharedStoreConfigured()) return redis(["GET", key]); if (isProduction()) throw new Error("Shared store required"); return readMemory(key); }
export async function put(key: string, value: string, seconds: number, nx = false): Promise<boolean> {
  if (sharedStoreConfigured()) return (await redis(["SET", key, value, "EX", seconds, ...(nx ? ["NX"] : [])])) === "OK";
  if (isProduction()) throw new Error("Shared store required");
  if (nx && readMemory(key)) return false;
  if (memory.size > 5000) for (const [id, item] of memory) if (item.expires <= Date.now()) memory.delete(id);
  if (memory.size > 10000) throw new Error("Store full");
  memory.set(key, { value, expires: Date.now() + seconds * 1000 }); return true;
}
export async function remove(key: string) { if (sharedStoreConfigured()) await redis(["DEL", key]); else memory.delete(key); }
export async function rateLimit(key: string, limit = 5, seconds = 600) {
  if (sharedStoreConfigured()) {
    const count = await redis(["EVAL", "local n=redis.call('INCR',KEYS[1]);if n==1 then redis.call('EXPIRE',KEYS[1],ARGV[1]) end;return n", 1, key, seconds]);
    return Number(count) <= limit;
  }
  if (isProduction()) throw new Error("Shared store required");
  const count = Number(readMemory(key) || 0) + 1;
  const expiry = memory.get(key)?.expires || Date.now() + seconds * 1000;
  memory.set(key, { value: String(count), expires: expiry }); return count <= limit;
}

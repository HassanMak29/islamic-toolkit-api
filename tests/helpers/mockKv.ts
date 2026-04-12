import type { Env } from "../../src/types.js";

export class MockKV {
  private store = new Map<string, { value: string; expiresAt?: number }>();

  async get(
    key: string,
    type?: string,
  ): Promise<string | Record<string, unknown> | null> {
    const entry = this.store.get(key);
    if (!entry) return null;

    if (entry.expiresAt !== undefined && Date.now() > entry.expiresAt) {
      this.store.delete(key);
      return null;
    }

    if (type === "json") {
      return JSON.parse(entry.value) as Record<string, unknown>;
    }

    return entry.value;
  }

  async put(
    key: string,
    value: string,
    options?: { expirationTtl?: number },
  ): Promise<void> {
    const expiresAt =
      options?.expirationTtl !== undefined
        ? Date.now() + options.expirationTtl * 1000
        : undefined;

    this.store.set(
      key,
      expiresAt !== undefined ? { value, expiresAt } : { value },
    );
  }

  async delete(key: string): Promise<void> {
    this.store.delete(key);
  }

  has(key: string): boolean {
    return this.store.has(key);
  }

  clear(): void {
    this.store.clear();
  }

  asKV(): KVNamespace {
    return this as unknown as KVNamespace;
  }
}

export function makeEnv(kv?: MockKV, secret = ""): Env {
  const cache = kv ?? new MockKV();
  return {
    ISLAMIC_CACHE: cache.asKV(),
    RAPIDAPI_PROXY_SECRET: secret,
  };
}

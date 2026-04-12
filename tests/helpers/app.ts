import type { Env } from "../../src/types.js";

export type AppFetch = (
  request: Request,
  env: Env,
  ctx?: ExecutionContext,
) => Promise<Response>;

export class MockExecutionContext {
  private pending: Promise<unknown>[] = [];

  waitUntil(promise: Promise<unknown>): void {
    this.pending.push(Promise.resolve(promise));
  }

  passThroughOnException(): void {}

  async drain(): Promise<void> {
    await Promise.allSettled(this.pending);
    this.pending = [];
  }
}

export async function loadApp(): Promise<AppFetch> {
  const mod = await import("../../src/index.js");
  return mod.default.fetch as AppFetch;
}

export async function GET(
  appFetch: AppFetch,
  path: string,
  env: Env,
  init?: RequestInit,
  ctx?: MockExecutionContext,
): Promise<{ res: Response; ctx: MockExecutionContext }> {
  const executionContext = ctx ?? new MockExecutionContext();
  const req = new Request(`http://localhost${path}`, init);
  const res = await appFetch(
    req,
    env,
    executionContext as unknown as ExecutionContext,
  );
  return { res, ctx: executionContext };
}

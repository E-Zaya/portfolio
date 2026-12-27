/**
 * Notion は読みすぎると 429 (rate_limited) を返し、何秒待てばよいかを Retry-After で伝える。
 * build は記事をまとめて読むので、ほかの build の直後に走ると当たり、build ごと落ちていた。
 * 当たったら言われた秒数だけ待って読み直す。
 */

// 1 ページを作る時間の上限 (Next.js の既定は 60 秒) に収まるように、回数と待ち時間を抑える
const MAX_RETRIES = 3;
const MAX_WAIT_SECONDS = 15;
// Notion が秒数を言わなかったときの待ち時間
const FALLBACK_WAIT_SECONDS = [1, 2, 4];
// 同時に待った読み込みが、同じ瞬間にまた走らないようにずらす幅
const SPREAD_MS = 1000;

type RetryOptions = {
  sleep?: (ms: number) => Promise<void>;
  random?: () => number;
};

function isRateLimited(error: unknown): boolean {
  if (typeof error !== "object" || error === null) return false;
  const { code, status } = error as { code?: unknown; status?: unknown };
  return code === "rate_limited" || status === 429;
}

function retryAfterSeconds(error: unknown): number | null {
  const headers = (error as { headers?: { get?: unknown } }).headers;
  if (typeof headers?.get !== "function") return null;
  const value: unknown = headers.get("retry-after");
  if (typeof value !== "string" || value.trim() === "") return null;
  const seconds = Number(value);
  return Number.isFinite(seconds) && seconds >= 0 ? seconds : null;
}

const wait = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

export async function withNotionRetry<T>(
  read: () => Promise<T>,
  { sleep = wait, random = Math.random }: RetryOptions = {},
): Promise<T> {
  for (let attempt = 0; ; attempt += 1) {
    try {
      return await read();
    } catch (error) {
      if (!isRateLimited(error) || attempt >= MAX_RETRIES) throw error;
      const seconds = Math.min(
        retryAfterSeconds(error) ?? FALLBACK_WAIT_SECONDS[attempt],
        MAX_WAIT_SECONDS,
      );
      await sleep(seconds * 1000 + random() * SPREAD_MS);
    }
  }
}

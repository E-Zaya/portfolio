import { Client } from "@notionhq/client";
import { describe, expect, it, vi } from "vitest";
import { withNotionRetry } from "./notion-retry";

type FakeResponse = {
  ok: boolean;
  status: number;
  headers: Headers;
  text: () => Promise<string>;
};

const rateLimited = (retryAfter?: string): FakeResponse => ({
  ok: false,
  status: 429,
  headers: new Headers(retryAfter ? { "retry-after": retryAfter } : {}),
  text: async () =>
    JSON.stringify({
      object: "error",
      status: 429,
      code: "rate_limited",
      message: "You have been rate limited. Please try again later.",
    }),
});

const found = (): FakeResponse => ({
  ok: true,
  status: 200,
  headers: new Headers(),
  text: async () => JSON.stringify({ object: "list", results: [] }),
});

const notFound = (): FakeResponse => ({
  ok: false,
  status: 404,
  headers: new Headers(),
  text: async () =>
    JSON.stringify({
      object: "error",
      status: 404,
      code: "object_not_found",
      message: "Could not find database.",
    }),
});

// 本物の Client に、決めた順に答える fetch を渡す。エラーの形を本物と同じにするため
function queryWith(responses: FakeResponse[]) {
  const fetch = vi.fn(async () => responses.shift() ?? found());
  const client = new Client({ auth: "test", fetch });
  const waits: number[] = [];
  const result = withNotionRetry(
    () => client.databases.query({ database_id: "db" }),
    {
      sleep: async (ms) => {
        waits.push(ms);
      },
      random: () => 0,
    },
  );
  return { fetch, waits, result };
}

describe("withNotionRetry", () => {
  it("waits as long as Notion asks and reads again after a 429", async () => {
    const { fetch, waits, result } = queryWith([rateLimited("13"), found()]);

    await expect(result).resolves.toMatchObject({ object: "list" });
    expect(fetch).toHaveBeenCalledTimes(2);
    expect(waits).toEqual([13_000]);
  });

  it("keeps reading through several 429s in a row", async () => {
    const { fetch, result } = queryWith([
      rateLimited("1"),
      rateLimited("1"),
      rateLimited("1"),
      found(),
    ]);

    await expect(result).resolves.toMatchObject({ object: "list" });
    expect(fetch).toHaveBeenCalledTimes(4);
  });

  it("gives up after three retries and reports the rate limit", async () => {
    const { fetch, result } = queryWith([
      rateLimited("1"),
      rateLimited("1"),
      rateLimited("1"),
      rateLimited("1"),
      found(),
    ]);

    await expect(result).rejects.toMatchObject({ code: "rate_limited" });
    expect(fetch).toHaveBeenCalledTimes(4);
  });

  it("never waits longer than 15 seconds, and backs off when Notion gives no time", async () => {
    const long = queryWith([rateLimited("600"), found()]);
    await long.result;
    expect(long.waits).toEqual([15_000]);

    const silent = queryWith([rateLimited(), rateLimited(), found()]);
    await silent.result;
    expect(silent.waits).toEqual([1_000, 2_000]);
  });

  it("does not retry other errors", async () => {
    const { fetch, waits, result } = queryWith([notFound(), found()]);

    await expect(result).rejects.toMatchObject({ code: "object_not_found" });
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(waits).toEqual([]);
  });
});

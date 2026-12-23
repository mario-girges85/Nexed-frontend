import { describe, expect, it, vi } from "vitest";
import { createHttpClient } from "./httpClient.ts";

type FetchArgs = [url: string, init: RequestInit];

function setup(...responses: (Response | Error)[]) {
  const fetch = vi.fn(async (...args: FetchArgs) => {
    void args;
    const next = responses.shift();
    if (!next || next instanceof Error) throw next ?? new Error("no response");
    return next;
  });
  const client = createHttpClient({
    getBaseUrl: () => "http://api.test/",
    fetch: fetch as unknown as typeof globalThis.fetch,
  });
  const auth = {
    token: "old" as string | null,
    getAccessToken: () => auth.token,
    refresh: vi.fn(async () => (auth.token = "new")),
  };
  client.setAuthProvider(auth);
  const sentToken = (call: number) =>
    (fetch.mock.calls[call][1].headers as Record<string, string>).Authorization;
  return { client, fetch, auth, sentToken };
}

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status });

describe("httpClient", () => {
  it("builds the URL and sends the token and JSON body", async () => {
    const { client, fetch, sentToken } = setup(json(200, { ok: true }));
    await expect(
      client.request("/a", { method: "POST", query: { p: 1 }, json: { b: 2 } }),
    ).resolves.toEqual({ ok: true });
    expect(fetch.mock.calls[0][0]).toBe("http://api.test/a?p=1");
    expect(fetch.mock.calls[0][1].body).toBe('{"b":2}');
    expect(sentToken(0)).toBe("Bearer old");
  });

  it("refreshes once on a 401 and repeats the request", async () => {
    const { client, auth, sentToken } = setup(json(401, {}), json(200, "done"));
    await expect(client.request("/a")).resolves.toBe("done");
    expect(auth.refresh).toHaveBeenCalledOnce();
    expect(sentToken(1)).toBe("Bearer new");
  });

  it("reuses a token that was refreshed while the request was in flight", async () => {
    const { client, auth, fetch, sentToken } = setup(json(200, "done"));
    fetch.mockImplementationOnce(async () => {
      auth.token = "newer";
      return json(401, {});
    });
    await client.request("/a");
    expect(auth.refresh).not.toHaveBeenCalled();
    expect(sentToken(1)).toBe("Bearer newer");
  });

  it("does not repeat the request when the session is over", async () => {
    const { client, auth, fetch } = setup(json(401, { message: "Expired" }));
    auth.refresh.mockResolvedValueOnce(null as unknown as string);
    await expect(client.request("/a")).rejects.toMatchObject({
      status: 401,
      message: "Expired",
    });
    expect(fetch).toHaveBeenCalledOnce();
  });

  it("asks the user to sign in instead of blaming the network", async () => {
    const { client, auth, fetch } = setup();
    auth.token = null;
    await expect(client.request("/a")).rejects.toMatchObject({
      code: "unauthenticated",
      message: "You need to sign in to continue.",
    });
    expect(fetch).not.toHaveBeenCalled();
  });

  it("accepts an empty successful response", async () => {
    const { client } = setup(new Response(null, { status: 204 }));
    await expect(client.request("/a")).resolves.toBeNull();
  });

  it("falls back to the caller's message for an unexplained error", async () => {
    const { client } = setup(new Response("<html>", { status: 502 }));
    await expect(
      client.request("/a", { errorMessage: "Unable to load." }),
    ).rejects.toMatchObject({ message: "Unable to load.", isTransient: true });
  });

  it("reports an unreachable server", async () => {
    const { client } = setup(new TypeError("Failed to fetch"));
    await expect(client.request("/a")).rejects.toMatchObject({
      code: "network",
    });
  });

  it.each([
    [{}, /Try again/],
    [{ method: "POST" as const }, /may have been saved/],
    [{ method: "POST" as const, auth: false }, /Try again/],
  ])("times out with %o", async (options, message) => {
    const { client, fetch } = setup();
    fetch.mockImplementationOnce(
      (_url, init) =>
        new Promise((_, reject) =>
          init.signal!.addEventListener("abort", () =>
            reject(new DOMException("Aborted", "AbortError")),
          ),
        ),
    );
    await expect(
      client.request("/a", { ...options, timeoutMs: 5 }),
    ).rejects.toMatchObject({
      code: "timeout",
      message: expect.stringMatching(message),
    });
  });

  it("warns that a change may have been saved when the connection drops", async () => {
    const { client, fetch } = setup();
    const change = () => client.request("/a", { method: "DELETE" });
    fetch.mockRejectedValue(new TypeError("Failed to fetch"));
    await expect(change()).rejects.toMatchObject({
      code: "network",
      mayHaveBeenSaved: true,
      message: expect.stringMatching(/may have been saved/),
    });
    vi.spyOn(navigator, "onLine", "get").mockReturnValue(false);
    await expect(change()).rejects.toMatchObject({
      mayHaveBeenSaved: false,
      message: expect.stringMatching(/Check your connection/),
    });
  });
});

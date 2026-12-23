import { describe, expect, it } from "vitest";
import { ApiError } from "../../shared/api/ApiError.ts";
import { createSession } from "./session.ts";

function setup() {
  let calls = 0;
  let resolve!: (token: string) => void;
  let reject!: (error: unknown) => void;
  const session = createSession({
    requestToken: () => {
      calls += 1;
      return new Promise<string>((res, rej) => {
        resolve = res;
        reject = rej;
      });
    },
  });
  return {
    session,
    getCalls: () => calls,
    resolve: (token: string) => resolve(token),
    reject: (error: unknown) => reject(error),
  };
}

function startRefresh(session: ReturnType<typeof createSession>) {
  session.start("t1");
  return session.refresh();
}

const denied = new ApiError("No", { code: "http", status: 401 });
const offline = new ApiError("Offline", { code: "network" });

describe("session", () => {
  it("shares one refresh between simultaneous callers", async () => {
    const { session, getCalls, resolve } = setup();
    const both = Promise.all([session.refresh(), session.refresh()]);
    resolve("t1");
    await expect(both).resolves.toEqual(["t1", "t1"]);
    expect(getCalls()).toBe(1);
  });

  it("keeps a login that happens while the startup check is failing", async () => {
    const { session, reject } = setup();
    const restoring = session.restore();
    session.start("fresh");
    reject(denied);
    await restoring;
    expect(session.getAccessToken()).toBe("fresh");
  });

  it("does not sign back in when a refresh finishes after logout", async () => {
    const { session, resolve } = setup();
    const refreshing = startRefresh(session);
    session.end();
    resolve("t2");
    await expect(refreshing).resolves.toBeNull();
    expect(session.getState().status).toBe("anonymous");
  });

  it("ends the session when the server rejects the refresh", async () => {
    const { session, reject } = setup();
    const refreshing = startRefresh(session);
    reject(denied);
    await expect(refreshing).resolves.toBeNull();
    expect(session.getState().status).toBe("anonymous");
  });

  it("keeps the session when the refresh service is unreachable", async () => {
    const { session, reject } = setup();
    const refreshing = startRefresh(session);
    reject(offline);
    await expect(refreshing).rejects.toBe(offline);
    expect(session.getState().status).toBe("authenticated");
  });

  it("can retry an unreachable startup check", async () => {
    const { session, reject, resolve } = setup();
    const first = session.restore();
    reject(offline);
    await first;
    expect(session.getState().status).toBe("unreachable");
    const second = session.restore();
    resolve("t1");
    await second;
    expect(session.getState().status).toBe("authenticated");
  });
});

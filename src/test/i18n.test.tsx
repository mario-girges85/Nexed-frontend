import { screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ARABIC } from "../shared/i18n/ar.ts";
import { button, field, installFakeApi, openApp } from "./fakeApi.tsx";

const sources = import.meta.glob<string>(
  ["../**/*.{ts,tsx}", "!./**", "!../**/*.test.ts", "!../shared/i18n/**"],
  { query: "?raw", import: "default", eager: true },
);

/** Every text passed directly to `t`. */
const usedTexts = Object.values(sources).flatMap((source) =>
  [...source.matchAll(/(?<![\w.])t\(\s*("(?:[^"\\]|\\.)*"|'[^']*')/g)].map(
    ([, literal]) =>
      literal.startsWith("'")
        ? literal.slice(1, -1)
        : (JSON.parse(literal) as string),
  ),
);
const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();

describe("translations", () => {
  it("covers every text in the app", () => {
    expect(usedTexts.length).toBeGreaterThan(200);
    expect(usedTexts.filter((text) => !(text in ARABIC))).toEqual([]);
  });

  it("keeps the placeholders of the English text", () => {
    for (const [english, arabic] of Object.entries(ARABIC)) {
      expect(placeholders(arabic), english).toEqual(placeholders(english));
    }
  });
});

describe("Arabic", () => {
  beforeEach(() => {
    vi.resetModules();
    localStorage.setItem("nexed-language", "ar");
  });
  afterEach(() => localStorage.clear());

  it("shows pages, values and server messages in Arabic", async () => {
    installFakeApi({
      handlers: {
        "DELETE /major/1": () => [500, { message: "Internal server error" }],
      },
    });
    const user = await openApp("/majors");
    expect(await screen.findByText("كل التخصصات")).toBeTruthy();
    expect(screen.getByText("تخصص واحد")).toBeTruthy();
    await user.type(await field("البحث في التخصصات"), "معتمدة");
    expect(screen.getByText("Computing")).toBeTruthy();
    await user.click(await button("حذف Computing"));
    await user.click(await button("حذف"));
    expect((await screen.findByRole("alert")).textContent).toBe(
      ARABIC["Internal server error"],
    );
    expect(await button("English")).toBeTruthy();
  });

  it("uses the right plural form", async () => {
    const { formatCount } = await import("../shared/i18n/i18n.ts");
    expect([0, 1, 2, 3, 11, 100].map((n) => formatCount(n, "user"))).toEqual([
      "لا يوجد مستخدمون",
      "مستخدم واحد",
      "مستخدمان",
      "3 مستخدمين",
      "11 مستخدمًا",
      "100 مستخدم",
    ]);
  });

  it("marks the document as right-to-left", async () => {
    const { applyLanguage } = await import("../shared/i18n/i18n.ts");
    applyLanguage();
    expect(document.documentElement.dir).toBe("rtl");
    expect(document.documentElement.lang).toBe("ar");
  });
});

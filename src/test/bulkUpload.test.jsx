import { fireEvent, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { getUploadOutcome } from "../features/users/components/bulkUploadOutcome.js";
import { getWorkbookProblem } from "../features/users/components/workbookFile.js";
import { button, installFakeApi, openApp } from "./fakeApi.jsx";

const REPORT = {
  summary: {
    totalRows: 4,
    sheetsProcessed: 1,
    successfullyAdded: 3,
    failedRows: 1,
  },
  problematicRows: [{ sheet: "Students", row: 5, message: "Email is taken" }],
  successfullyAddedUsers: [
    {
      sheet: "Students",
      row: 2,
      user: { id: 1, name: "Sam", role: "student" },
    },
    { sheet: "Students", row: 3 },
  ],
};

// fireEvent, because users can get past the picker's `accept` filter.
const chooseFile = (name = "users.xlsx") =>
  fireEvent.change(document.querySelector("input[type=file]"), {
    target: { files: [new File(["x"], name)] },
  });

beforeEach(() => vi.resetModules());

describe("bulk upload", () => {
  it("reports what was added and what needs fixing, then starts over", async () => {
    const api = installFakeApi({
      handlers: { "POST /init/bulkusersupload": () => [200, REPORT] },
    });
    const user = await openApp("/users/bulk-upload");
    await button("Upload users");
    chooseFile();
    await user.click(await button("Upload users"));

    expect(
      await screen.findByText("Upload processed with some issues"),
    ).toBeTruthy();
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe(
      "75",
    );
    expect(screen.getByText("Email is taken")).toBeTruthy();
    expect(screen.getByText("Sam")).toBeTruthy();
    expect(screen.getByText("Unnamed user")).toBeTruthy();
    const { body } = api.last("POST /init/bulkusersupload");
    expect(body.get("bulk_upload_template").name).toBe("users.xlsx");

    await user.click(await button("Start another upload"));
    expect(screen.getByText("No file chosen")).toBeTruthy();
    expect(screen.queryByText("Email is taken")).toBeNull();
  });

  it("refuses a file that is not a workbook", async () => {
    installFakeApi();
    await openApp("/users/bulk-upload");
    await button("Upload users");
    chooseFile("photo.png");
    expect((await screen.findByRole("alert")).textContent).toMatch(
      /photo\.png is not an Excel workbook/,
    );
    expect((await button("Upload users")).disabled).toBe(true);
    chooseFile();
    expect(screen.queryByRole("alert")).toBeNull();
  });
});

it.each([
  [{ name: "a.XLSX", size: 10 }, /^$/],
  [{ name: "a.xls", size: 10 }, /not an Excel workbook/],
  [{ name: "a.xlsx", size: 0 }, /empty/],
  [{ name: "a.xlsx", size: 5 * 1024 * 1024 }, /too large/],
])("checks workbook %o", (file, expected) => {
  expect(getWorkbookProblem(file)).toMatch(expected);
});

it.each([
  [{ totalRows: 0, failedRows: 0 }, "empty"],
  [{ totalRows: 2, failedRows: 1 }, "partial"],
  [{ totalRows: 2, failedRows: 0 }, "success"],
])("classifies upload %o", (summary, outcome) => {
  expect(getUploadOutcome(summary)).toBe(outcome);
});

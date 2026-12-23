import { t } from "../../../shared/i18n/i18n.ts";
import { httpClient } from "../../../shared/api/client.ts";
import { expectArray } from "../../../shared/api/expectField.ts";
import {
  type MajorDto,
  type MajorInput,
  toMajor,
  toMajorDto,
} from "./majorAdapter.ts";

const majorPath = (id: number) => `/major/${encodeURIComponent(id)}`;

export async function getMajors(signal?: AbortSignal) {
  const payload = await httpClient.request("/major", {
    signal,
    errorMessage: t("Unable to load majors. Please try again."),
  });
  return expectArray<MajorDto>(payload, "majorData").map(toMajor);
}

export async function createMajor(major: MajorInput) {
  await httpClient.request("/major/new-major", {
    method: "POST",
    json: toMajorDto(major),
    errorMessage: t("Unable to create the major."),
  });
}

export async function updateMajor(id: number, changes: Partial<MajorInput>) {
  await httpClient.request(majorPath(id), {
    method: "PATCH",
    json: toMajorDto(changes),
    errorMessage: t("Unable to update the major."),
  });
}

export async function deleteMajor(id: number) {
  await httpClient.request(majorPath(id), {
    method: "DELETE",
    errorMessage: t("Unable to delete the major."),
  });
}

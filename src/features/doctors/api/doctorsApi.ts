import { t } from "../../../shared/i18n/i18n.ts";
import { httpClient } from "../../../shared/api/client.ts";
import { expectArray } from "../../../shared/api/expectField.ts";

interface DoctorDto {
  id: number;
  name?: string | null;
  fullName?: string | null;
  email?: string | null;
}

export interface Doctor {
  id: number;
  name: string;
}

export function toDoctor(dto: DoctorDto): Doctor {
  return { id: dto.id, name: dto.name || dto.fullName || dto.email || "" };
}

export async function getDoctors(signal?: AbortSignal) {
  const payload = await httpClient.request("/doctor", {
    signal,
    errorMessage: t("Unable to load doctors. Please try again."),
  });
  return expectArray<DoctorDto>(payload, "doctorData").map(toDoctor);
}

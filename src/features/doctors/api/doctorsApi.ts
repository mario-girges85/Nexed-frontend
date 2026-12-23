import { t } from "../../../shared/i18n/i18n.ts";
import { httpClient } from "../../../shared/api/client.ts";
import { expectArray } from "../../../shared/api/expectField.ts";

export interface DoctorDto {
  id: number;
  name?: string | null;
  fullName?: string | null;
  email?: string | null;
}

export interface Doctor {
  id: number;
  name: string;
}

export const getDoctorName = ({
  name,
  fullName,
  email,
}: Omit<DoctorDto, "id">) => name || fullName || email || "";

const toDoctor = (dto: DoctorDto): Doctor => ({
  id: dto.id,
  name: getDoctorName(dto),
});

export async function getDoctors(signal?: AbortSignal) {
  const payload = await httpClient.request("/doctor", {
    signal,
    errorMessage: t("Unable to load doctors. Please try again."),
  });
  return expectArray<DoctorDto>(payload, "doctorData").map(toDoctor);
}

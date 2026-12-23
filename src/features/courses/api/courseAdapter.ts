interface Reference {
  id: number;
  name: string;
}

interface ReferenceDto {
  id: number;
  name?: string | null;
}

export interface CourseDto {
  id: number;
  name?: string | null;
  course_code?: string | null;
  hours?: number | string | null;
  hours_required?: number | string | null;
  majorId?: number | null;
  major?: ReferenceDto | null;
  doctorId?: number | null;
  doctor?:
    (ReferenceDto & { fullName?: string | null; email?: string | null }) | null;
  prerequisites?: ReferenceDto[] | null;
}

export interface CourseInput {
  name: string;
  code: string;
  hours: number | null;
  requiredHours: number | null;
  majorId: number | null;
  doctorId: number | null;
  /** Sorted, so that two selections can be compared. */
  prerequisiteIds: number[];
}

export interface Course extends CourseInput {
  id: number;
  majorName: string;
  doctorName: string;
  prerequisites: Reference[];
}

const toNumber = (value: number | string | null | undefined) =>
  value == null || value === "" ? null : Number(value);

export const sortIds = (ids: number[]) => [...ids].sort((a, b) => a - b);

export function toCourse(dto: CourseDto): Course {
  const prerequisites = (dto.prerequisites ?? []).map(({ id, name }) => ({
    id,
    name: name ?? "",
  }));
  return {
    id: dto.id,
    name: dto.name ?? "",
    code: dto.course_code ?? "",
    hours: toNumber(dto.hours),
    requiredHours: toNumber(dto.hours_required),
    majorId: toNumber(dto.majorId ?? dto.major?.id),
    majorName: dto.major?.name ?? "",
    doctorId: toNumber(dto.doctorId ?? dto.doctor?.id),
    doctorName:
      dto.doctor?.name || dto.doctor?.fullName || dto.doctor?.email || "",
    prerequisites,
    prerequisiteIds: sortIds(prerequisites.map(({ id }) => Number(id))),
  };
}

export function toCourseInput(course: CourseInput): CourseInput {
  const { name, code, hours, requiredHours, majorId, doctorId } = course;
  return {
    name,
    code,
    hours,
    requiredHours,
    majorId,
    doctorId,
    prerequisiteIds: course.prerequisiteIds,
  };
}

/** Accepts a partial input because PATCH sends only the changed fields. */
export function toCourseDto({
  code,
  requiredHours,
  ...rest
}: Partial<CourseInput>) {
  return {
    ...rest,
    ...(code !== undefined && { course_code: code }),
    ...(requiredHours !== undefined && { hours_required: requiredHours }),
  };
}

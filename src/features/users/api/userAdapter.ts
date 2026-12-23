import type { Role } from "../../auth/permissions.ts";
import {
  type CourseDto,
  type Course,
  toCourse,
} from "../../courses/api/courseAdapter.ts";

export interface UserDto {
  id: number;
  name?: string | null;
  email?: string | null;
  role?: string | null;
  phonenumber?: string | null;
  gender?: string | null;
  profil_image?: string | null;
  doctorCourses?: CourseDto[] | null;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  phone: string;
  gender: string;
  avatarUrl: string;
  assignedCourses: Course[];
}

export interface NewUser {
  name: string;
  email: string;
  password: string;
  nationalId: string;
  phone: string;
  role: Role;
  gender: string;
  /** `YYYY-MM-DD`, or empty. */
  birthDate: string;
  address: string;
}

export function toUser(dto: UserDto): User {
  return {
    id: dto.id,
    name: dto.name ?? "",
    email: dto.email ?? "",
    // Permissions compare roles exactly, so do not depend on the API's casing.
    role: dto.role?.toLowerCase() ?? "",
    phone: dto.phonenumber ?? "",
    gender: dto.gender ?? "",
    avatarUrl: dto.profil_image ?? "",
    assignedCourses: (dto.doctorCourses ?? []).map(toCourse),
  };
}

/** Leaves out the optional details that were not filled in. */
export function toNewUserDto(user: NewUser) {
  const [year, month, day] = user.birthDate.split("-").map(Number);
  const address = user.address.trim();
  return {
    name: user.name.trim(),
    email: user.email.trim(),
    password: user.password,
    national_id: user.nationalId,
    phonenumber: user.phone,
    role: user.role,
    ...(user.gender && { gender: user.gender }),
    ...(user.birthDate && {
      birth_day: day,
      birth_month: month,
      birth_year: year,
    }),
    ...(address && { address }),
  };
}

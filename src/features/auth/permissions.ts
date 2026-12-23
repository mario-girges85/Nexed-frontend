export type Role = "admin" | "staff" | "employee" | "student";

/**
 * Single source of truth for what the UI offers each role. This only hides
 * controls: the backend must enforce the same rules.
 */
const PERMISSIONS = {
  "users.manage": ["admin"],
  "majors.manage": ["admin", "employee"],
  "courses.view": ["admin", "employee", "staff", "student"],
  "courses.manage": ["admin", "employee"],
} satisfies Record<string, Role[]>;

export type Action = keyof typeof PERMISSIONS;

export function can(
  user: { role?: string | null } | null | undefined,
  action: Action,
): boolean {
  const roles: string[] = PERMISSIONS[action];
  return Boolean(user?.role && roles.includes(user.role));
}

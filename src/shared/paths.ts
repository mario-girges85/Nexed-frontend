/** Every page address. Routes, links and redirects all read it from here. */
export const PATHS = {
  home: "/",
  login: "/login",
  logout: "/logout",
  dashboard: "/dashboard",
  users: "/users",
  createUser: "/users/create",
  bulkUsers: "/users/bulk-upload",
  majors: "/majors",
  courses: "/courses",
  course: "/courses/:courseId",
} as const;

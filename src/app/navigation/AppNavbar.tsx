import {
  AcademicCapIcon,
  BookOpenIcon,
  ChatBubbleLeftRightIcon,
  Cog6ToothIcon,
  CubeTransparentIcon,
  HomeIcon,
  InboxArrowDownIcon,
  LifebuoyIcon,
  PowerIcon,
  Squares2X2Icon,
  UserCircleIcon,
  UserGroupIcon,
} from "@heroicons/react/24/solid";
import { useAuth } from "../../features/auth/hooks/useAuth.ts";
import { useCurrentUser } from "../../features/auth/hooks/useCurrentUser.ts";
import { type Action, can } from "../../features/auth/permissions.ts";
import NexedNavbar, {
  type NavbarLink,
} from "../../shared/components/navigation/NexedNavbar.tsx";

// Items without a `to` or `onSelect` are not built yet and render disabled.
const LINKS: (NavbarLink & { requiresAuth?: boolean })[] = [
  { label: "Home", to: "/", icon: HomeIcon },
  {
    label: "Dashboard",
    to: "/dashboard",
    icon: Squares2X2Icon,
    requiresAuth: true,
  },
  { label: "AI", icon: ChatBubbleLeftRightIcon },
];

const INITIALIZATION_ITEMS: (NavbarLink & { action: Action })[] = [
  { label: "Users", to: "/users", icon: UserGroupIcon, action: "users.manage" },
  {
    label: "Majors",
    to: "/majors",
    icon: AcademicCapIcon,
    action: "majors.manage",
  },
  {
    label: "Courses",
    to: "/courses",
    icon: BookOpenIcon,
    action: "courses.view",
  },
];

/** Connects the presentational navbar to the session and permissions. */
function AppNavbar() {
  const { status, isAuthenticated } = useAuth();
  const { data: user } = useCurrentUser();

  return (
    <NexedNavbar
      links={LINKS.filter((link) => isAuthenticated || !link.requiresAuth)}
      menu={{
        label: "Initialization",
        icon: CubeTransparentIcon,
        items: INITIALIZATION_ITEMS.filter(({ action }) => can(user, action)),
      }}
      isAccountReady={status !== "restoring"}
      account={
        isAuthenticated && {
          name: user?.name,
          imageUrl: user?.avatarUrl,
          items: [
            { label: "My Profile", to: "/", icon: UserCircleIcon },
            { label: "Edit Profile", icon: Cog6ToothIcon },
            { label: "Inbox", icon: InboxArrowDownIcon },
            { label: "Help", icon: LifebuoyIcon },
            {
              label: "Sign Out",
              icon: PowerIcon,
              isDanger: true,
              to: "/logout",
            },
          ],
        }
      }
    />
  );
}

export default AppNavbar;

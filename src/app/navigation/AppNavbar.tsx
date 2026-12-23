import { PATHS } from "../../shared/paths.ts";
import { language, switchLanguage, t } from "../../shared/i18n/i18n.ts";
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
  type LanguageSwitch,
  type NavbarLink,
} from "../../shared/components/navigation/NexedNavbar.tsx";

// Items without a `to` or `onSelect` are not built yet and render disabled.
const LINKS: (NavbarLink & { requiresAuth?: boolean })[] = [
  { label: t("Home"), to: PATHS.home, icon: HomeIcon },
  {
    label: t("Dashboard"),
    to: PATHS.dashboard,
    icon: Squares2X2Icon,
    requiresAuth: true,
  },
  { label: t("AI"), icon: ChatBubbleLeftRightIcon },
];

const INITIALIZATION_ITEMS: (NavbarLink & { action: Action })[] = [
  {
    label: t("Users"),
    to: PATHS.users,
    icon: UserGroupIcon,
    action: "users.manage",
  },
  {
    label: t("Majors"),
    to: PATHS.majors,
    icon: AcademicCapIcon,
    action: "majors.manage",
  },
  {
    label: t("Courses"),
    to: PATHS.courses,
    icon: BookOpenIcon,
    action: "courses.view",
  },
];

const LANGUAGE_SWITCH: LanguageSwitch =
  language === "ar"
    ? { label: "English", lang: "en", onSelect: () => switchLanguage("en") }
    : { label: "العربية", lang: "ar", onSelect: () => switchLanguage("ar") };

/** Connects the presentational navbar to the session and permissions. */
function AppNavbar() {
  const { status, isAuthenticated } = useAuth();
  const { data: user } = useCurrentUser();

  return (
    <NexedNavbar
      languageSwitch={LANGUAGE_SWITCH}
      links={LINKS.filter((link) => isAuthenticated || !link.requiresAuth)}
      menu={{
        label: t("Initialization"),
        icon: CubeTransparentIcon,
        items: INITIALIZATION_ITEMS.filter(({ action }) => can(user, action)),
      }}
      isAccountReady={status !== "restoring"}
      account={
        isAuthenticated && {
          name: user?.name,
          imageUrl: user?.avatarUrl,
          items: [
            { label: t("My Profile"), to: PATHS.home, icon: UserCircleIcon },
            { label: t("Edit Profile"), icon: Cog6ToothIcon },
            { label: t("Inbox"), icon: InboxArrowDownIcon },
            { label: t("Help"), icon: LifebuoyIcon },
            {
              label: t("Sign Out"),
              icon: PowerIcon,
              isDanger: true,
              to: PATHS.logout,
            },
          ],
        }
      }
    />
  );
}

export default AppNavbar;

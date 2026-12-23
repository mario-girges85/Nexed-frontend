import { APP_NAME } from "../../brand.ts";
import { PATHS } from "../../paths.ts";
import { t } from "../../i18n/i18n.ts";
import type { ReactNode } from "react";
import type { IconType } from "../../ui/types.ts";
import { useEffect, useRef, useState } from "react";
import { Bars2Icon, ChevronDownIcon } from "@heroicons/react/24/solid";
import { Link, NavLink, useNavigate } from "react-router-dom";
import nexedLogo from "../../assets/brand/logo.svg";
import Button from "../../ui/Button.tsx";
import Menu from "../../ui/Menu.tsx";
import UserAvatar from "../../ui/UserAvatar.tsx";

const NAV_ITEM_CLASS =
  "flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-blue-gray-900 transition";
const NAV_ICON_CLASS = "h-[18px] w-[18px] text-blue-gray-500";

export interface NavbarLink {
  label: string;
  /** Without it, the item is shown disabled. */
  to?: string;
  icon: IconType;
  isDanger?: boolean;
}

interface NavbarMenu {
  label: string;
  icon: IconType;
  items: NavbarLink[];
}

interface NavbarAccount {
  name?: string;
  imageUrl?: string;
  items: NavbarLink[];
}

interface MenuChevronProps {
  isOpen: boolean;
}

function MenuChevron({ isOpen }: MenuChevronProps) {
  return (
    <ChevronDownIcon
      className={`h-3 w-3 transition-transform ${isOpen ? "rotate-180" : ""}`}
    />
  );
}

interface LinkMenuProps {
  items: NavbarLink[];
  onNavigate?: () => void;
  align?: "start" | "end";
  trigger: (isOpen: boolean) => ReactNode;
  triggerLabel?: string;
  triggerClassName: string;
}

/** A menu whose items each carry their own `to`; without one it is disabled. */
function LinkMenu({ items, onNavigate, ...menuProps }: LinkMenuProps) {
  const navigate = useNavigate();
  return (
    <Menu
      {...menuProps}
      items={items.map((item) => ({ ...item, isDisabled: !item.to }))}
      onSelect={({ to }) => {
        if (to) navigate(to);
        onNavigate?.();
      }}
    />
  );
}

interface NavItemProps {
  item: NavbarLink;
  onNavigate?: () => void;
}

function NavItem({
  item: { label, to, icon: Icon },
  onNavigate,
}: NavItemProps) {
  const content = (
    <>
      <Icon className={NAV_ICON_CLASS} />
      {label}
    </>
  );
  if (!to) {
    return (
      <span aria-disabled="true" className={`${NAV_ITEM_CLASS} opacity-50`}>
        {content}
      </span>
    );
  }
  return (
    <NavLink
      to={to}
      end
      onClick={onNavigate}
      className={({ isActive }) =>
        `${NAV_ITEM_CLASS} hover:bg-blue-gray-50 ${isActive ? "bg-blue-gray-50" : ""}`
      }
    >
      {content}
    </NavLink>
  );
}

interface NavListProps {
  links: NavbarLink[];
  menu: NavbarMenu;
  onNavigate?: () => void;
}

function NavList({ links, menu, onNavigate }: NavListProps) {
  return (
    <ul className="mb-4 mt-2 flex flex-col gap-2 lg:mb-0 lg:mt-0 lg:flex-row lg:items-center">
      {links.map((item) => (
        <li key={item.label}>
          <NavItem item={item} onNavigate={onNavigate} />
        </li>
      ))}
      {menu.items.length > 0 && (
        <li>
          <LinkMenu
            items={menu.items}
            onNavigate={onNavigate}
            triggerClassName={`${NAV_ITEM_CLASS} w-full hover:bg-blue-gray-50`}
            trigger={(isOpen) => (
              <>
                <menu.icon className={NAV_ICON_CLASS} />
                {menu.label}
                <MenuChevron isOpen={isOpen} />
              </>
            )}
          />
        </li>
      )}
    </ul>
  );
}

interface AccountMenuProps {
  account: NavbarAccount;
}

function AccountMenu({ account }: AccountMenuProps) {
  return (
    <LinkMenu
      items={account.items}
      align="end"
      triggerLabel={t("Open profile menu")}
      triggerClassName="flex items-center gap-1 rounded-full py-0.5 ps-0.5 pe-2 text-blue-gray-500 transition-all hover:bg-blue-gray-500/10"
      trigger={(isOpen) => (
        <>
          <UserAvatar name={account.name} imageUrl={account.imageUrl} />
          <MenuChevron isOpen={isOpen} />
        </>
      )}
    />
  );
}

export interface LanguageSwitch {
  /** The other language, written in that language. */
  label: string;
  lang: string;
  onSelect: () => void;
}

interface NexedNavbarProps {
  languageSwitch: LanguageSwitch;
  links: NavbarLink[];
  menu: NavbarMenu;
  account: NavbarAccount | false;
  isAccountReady: boolean;
}

/**
 * Presentational: the app decides which links, menu items and account to show.
 * `account` is falsy when nobody is signed in.
 */
function NexedNavbar({
  languageSwitch,
  links,
  menu,
  account,
  isAccountReady,
}: NexedNavbarProps) {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    // The stylesheet hides the toggle on screens that show the links anyway.
    const closeOnDesktop = () => {
      const toggle = toggleRef.current;
      if (toggle && getComputedStyle(toggle).display === "none") {
        setIsNavOpen(false);
      }
    };

    window.addEventListener("resize", closeOnDesktop);
    return () => window.removeEventListener("resize", closeOnDesktop);
  }, []);

  return (
    <nav
      aria-label={t("Main")}
      className="block w-full rounded-xl border border-white/80 bg-white/80 shadow-md backdrop-blur-2xl backdrop-saturate-200 sticky top-0 z-50 mx-auto max-w-(--breakpoint-xl) p-2 lg:rounded-full lg:ps-6"
    >
      <div className="relative mx-auto flex items-center justify-between text-blue-gray-900">
        <Link
          to={PATHS.home}
          aria-label={t("{app} home", { app: APP_NAME })}
          className="ms-2 me-4 flex cursor-pointer items-center py-1.5"
        >
          <img src={nexedLogo} alt="" className="h-10 w-14 object-contain" />
        </Link>
        <div className="absolute left-1/2 hidden -translate-x-1/2 lg:block">
          <NavList links={links} menu={menu} />
        </div>
        <button
          ref={toggleRef}
          type="button"
          aria-label={
            isNavOpen ? t("Close navigation menu") : t("Open navigation menu")
          }
          aria-expanded={isNavOpen}
          onClick={() => setIsNavOpen((open) => !open)}
          className="ms-auto me-2 grid h-8 w-8 place-items-center rounded-lg text-blue-gray-500 transition-all hover:bg-blue-gray-500/10 lg:hidden"
        >
          <Bars2Icon className="h-6 w-6" />
        </button>
        <div className="flex items-center gap-2 lg:ms-auto">
          <button
            type="button"
            lang={languageSwitch.lang}
            onClick={languageSwitch.onSelect}
            className="rounded-full px-3 py-2 text-sm font-medium text-blue-gray-900 transition hover:bg-blue-gray-50"
          >
            {languageSwitch.label}
          </button>
          {isAccountReady &&
            (account ? (
              <AccountMenu account={account} />
            ) : (
              <Button
                size="sm"
                variant="text"
                onClick={() => navigate(PATHS.login)}
              >
                {t("Log In")}
              </Button>
            ))}
        </div>
      </div>
      {isNavOpen && (
        <NavList
          links={links}
          menu={menu}
          onNavigate={() => setIsNavOpen(false)}
        />
      )}
    </nav>
  );
}

export default NexedNavbar;

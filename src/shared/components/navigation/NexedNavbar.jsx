import { useEffect, useState } from "react";
import { Bars2Icon, ChevronDownIcon } from "@heroicons/react/24/solid";
import { Link, NavLink, useNavigate } from "react-router-dom";
import nexedLogo from "../../assets/brand/logo.svg";
import {
  Button,
  Collapse,
  IconButton,
  Menu,
  MenuHandler,
  MenuItem,
  MenuList,
  Navbar,
} from "../../ui/material.js";
import UserAvatar from "../../ui/UserAvatar.jsx";

const NAV_ITEM_CLASS =
  "flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-blue-gray-900 transition";

function MenuChevron({ isOpen }) {
  return (
    <ChevronDownIcon
      className={`h-3 w-3 transition-transform ${isOpen ? "rotate-180" : ""}`}
    />
  );
}

/** A menu whose items each carry their own `to` or `onSelect` behaviour. */
function ActionMenu({ items, placement, renderTrigger, onNavigate }) {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const select = ({ to, onSelect }) => {
    setIsOpen(false);
    if (to) navigate(to);
    onSelect?.();
    onNavigate?.();
  };

  return (
    <Menu open={isOpen} handler={setIsOpen} placement={placement}>
      <MenuHandler>{renderTrigger(isOpen)}</MenuHandler>
      <MenuList>
        {items.map((item) => (
          <MenuItem
            key={item.label}
            disabled={!item.to && !item.onSelect}
            onClick={() => select(item)}
            className={`flex items-center gap-2 ${
              item.isDanger
                ? "text-red-500 hover:bg-red-500/10 hover:text-red-500 focus:bg-red-500/10 focus:text-red-500"
                : ""
            }`}
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </MenuItem>
        ))}
      </MenuList>
    </Menu>
  );
}

function NavItem({ item: { label, to, icon: Icon }, onNavigate }) {
  const content = (
    <>
      <Icon className="h-[18px] w-[18px] text-blue-gray-500" />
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

function NavList({ links, menu, onNavigate }) {
  return (
    <ul className="mb-4 mt-2 flex flex-col gap-2 lg:mb-0 lg:mt-0 lg:flex-row lg:items-center">
      {links.map((item) => (
        <li key={item.label}>
          <NavItem item={item} onNavigate={onNavigate} />
        </li>
      ))}
      {menu.items.length > 0 && (
        <li>
          <ActionMenu
            items={menu.items}
            placement="bottom-start"
            onNavigate={onNavigate}
            renderTrigger={(isOpen) => (
              <button
                type="button"
                className={`${NAV_ITEM_CLASS} w-full hover:bg-blue-gray-50`}
              >
                <menu.icon className="h-[18px] w-[18px] text-blue-gray-500" />
                {menu.label}
                <MenuChevron isOpen={isOpen} />
              </button>
            )}
          />
        </li>
      )}
    </ul>
  );
}

function AccountMenu({ account }) {
  return (
    <ActionMenu
      items={account.items}
      placement="bottom-end"
      renderTrigger={(isOpen) => (
        <Button
          aria-label="Open profile menu"
          variant="text"
          color="blue-gray"
          className="flex items-center gap-1 rounded-full py-0.5 pl-0.5 pr-2"
        >
          <UserAvatar name={account.name} imageUrl={account.imageUrl} />
          <MenuChevron isOpen={isOpen} />
        </Button>
      )}
    />
  );
}

/**
 * Presentational: the app decides which links, menu items and account to show.
 * `account` is falsy when nobody is signed in.
 */
function NexedNavbar({ links, menu, account, isAccountReady }) {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const closeOnDesktop = () => {
      if (window.innerWidth >= 960) setIsNavOpen(false);
    };

    window.addEventListener("resize", closeOnDesktop);
    return () => window.removeEventListener("resize", closeOnDesktop);
  }, []);

  return (
    <Navbar className="sticky top-0 z-50 mx-auto max-w-screen-xl p-2 lg:rounded-full lg:pl-6">
      <div className="relative mx-auto flex items-center justify-between text-blue-gray-900">
        <Link
          to="/"
          aria-label="Nexed Edu home"
          className="ml-2 mr-4 flex cursor-pointer items-center py-1.5"
        >
          <img src={nexedLogo} alt="" className="h-10 w-14 object-contain" />
        </Link>
        <div className="absolute left-1/2 hidden -translate-x-1/2 lg:block">
          <NavList links={links} menu={menu} />
        </div>
        <IconButton
          size="sm"
          color="blue-gray"
          variant="text"
          aria-label={
            isNavOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isNavOpen}
          onClick={() => setIsNavOpen((open) => !open)}
          className="ml-auto mr-2 lg:hidden"
        >
          <Bars2Icon className="h-6 w-6" />
        </IconButton>
        <div className="flex items-center gap-2 lg:ml-auto">
          {isAccountReady &&
            (account ? (
              <AccountMenu account={account} />
            ) : (
              <Button
                size="sm"
                variant="text"
                onClick={() => navigate("/login")}
              >
                Log In
              </Button>
            ))}
        </div>
      </div>
      <Collapse open={isNavOpen}>
        <NavList
          links={links}
          menu={menu}
          onNavigate={() => setIsNavOpen(false)}
        />
      </Collapse>
    </Navbar>
  );
}

export default NexedNavbar;

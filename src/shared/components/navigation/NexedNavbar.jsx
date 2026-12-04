import { useEffect, useState, useSyncExternalStore } from "react";
import {
  Avatar,
  Button,
  Card,
  IconButton,
  Menu,
  MenuHandler,
  MenuItem,
  MenuList,
  MobileNav,
  Navbar,
  Typography,
} from "@material-tailwind/react";
import {
  AcademicCapIcon,
  Bars2Icon,
  ChatBubbleLeftRightIcon,
  ChevronDownIcon,
  CubeTransparentIcon,
  Cog6ToothIcon,
  InboxArrowDownIcon,
  LifebuoyIcon,
  InformationCircleIcon,
  PowerIcon,
  RocketLaunchIcon,
  Squares2X2Icon,
  Square3Stack3DIcon,
  UserCircleIcon,
  UserGroupIcon,
} from "@heroicons/react/24/solid";
import { Link, useNavigate } from "react-router-dom";
import {
  getAuthState,
  subscribeToAccessToken,
} from "../../../features/auth/authToken.js";
import { logoutUser } from "../../../features/auth/api/authApi.js";
import nexedLogo from "../../assets/brand/logo.svg";

const profileMenuItems = [
  { label: "My Profile", icon: UserCircleIcon },
  { label: "Edit Profile", icon: Cog6ToothIcon },
  { label: "Inbox", icon: InboxArrowDownIcon },
  { label: "Help", icon: LifebuoyIcon },
  { label: "Sign Out", icon: PowerIcon },
];

const exploreMenuItems = [
  {
    title: "Courses",
    description: "Browse courses and find your next subject to study.",
    href: "#courses",
  },
  {
    title: "Study paths",
    description: "Follow a guided path toward your learning goals.",
    href: "#study-paths",
  },
  {
    title: "Learning resources",
    description: "Explore resources to support your studies.",
    href: "#resources",
  },
];

const navItems = [
  { label: "Courses", href: "#courses", icon: AcademicCapIcon },
  { label: "Dashboard", href: "#dashboard", icon: Squares2X2Icon },
  { label: "AI", href: "#ai", icon: ChatBubbleLeftRightIcon },
];

function ProfileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleMenuItemClick = async (label) => {
    setIsOpen(false);

    if (label === "Sign Out") {
      await logoutUser();
      navigate("/login", { replace: true });
    }
  };

  return (
    <Menu open={isOpen} handler={setIsOpen} placement="bottom-end">
      <MenuHandler>
        <Button
          aria-label="Open profile menu"
          aria-expanded={isOpen}
          variant="text"
          color="blue-gray"
          className="flex items-center gap-1 rounded-full py-0.5 pl-0.5 pr-2"
        >
          <Avatar
            variant="circular"
            size="sm"
            alt="Profile"
            className="border border-gray-200 p-0.5"
            src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=96&q=80"
          />
          <ChevronDownIcon
            strokeWidth={2.5}
            className={`h-3 w-3 transition-transform ${isOpen ? "rotate-180" : ""}`}
          />
        </Button>
      </MenuHandler>
      <MenuList className="p-1">
        {profileMenuItems.map(({ label, icon: Icon }, index) => {
          const isSignOut = index === profileMenuItems.length - 1;

          return (
            <MenuItem
              key={label}
              onClick={() => handleMenuItemClick(label)}
              className={`flex items-center gap-2 rounded ${
                isSignOut
                  ? "hover:bg-red-500/10 focus:bg-red-500/10 active:bg-red-500/10"
                  : ""
              }`}
            >
              <Icon
                className={`h-4 w-4 ${isSignOut ? "text-red-500" : ""}`}
                strokeWidth={2}
              />
              <Typography
                as="span"
                variant="small"
                className="font-normal"
                color={isSignOut ? "red" : "inherit"}
              >
                {label}
              </Typography>
            </MenuItem>
          );
        })}
      </MenuList>
    </Menu>
  );
}

function ExploreMenu({ onNavigate }) {
  const [isOpen, setIsOpen] = useState(false);

  const items = exploreMenuItems.map(({ title, description, href }) => (
    <a href={href} key={title} onClick={onNavigate}>
      <MenuItem>
        <Typography variant="h6" color="blue-gray" className="mb-1">
          {title}
        </Typography>
        <Typography variant="small" color="gray" className="font-normal">
          {description}
        </Typography>
      </MenuItem>
    </a>
  ));

  return (
    <>
      <Menu allowHover open={isOpen} handler={setIsOpen}>
        <MenuHandler>
          <MenuItem className="hidden items-center gap-2 font-medium text-blue-gray-900 lg:flex lg:rounded-full">
            <Square3Stack3DIcon className="h-[18px] w-[18px] text-blue-gray-500" />
            Explore
            <ChevronDownIcon
              strokeWidth={2}
              className={`h-3 w-3 transition-transform ${isOpen ? "rotate-180" : ""}`}
            />
          </MenuItem>
        </MenuHandler>
        <MenuList className="hidden w-[36rem] grid-cols-7 gap-3 overflow-visible lg:grid">
          <Card
            color="blue"
            shadow={false}
            variant="gradient"
            className="col-span-3 grid h-full w-full place-items-center rounded-md"
          >
            <RocketLaunchIcon strokeWidth={1} className="h-28 w-28" />
          </Card>
          <ul className="col-span-4 flex w-full flex-col gap-1">{items}</ul>
        </MenuList>
      </Menu>
      <MenuItem className="flex items-center gap-2 font-medium text-blue-gray-900 lg:hidden">
        <Square3Stack3DIcon className="h-[18px] w-[18px] text-blue-gray-500" />
        Explore
      </MenuItem>
      <ul className="ml-6 flex w-full flex-col gap-1 lg:hidden">{items}</ul>
    </>
  );
}

function NavList({ onNavigate }) {
  return (
    <ul className="mb-4 mt-2 flex flex-col gap-2 lg:mb-0 lg:mt-0 lg:flex-row lg:items-center">
      <li>
        <InitializationMenu onNavigate={onNavigate} />
      </li>
      {navItems.map(({ label, href, icon: Icon }) => (
        <li key={label}>
          {
            <Typography
              as="a"
              href={href}
              variant="small"
              color="gray"
              className="font-medium text-blue-gray-500"
              onClick={onNavigate}
            >
              <MenuItem className="flex items-center gap-2 rounded-full">
              <Icon className="h-[18px] w-[18px]" />
              <span className="text-gray-900">{label}</span>
              </MenuItem>
            </Typography>
          }
        </li>
      ))}
    </ul>
  );
}

function InitializationMenu({ onNavigate }) {
  const [isOpen, setIsOpen] = useState(false);
  const items = [
    { label: "Users", href: "/users", icon: UserGroupIcon },
    { label: "Majors", href: "/majors", icon: AcademicCapIcon },
    { label: "Courses", href: "/courses", icon: AcademicCapIcon },
  ];

  return (
    <Menu open={isOpen} handler={setIsOpen} placement="bottom-start">
      <MenuHandler>
        <MenuItem className="flex items-center gap-2 rounded-full font-medium text-blue-gray-900">
          <CubeTransparentIcon className="h-[18px] w-[18px] text-blue-gray-500" />
          Initialization
          <ChevronDownIcon className={`h-3 w-3 transition-transform ${isOpen ? "rotate-180" : ""}`} />
        </MenuItem>
      </MenuHandler>
      <MenuList>
        {items.map(({ label, href, icon: Icon }) => (
          <Link key={label} to={href} onClick={() => { setIsOpen(false); onNavigate?.(); }}>
            <MenuItem className="flex items-center gap-2"><Icon className="h-4 w-4" />{label}</MenuItem>
          </Link>
        ))}
      </MenuList>
    </Menu>
  );
}

function NexedNavbar() {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const navigate = useNavigate();
  const authState = useSyncExternalStore(
    subscribeToAccessToken,
    getAuthState,
    getAuthState,
  );

  useEffect(() => {
    const closeOnDesktop = () => {
      if (window.innerWidth >= 960) setIsNavOpen(false);
    };

    window.addEventListener("resize", closeOnDesktop);
    return () => window.removeEventListener("resize", closeOnDesktop);
  }, []);

  const closeMobileNav = () => setIsNavOpen(false);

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
          <NavList />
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
        <div className="ml-auto flex items-center gap-2">
          {!authState.isReady ? null : authState.accessToken ? (
            <ProfileMenu />
          ) : (
            <Button size="sm" variant="text" onClick={() => navigate("/login")}>
              Log In
            </Button>
          )}
        </div>
      </div>
      <MobileNav open={isNavOpen} className="overflow-scroll">
        <NavList onNavigate={closeMobileNav} />
      </MobileNav>
    </Navbar>
  );
}

export default NexedNavbar;

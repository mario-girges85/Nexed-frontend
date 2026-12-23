// The only file that imports Material Tailwind (enforced by ESLint), so the
// library can be replaced in one place.
//
// It imports each component on its own because the package's main entry cannot
// be tree-shaken and would put every component in the main bundle.
export { Avatar } from "@material-tailwind/react/components/Avatar/index.js";
export { Button } from "@material-tailwind/react/components/Button/index.js";
export { Card } from "@material-tailwind/react/components/Card/index.js";
export { Chip } from "@material-tailwind/react/components/Chip/index.js";
export { Collapse } from "@material-tailwind/react/components/Collapse/index.js";
export { IconButton } from "@material-tailwind/react/components/IconButton/index.js";
export { Input } from "@material-tailwind/react/components/Input/index.js";
export {
  Menu,
  MenuHandler,
  MenuItem,
  MenuList,
} from "@material-tailwind/react/components/Menu/index.js";
export { Navbar } from "@material-tailwind/react/components/Navbar/index.js";
export { Typography } from "@material-tailwind/react/components/Typography/index.js";
export { ThemeProvider } from "@material-tailwind/react/context/theme.js";

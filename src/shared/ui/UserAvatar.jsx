import { Avatar } from "./material.js";

function UserAvatar({ name, imageUrl }) {
  if (imageUrl) {
    return <Avatar src={imageUrl} alt={name || "User"} size="sm" />;
  }
  return (
    <span
      aria-hidden="true"
      className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-blue-50 text-sm font-semibold text-blue-700"
    >
      {(name || "U").slice(0, 1).toUpperCase()}
    </span>
  );
}

export default UserAvatar;

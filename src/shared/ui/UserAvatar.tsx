import { t } from "../i18n/i18n.ts";
import { useState } from "react";

interface UserAvatarProps {
  name?: string;
  imageUrl?: string;
}

function UserAvatar({ name, imageUrl }: UserAvatarProps) {
  // Remembers which address failed, so a new picture is still tried.
  const [failedUrl, setFailedUrl] = useState<string | null>(null);

  if (imageUrl && imageUrl !== failedUrl) {
    return (
      <img
        src={imageUrl}
        alt={name || t("User")}
        onError={() => setFailedUrl(imageUrl)}
        className="h-9 w-9 shrink-0 rounded-full object-cover object-center"
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-blue-50 text-sm font-semibold text-blue-800"
    >
      {(name || "U").slice(0, 1).toUpperCase()}
    </span>
  );
}

export default UserAvatar;

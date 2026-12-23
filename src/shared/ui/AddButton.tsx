import { PlusIcon } from "@heroicons/react/24/outline";
import type { ReactNode } from "react";
import Button from "./Button.tsx";

interface AddButtonProps {
  onClick: () => void;
  children: ReactNode;
}

function AddButton({ onClick, children }: AddButtonProps) {
  return (
    <Button
      onClick={onClick}
      className="flex items-center justify-center gap-2"
    >
      <PlusIcon className="h-4 w-4" /> {children}
    </Button>
  );
}

export default AddButton;

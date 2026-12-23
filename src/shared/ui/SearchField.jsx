import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Input } from "./material.js";

function SearchField({ label, value, onChange }) {
  return (
    <div className="w-full sm:w-72">
      <Input
        type="search"
        label={label}
        // Material Tailwind does not connect its label to the input.
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        icon={<MagnifyingGlassIcon className="h-5 w-5" />}
      />
    </div>
  );
}

export default SearchField;

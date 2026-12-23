import { useId } from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

interface SearchFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

function SearchField({ label, value, onChange }: SearchFieldProps) {
  const id = useId();
  return (
    <div className="relative w-full sm:w-72">
      <input
        id={id}
        type="search"
        // Makes :placeholder-shown match while the field is empty.
        placeholder=" "
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="peer h-10 w-full rounded-[7px] border border-blue-gray-200 bg-white pl-3 pr-9 text-sm text-blue-gray-700 outline-hidden transition-colors focus:border-gray-900 focus:ring-1 focus:ring-gray-900"
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute -top-2 left-2 rounded-sm bg-white px-1 text-[11px] leading-4 text-blue-gray-700 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:leading-4 peer-focus:-top-2 peer-focus:text-[11px]"
      >
        {label}
      </label>
      <MagnifyingGlassIcon className="pointer-events-none absolute right-3 top-2.5 h-5 w-5 text-blue-gray-500" />
    </div>
  );
}

export default SearchField;

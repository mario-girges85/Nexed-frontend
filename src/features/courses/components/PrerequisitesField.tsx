import { COURSE_LABELS } from "../courseLabels.ts";
import { t } from "../../../shared/i18n/i18n.ts";
const EMPTY_MESSAGES = {
  pending: t("Loading courses…"),
  error: t("Courses could not be loaded."),
  success: t("No other courses are available yet."),
};

interface PrerequisitesFieldProps {
  options: { value: string; label: string; isDependent: boolean }[];
  status: keyof typeof EMPTY_MESSAGES;
  selectedIds: string[];
  onChange: (selectedIds: string[]) => void;
}

function PrerequisitesField({
  options,
  status,
  selectedIds,
  onChange,
}: PrerequisitesFieldProps) {
  const toggle = (id: string) =>
    onChange(
      selectedIds.includes(id)
        ? selectedIds.filter((selectedId) => selectedId !== id)
        : [...selectedIds, id],
    );

  return (
    <fieldset className="text-sm font-medium text-slate-700">
      <legend>
        {COURSE_LABELS.prerequisites}{" "}
        <span className="font-normal text-slate-500">
          {t("(optional, select any courses)")}
        </span>
      </legend>
      <div className="mt-1.5 max-h-48 space-y-1 overflow-y-auto rounded-lg border border-slate-300 bg-white p-2">
        {options.map(({ value, label, isDependent }) => {
          const isSelected = selectedIds.includes(value);
          // A wrong choice that was already saved can still be removed.
          const isDisabled = isDependent && !isSelected;
          return (
            <label
              key={value}
              className={`flex items-center gap-3 rounded-md px-2 py-2 font-normal ${
                isDisabled
                  ? "text-slate-500"
                  : "cursor-pointer text-slate-800 hover:bg-blue-50"
              }`}
            >
              <input
                type="checkbox"
                checked={isSelected}
                disabled={isDisabled}
                onChange={() => toggle(value)}
                className="h-4 w-4 shrink-0 rounded-sm border-slate-300 text-blue-800 focus:ring-blue-500"
              />
              <span className="wrap-anywhere">
                {label}
                {isDependent && (
                  <span className="block text-xs text-slate-500">
                    {t("Already requires this course")}
                  </span>
                )}
              </span>
              <span className="ms-auto text-xs text-slate-500">#{value}</span>
            </label>
          );
        })}
        {options.length === 0 && (
          <p className="px-2 py-3 font-normal text-slate-500">
            {EMPTY_MESSAGES[status]}
          </p>
        )}
      </div>
    </fieldset>
  );
}

export default PrerequisitesField;

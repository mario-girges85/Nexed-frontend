const CONTROL_CLASS =
  "mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-normal outline-hidden transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

function Field({ label, hint, isOptional, className = "", children }) {
  return (
    <label className={`block text-sm font-medium text-slate-700 ${className}`}>
      {label}
      {isOptional && (
        <span className="font-normal text-slate-500"> (optional)</span>
      )}
      {children}
      {hint && (
        <span className="mt-1 block text-xs font-normal text-slate-500">
          {hint}
        </span>
      )}
    </label>
  );
}

export function TextField({
  label,
  hint,
  isOptional,
  className,
  ...inputProps
}) {
  return (
    <Field
      label={label}
      hint={hint}
      isOptional={isOptional}
      className={className}
    >
      <input {...inputProps} className={CONTROL_CLASS} />
    </Field>
  );
}

export function TextAreaField({ label, isOptional, className, ...props }) {
  return (
    <Field label={label} isOptional={isOptional} className={className}>
      <textarea {...props} className={`${CONTROL_CLASS} resize-y`} />
    </Field>
  );
}

export function SelectField({
  label,
  isOptional,
  className,
  options,
  placeholder,
  ...selectProps
}) {
  return (
    <Field label={label} isOptional={isOptional} className={className}>
      <select {...selectProps} className={CONTROL_CLASS}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </Field>
  );
}

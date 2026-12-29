import type { InputHTMLAttributes } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  name: string;
  error?: string;
  multiline?: boolean;
  wide?: boolean;
};

export function FormField({ label, name, error, multiline, wide, required, placeholder, ...input }: Props) {
  const errorId = `${name}-error`;
  const shared = {
    id: name,
    name,
    placeholder,
    required,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    className: `mt-2 block w-full rounded-xl border bg-mist px-4 py-3.5 text-lg text-ink transition-[background-color,box-shadow] duration-200 placeholder:text-[#666] focus:border-brand focus:bg-white focus:shadow-[0_0_0_5px_rgb(204_31_31/0.1)] focus:outline-1 focus:outline-offset-0 focus:outline-brand ${
      error ? "border-brand" : "border-field"
    }`,
  };

  return (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <label htmlFor={name} className="text-base font-semibold text-ink">
        {label}
        {!required && <span className="font-normal text-body"> (optional)</span>}
      </label>
      {multiline ? <textarea rows={4} {...shared} /> : <input type="text" {...input} {...shared} />}
      {error && (
        <p id={errorId} className="mt-1.5 text-base font-medium text-brand">
          {error}
        </p>
      )}
    </div>
  );
}

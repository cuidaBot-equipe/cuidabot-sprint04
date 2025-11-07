import type { InputHTMLAttributes } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  hint?: string;
  error?: string;
};

export function Input({ label, hint, error, className = "", ...rest }: Props) {
  return (
    <label className="block">
      <span className="block text-sm font-medium">{label}</span>
      <input
        {...rest}
        className={[
          "mt-1 w-full rounded-xl border px-3 py-2",
          "border-zinc-300 focus:border-zinc-400 focus:outline-none",
          "shadow-inner/5 bg-white",
          error ? "border-rose-400 focus:border-rose-400" : "",
          className,
        ].join(" ")}
      />
      {hint && !error && (
        <span className="mt-1 block text-xs text-zinc-500">{hint}</span>
      )}
      {error && (
        <span className="mt-1 block text-xs text-rose-600">{error}</span>
      )}
    </label>
  );
}

import type { InputHTMLAttributes } from "react";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

const Input = ({
  label,
  className = "",
  ...props
}: Props) => {
  return (
    <div className="space-y-2">
      {label && (
        <label className="text-sm font-medium text-slate-700">
          {label}
        </label>
      )}

      <input
        className={`
          w-full
          bg-slate-50
          border border-slate-200
          rounded-2xl
          px-4 py-3
          outline-none
          focus:ring-2
          focus:ring-blue-500/20
          focus:border-blue-500
          transition-all
          ${className}
        `}
        {...props}
      />
    </div>
  );
};

export default Input;
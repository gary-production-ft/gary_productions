import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

const FIELD_CLASS =
  "min-h-[44px] w-full border border-[#C7C9CC]/30 bg-[#000000] px-3.5 text-sm text-[#FFFFFF] placeholder:text-[#5E6064] transition-colors focus:border-[#FFFFFF] focus:outline-none disabled:cursor-not-allowed disabled:opacity-50";

export function MetallicInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`${FIELD_CLASS} ${props.className ?? ""}`} />;
}

export function MetallicSelect(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={`${FIELD_CLASS} ${props.className ?? ""}`} />;
}

export function MetallicTextarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={`w-full border border-[#C7C9CC]/30 bg-[#000000] p-3.5 text-sm text-[#FFFFFF] placeholder:text-[#5E6064] transition-colors focus:border-[#FFFFFF] focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${
        props.className ?? ""
      }`}
    />
  );
}

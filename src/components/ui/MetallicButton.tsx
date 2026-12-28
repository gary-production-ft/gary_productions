"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { METALLIC_SPRING } from "@/lib/motion";
import type { ReactNode } from "react";

interface MetallicButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  variant?: "chrome" | "outline";
  className?: string;
  external?: boolean;
}

export function MetallicButton({
  children,
  href,
  onClick,
  type = "button",
  disabled = false,
  variant = "chrome",
  className = "",
  external = false,
}: MetallicButtonProps) {
  const baseClasses =
    variant === "chrome"
      ? "chrome-surface text-[#000000] border border-[#FFFFFF]/40 font-semibold"
      : "bg-[#000000]/80 text-[#FFFFFF] border border-[#C7C9CC]/40 hover:border-[#FFFFFF]";

  const content = (
    <motion.span
      whileHover={disabled ? undefined : { y: -3 }}
      whileTap={disabled ? undefined : { scale: 0.96 }}
      transition={METALLIC_SPRING}
      className={`metallic-sweep relative inline-flex min-h-[48px] items-center justify-center gap-2 overflow-hidden px-6 py-3 font-mono text-xs uppercase tracking-[0.14em] transition-colors ${baseClasses} ${
        disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
      } ${className}`}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </motion.span>
  );

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer">
          {content}
        </a>
      );
    }
    return <Link href={href}>{content}</Link>;
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className="inline-flex">
      {content}
    </button>
  );
}

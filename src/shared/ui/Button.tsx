import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../lib/cn";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "language";
  size?: "sm" | "md" | "lg";
  active?: boolean;
}

export const Button = ({
  children,
  variant = "primary",
  size = "md",
  active = false,
  className,
  type = "button",
  ...props
}: ButtonProps) => {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center rounded-md font-medium transition active:translate-y-px disabled:opacity-50 disabled:pointer-events-none print:hidden",

        // PRIMARY
        variant === "primary" &&
          "bg-[#42A8C0] text-white hover:bg-[#34889b] shadow-[0_2px_5px_rgba(0,0,0,0.15)] hover:-translate-y-px hover:shadow-[0_4px_8px_rgba(0,0,0,0.2)]",

        // SECONDARY
        variant === "secondary" && "bg-gray-200 text-gray-800 hover:bg-gray-300",

        // LANGUAGE
        variant === "language" &&
          cn(
            "px-3 py-1 w-[80px] text-[12px] font-medium italic text-white rounded border-none cursor-pointer transition-all duration-300 shadow-[0_2px_5px_rgba(0,0,0,0.15)]",
            active
              ? "bg-[#35869a]"
              : "bg-[#42A8C0] hover:bg-[#35869a] hover:-translate-y-px hover:shadow-[0_4px_8px_rgba(0,0,0,0.2)]"
          ),

        size === "sm" && "px-3 py-1.5 text-xs",
        size === "md" && "px-4 py-2 text-sm",
        size === "lg" && "px-6 py-3 text-base",

        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

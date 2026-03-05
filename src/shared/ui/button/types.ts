import type { ButtonHTMLAttributes } from "react";

export type ButtonVariant = "default" | "destructive" | "outline";
export type ButtonSize = "default" | "sm" | "lg";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

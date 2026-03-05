"use client";

import * as React from "react";
import { cn } from "@/shared/lib/utils";
import styles from "./styles.module.scss";
import type { InputProps } from "./types";

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      ref={ref}
      className={cn(styles.input, className)}
      {...props}
    />
  )
);
Input.displayName = "Input";

export { Input };
export type { InputProps } from "./types";

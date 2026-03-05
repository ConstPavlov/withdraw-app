"use client";

import * as React from "react";
import { cn } from "@/shared/lib/utils";
import styles from "./styles.module.scss";
import type { CheckboxProps } from "./types";

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, id, ...props }, ref) => (
    <label
      className={cn(styles.wrapper, className)}
      htmlFor={id}
      aria-hidden
    >
      <input
        ref={ref}
        type="checkbox"
        id={id}
        className={styles.input}
        {...props}
      />
      <span className={styles.box} aria-hidden />
    </label>
  )
);
Checkbox.displayName = "Checkbox";

export { Checkbox };
export type { CheckboxProps } from "./types";

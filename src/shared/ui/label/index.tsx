"use client";

import * as React from "react";
import { cn } from "@/shared/lib/utils";
import styles from "./styles.module.scss";
import type { LabelProps } from "./types";

const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, ...props }, ref) => (
    <label ref={ref} className={cn(styles.label, className)} {...props} />
  )
);
Label.displayName = "Label";

export { Label };
export type { LabelProps } from "./types";

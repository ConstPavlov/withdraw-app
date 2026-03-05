"use client";

import * as React from "react";
import { cn } from "@/shared/lib/utils";
import styles from "./styles.module.scss";

export type LoaderProps = {
  className?: string;
  "aria-label"?: string;
};

export const Loader = ({ className, "aria-label": ariaLabel = "Загрузка" }: LoaderProps) => (
  <span className={cn(styles.root, className)} role="status" aria-label={ariaLabel}>
    <span className={styles.spinner} aria-hidden />
  </span>
);

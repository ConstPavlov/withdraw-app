import type { Withdrawal, CreateWithdrawalPayload } from "@/entities/withdrawal/types";
import { fetchWithRetry } from "./client";

export const createWithdrawal = async (
  payload: CreateWithdrawalPayload,
  idempotencyKey: string
): Promise<{ data?: Withdrawal; error?: { status: number; message: string } }> =>
  fetchWithRetry<Withdrawal>("/api/v1/withdrawals", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Idempotency-Key": idempotencyKey,
    },
    body: JSON.stringify(payload),
  });

export const getWithdrawal = async (
  id: string
): Promise<{ data?: Withdrawal; error?: { status: number; message: string } }> =>
  fetchWithRetry<Withdrawal>(`/api/v1/withdrawals/${id}`, { method: "GET" });

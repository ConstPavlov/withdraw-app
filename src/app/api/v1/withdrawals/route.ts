import { NextRequest, NextResponse } from "next/server";
import type { Withdrawal } from "@/entities/withdrawal/types";

const keyToId: Map<string, string> = new Map();

export const POST = async (request: NextRequest) => {
  const key = request.headers.get("Idempotency-Key");
  if (!key) {
    return NextResponse.json(
      { message: "Idempotency-Key required" },
      { status: 400 }
    );
  }
  const existingId = keyToId.get(key);
  if (existingId) {
    const existing = await getWithdrawalInternal(existingId);
    return NextResponse.json(
      { message: "Conflict", withdrawal: existing },
      { status: 409 }
    );
  }
  let body: { amount?: string; destination?: string; network?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid JSON" }, { status: 400 });
  }
  const amount = String(body?.amount ?? "").trim();
  const destination = String(body?.destination ?? "").trim();
  const network =
    body?.network === "BEP-20" ? "BEP-20" : "TRC-20";
  if (!amount || !destination || Number(amount) <= 0) {
    return NextResponse.json(
      { message: "Invalid amount or destination" },
      { status: 400 }
    );
  }
  const id = `wd-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  const taxID = Array.from({ length: 64 }, () =>
    Math.floor(Math.random() * 16).toString(16)
  ).join("");
  const withdrawal: Withdrawal = {
    id,
    taxID,
    amount,
    destination,
    network,
    status: "pending",
    created_at: new Date().toISOString(),
  };
  keyToId.set(key, id);
  (globalThis as unknown as { __withdrawals?: Map<string, Withdrawal> }).__withdrawals =
    (globalThis as unknown as { __withdrawals?: Map<string, Withdrawal> }).__withdrawals ?? new Map();
  (globalThis as unknown as { __withdrawals: Map<string, Withdrawal> }).__withdrawals.set(id, withdrawal);
  return NextResponse.json(withdrawal, { status: 201 });
};

const getWithdrawalInternal = (id: string): Withdrawal | undefined =>
  (globalThis as unknown as { __withdrawals?: Map<string, Withdrawal> }).__withdrawals?.get(id);

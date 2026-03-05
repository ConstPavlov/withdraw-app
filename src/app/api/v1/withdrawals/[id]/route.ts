import { NextRequest, NextResponse } from "next/server";
import type { Withdrawal } from "@/entities/withdrawal/types";

type GlobalWithdrawals = {
  __withdrawals?: Map<string, Withdrawal>;
};

const getStore = (): Map<string, Withdrawal> => {
  const globalWithStore = globalThis as GlobalWithdrawals;
  return globalWithStore.__withdrawals ?? new Map();
};

type RouteParams = {
  params: Promise<{ id: string }>;
};

export const GET = async (
  _request: NextRequest,
  { params }: RouteParams
) => {
  const { id } = await params;
  const store = getStore();
  const withdrawal = store.get(id);

  if (!withdrawal) {
    return NextResponse.json({ message: "Not found" }, { status: 404 });
  }

  return NextResponse.json(withdrawal);
};

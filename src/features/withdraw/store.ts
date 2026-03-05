import { create } from "zustand";
import type { Withdrawal, WithdrawFormState } from "@/entities/withdrawal/types";
import { createWithdrawal as apiCreate } from "@/shared/api/withdrawals";
import { getIdempotencyKey, clearIdempotencyKey } from "@/shared/lib/idempotency";
import { getBalanceFromStorage, setBalanceInStorage } from "./balance-storage";
import { getApiErrorMessage } from "./api-errors";
import { validateForm } from "./validation";

const INIT_FORM: WithdrawFormState = {
  amount: "",
  destination: "",
  network: "TRC-20",
  confirm: false,
};

const DEFAULT_BALANCE = 6182;

export type SubmitStatus = "idle" | "loading" | "success" | "error";

type WithdrawStore = {
  form: WithdrawFormState;
  balance: number | null;
  status: SubmitStatus;
  lastWithdrawal: Withdrawal | null;
  errorMessage: string | null;
  formErrors: Partial<Record<keyof WithdrawFormState, string>>;
  setForm: (patch: Partial<WithdrawFormState>) => void;
  submit: () => Promise<void>;
  reset: () => void;
  hydrateBalance: () => void;
  resetBalance: () => void;
};

export const useWithdrawStore = create<WithdrawStore>((set, get) => ({
  form: INIT_FORM,
  balance: DEFAULT_BALANCE,
  status: "idle",
  lastWithdrawal: null,
  errorMessage: null,
  formErrors: {},
  setForm: (patch) => set((s) => ({ form: { ...s.form, ...patch }, formErrors: {} })),
  submit: async () => {
    const state = get();
    if (state.status === "loading") return;
    const { form, balance } = state;
    if (balance === null) return;
    const { valid, errors } = validateForm(form, balance);
    if (!valid) return set({ formErrors: errors });
    set({ status: "loading", errorMessage: null });
    const idempotencyKey = getIdempotencyKey();
    const { data, error } = await apiCreate(
      {
        amount: form.amount,
        destination: form.destination,
        network: form.network,
      },
      idempotencyKey
    );
    if (error) {
      const message = getApiErrorMessage(error.status, error.message);
      return set({ status: "error", errorMessage: message });
    }
    if (data) {
      clearIdempotencyKey();
      const amountNum = Number(form.amount) || 0;
      const newBalance = Math.max(0, balance - amountNum);
      setBalanceInStorage(newBalance);
      set({
        status: "success",
        lastWithdrawal: data,
        balance: newBalance,
      });
    }
  },
  reset: () =>
    set({
      form: INIT_FORM,
      status: "idle",
      lastWithdrawal: null,
      errorMessage: null,
      formErrors: {},
    }),
  hydrateBalance: () => {
    const stored = getBalanceFromStorage();
    set({ balance: stored ?? DEFAULT_BALANCE });
  },
  resetBalance: () => {
    setBalanceInStorage(DEFAULT_BALANCE);
    set({ balance: DEFAULT_BALANCE });
  },
}));

export { DEFAULT_BALANCE };

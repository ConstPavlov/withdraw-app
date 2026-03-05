import type { Withdrawal, WithdrawFormState } from "@/entities/withdrawal/types";

export type WithdrawalResultProps = {
  withdrawal: Withdrawal;
  onReset: () => void;
};

export type FormFieldsProps = {
  form: WithdrawFormState;
  balance: number | null;
  errors: Partial<Record<keyof WithdrawFormState, string>>;
  disabled: boolean;
  onAmountChange: (value: string) => void;
  onDestinationChange: (value: string) => void;
  onNetworkChange: (value: WithdrawFormState["network"]) => void;
  onConfirmChange: (value: boolean) => void;
};

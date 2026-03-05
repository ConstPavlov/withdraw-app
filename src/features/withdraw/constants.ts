import type { Network, WithdrawalStatus } from "@/entities/withdrawal/types";

export const WITHDRAWAL_STATUS_LABELS: Record<WithdrawalStatus, string> = {
  pending: "Ожидает",
  processing: "В обработке",
  completed: "Выполнена",
  failed: "Ошибка",
};
export const DESTINATION_ERROR_MESSAGES = {
  "TRC-20": "Неверный формат TRC-20",
  "BEP-20": "Неверный формат BEP-20",
} as const;


export const TRC20_ADDRESS_REGEX = /^T[a-zA-Z1-9]{33}$/;


export const BEP20_ADDRESS_REGEX = /^0x[a-fA-F0-9]{40}$/;

export const NETWORK_OPTIONS: { value: Network; label: string }[] = [
  { value: "TRC-20", label: "TRC-20 (Tron)" },
  { value: "BEP-20", label: "BEP-20 (BNB Smart Chain)" },
];

export const getAddressRegex = (network: Network): RegExp =>
  network === "TRC-20" ? TRC20_ADDRESS_REGEX : BEP20_ADDRESS_REGEX;

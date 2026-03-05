import type { WithdrawFormState } from "@/entities/withdrawal/types";
import { getAddressRegex } from "./constants";

export const validateForm = (
  form: WithdrawFormState,
  balance: number
): {
  valid: boolean;
  errors: Partial<Record<keyof WithdrawFormState, string>>;
} => {
  const errors: Partial<Record<keyof WithdrawFormState, string>> = {};
  const amountNum = Number(form.amount);
  if (!form.amount.trim()) errors.amount = "Введите сумму";
  else if (Number.isNaN(amountNum)) errors.amount = "Введите число";
  else if (amountNum < 0) errors.amount = "Нельзя указать отрицательную сумму";
  else if (amountNum === 0) errors.amount = "Сумма должна быть больше 0";
  else if (amountNum > balance)
    errors.amount = `Доступно: ${balance} USDT`;
  if (!form.destination.trim()) {
    errors.destination = "Введите адрес назначения";
  } else if (!getAddressRegex(form.network).test(form.destination.trim())) {
    errors.destination =
      form.network === "TRC-20"
        ? "Неверный формат TRC-20 (T + 33 символа)"
        : "Неверный формат BEP-20 (0x + 40 hex)";
  }
  if (!form.confirm) errors.confirm = "Подтвердите вывод";
  return { valid: Object.keys(errors).length === 0, errors };
};

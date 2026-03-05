export const getAmountErrorMessage = (
  amountStr: string,
  balance: number
): string | null => {
  const trimmed = amountStr.trim();
  if (!trimmed) return null;
  const num = Number(trimmed);
  if (Number.isNaN(num)) return "Введите число";
  if (num < 0) return "Нельзя указать отрицательную сумму";
  if (num === 0) return "Сумма должна быть больше 0";
  if (num > balance) return `Доступно: ${balance} USDT`;
  return null;
};

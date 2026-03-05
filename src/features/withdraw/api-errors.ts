const SERVER_BUSY_MESSAGE = "Мы сейчас работаем над проблемой, потерпите чуть чуть 🛠️";

const NETWORK_ERROR_MESSAGE =
  "Попробуйте чуть чуть позже, похоже проблемы с сетью.";

const STATUS_MESSAGES: Record<number, string> = {
  400: "Неверный запрос. Проверьте введённые данные.",
  401: "Необходима авторизация.",
  402: "Операция недоступна. Проверьте баланс или лимиты.",
  403: "Доступ запрещён.",
  409: "Заявка с таким ключом уже создана. Используйте существующую заявку.",
};

export const getApiErrorMessage = (
  status: number,
  serverMessage?: string
): string => {
  const exact = STATUS_MESSAGES[status];
  if (exact) return exact;
  if (status >= 500) return SERVER_BUSY_MESSAGE;
  const trimmed = serverMessage?.trim();
  if (status === 0 || trimmed === "Failed to fetch") return NETWORK_ERROR_MESSAGE;
  if (trimmed) return trimmed;
  return "Произошла ошибка. Попробуйте позже.";
};

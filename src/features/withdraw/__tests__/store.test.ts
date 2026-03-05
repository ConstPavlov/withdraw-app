import { createWithdrawal } from "@/shared/api/withdrawals";
import { useWithdrawStore } from "../store";

jest.mock("@/shared/api/withdrawals");
jest.mock("@/shared/lib/idempotency", () => ({
  getIdempotencyKey: () => "test-key",
  clearIdempotencyKey: () => {},
}));
jest.mock("../balance-storage", () => ({
  getBalanceFromStorage: () => null,
  setBalanceInStorage: () => {},
}));

const mockCreate = createWithdrawal as jest.MockedFunction<typeof createWithdrawal>;

beforeEach(() => {
  jest.clearAllMocks();
  useWithdrawStore.getState().reset();
  useWithdrawStore.getState().resetBalance();
});

describe("useWithdrawStore", () => {
  test("happy-path: submit with valid form creates withdrawal and shows success", async () => {
    const withdrawal = {
      id: "wd-1",
      taxID: "f4184fc596403b9d638783cf57adfe4c75c605f6356fbc91338530e9831e9e16",
      amount: "100",
      destination: "0x1234567890123456789012345678901234567890",
      network: "BEP-20" as const,
      status: "pending" as const,
      created_at: new Date().toISOString(),
    };
    mockCreate.mockResolvedValue({ data: withdrawal });

    useWithdrawStore.getState().setForm({
      amount: "100",
      destination: "0x1234567890123456789012345678901234567890",
      network: "BEP-20",
      confirm: true,
    });
    await useWithdrawStore.getState().submit();

    expect(mockCreate).toHaveBeenCalledTimes(1);
    expect(mockCreate).toHaveBeenCalledWith(
      {
        amount: "100",
        destination: "0x1234567890123456789012345678901234567890",
        network: "BEP-20",
      },
      "test-key"
    );
    expect(useWithdrawStore.getState().status).toBe("success");
    expect(useWithdrawStore.getState().lastWithdrawal).toEqual(withdrawal);
  });

  test("API error: submit sets error state and message", async () => {
    mockCreate.mockResolvedValue({ error: { status: 500, message: "Server error" } });

    useWithdrawStore.getState().setForm({
      amount: "50",
      destination: "0x4567890123456789012345678901234567890123",
      network: "BEP-20",
      confirm: true,
    });
    await useWithdrawStore.getState().submit();

    expect(useWithdrawStore.getState().status).toBe("error");
    expect(useWithdrawStore.getState().errorMessage).toContain("работаем над проблемой");
  });

  test("409 idempotency conflict: shows conflict message and does not clear key", async () => {
    mockCreate.mockResolvedValue({
      error: { status: 409, message: "Conflict" },
    });

    useWithdrawStore.getState().setForm({
      amount: "50",
      destination: "TXYZabcdefghijk123456789ABCDEFGHIJ",
      network: "TRC-20",
      confirm: true,
    });
    await useWithdrawStore.getState().submit();

    expect(useWithdrawStore.getState().status).toBe("error");
    expect(useWithdrawStore.getState().errorMessage).toContain("уже создана");
    expect(mockCreate).toHaveBeenCalledWith(
      expect.any(Object),
      "test-key"
    );
  });

  test("double submit: second submit while loading is ignored", async () => {
    let resolvePromise: (value: {
      data: {
        id: string;
        taxID: string;
        amount: string;
        destination: string;
        network: "TRC-20" | "BEP-20";
        status: "pending";
        created_at: string;
      };
    }) => void;
    const promise = new Promise<{
      data: {
        id: string;
        taxID: string;
        amount: string;
        destination: string;
        network: "TRC-20" | "BEP-20";
        status: "pending";
        created_at: string;
      };
    }>((r) => {
      resolvePromise = r;
    });
    mockCreate.mockReturnValue(promise);

    useWithdrawStore.getState().setForm({
      amount: "10",
      destination: "TXYZabcdefghijk123456789ABCDEFGHIJ",
      network: "TRC-20",
      confirm: true,
    });
    const submit1 = useWithdrawStore.getState().submit();
    const submit2 = useWithdrawStore.getState().submit();

    expect(mockCreate).toHaveBeenCalledTimes(1);
    resolvePromise!({
      data: {
        id: "wd-2",
        taxID: "a1b2c3d4e5f6789012345678901234567890abcdef1234567890abcdef123456",
        amount: "10",
        destination: "TXYZabcdefghijk123456789ABCDEFGHIJ",
        network: "TRC-20",
        status: "pending",
        created_at: new Date().toISOString(),
      },
    });
    await Promise.all([submit1, submit2]);
    expect(mockCreate).toHaveBeenCalledTimes(1);
  });
});

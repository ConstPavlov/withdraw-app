"use client";

import { useEffect } from "react";
import Image from "next/image";
import { useDebouncedValue } from "@/shared/lib/use-debounced-value";
import { useWithdrawStore } from "./store";
import { validateForm } from "./validation";
import { FormFields } from "./form-fields";
import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Loader } from "@/shared/ui/loader";
import { RefreshIcon } from "@/shared/ui/icons/refresh-icon";
import { WithdrawalResult } from "./withdrawal-result";
import usdtLogo from "@/shared/assets/imgs/USDT_Logo.png";
import { DEFAULT_BALANCE } from "./store";

const useFormValid = (): boolean => {
  const form = useWithdrawStore((s) => s.form);
  const balance = useWithdrawStore((s) => s.balance);

  const debouncedForm = useDebouncedValue(form, 500);
  const debouncedBalance = useDebouncedValue(balance, 500);

  if (debouncedBalance === null) return false;
  const { valid } = validateForm(debouncedForm, debouncedBalance);
  return valid;
};

export const WithdrawForm = () => {
  const form = useWithdrawStore((s) => s.form);
  const balance = useWithdrawStore((s) => s.balance);
  const formErrors = useWithdrawStore((s) => s.formErrors);
  const status = useWithdrawStore((s) => s.status);
  const errorMessage = useWithdrawStore((s) => s.errorMessage);
  const lastWithdrawal = useWithdrawStore((s) => s.lastWithdrawal);
  const setForm = useWithdrawStore((s) => s.setForm);
  const submit = useWithdrawStore((s) => s.submit);
  const reset = useWithdrawStore((s) => s.reset);
  const hydrateBalance = useWithdrawStore((s) => s.hydrateBalance);
  const resetBalance = useWithdrawStore((s) => s.resetBalance);

  useEffect(() => {
    hydrateBalance();
  }, [hydrateBalance]);

  const valid = useFormValid();
  const loading = status === "loading";
  const submitDisabled = !valid || loading;

  return (
    <Card className="cardSpacing">
      <CardHeader>
        <CardTitle className="titleWithLogo">
          Вывод средств (
          <Image
            src={usdtLogo}
            alt="USDT"
            width={21}
            height={21}
            className="usdtLogo"
          />
          USDT)
        </CardTitle>
      </CardHeader>
      <CardContent className="cardContentSpacing">
        <p className="balanceText">
          Доступно: {balance ?? DEFAULT_BALANCE} USDT
        </p>
        {status === "success" && lastWithdrawal ? (
          <WithdrawalResult withdrawal={lastWithdrawal} onReset={reset} />
        ) : (
          <>
            <FormFields
              form={form}
              balance={balance}
              errors={formErrors}
              disabled={loading}
              onAmountChange={(v) => setForm({ amount: v })}
              onDestinationChange={(v) => setForm({ destination: v })}
              onNetworkChange={(v) => setForm({ network: v })}
              onConfirmChange={(v) => setForm({ confirm: v })}
            />
            {status === "error" && errorMessage && (
              <p className="textError" role="alert">
                {errorMessage}
              </p>
            )}
            <div className="formActions">
              <Button
                onClick={() => void submit()}
                disabled={submitDisabled}
                aria-busy={loading}
              >
                {loading ? (
                  <>
                    <Loader className="formSubmitLoader" aria-label="Отправка заявки" />
                    <span>Отправка…</span>
                  </>
                ) : (
                  "Вывести"
                )}
              </Button>
              <button
                type="button"
                className="btnResetBalance"
                onClick={resetBalance}
                title={`Восстановить ${DEFAULT_BALANCE} USDT`}
                aria-label={`Восстановить баланс ${DEFAULT_BALANCE} USDT`}
              >
                <RefreshIcon />
              </button>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};

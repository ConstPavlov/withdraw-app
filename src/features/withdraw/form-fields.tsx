"use client";

import { cn } from "@/shared/lib/utils";
import { useDebouncedValue } from "@/shared/lib/use-debounced-value";
import { Input } from "@/shared/ui/input";
import { Checkbox } from "@/shared/ui/checkbox";
import { Label } from "@/shared/ui/label";
import { DESTINATION_ERROR_MESSAGES, getAddressRegex, NETWORK_OPTIONS } from "./constants";
import type { FormFieldsProps } from "./types";
import { getAmountErrorMessage } from "./utils/amount-message";

export const FormFields = ({
  form,
  balance,
  errors,
  disabled,
  onAmountChange,
  onDestinationChange,
  onNetworkChange,
  onConfirmChange,
}: FormFieldsProps) => {
  const debouncedAmount = useDebouncedValue(form.amount, 500);
  const debouncedDestination = useDebouncedValue(form.destination, 500);
  const debouncedNetwork = useDebouncedValue(form.network, 500);

  const amountInvalidMsg = getAmountErrorMessage(debouncedAmount, balance ?? 0);
  const amountInvalid = amountInvalidMsg !== null;
  const showAmountError = errors.amount || amountInvalid;
  const amountErrorMessage = errors.amount || amountInvalidMsg;

  const destTrimmed = debouncedDestination.trim();
  const destInvalid =
    destTrimmed.length > 0 && !getAddressRegex(debouncedNetwork).test(destTrimmed);
  const showDestinationError = errors.destination || destInvalid;
  const destinationErrorMessage =
    errors.destination || (destInvalid ? DESTINATION_ERROR_MESSAGES[debouncedNetwork] : null);

  return (
    <div className="formGrid">
      <div className="formField">
        <Label htmlFor="amount">Сумма (USDT)</Label>
        <Input
          id="amount"
          type="number"
          min={0}
          step="any"
          placeholder="0.00"
          value={form.amount}
          onChange={(e) => onAmountChange(e.target.value)}
          disabled={disabled}
          className={cn(amountInvalid && "inputError")}
          aria-invalid={!!showAmountError}
          aria-describedby={showAmountError ? "amount-error" : undefined}
        />
        {showAmountError && amountErrorMessage && (
          <p id="amount-error" className="textError" role="alert">
            {amountErrorMessage}
          </p>
        )}
      </div>
      <div className="formField">
        <Label htmlFor="network">Сеть</Label>
        <select
          id="network"
          className="formSelect"
          value={form.network}
          onChange={(e) =>
            onNetworkChange(e.target.value as FormFieldsProps["form"]["network"])
          }
          disabled={disabled}
          aria-invalid={!!errors.network}
          aria-describedby={errors.network ? "network-error" : undefined}
        >
          {NETWORK_OPTIONS.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        {errors.network && (
          <p id="network-error" className="textError" role="alert">
            {errors.network}
          </p>
        )}
      </div>
      <div className="formField">
        <Label htmlFor="destination">Адрес назначения</Label>
        <Input
          id="destination"
          type="text"
          placeholder={
            form.network === "TRC-20"
              ? "T..."
              : "0x..."
          }
          value={form.destination}
          onChange={(e) => onDestinationChange(e.target.value)}
          disabled={disabled}
          className={cn(destInvalid && "inputError")}
          aria-invalid={!!showDestinationError}
          aria-describedby={showDestinationError ? "destination-error" : undefined}
        />
        {showDestinationError && destinationErrorMessage && (
          <p id="destination-error" className="textError" role="alert">
            {destinationErrorMessage}
          </p>
        )}
      </div>
      <div className="flexRow">
        <Checkbox
          id="confirm"
          checked={form.confirm}
          onChange={(e) => onConfirmChange(e.target.checked)}
          disabled={disabled}
          aria-invalid={!!errors.confirm}
        />
        <Label htmlFor="confirm" style={{ cursor: "pointer" }}>
          Подтверждаю вывод средств
        </Label>
      </div>
      {errors.confirm && (
        <p className="textError" role="alert">
          {errors.confirm}
        </p>
      )}
    </div>
  );
};

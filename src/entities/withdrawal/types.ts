export type WithdrawalStatus = "pending" | "processing" | "completed" | "failed";

export type Network = "TRC-20" | "BEP-20";

export interface Withdrawal {
  id: string;
  taxID: string;
  amount: string;
  destination: string;
  network: Network;
  status: WithdrawalStatus;
  created_at: string;
}

export type CreateWithdrawalPayload = Pick<
  Withdrawal,
  "amount" | "destination" | "network"
>;

export interface WithdrawFormState {
  amount: string;
  destination: string;
  network: Network;
  confirm: boolean;
}

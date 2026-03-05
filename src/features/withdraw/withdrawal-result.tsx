"use client";

import Link from "next/link";
import { CardContent } from "@/shared/ui/card";
import { WITHDRAWAL_STATUS_LABELS } from "./constants";
import type { WithdrawalResultProps } from "./types";

export const WithdrawalResult = ({ withdrawal, onReset }: WithdrawalResultProps) => (
    <CardContent className="cardContentSpacing">
      <p className="textSuccess">Заявка создана</p>
      <dl className="dlGrid">
        <div>
          <dt className="dlInline" style={{ fontWeight: 500 }}>Tax ID: </dt>
          <dd className="dlInline breakAll">{withdrawal.taxID}</dd>
        </div>
        <div>
          <dt className="dlInline" style={{ fontWeight: 500 }}>Сумма: </dt>
          <dd className="dlInline">{withdrawal.amount} USDT</dd>
        </div>
        <div>
          <dt className="dlInline" style={{ fontWeight: 500 }}>Сеть: </dt>
          <dd className="dlInline">{withdrawal.network}</dd>
        </div>
        <div>
          <dt className="dlInline" style={{ fontWeight: 500 }}>Адрес: </dt>
          <dd className="dlInline breakAll">{withdrawal.destination}</dd>
        </div>
        <div>
          <dt className="dlInline" style={{ fontWeight: 500 }}>Статус: </dt>
          <dd className="dlInline">{WITHDRAWAL_STATUS_LABELS[withdrawal.status]}</dd>
        </div>
      </dl>
      <div className="resultActions">
        <button type="button" className="btnRepeatTransaction" onClick={onReset}>
          Создать ещё заявку
        </button>
        <Link href="/" className="btnRepeatTransaction">
          На главную
        </Link>
      </div>
    </CardContent>
);

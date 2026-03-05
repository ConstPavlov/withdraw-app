import { test, expect } from "@playwright/test";

test.describe("Withdraw flow", () => {
  test("happy path: fill form, submit, see success screen", async ({ page }) => {
    await page.goto("/withdraw");

    const resetBalanceBtn = page.getByRole("button", {
      name: /восстановить баланс/i,
    });
    if (await resetBalanceBtn.isVisible()) {
      await resetBalanceBtn.click();
    }
    await expect(page.getByText(/Доступно:/)).toContainText(/\d+/);

    await page.getByLabel(/Сумма/i).fill("100");
    await page.getByLabel(/Сеть/i).selectOption("TRC-20");
    await page.getByLabel(/Адрес назначения/i).fill("TXYZabcdefghijk123456789ABCDEFGHIJ");
    await page.getByText("Подтверждаю вывод средств").click();

    await page.getByRole("button", { name: /Вывести/i }).click();

    await expect(page.getByText("Заявка создана")).toBeVisible({ timeout: 15000 });

    await expect(page.getByText("Tax ID")).toBeVisible();
    await expect(page.getByText("100 USDT")).toBeVisible();
    await expect(page.getByRole("button", { name: /Создать ещё заявку/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /На главную/i })).toBeVisible();
  });
});

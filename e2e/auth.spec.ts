import { test, expect } from "@playwright/test";

const EMAIL = "test@test.test";
const PASSWORD = "password123";

test("регистрация и вход через UI", async ({ page }) => {
  // Регистрация через форму
  await page.goto("/");
  await page.getByRole("button", { name: /зарегистрироваться/i }).click();
  await page.getByLabel("E-mail").fill(EMAIL);
  await page.getByLabel("Пароль").fill(PASSWORD);
  await page.getByRole("button", { name: /зарегистрироваться/i }).click();

  // Если регистрация авто-логинит — разлогинься, чтобы проверить вход отдельно
  await page.getByRole("button", { name: /выйти/i }).click().catch(() => {});

  // Вход
  await page.getByRole("button", { name: /войти/i }).click();
  await page.getByLabel("E-mail").fill(EMAIL);
  await page.getByLabel("Пароль").fill(PASSWORD);
  await page.getByRole("button", { name: /войти/i }).click();

  await expect(page).toHaveURL(/\/profile/);
});
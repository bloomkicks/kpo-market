import { test, expect } from "@playwright/test";

const EMAIL = "test@test.test";
const PASSWORD = "password123";

test("успешный вход и редирект на профиль", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("button", { name: /войти/i }).click();

  await page.getByLabel("E-mail").fill(EMAIL);
  await page.getByLabel("Пароль").fill(PASSWORD);

  await page.getByRole("button", { name: /войти/i }).click();

  await expect(page).toHaveURL(/\/profile/);

  const authRaw = await page.evaluate(() => sessionStorage.getItem("auth"));
  expect(authRaw).toBeTruthy();
  const auth = JSON.parse(authRaw!);
  expect(auth.state.access_token).toBeTruthy();
  expect(auth.state.refresh_token).toBeTruthy();

  await expect(page.getByRole("heading")).toBeVisible();
});

test("невалидный пароль не пускает", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /войти/i }).click();
  await page.getByLabel("E-mail").fill(EMAIL);
  await page.getByLabel("Пароль").fill("wrong-password-123");
  await page.getByRole("button", { name: /войти/i }).click();

  await expect(page).not.toHaveURL(/\/profile/);
  await expect(page.getByText(/неудача|ошибк|неверн/i)).toBeVisible();
});
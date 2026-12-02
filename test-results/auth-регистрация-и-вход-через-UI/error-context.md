# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: auth.spec.ts >> регистрация и вход через UI
- Location: e2e\auth.spec.ts:6:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Target page, context or browser has been closed
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [aria-hidden] [ref=e2]:
    - button [ref=e53] [cursor=pointer]
    - banner [ref=e102]:
      - navigation [ref=e103]:
        - link [ref=e104] [cursor=pointer]:
          - /url: /
          - heading [level=1] [ref=e105]: Маркет
        - generic [ref=e106]:
          - searchbox [ref=e107]
          - button [ref=e108] [cursor=pointer]: Найти
        - generic [ref=e109]:
          - button [ref=e110] [cursor=pointer]: Войти
          - button [expanded] [ref=e111] [cursor=pointer]: Зарегистрироваться
    - main [ref=e112]:
      - generic [ref=e113]:
        - generic [ref=e116]:
          - group [ref=e117]:
            - generic [ref=e118]: Сортировка
            - combobox [ref=e119] [cursor=pointer]:
              - generic [ref=e120]: Без сортировки
            - textbox [aria-hidden] [ref=e121]: none
          - group [ref=e122]:
            - generic [ref=e123]:
              - generic [ref=e124]: Цена
              - generic [ref=e125]: от 0 до 1 000 ₽
            - group [ref=e126]:
              - generic [ref=e127]:
                - slider [ref=e131]: "0"
                - slider [ref=e133]: "1000"
          - generic [ref=e134]:
            - button [ref=e135] [cursor=pointer]: Применить фильтры
            - button [ref=e136] [cursor=pointer]: Сбросить
        - generic [ref=e137]: Товаров нет
  - generic:
    - region "Notifications":
      - dialog "Неудача!" [ref=e141]:
        - generic [ref=e142]:
          - generic [ref=e144]:
            - heading "Неудача!" [level=2] [ref=e145]
            - paragraph [ref=e146]: Request failed with status code 502
          - button [aria-hidden] [ref=e147] [cursor=pointer]
  - dialog "Регистрация" [ref=e151]:
    - heading "Регистрация" [level=2] [ref=e153]
    - generic [ref=e155]:
      - group [ref=e156]:
        - generic [ref=e157]: E-mail
        - textbox "E-mail" [ref=e158]:
          - /placeholder: Ваша почта
          - text: test@test.test
      - group [ref=e159]:
        - generic [ref=e160]:
          - text: Пароль
          - button [ref=e161] [cursor=pointer]
        - textbox "Пароль" [ref=e162]:
          - /placeholder: Ваш пароль
          - text: password123
      - generic [ref=e163]:
        - button "Отмена" [ref=e164] [cursor=pointer]
        - button "Зарегистрироваться" [ref=e165] [cursor=pointer]
    - button "Close" [ref=e166] [cursor=pointer]
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | 
  3  | const EMAIL = "test@test.test";
  4  | const PASSWORD = "password123";
  5  | 
  6  | test("регистрация и вход через UI", async ({ page }) => {
  7  |   // Регистрация через форму
  8  |   await page.goto("/");
  9  |   await page.getByRole("button", { name: /зарегистрироваться/i }).click();
  10 |   await page.getByLabel("E-mail").fill(EMAIL);
  11 |   await page.getByLabel("Пароль").fill(PASSWORD);
  12 |   await page.getByRole("button", { name: /зарегистрироваться/i }).click();
  13 | 
  14 |   // Если регистрация авто-логинит — разлогинься, чтобы проверить вход отдельно
  15 |   await page.getByRole("button", { name: /выйти/i }).click().catch(() => {});
  16 | 
  17 |   // Вход
> 18 |   await page.getByRole("button", { name: /войти/i }).click();
     |                                                      ^ Error: locator.click: Target page, context or browser has been closed
  19 |   await page.getByLabel("E-mail").fill(EMAIL);
  20 |   await page.getByLabel("Пароль").fill(PASSWORD);
  21 |   await page.getByRole("button", { name: /войти/i }).click();
  22 | 
  23 |   await expect(page).toHaveURL(/\/profile/);
  24 | });
```
import { test, expect } from "@playwright/test";

test("главная страница показывает карту переезда и ведёт к документам", async ({
  page,
}) => {
  await page.goto("/?state=success");

  await expect(
    page.getByRole("heading", { name: "Карта переезда" }),
  ).toBeVisible();
  await expect(page.getByText("45%")).toBeVisible();
  await expect(page.getByText("готовность", { exact: true })).toBeVisible();

  await page.getByRole("link", { name: /Шаг 4, Документы/ }).click();
  await expect(page).toHaveURL(/\/documents$/);
  await expect(
    page.getByRole("heading", { name: "Документы" }),
  ).toBeVisible();
});

test("состояния главной страницы переключаются по state", async ({ page }) => {
  await page.goto("/?state=loading");
  await expect(page.getByText("Загружаем карту переезда...")).toBeVisible();

  await page.goto("/?state=empty");
  await expect(page.getByText("Пока пусто")).toBeVisible();
  await expect(page.getByRole("link", { name: "Показать карту" })).toBeVisible();

  await page.goto("/?state=error");
  await expect(page.getByText("Не удалось загрузить карту")).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Попробовать снова" }),
  ).toBeVisible();
});

test("экран документов показывает договор и состояния", async ({ page }) => {
  await page.goto("/documents?state=success");
  await expect(
    page.getByRole("heading", { name: "Документы" }),
  ).toBeVisible();
  await expect(page.getByText("79 000 ₽ / мес.")).toBeVisible();
  await expect(page.getByText("Договор аренды.pdf")).toBeVisible();
  await expect(page.getByText("На что обратить внимание:")).toBeVisible();
  await expect(
    page.getByText("Подсказка ИИ, не юридическая проверка"),
  ).toBeVisible();

  const checkbox = page.getByLabel("Я ознакомился с договором");
  await expect(checkbox).not.toBeChecked();
  await checkbox.check();
  await expect(checkbox).toBeChecked();
  await checkbox.uncheck();
  await expect(checkbox).not.toBeChecked();

  await page.getByRole("link", { name: "Вернуться на главную" }).click();
  await expect(page).toHaveURL(/\/(\?state=success)?$/);

  await page.goto("/documents?state=loading");
  await expect(page.getByText("Загружаем документы...")).toBeVisible();

  await page.goto("/documents?state=empty");
  await expect(page.getByText("Документов пока нет")).toBeVisible();

  await page.goto("/documents?state=error");
  await expect(page.getByText("Не удалось загрузить документы")).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Попробовать снова" }),
  ).toBeVisible();
});

test("форма входа валидирует email и показывает демо-состояния", async ({
  page,
}) => {
  await page.goto("/login?role=tenant&state=success");
  await expect(page.getByText("Вход выполнен")).toBeVisible();
  await expect(page.getByRole("link", { name: "Перейти на главную" })).toBeVisible();

  await page.goto("/login?role=tenant&state=error");
  await expect(page.getByText("Не удалось войти. Проверьте данные и попробуйте ещё раз.")).toBeVisible();

  await page.goto("/login?role=tenant");
  await page.getByRole("button", { name: "Войти" }).click();
  await expect(page.getByText("Введите email")).toBeVisible();
  await expect(page.getByText("Введите пароль")).toBeVisible();

  await page.getByLabel("Email").fill("test@mail.ru");
  await page.getByLabel("Пароль").fill("123456");
  await expect(page.getByText("Введите корректный email")).toHaveCount(0);
  await page.getByRole("button", { name: "Войти" }).click();
  await expect(page).toHaveURL(/\/$/);

  await page.goto("/login?role=landlord");
  await page.getByRole("button", { name: "Нет аккаунта? Зарегистрироваться" }).click();
  await expect(page.getByLabel("Имя")).toBeVisible();
  await page.getByRole("button", { name: "Зарегистрироваться" }).click();
  await expect(page.getByText("Введите имя")).toBeVisible();
});

test("серверный маршрут доступен без ключей", async ({ request }) => {
  const response = await request.get("/api/health");
  expect(response.ok()).toBeTruthy();
  expect(await response.text()).toContain('"ok":true');
});

import { test, expect } from "@playwright/test";

test("карта переезда показывает прогресс и ведёт к документам", async ({
  page,
}) => {
  await page.goto("/");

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
  await expect(page.getByText("Лист проверки:")).toBeVisible();
  await expect(page.getByText("Добавить к проверке")).toBeVisible();
  await expect(page.getByText(/79\s000/)).toBeVisible();
  await expect(page.getByText(/80\s000/)).toBeVisible();
  await expect(page.getByText(/60\s000/)).toBeVisible();
  await expect(page.getByText(/76\s000/)).toBeVisible();
  await expect(page.getByRole("article")).toHaveCount(4);

  await page.getByRole("link", { name: "Главная" }).click();
  await expect(page).toHaveURL(/\/$/);
});

test("серверный маршрут доступен без ключей", async ({ request }) => {
  const response = await request.get("/api/health");
  expect(response.ok()).toBeTruthy();
  expect(await response.text()).toContain('"ok":true');
});

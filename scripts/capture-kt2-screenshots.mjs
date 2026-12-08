import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const BASE_URL = 'http://localhost:3000';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const outputDir = path.resolve(__dirname, '../docs/screens');

const viewports = {
  375: { width: 375, height: 844 },
  768: { width: 768, height: 1024 },
  1440: { width: 1440, height: 1000 },
};

const shots = [
  // Главная — 12 файлов
  { name: 'karta-pereezda-loading-375.png', url: '/?state=loading', width: 375, waitForText: 'Загружаем карту переезда...' },
  { name: 'karta-pereezda-empty-375.png', url: '/?state=empty', width: 375, waitForText: 'Пока пусто' },
  { name: 'karta-pereezda-error-375.png', url: '/?state=error', width: 375, waitForText: 'Не удалось загрузить карту' },
  { name: 'karta-pereezda-success-375.png', url: '/?state=success', width: 375, waitForText: 'Карта переезда' },

  { name: 'karta-pereezda-loading-768.png', url: '/?state=loading', width: 768, waitForText: 'Загружаем карту переезда...' },
  { name: 'karta-pereezda-empty-768.png', url: '/?state=empty', width: 768, waitForText: 'Пока пусто' },
  { name: 'karta-pereezda-error-768.png', url: '/?state=error', width: 768, waitForText: 'Не удалось загрузить карту' },
  { name: 'karta-pereezda-success-768.png', url: '/?state=success', width: 768, waitForText: 'Карта переезда' },

  { name: 'karta-pereezda-loading-1440.png', url: '/?state=loading', width: 1440, waitForText: 'Загружаем карту переезда...' },
  { name: 'karta-pereezda-empty-1440.png', url: '/?state=empty', width: 1440, waitForText: 'Пока пусто' },
  { name: 'karta-pereezda-error-1440.png', url: '/?state=error', width: 1440, waitForText: 'Не удалось загрузить карту' },
  { name: 'karta-pereezda-success-1440.png', url: '/?state=success', width: 1440, waitForText: 'Карта переезда' },

  // Документы — 6 файлов
  { name: 'dokumenty-loading-375.png', url: '/documents?state=loading', width: 375, waitForText: 'Загружаем документы...' },
  { name: 'dokumenty-empty-375.png', url: '/documents?state=empty', width: 375, waitForText: 'Документов пока нет' },
  { name: 'dokumenty-error-375.png', url: '/documents?state=error', width: 375, waitForText: 'Не удалось загрузить документы' },
  { name: 'dokumenty-success-375.png', url: '/documents?state=success', width: 375, waitForText: 'Договор аренды.pdf' },
  { name: 'dokumenty-success-768.png', url: '/documents?state=success', width: 768, waitForText: 'Договор аренды.pdf' },
  { name: 'dokumenty-success-1440.png', url: '/documents?state=success', width: 1440, waitForText: 'Договор аренды.pdf' },

  // Вход — 5 файлов
  { name: 'vhod-default-375.png', url: '/login?role=tenant', width: 375, waitForText: 'Безопасный переезд — шаг за шагом в одном приложении' },
  { name: 'vhod-error-375.png', url: '/login?role=tenant&state=error', width: 375, waitForText: 'Не удалось войти. Проверьте данные и попробуйте ещё раз.' },
  { name: 'vhod-success-375.png', url: '/login?role=tenant&state=success', width: 375, waitForText: 'Вход выполнен' },
  { name: 'vhod-success-768.png', url: '/login?role=tenant&state=success', width: 768, waitForText: 'Вход выполнен' },
  { name: 'vhod-success-1440.png', url: '/login?role=tenant&state=success', width: 1440, waitForText: 'Вход выполнен' },
];

async function ensureServerAvailable() {
  try {
    const response = await fetch(BASE_URL, { signal: AbortSignal.timeout(5000) });
    if (!response.ok) {
      throw new Error(`Сервер ответил статусом ${response.status}`);
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(
      `Не удалось открыть ${BASE_URL}. Убедитесь, что dev-сервер запущен (npm run dev). Причина: ${message}`,
    );
  }
}

async function run() {
  await ensureServerAvailable();
  await mkdir(outputDir, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const created = [];

  try {
    for (const shot of shots) {
      const viewport = viewports[shot.width];
      if (!viewport) {
        throw new Error(`Неизвестная ширина viewport: ${shot.width}`);
      }

      const context = await browser.newContext({
        viewport,
        deviceScaleFactor: 1,
      });
      const page = await context.newPage();

      try {
        const targetUrl = new URL(shot.url, BASE_URL).toString();
        const response = await page.goto(targetUrl, { waitUntil: 'load', timeout: 30000 });

        if (!response) {
          throw new Error(`Нет ответа от сервера для ${targetUrl}`);
        }
        if (!response.ok()) {
          throw new Error(`Страница ${targetUrl} вернула статус ${response.status()}`);
        }

        await page.getByText(shot.waitForText).first().waitFor({ state: 'visible', timeout: 10000 });
        await page.waitForTimeout(300);

        const filePath = path.join(outputDir, shot.name);
        await page.screenshot({ path: filePath, fullPage: true, type: 'png' });
        created.push(filePath);
        console.log(`OK  ${shot.name}`);
      } finally {
        await context.close();
      }
    }
  } finally {
    await browser.close();
  }

  console.log('\nСозданные файлы:');
  for (const filePath of created) {
    console.log(filePath);
  }
  console.log(`\nИтого: ${created.length} файлов`);
}

run().catch((error) => {
  const message = error instanceof Error ? error.stack || error.message : String(error);
  console.error(`\nОшибка при создании скриншотов:\n${message}`);
  process.exit(1);
});

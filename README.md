# artwurt.

Многостраничный сайт покраски и финишной отделки помещений в Ярославле: услуги, цены с прикидкой сметы, портфолио, статьи и SEO-посадочные по районам. Заявки уходят в Telegram.

## Стек

- Next.js (App Router)
- shadcn/ui (base-nova)
- Tailwind CSS v4
- Motion

## Запуск

```bash
cd walls-yar
npm install
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

## Страницы

| Путь | Назначение |
|------|------------|
| `/` | Главная |
| `/uslugi` | Услуги |
| `/uslugi/pokraska` | Покраска помещений |
| `/uslugi/otdelka` | Техническая отделка |
| `/uslugi/hudozhestvennaya` | Художественная покраска |
| `/ceny` | Цены |
| `/raboty` | Примеры работ |
| `/o-nas` | О компании |
| `/garantiya` | Гарантия 24 месяца |
| `/etapy` | Этапы работы |
| `/faq` | Вопросы и ответы |
| `/kontakty` | Контакты и заявка |

## Контент и контакты

Правьте `lib/site.ts` (телефон, email, домен) и `lib/content.ts` (услуги, цены, портфолио, FAQ).

Контакты и бренд — в `lib/site.ts`.

## SEO

- Метаданные / Open Graph / Twitter на всех страницах (`lib/seo.ts`)
- Favicon и apple-icon из `public/logo-cat-v3.png`
- OG-картинка для шаринга: `app/opengraph-image.png` (+ `public/og.jpg`)
- `robots.txt` открыт для Googlebot и Yandex, `/api/` закрыт
- `sitemap.xml` с приоритетами: главная → услуги/SEO → коммерция → статьи → legal
- JSON-LD LocalBusiness + `public/llms.txt` для AI-поиска

Перегенерация иконок/OG: `node scripts/generate-brand-assets.mjs`

## Заявки в Telegram

1. Создайте бота у [@BotFather](https://t.me/BotFather) и скопируйте token.
2. Напишите боту `/start` (для чата) или добавьте бота в группу.
3. Узнайте `chat_id` через [@userinfobot](https://t.me/userinfobot) или `getUpdates`.
4. Скопируйте `.env.example` → `.env.local` и заполните:

```bash
TELEGRAM_BOT_TOKEN=123456:ABC...
TELEGRAM_CHAT_ID=123456789
```

5. Перезапустите `npm run dev`. Заявки уходят на `POST /api/lead` → сообщение в чат.

## SEO

- Метаданные на каждой странице
- `sitemap.xml` и `robots.txt`
- JSON-LD LocalBusiness + FAQPage
- Ключи: покраска помещений/стен Ярославль, малярные работы, художественная покраска, шпаклёвка, отделка

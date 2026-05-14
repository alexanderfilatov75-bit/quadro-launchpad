# Quadro VC

Корпоративный сайт-визитка [Quadro VC](https://lovable.dev/projects/c3a29844-4fa8-4996-b200-6bfb2f42b8e9) — AI-first венчурного фонда. SPA с разделами Home / About / Portfolio / Team / Contact, поддержкой 10 языков (en, es, fr, de, it, pt, zh, ar, ru, th) и переключателем языка в навигации.

Сайт ведётся в [Lovable.dev](https://lovable.dev/projects/c3a29844-4fa8-4996-b200-6bfb2f42b8e9) — правки из Lovable автоматически коммитятся в этот репозиторий. Локальные правки через IDE тоже отображаются в Lovable.

## Tech Stack

- **Vite 5** + React 18 + TypeScript
- **shadcn/ui** (Radix Primitives) + Tailwind CSS 3 (HSL-токены через CSS-переменные, `tailwindcss-animate`)
- **React Router** v6 для навигации
- **i18n** — собственный `LanguageContext` + словарь `src/i18n/translations.ts` (10 языков)
- `@tanstack/react-query` для будущих запросов к бэкенду
- `react-hook-form` + `zod` для форм
- ESLint flat config (`typescript-eslint`, `react-hooks`, `react-refresh`)

Более подробное описание архитектуры и правил — в [CLAUDE.md](./CLAUDE.md).

## Как запустить локально

Требуется **Node.js ≥ 20** (рекомендуется через [nvm](https://github.com/nvm-sh/nvm)). Подойдёт `npm` или `bun` — в репозитории лежат оба lock-файла.

```bash
# Клонировать репозиторий
git clone https://github.com/alexanderfilatov75-bit/quadro-launchpad.git
cd quadro-launchpad

# Установить зависимости
npm install
# или
bun install

# Запустить dev-сервер (http://localhost:8080)
npm run dev
```

### Доступные скрипты

| Команда | Назначение |
|---|---|
| `npm run dev` | Vite dev-сервер с hot-reload (порт 8080) |
| `npm run build` | Production-сборка в `dist/` |
| `npm run build:dev` | Сборка в development-режиме |
| `npm run preview` | Локальный предпросмотр собранного бандла |
| `npm run lint` | ESLint по всему проекту |

### Структура

```
src/
├── pages/         # Index, About, Portfolio, Team, Contact, NotFound
├── components/    # Navigation, Footer, LanguageSelector + ui/ (shadcn)
├── contexts/      # LanguageContext (провайдер языка)
├── i18n/          # translations.ts — словари на 10 языков
├── hooks/         # пользовательские хуки
├── lib/           # утилиты (cn)
└── assets/        # лого портфельных компаний
```

## Деплой

- Через Lovable: открыть [проект](https://lovable.dev/projects/c3a29844-4fa8-4996-b200-6bfb2f42b8e9) → Share → Publish.
- Custom-домен: Project Settings → Domains → Connect Domain ([гайд](https://docs.lovable.dev/tips-tricks/custom-domain)).
- Любая статика-платформа (Vercel / Netlify / Cloudflare Pages) — собрать `npm run build` и задеплоить `dist/`.

## Об авторе

**[заполни сам]** — впишите сюда:

- Имя и должность владельца / основной контакт (например, *Alexander Filatov, Managing Partner, Quadro VC*).
- Контактный email (по умолчанию команда использует `alex@quadro.vc`).
- Ссылки на профили: LinkedIn, Telegram, X / Twitter, личный сайт.
- Короткая bio в 1–2 предложения (например: *Quadro VC — AI-first венчурный фонд ранних стадий с фокусом на B2B SaaS, AI-инфраструктуру и industrial tech*).

Шаблон:

```md
## Об авторе

**Alexander Filatov** — Managing Partner, Quadro VC.

- Email: alex@quadro.vc
- LinkedIn: https://linkedin.com/in/...
- Telegram: @...
```

## Лицензия

**[заполни сам]** — укажите лицензию (MIT / Apache-2.0 / All Rights Reserved) или удалите секцию.

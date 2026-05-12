# CLAUDE.md

## 1. Project

**Quadro VC** — корпоративный сайт-визитка AI-first венчурного фонда. SPA с разделами Home / About / Portfolio / Team / Contact, поддержкой 10 языков и переключателем языка в навигации. Сайт ведётся в [Lovable.dev](https://lovable.dev/projects/c3a29844-4fa8-4996-b200-6bfb2f42b8e9): правки из Lovable автоматически коммитятся в этот репозиторий.

## 2. Tech Stack

- **Build:** Vite 5 (`@vitejs/plugin-react-swc`, dev-сервер на порту 8080, плагин `lovable-tagger` в режиме `development`)
- **Framework:** React 18 + TypeScript
- **TS strictness:** ослаблена — `strictNullChecks: false`, `noImplicitAny: false`, `noUnusedLocals/Parameters: false` (см. `tsconfig.json`). Это конфиг Lovable; не ужесточать без согласования.
- **UI kit:** shadcn/ui (Radix Primitives) + `class-variance-authority` + `tailwind-merge` + `lucide-react` иконки. Конфигурация — `components.json` (style `default`, baseColor `slate`, CSS variables).
- **Styling:** Tailwind CSS 3 с HSL-токенами через CSS-переменные (`--background`, `--primary`, `--accent` и т.д.), плагин `tailwindcss-animate`, кастомные `keyframes`/`animations` (fade-in, fade-up, scale-in, accordion-*) и градиенты (`bg-gradient-primary` и др.).
- **Routing:** `react-router-dom` v6 (`BrowserRouter` в `src/App.tsx`).
- **i18n:** собственный `LanguageContext` + словарь `src/i18n/translations.ts` (10 языков: en, es, fr, de, it, pt, zh, ar, ru, th). Хелпер `getTranslation(language)`.
- **State / data:** `@tanstack/react-query` (QueryClient в App).
- **Notifications:** `@radix-ui/react-toast` (`Toaster`) + `sonner` (`Sonner`) одновременно подключены в App.
- **Forms (готовы, но используются точечно):** `react-hook-form` + `@hookform/resolvers` + `zod`.
- **Прочие виджеты:** `embla-carousel-react`, `recharts`, `cmdk`, `react-day-picker`, `react-resizable-panels`, `vaul`, `input-otp`, `next-themes`.
- **Package manager:** Bun (есть `bun.lock` и `bun.lockb`) и npm (есть `package-lock.json`) — Lovable использует bun, локально работает и `npm install`.
- **Linting:** ESLint flat config (`eslint.config.js`) с `typescript-eslint`, `react-hooks`, `react-refresh`.

## 3. Project Structure

```
.
├── public/                         # статические файлы (favicon, og-image)
├── src/
│   ├── main.tsx                    # точка входа
│   ├── App.tsx                     # провайдеры (QueryClient, Tooltip, Language) + Routes
│   ├── index.css                   # Tailwind base + CSS-переменные дизайн-токенов
│   ├── pages/
│   │   ├── Index.tsx               # главная (hero + features)
│   │   ├── About.tsx               # о фонде
│   │   ├── Portfolio.tsx           # портфельные компании с фильтром по категории (?category=...)
│   │   ├── Team.tsx                # команда
│   │   ├── Contact.tsx             # контакты
│   │   └── NotFound.tsx            # 404 (catch-all `*`)
│   ├── components/
│   │   ├── Navigation.tsx          # верхняя навигация (общая для всех страниц)
│   │   ├── Footer.tsx              # подвал
│   │   ├── LanguageSelector.tsx    # выпадающий список языков
│   │   └── ui/                     # shadcn-компоненты (button, dialog, toast, ... — НЕ редактировать вручную)
│   ├── contexts/
│   │   └── LanguageContext.tsx     # провайдер языка + хук useLanguage
│   ├── i18n/
│   │   └── translations.ts         # словари по языкам, getTranslation(lang)
│   ├── hooks/                      # пользовательские хуки
│   ├── lib/
│   │   └── utils.ts                # `cn()` (clsx + tailwind-merge)
│   └── assets/                     # лого портфельных компаний (импортятся в Portfolio.tsx)
├── components.json                 # конфиг shadcn/ui (style, aliases, baseColor)
├── tailwind.config.ts              # extend темы (цвета через HSL vars, анимации, градиенты, shadows)
├── postcss.config.js
├── vite.config.ts                  # alias @ → ./src, dev-порт 8080, lovable-tagger
├── tsconfig.json + tsconfig.app.json + tsconfig.node.json   # split TS configs
├── eslint.config.js
├── index.html                      # корневой HTML
├── package.json
├── bun.lock / bun.lockb / package-lock.json
└── README.md                       # автогенерированный Lovable README
```

## 4. Conventions

- **Имена файлов / компонентов:** PascalCase для React-компонентов и страниц (`Navigation.tsx`, `Portfolio.tsx`). Внутри shadcn — kebab-case (`alert-dialog.tsx`) — это норма shadcn, не трогаем.
- **Импорты:** через alias `@/...` (настроен в `vite.config.ts` и `tsconfig.json`). Не использовать относительные пути `../../`.
- **shadcn aliases (из `components.json`):** `@/components`, `@/components/ui`, `@/lib`, `@/lib/utils`, `@/hooks`. Добавление новых компонентов — через `npx shadcn@latest add <name>`.
- **Стили:** только Tailwind-классы + `cn()` из `@/lib/utils`. Кастомные значения брать из CSS-переменных в `src/index.css`, новые дизайн-токены добавлять туда же, потом маппить в `tailwind.config.ts`.
- **i18n:** все пользовательские строки идут через `getTranslation(language).…`. Новый ключ — добавлять во ВСЕ 10 языков в `src/i18n/translations.ts` (минимум — оставить английский fallback, чтобы не падало).
- **Маршруты:** добавлять выше catch-all `<Route path="*" element={<NotFound />} />` в `App.tsx`.
- **Toasts:** использовать **один** из двух — `Toaster` (shadcn) ИЛИ `Sonner`. Оба смонтированы; не дублируйте уведомления в обоих.
- **Git commits:** короткое сообщение в первой строке, как у Lovable: `Add ngrnd portfolio entry`, `Fixed 401 downloader error`. Язык — английский, императив. **[заполни сам]** — фактическое правило команды (Conventional Commits? Префиксы?) пока не зафиксировано.
- **Git branches:** `feat/*` для новых фич, `fix/*` для багфиксов, основная — `main`. Lovable пишет напрямую в `main`. **[заполни сам]** — подтвердите, нужен ли PR-флоу для ручных правок, или Lovable-коммиты идут в main без ревью.

## 5. Environment

Сейчас фронтенд **не использует переменные окружения** (всё статично, без бэкенда). При добавлении интеграций следующие переменные следует обращать в `import.meta.env.VITE_*` (Vite требует префикс `VITE_` для экспозиции в клиент):

- `VITE_SUPABASE_URL` — URL Supabase-проекта (если будет подключён бэкенд для форм).
- `VITE_SUPABASE_ANON_KEY` — публичный ключ Supabase (anon).
- На сервере (Supabase Edge Function для отправки писем, см. план в `lovable-quadro-launchpad.md`):
  - `RESEND_API_KEY` — ключ Resend.
  - `QUADRO_INBOX_EMAIL` — куда уходят заявки (например, `alex@quadro.vc`).
  - `FROM_EMAIL` — верифицированный в Resend адрес отправителя.

⚠️ Никаких приватных ключей в `import.meta.env.VITE_*` — всё, что начинается с `VITE_`, попадает в bundle.

## 6. What Claude Should Know

- **Lovable пишет в main напрямую.** Если правите вручную и Lovable одновременно работает с проектом, возможны конфликты. Перед ручным PR — синхронизация с main.
- **shadcn-компоненты в `src/components/ui/`** добавлены через CLI и могут регенерироваться. Не пишите бизнес-логику внутри них; оборачивайте в собственные компоненты в `src/components/`.
- **Цветовая палитра задана через HSL CSS-переменные** в `src/index.css` (`--primary`, `--accent`, `--background`...). В `tailwind.config.ts` цвета мапятся как `hsl(var(--primary))`. Менять цвета — только в `index.css`, не в `tailwind.config.ts`.
- **Анимации (`fade-in`, `fade-up`, `scale-in`, accordion)** уже определены в `tailwind.config.ts` под `keyframes` / `animation`. Используйте готовые, не плодите новые.
- **i18n покрывает 10 языков, и активный — английский по умолчанию.** `Portfolio.tsx` использует `getTranslation(language).…` для текстов и `useSearchParams` для фильтра категорий (`?category=...`). Любые новые тексты — переводить.
- **Портфолио использует статические импорты лого** из `src/assets/*.{jpg,jpeg,png}`. Добавление новой компании = новый ассет + импорт + запись в массив в `Portfolio.tsx` (и переводы, если есть текстовые поля).
- **Tooltip-провайдер обёрнут вокруг всего приложения** — компоненты Radix Tooltip можно использовать где угодно без отдельного провайдера.
- **`react-query` инициализирован, но клиентских запросов пока нет.** Не вырезать `QueryClientProvider` — он понадобится сразу, как только появится бэкенд.
- **Lovable-теггинг (`componentTagger`) включён только в dev**, добавляет в JSX data-атрибуты для редактора Lovable. Не отключать, иначе сломаете визуальное редактирование в Lovable.
- **Бизнес-позиционирование (с главной):** «The AI-First Venture Fund». Дисклеймер на главной чётко говорит, что AI-агенты — это видение, реализация постепенная. **[заполни сам]** — подтвердите тон и формулировки с командой; пока всё опирается на текст в `translations.ts`.
- **Параллельно в репозитории есть `lovable-quadro-launchpad.md`** на ветке `claude/quadro-launchpad-interview-VBdpb` — это инструкция для добавления лендинга Quadro Launchpad и страницы загрузки pitch deck. Это **отдельная фича**, ещё не в main. Если будете её мерджить, проверьте, что новые роуты `/` и `/submit` не конфликтуют с существующим Index (по сути, новый лендинг должен заменить или дополнить `pages/Index.tsx`).

## 7. Don't

1. **Не редактируйте `src/components/ui/*` вручную.** Это shadcn-компоненты, их полагается обновлять через `npx shadcn@latest add` или CLI-обновлением. Кастомизация — в собственных обёртках в `src/components/`.
2. **Не хардкодьте пользовательские строки в JSX.** Все тексты — через `getTranslation(language).…` и `src/i18n/translations.ts`. Один захардкоженный label ломает мультиязычность для 10 локалей.
3. **Не используйте оба тостера сразу.** `Toaster` (shadcn) и `Sonner` оба подключены в `App.tsx` — выберите один для конкретного уведомления, иначе пользователь получит два всплывающих сообщения.
4. **Не вводите переменные с префиксом `VITE_` для секретов.** Они попадают в production-бандл и становятся публичными. Серверные ключи (Resend, service_role и т.п.) — только в Edge Functions / серверном окружении.
5. **Не добавляйте новые маршруты ПОСЛЕ `<Route path="*" />`** — catch-all должен оставаться последним, иначе все ваши новые страницы будут отдавать 404.
6. **Не ужесточайте TypeScript-конфиг** (`strictNullChecks`, `noImplicitAny` и др.) без отдельной задачи. Lovable генерирует код под текущие настройки; включение strict сломает большие куски сразу.
7. **Не делайте `git push --force` в `main`.** Lovable может одновременно держать незакоммиченные правки на стороне сервиса — форс-пуш их потеряет.
8. **Не удаляйте `lovable-tagger` из `vite.config.ts`** и не убирайте `data-lov-*` атрибуты из JSX — без них Lovable теряет возможность визуально кликать по элементам.

---

**Что означают пометки `[заполни сам]`:**

- *Conventions → Commits / Branches:* зафиксируйте формат сообщений (Conventional Commits или произвольный) и регламент: можно ли пушить вручную в `main`, или только через PR. Сейчас Lovable явно пишет в `main` без ревью.
- *What Claude Should Know → бизнес-позиционирование:* подтвердите тон голоса и список фактов о фонде с командой Quadro; всё опирается на тексты в `translations.ts`, которые могли менять прямо из Lovable.
- *Environment:* если/когда подключите Supabase + Resend, добавьте сюда конкретные ключи и URL после создания проекта в Supabase.

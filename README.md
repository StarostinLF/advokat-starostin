# Лендинг для адвоката

Лендинг юридических услуг адвоката города Москвы Старостина Фёдора Николаевича: информация о специализациях, опыте практики, формате работы и контактах.

Сайт в продакшене: [advokat-starostin.ru](https://advokat-starostin.ru/)

## Стек технологий

- `Next.js` (App Router, Static Export)
- `React`
- `Tailwind CSS`
- `Motion`
- `ESLint` & `Prettier`

## Структура проекта

- [`app/`](app): основная папка веб-приложения
  - [`app/components/`](app/components): секции и UI-компоненты
  - [`app/icons/`](app/icons): SVG-иконки
  - [`app/styles/tailwind.css`](app/styles/tailwind.css): конфигурация стилей `Tailwind CSS`
  - [`app/layout.jsx`](app/layout.jsx): корневой лейаут, метаданные и аналитика
  - [`app/manifest.js`](app/manifest.js): генерация `manifest.webmanifest`
  - [`app/page.jsx`](app/page.jsx): главная страница
  - [`app/robots.js`](app/robots.js): правила индексации `robots.txt`
  - [`app/sitemap.js`](app/sitemap.js): генерация карты сайта `sitemap.xml`
- [`lib/`](lib): константы, шрифты и JSON-LD микроразметка
  - [`lib/constants.js`](lib/constants.js): базовые SEO-константы
  - [`lib/fonts.js`](lib/fonts.js): подключение шрифта через `next/font/google`
  - [`lib/structured-data.js`](lib/structured-data.js): структурированные данные Schema.org (JSON-LD)
- [`public/`](public): статические файлы и OG-изображения
- [`eslint.config.mjs`](eslint.config.mjs): конфигурация `ESLint`
- [`next.config.mjs`](next.config.mjs): конфигурация `Next.js`
- [`postcss.config.mjs`](postcss.config.mjs): конфигурация `PostCSS`
- [`prettier.config.mjs`](prettier.config.mjs): конфигурация `Prettier`
- [`jsconfig.json`](jsconfig.json): алиасы путей (`@/*`)

## Скрипты

### Установка зависимостей

```bash
npm i
```

### Запуск локального сервера для разработки

```bash
npm run dev
```

### Запуск линтера

```bash
npm run lint
```

### Сборка статического бандла

```bash
npm run build
```

### Запуск сервера для продакшена

```bash
npm start
```

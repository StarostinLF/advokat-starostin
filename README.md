# Лендинг для адвоката

Данный проект представляет собой лендинг для адвоката и включает в себя информацию об юридические услуги, контактные данные и другие сведения об адвокате.

## Стек технологий

- `Next.js`
- `Tailwind CSS`
- `ESlint`
- `Stylelint`

## Структура проекта

- [`app/`](app): основная папка веб-приложения
  - [`app/(components)/`](<app/(components)>): компоненты
  - [`app/icons/`](app/icons): иконки
  - [`app/styles/tailwind.css`](app/styles/tailwind.css): конфигуратор стилей `Tailwind CSS`
  - [`app/layout.jsx`](app/layout.jsx): корневой лейаут
  - [`app/manifest.js`](app/manifest.js): файл генерации `manifest`
  - [`app/page.jsx`](app/page.jsx): главная страница
  - [`app/robots.js`](app/robots.js): файл правил для роботов
  - [`app/sitemap.js`](app/sitemap.js): файл генерации `sitemap`
- [`lib/`](lib): библиотеки и утилиты
- [`public/`](public): статические файлы
- [`.gitignore`](.gitignore): игнорирование файлов для `Git`
- [`.stylelintignore`](.stylelintignore): игнорирование файлов стилей
- [`eslint.config.mjs`](eslint.config.mjs): конфигуратор `ESlint`
- [`next.config.mjs`](next.config.mjs): конфигуратор `Next.js`
- [`package.json`](package.json): информация о проекте, список зависимостей и скрипты
- [`postcss.config.mjs`](postcss.config.mjs)
- [`prettier.config.mjs`](prettier.config.mjs): конфигуратор `Prettier`
- [`stylelint.config.mjs`](stylelint.config.mjs): конфигуратор `Stylelint`
- [`jsconfig.json`](jsconfig.json): конфигуратор `JavaScript`

## Скрипты

### Установка проекта

```bash
npm i
```

### Запуск локального сервера для разработки

```bash
npm run dev
```

### Запуск линтеров кода и стилей

```bash
npm run lint
```

### Сборка проекта для продакшена

```bash
npm run build
```

### Запуск сервера для продакшена

```bash
npm start
```

<<<<<<< HEAD
# Русский музей фотографии — сайт

Проект на Next.js с экспортом статического сайта для GitHub Pages.

## Локальный запуск

```bash
npm install
npm run dev
```

## Проверка production-сборки

```bash
npm run build
```

## Публикация на GitHub Pages

В репозитории GitHub откройте Settings → Pages и выберите Source: GitHub Actions.

После отправки изменений в ветку `main` workflow `Deploy to GitHub Pages` автоматически соберёт сайт и опубликует его по адресу:

https://ons04nn.github.io/rmf/

## Отправка проекта в GitHub из Terminal

Откройте Terminal в папке проекта и выполните:

```bash
git init
git remote add origin git@github.com:ons04nn/rmf.git
git branch -M main
git add .
git commit -m "Initial commit"
git push -u origin main
```

Если Git сообщает, что `origin` уже существует, вместо `git remote add origin ...` выполните:

```bash
git remote set-url origin git@github.com:ons04nn/rmf.git
```
=======
# Русский музей фотографии

<a href="https://ons04nn.github.io/rmf/"> Site </a>
>>>>>>> 400c8422026b7c562b20d8cd2dc1ce794bbc7434

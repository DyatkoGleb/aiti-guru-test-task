# aiti-guru-test-task

Крутится здесь: [https://dyatko.space](https://dyatko.space)

Промпты здесь: [./PROMPTS.md](PROMPTS.md)

SPA на React 18 + TypeScript. Данные берутся с DummyJSON (без своих бэкендов/ключей).

## Требования

- Node.js 20+ и npm (для сборки без Docker)
- Docker Engine + Docker Compose (для сборки/запуска в контейнере)

## Запуск без Docker (локально)

Установка зависимостей:

```bash
npm ci
```

Разработка (HMR, `http://localhost:5173`):

```bash
npm run dev
```

Production-сборка:

```bash
npm run build
```

Просмотр production-версии локально:

```bash
npm run preview
```

## Сборка и запуск с Docker (локально)

### Вариант 1: `docker run` (без compose)

```bash
docker build -t aiti-guru-test-task:latest .
docker run --rm -p 8080:80 aiti-guru-test-task:latest
```

После запуска откройте `http://localhost:8080`.

### Вариант 2: Docker Compose

```bash
docker compose up --build
```

После запуска откройте `http://localhost:8080` (порт прокидывается из `80` контейнера на `8080` хоста).

## Запуск на удалённом сервере

Ниже два типовых способа.

### Способ A: Собрать на сервере и запустить

1. Скопируйте проект на сервер (например, через `git clone` или `scp`).
2. В папке проекта выполните:

```bash
docker build -t aiti-guru-test-task:latest .
docker run -d --name aiti-guru-test-task --restart unless-stopped -p 80:80 aiti-guru-test-task:latest
```

Теперь приложение будет доступно по адресу сервера (корень `/`).

### Способ B: Собрать локально, выложить image и развернуть через pull

1. Создайте/подготовьте registry (Docker Hub, GitHub Container Registry, и т.п.).
2. Тагните image и отправьте в registry:

```bash
docker tag aiti-guru-test-task:latest <registry>/<username>/aiti-guru-test-task:latest
docker push <registry>/<username>/aiti-guru-test-task:latest
```

3. На сервере:

```bash
docker pull <registry>/<username>/aiti-guru-test-task:latest
docker run -d --name aiti-guru-test-task --restart unless-stopped -p 80:80 <registry>/<username>/aiti-guru-test-task:latest
```

## Примечания по маршрутизации (SPA)

Контейнер использует nginx с `try_files ... /index.html`, поэтому прямые переходы по маршрутам (например, `/products`) работают корректно.

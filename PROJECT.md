# Структура проекта и реализованная логика

## Архитектура (Feature-Sliced Design)

- **app/** — инициализация приложения: роутер, провайдеры (React Query), guard авторизации, класс body.
- **pages/** — страницы: AuthPage, ProductsPage (композиция виджетов и фич).
- **widgets/** — не выделены отдельно; блоки собраны на страницах.
- **features/** — фичи с логикой и UI: LoginForm (авторизация), AddProductForm (модалка добавления товара).
- **entities/** — сущности и их стейт: product (типы), auth (типы + authStore на Zustand).
- **shared/** — переиспользуемое: api (base, authApi, productsApi), hooks (useDebouncedValue), ui (Toast), utils (debounce, formatPrice), lib (toastStore).

## Где реализовано

| Задача                 | Где                                                                                                                                                                                  |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Авторизация**        | `features/auth/LoginForm`, `shared/api/authApi`, `entities/auth/model` (authStore, типы). Токен в localStorage/sessionStorage по чекбоксу «Запомнить меня», редирект на `/products`. |
| **Товары**             | `shared/api/productsApi` (fetchProducts, searchProducts), `pages/ProductsPage` — useQuery, таблица по верстке.                                                                       |
| **Сортировка**         | `pages/ProductsPage`: состояние sortKey/sortOrder, клик по заголовкам колонок (Наименование, Вендор, Артикул, Оценка, Цена), индикаторы ↑/↓.                                         |
| **Поиск**              | `pages/ProductsPage`: поле поиска, useDebouncedValue(400ms), запрос searchProducts(q).                                                                                               |
| **Добавление товара**  | `features/products/AddProductForm` — модалка, локальный стейт localProducts в ProductsPage, Toast через toastStore.                                                                  |
| **Рейтинг < 3.5**      | Класс `.rating-low` в строке таблицы (красный цвет в common.css).                                                                                                                    |
| **Иконка «три точки»** | Кнопка с классом `.dots`, заглушка (onDots пустой).                                                                                                                                  |
| **Refresh**            | Кнопка «Обновить» вызывает refetch() из useQuery.                                                                                                                                    |
| **Ошибки API**         | Ошибка логина выводится под полями; ошибка загрузки товаров — блок с текстом в панели.                                                                                               |

## Выбор библиотек

- **Zustand** — глобальный стейт авторизации (токен, запись в localStorage/sessionStorage). Минимум кода, без лишней абстракции.
- **React Query** — загрузка и поиск товаров: кэш, refetch, состояния loading/error, одна точка запросов.
- **Fetch** — для API (без добавления axios).

Верстка и классы из исходного HTML/CSS сохранены; добавлены только классы `.table-sort`, `.rating-low` и стили для loader/Toast/modal.

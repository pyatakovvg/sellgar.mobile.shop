# `@client/mobile`

Мобильная витрина Sellgar на React Native и `@sellgar/app/native`.

Приложение содержит стартовый маршрут `StorefrontRoute` и отдельный workspace-модуль
`@module/storefront`. Его loader через `StoreServiceInterface` загружает первую
страницу товаров Client Gateway; view читает подготовленные данные через
`useLoaderData`. Название, вариант, артикул и цены выведены простым списком.
Обновление жестом выполняет штатную ревалидацию. Ошибки идут в framework boundary.

Кнопка «Открыть товар» выполняет `navigate.to(OfferDetailsRoute, { params: { uuid } })`.
Host связывает token с `offers/:uuid` и lazy import `@module/offer-details`.
Контроллер карточки получает параметр из loader context и запрашивает предложение
через `StoreServiceInterface.findOfferByUuid`, передавая сигнал отмены.
Кнопка «Назад» и системный Back используют историю native router; отдельного
состояния выбранного товара и ручного переключения экранов нет.

## Структура

- `src/index.tsx` — platform entrypoint и необходимые polyfills.
- `src/bootstrap.tsx` — создание Application и native router bridge.
- `src/application` — composition, общие состояния, DI и единственный router.
- `@module/storefront` (`modules/storefront`) — declaration модуля, view и локальные стили.
- `@module/offer-details` (`modules/offer-details`) — loader и view карточки предложения.
- `@layout/main` — фон приложения и safe-area отступы.
- `@library/route-tokens` — идентификаторы маршрутов витрины и карточки предложения.
- `@library/domain` — домен магазина и нативный Device; создание сессии ещё не подключено.
- `@library/kit` — тема, типографика и базовые компоненты.

Все framework imports проходят через публичные `@sellgar/app` и
`@sellgar/app/native`. Framework source приложение не изменяет.

## Запуск

Из корня mobile monorepo:

```bash
yarn
yarn typecheck
yarn start
yarn android
```

При ручной установке debug APK пробросьте Metro по USB:

```bash
adb reverse tcp:8081 tcp:8081
```

`host.config.json` задаёт имя `Sellgar`, AppRegistry key `SellgarShop`,
Android application ID `com.sellgar.shop` и deep link scheme `sellgar`.
После изменения native dependencies или host configuration приложение нужно
пересобрать. Локальные значения `.env` сохраняются вне Git; публичные адреса
приведены в `.env.example`.

## Телефон и backend локальной ВМ

На компьютере Client Gateway ВМ доступен через существующий пользовательский
туннель `sellgar-dev-tunnels.target` по адресу `http://127.0.0.1:4030`.
Для физического телефона подключите USB-проброс:

```bash
adb reverse tcp:8081 tcp:8081
adb reverse tcp:4030 tcp:4030
```

Только в локальном `clients/mobile/.env` задайте:

```dotenv
PUBLIC_CLIENT_GATEWAY_URL=http://127.0.0.1:4030
```

Это туннель к backend ВМ, не запуск локального gateway. Остальные env-ключи
сохраняйте. После изменения env перезапустите Metro и приложение полностью.
Проброс нужно восстановить после переподключения телефона. Dev-домены CDN и
Socket этот API-туннель не заменяет; текущий список их не запрашивает.

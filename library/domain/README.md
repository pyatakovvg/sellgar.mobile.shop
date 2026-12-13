# Домен мобильной витрины

`@library/domain` содержит перенесённые из веб-витрины Sellgar контракты,
сущности и операции каталога, корзины и заказа. Публичные сервисы:
`StoreServiceInterface`, `CartServiceInterface`, `OrderServiceInterface`.
Проверки ответов gateway, строковые денежные значения и контракт Client
Gateway сохранены. Цены, резервы и переходы состояний заказа принадлежат backend.

Приложение регистрирует `DomainBinding` один раз в application scope.
Адреса Client Gateway, Socket Gateway и CDN задаются host через `@config/env`;
пример находится в `clients/mobile/.env.example`.

## Устройство

- `DeviceServiceInterface` реализован нативным адаптером: идентификатор установки
  создаётся один раз и сохраняется в MMKV. Он используется в `x-device-id`
  запросов, требующих сессию. DOM, cookies браузера и browser storage не используются.
- `DeviceInfoServiceInterface` сохранён из исходного мобильного приложения:
  сведения об устройстве, версия приложения, отпечаток и соль доступны для
  последующей реализации создания сессии. Эти методы не подменяют контракт
  сессии Sellgar и сами не отправляют запросы.
- Домен не создаёт гостевую сессию автоматически. Подготовка сессии и её
  жизненный цикл должны подключаться в application host отдельно.

Старые доменные срезы кошелька и использовавшие их тестовые модули авторизации,
OTP и переидентификации удалены. Демо-экраны framework удалены. Стартовый модуль витрины загружает первую страницу товаров через
`StoreServiceInterface`; view использует подготовленные framework loader data.

## Проверка

Из корня mobile monorepo:

```bash
yarn workspace @client/mobile typecheck
node --conditions=browser \
  --import ./library/sellgar.app.ui/next/module/runtime/module-session/register-test-loader.mjs \
  --test --test-concurrency=1 'library/domain/**/*.test.ts'
```

Тесты проверяют transport и gateway-контракты без нативного runtime. Регистрацию
нативных адаптеров и запуск приложения дополнительно проверяйте на устройстве.
Изменение набора нативных зависимостей требует пересборки Android/iOS host.

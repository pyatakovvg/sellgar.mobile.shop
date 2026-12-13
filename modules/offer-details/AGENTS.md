# @module/offer-details

Самостоятельный модуль просмотра предложения мобильной витрины.

- Публичный вход — `@module/offer-details`, default export — `OfferDetailsModule`.
- Маршрут и lazy import принадлежат host; параметр `uuid` задаёт `OfferDetailsRoute`.
- Контроллер загружает карточку через публичный `StoreServiceInterface` из
  `@library/domain` и передаёт сигнал отмены. View читает `useLoaderData`.
- HTTP-ошибки обрабатываются штатным framework boundary, не заменяются пустой карточкой.
- Навигация — публичный native API фреймворка; UI — `@library/kit`.
- Локальные компоненты и `default.styles.ts` принадлежат view. Не импортировать
  внутренности других modules или host.

Проверка: `yarn workspace @module/offer-details typecheck`, на телефоне переход
с витрины, загрузка предложения и возврат к списку.

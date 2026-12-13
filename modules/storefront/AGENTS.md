# @module/storefront

## Scope

Самостоятельный модуль мобильной витрины Sellgar. Владеет declaration, view,
локальными компонентами и стилями. Loader контроллера загружает первую страницу предложений через `StoreServiceInterface`.

## Boundaries

- Публичный вход — `@module/storefront`; default export — `StorefrontModule`.
- Клиент подключает пакет через lazy import в своём router.
- Не импортировать файлы из `clients/*` или внутренности других modules.
- Framework API брать из публичных `@sellgar/app` и `@sellgar/app/native`.
- UI и тема — из `@library/kit`; стили — в `default.styles.ts` рядом с view.
- Данные загружаются через публичный `StoreServiceInterface` из `@library/domain`,
  штатный loader и локальные `StorefrontBindings`. View читает `useLoaderData`.
- Сигнал отмены loader передаётся сервису; сетевые ошибки не превращаются в пустой список.
- `Viewport.Collection` владеет отображением строк и пустого состояния;
  `Viewport.Refreshable` использует штатную ревалидацию модуля.
- Открытие карточки — `navigate.to(OfferDetailsRoute, { params: { uuid } })`.
  Token принадлежит `@library/route-tokens`; карточка — независимому модулю,
  её внутренности не импортируются в витрину.

## Verification

`yarn workspace @module/storefront typecheck`

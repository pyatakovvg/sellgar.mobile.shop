# @layout/main

## Scope

Root visual layout of the mobile shop. It owns the themed background and
safe-area padding for application content.

## Public API

- `MainLayout`

## Rules

- Register the layout through `app.layouts(...)` in application composition.
- Keep the decorated declaration separate from its React Native view.
- Get safe-area insets through the public native framework API.
- Use the mobile kit theme and keep styles in `default.styles.ts`.
- Keep feature-specific layout and behavior in the owning module.

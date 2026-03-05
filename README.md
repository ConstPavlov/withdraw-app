# Withdraw App

Тестовое задание: страница вывода средств (Withdraw) с интеграцией API.

## Запуск

```bash
cd withdraw-app
npm install
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000), перейдите по ссылке «Перейти к выводу средств» или откройте [http://localhost:3000/withdraw](http://localhost:3000/withdraw).

## Тесты

**Unit (Jest):**
```bash
npm test
```

Запускаются три теста:
- **Happy-path**: отправка валидной формы → успех, отображается заявка.
- **Ошибка API**: при ответе с ошибкой показывается сообщение, состояние `error`.
- **Защита от двойного submit**: повторный вызов `submit()` во время загрузки игнорируется, запрос уходит один раз.

**E2E (Playwright):**
```bash
npm run test:e2e
npm run test:e2e:ui
```

## Ключевые решения

### Архитектура
- **FSD (Feature-Sliced Design)**: `shared/` (ui, lib, api), `entities/` (withdrawal types), `features/` (withdraw: store, validation, form), `widgets/` (withdraw-page), `app/` — роутинг Next.js.
- **Next.js 14 App Router** + TypeScript.
- **Zustand** — единственный стейт формы и статуса submit (idle / loading / success / error). Без лишней логики в компонентах.
- **Валидация с debounce 500 мс**: хук `useDebouncedValue` (`shared/lib`) используется для полей формы и для проверки валидности; сообщения об ошибках и состояние кнопки «Вывести» обновляются через 500 мс после последнего ввода, а не на каждое нажатие.

### Безопасность и устойчивость
- **Без небезопасного рендера HTML**: только React-компоненты, нет `dangerouslySetInnerHTML`.
- **Токен не в localStorage**: в текущей реализации auth не используется (mock). В проде рекомендуется:
  - хранить access token в **httpOnly cookie** (устанавливается бэкендом при логине);
  - или использовать **Bearer token в памяти** (переменная/контекст) и обновлять через refresh token, хранящийся в httpOnly cookie.
- **Idempotency-Key**: отправляется в заголовке при `POST /v1/withdrawals`; ключ генерируется на клиенте и хранится в `sessionStorage` до успешного ответа, затем сбрасывается.

### API
- **POST /api/v1/withdrawals** — создание заявки (mock в Next.js API routes). При повторном запросе с тем же `Idempotency-Key` возвращается **409 Conflict** с понятным текстом: «Заявка с таким ключом уже создана…».
- **GET /api/v1/withdrawals/{id}** — получение заявки по id (mock).
- **Retry**: при сетевой ошибке или 5xx выполняется до 2 повторов (всего 3 запроса). Данные формы не сбрасываются — хранятся в Zustand.

### UI
- **Состояния**: idle → loading (кнопка disabled) → success (показ заявки) или error (сообщение об ошибке).
- **Защита от двойного submit**: кнопка неактивна при `loading`; в store при `status === 'loading'` повторный вызов `submit()` сразу выходит без нового запроса.
- Стили: SCSS-модули, компоненты в `shared/ui`. Иконка сайта (favicon) задаётся в `app/layout.tsx` через `metadata.icons`.

### Ограничения по коду
- Компоненты не более 100 строк.
- Использованы utility-типы TypeScript (`Pick`, `Partial`, `Record` и т.д.).
- Принципы: SOLID, KISS, DRY, YAGNI — один слой ответственности, простые модули, переиспользование через shared и features.

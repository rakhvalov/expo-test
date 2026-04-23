# Mecenate — Feed (тестовое задание)

Приложение на **React Native + Expo** для сервиса Mecenate (аналог Patreon/Boosty). Реализован экран ленты публикаций от авторов, на которых подписан пользователь.

## Что реализовано

Экран **Feed** согласно ТЗ:

- Список постов: аватар автора, имя, превью текста, обложка поста, счётчик лайков и комментариев
- Курсорная пагинация (подгрузка при скролле вниз)
- Pull-to-refresh
- Закрытые посты (`tier: "paid"`) — вместо текста показывается заглушка
- Экран ошибки «Не удалось загрузить публикации» с кнопкой повтора, если API недоступен

## Стек

- **TypeScript**
- **Expo (SDK 54)** + `expo-router`
- **MobX** + `mobx-react-lite` — клиентское состояние (лайки, оптимистичные апдейты)
- **@tanstack/react-query** — серверные данные, кэш, пагинация
- **axios** — HTTP-клиент
- **@shopify/flash-list** — производительный список
- **Дизайн-токены** — `src/modules/shared/constants/` (`colors`, `spacing`, `typography`) + `ThemeProvider`

## Требования

- Node.js 20+
- pnpm 9+
- Expo Go на телефоне (iOS / Android) либо симулятор

## Запуск

```bash
pnpm install
cp .env.example .env   # при необходимости поменять baseURL
pnpm start
```

Далее:

- `i` — iOS-симулятор
- `a` — Android-эмулятор
- QR-код — открыть в **Expo Go**

## Переменные окружения

| Переменная                 | По умолчанию                      | Назначение      |
| -------------------------- | --------------------------------- | --------------- |
| `EXPO_PUBLIC_API_BASE_URL` | `https://k8s.mectest.ru/test-app` | Базовый URL API |

Переменные с префиксом `EXPO_PUBLIC_` читаются напрямую из клиентского кода через `process.env.EXPO_PUBLIC_API_BASE_URL`.

## Структура

Модульная архитектура: каждый домен живёт в `src/modules/<domain>` и содержит свои `api/`, `screens/`, `components/`, `hooks/`, `types/`, `store/`. Кросс-доменное — в `src/modules/shared`.

```
app/                                # expo-router routes (тонкие re-export'ы)
  _layout.tsx                       # корневой layout + провайдеры + Stack
  index.tsx                         # → modules/feed/screens/Feed

src/modules/
  feed/
    api/feed.api.ts
    hooks/useFeed.ts                # useInfiniteQuery + курсорная пагинация
    screens/Feed/
    components/FeedError/           # экран ошибки с retry
    types/feed.types.ts
  post/
    api/post.api.ts
    hooks/usePost.ts
    store/                          # MobX: ObservablePost, posts.store
    components/
      PostCard/                     # карточка поста
      PostCardSkeleton/
      PostActions/                  # лайки/комментарии + observer
      LikeBurst/                    # анимация лайка
      PaidOverlay/                  # заглушка для tier: "paid"
    types/post.types.ts
  shared/
    api/client.ts                   # axios
    constants/                      # дизайн-токены
      colors.ts
      spacing.ts
      typography.ts
    providers/
      AppProviders.tsx              # композиция провайдеров
      QueryProvider.tsx             # @tanstack/react-query
      ThemeProvider.tsx             # тема + токены
      FontProvider.tsx              # загрузка Manrope
    store/                          # MobX
      root.store.ts
      ui.store.ts
      store.context.tsx
      mobx.config.ts
    components/                     # Avatar, Button, AppText, StatusView, Loader, icons/
    utils/formatCount.ts
  assets/illustrations/             # SVG (sticker и т. п.)
```

Импорты через алиас `@/*` → `./src/*`:

```ts
import { useTheme } from "@/modules/shared/providers/ThemeProvider";
import { useStores } from "@/modules/shared/store/store.context";
import { useFeed } from "@/modules/feed/hooks/useFeed";
```

## Скрипты

- `pnpm start` — Metro + dev-сервер
- `pnpm ios` / `pnpm android` / `pnpm web`
- `pnpm exec tsc --noEmit` — проверка типов

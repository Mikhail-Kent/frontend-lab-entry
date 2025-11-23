# Task 4: React + TypeScript. Поиск по списку

## Описание решения

Приложение для поиска имён студентов с использованием React и TypeScript. Реализует фильтрацию списка в режиме реального времени.

## Структура компонентов

### App
Главный компонент приложения:
- Хранит список студентов
- Управляет состоянием поиска (useState)
- Фильтрует список по подстроке (нечувствительно к регистру)
- Отображает количество найденных результатов

### SearchBox
Компонент поля поиска:
- **Пропсы:**
  - `value: string` — текущее значение поиска
  - `onChange: (value: string) => void` — функция обновления значения
- Двусторонняя привязка данных
- Доступна с клавиатуры

### NameList
Компонент списка имён:
- **Пропсы:**
  - `names: string[]` — массив имён для отображения
- Отображает список имён из пропсов
- Выводит "Пусто", если список пуст

## Реализованные требования

✓ Список студентов хранится в состоянии компонента (15 имён)
✓ Поиск нечувствителен к регистру (используется `.toLowerCase()`)
✓ Хук `useState` для управления значением поиска
✓ Приложение разбито на два дополнительных компонента:
  - SearchBox — текстовое поле поиска
  - NameList — отображение списка
✓ Все пропсы строго типизированы (TypeScript interfaces)
✓ Использование только стандартного хука `useState`
✓ Без использования других хуков и библиотек
✓ Отображение количества найденных элементов
✓ Сообщение "Пусто" при отсутствии результатов

## Типизация

```typescript
interface SearchBoxProps {
  value: string;
  onChange: (value: string) => void;
}

interface NameListProps {
  names: string[];
}
```

## Как запустить

1. Убедитесь, что Node.js установлен
2. Установите зависимости:
   ```bash
   npm install
   ```
3. Запустите dev-сервер:
   ```bash
   npm run dev
   ```
4. Откройте http://localhost:5173 в браузере

## Технологии

- React 18
- TypeScript
- Vite
- CSS3

## Структура проекта

```
task-04/
├── src/
│   ├── components/
│   │   ├── SearchBox.tsx
│   │   └── NameList.tsx
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
├── package.json
└── README.md
```
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

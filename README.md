Notes App - PWA Заметки в стиле macOS 📝
Профессиональное PWA (Progressive Web App) для создания и управления заметками с полной оффлайн-поддержкой и дизайном в стиле macOS.

✨ Особенности
🌟 Основные возможности
📝 Создание и редактирование заметок - Rich-text редактор с поддержкой Markdown

📌 Закрепление заметок - Важные заметки всегда наверху

🎨 Цветные заметки - Выбор цвета для каждой заметки

🔍 Умный поиск - Поиск по заголовку и содержимому

📱 Полностью адаптивный - Работает на всех устройствах

⚡ PWA Преимущества
✅ Установка на устройство - Работает как нативное приложение

🚫 Оффлайн-режим - Работа без интернета

🔄 Автоматические обновления - Всегда актуальная версия

⚡ Мгновенная загрузка - Файлы кэшируются локально

📲 Push-уведомления - (в разработке)

🎨 Дизайн macOS
🖥️ Стиль macOS - Окна с кнопками закрыть/свернуть/развернуть

🚀 Технологический стек
Frontend
React 19 с TypeScript - Современный UI

Vite - Сверхбыстрая сборка

React Router v6 - Клиентская маршрутизация

CSS Modules - Стилизация

React Context API - Управление состоянием

PWA & Оффлайн
vite-plugin-pwa - Генерация Service Worker

Workbox - Стратегии кэширования

Dexie.js - Обертка над IndexedDB

IndexedDB - Локальное хранилище данных

Утилиты
ESLint + Prettier - Code quality

Git

Шаги установки
Клонирование репозитория

bash
git clone <repository-url>
cd notes
Установка зависимостей

bash
npm install

# или

yarn install
Запуск в режиме разработки

bash
npm run dev

# Открыть http://localhost:5173

Сборка для production

bash
npm run build
Просмотр production сборки

📱 PWA Функционал
Установка как PWA
Откройте приложение в браузере (Chrome, Edge, Safari)

Нажмите кнопку "Установить" в адресной строке

Или через меню браузера: ⋮ → "Установить Notes App"

Оффлайн работа
✅ Кэширование статики - Все файлы сохраняются локально

✅ Локальное хранилище - Заметки в IndexedDB

✅ Фоновая синхронизация - Данные синхронизируются при подключении

✅ Service Worker - Перехват сетевых запросов

Проверка PWA статуса
bash

# Проверьте в DevTools:

# 1. Application → Manifest

# 2. Application → Service Workers

# 3. Application → Cache Storage

# 4. Application → IndexedDB

🧪 Тестирование
Ручное тестирование оффлайн режима
Запустите приложение: npm run dev

Откройте DevTools → Network

Выберите "Offline" в выпадающем списке

Перезагрузите страницу (Ctrl+R)

Приложение должно загрузиться из кэша

Проверка Service Worker
javascript
// В консоли браузера
if ('serviceWorker' in navigator) {
navigator.serviceWorker.getRegistration()
.then(reg => console.log('SW registered:', reg));
}

🔧 Скрипты
Скрипт Назначение
npm run dev Запуск dev сервера
npm run build Production сборка
npm run preview Просмотр сборки
npm run lint Проверка кода ESLint
npm run type-check Проверка TypeScript типов
📊 Архитектурные решения

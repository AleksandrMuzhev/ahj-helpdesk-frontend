[![Build and Deploy](https://github.com/AleksandrMuzhev/ahj-helpdesk-frontend/actions/workflows/web.yml/badge.svg)](https://github.com/AleksandrMuzhev/ahj-helpdesk-frontend/actions/workflows/web.yml)

# HelpDesk - Система управления тикетами

Фронтенд-часть для системы управления заявками (тикетами). Взаимодействует с REST API бэкенда.

## Функциональность

- Отображение списка всех тикетов
- Создание нового тикета (модальное окно)
- Редактирование существующего тикета
- Удаление тикета с подтверждением
- Отметка о выполнении (чекбокс)
- Просмотр подробного описания тикета
- Дата создания в понятном формате

## API Endpoints

| Метод | Эндпоинт | Описание |
|-------|----------|----------|
| GET | `?method=allTickets` | Получение всех тикетов |
| GET | `?method=ticketById&id=<id>` | Получение тикета по ID |
| POST | `?method=createTicket` | Создание нового тикета |
| POST | `?method=updateById&id=<id>` | Обновление тикета |
| GET | `?method=deleteById&id=<id>` | Удаление тикета |

## Технологии

- JavaScript (ES6)
- Webpack
- Fetch API
- HTML5/CSS3
- GitHub Actions (CI/CD)

## Установка и запуск

```bash
# Клонирование репозитория
git clone https://github.com/AleksandrMuzhev/ahj-helpdesk-frontend.git

# Установка зависимостей
cd ahj-helpdesk-frontend
npm install

# Запуск в режиме разработки (порт 9000)
npm start

# Сборка production версии
npm run build
# Чат, ссылки и рейтинг

## Ссылки

| Где | Адрес |
|---|---|
| Новости в Telegram (Телеграм) | [t.me/empiresmp](https://t.me/empiresmp) |
| Чат в Telegram | [t.me/empiresmp_discussion](https://t.me/empiresmp_discussion) |
| Discord | [discord.gg/Gwukdr8](https://discord.gg/Gwukdr8) (Дискорд) |
| VK | [vk.com/EmpireProjekt](https://vk.com/EmpireProjekt) |
| Карта мира | [map.astrainteractive.ru](https://map.astrainteractive.ru) |
| Донат, поддержать сервер | [t.me/esmpshop_bot](https://t.me/esmpshop_bot) |

В игре то же самое открывает `/menu wiki_links`.

![Меню ссылок](media/menu-links.webp){ loading=lazy width="460" }

## Чат

Чат один, общий. Он связан с Telegram и Discord: сообщения идут в обе стороны. Наведи на ник, чтобы увидеть титул, город и рейтинг игрока.

| Команда | Что делает |
|---|---|
| `/msg <ник> <текст>` | Личное сообщение |
| `/r <текст>` | Ответить |
| `/mail send <ник> <текст>` | Письмо тому, кого нет в сети |
| `/ignore <ник>` | Скрыть сообщения игрока |

## Привязать Telegram или Discord

1. Набери в игре `/link` — получишь код.
2. Отправь боту сервера в Telegram или Discord сообщение `/link код`.

Для Discord нужно быть на сервере Discord. После привязки домов станет три вместо двух.

## Рейтинг игроков

Игроки ставят друг другу плюсы и минусы, из них складывается репутация.

| Команда | Что делает |
|---|---|
| `/arating rating` | Общий список |
| `/arating player <ник>` | Отзывы об игроке, который сейчас в сети |
| `/arating rating like <ник> "причина"` | Похвалить |
| `/arating rating dislike <ник> "причина"` | Поставить минус |

Причину пиши в кавычках: `/arating rating like Vasya "помог построить дом"`.

Оценки можно ставить после часа игры, не больше 2 в день. Причина — от 5 до 150 знаков.

## Скин

`/skin ник` надевает скин игрока с этим ником, `/skin clear` возвращает свой.

# Лабораторная работа №3. Маршрутизация, параметры пути и query-параметры

**Студент:** Сусло Антон

**Группа:** ПИЖ-б-о-25-2

**Вариант:** 13

**Технология:** Node.js + Express

## Содержание

**1. Цель работы.** Научиться получать параметры из URL, строить вложенные маршруты и проверять входные данные. Разобраться, чем отличаются `req.params`, `req.query` и `req.body`.

**2. Теоретическое обоснование.** 
* Express выбирает обработчик по HTTP-методу и пути запроса. В маршруте `/hotels/:id` часть `:id` обозначает параметр пути. При запросе `GET /hotels/2` Express запишет строку `"2"` в `req.params.id`. Параметры после знака `?` доступны в `req.query`, а данные из JSON-тела после обработки middleware `express.json()` - в `req.body`.

* Вложенный маршрут показывает, к какому объекту относится ресурс. Например, `/hotels/1/rooms` возвращает номера первого отеля. Сервер проверяет значение ID перед поиском. Если ID некорректен, клиент получает `400 Bad Request`. Если ID корректен, но объекта с таким ID нет, сервер возвращает `404 Not Found`.

**3. Запуск и проверка.** В папке `lab3_routes` выполнить `npm install`. Каждый файл запускает собственный сервер на порту 3000.

В Postman выбрать GET, добавить путь из таблицы к `http://localhost:3000` и нажать **Send**. На скриншотах показаны протоколы HTTP-проверок.

### Практический пример – города (`app.js`)

Сервер возвращает все города, город по ID, площадь города и список городов страны.

```javascript
const express = require('express');

const app = express();
const port = 3000;

app.use(express.json());

const cities = [
    {
        id: 1,
        name: 'Москва',
        population: 13000000,
        country: 'Россия',
        area: 2561
    },
    {
        id: 2,
        name: 'Санкт-Петербург',
        population: 5600000,
        country: 'Россия',
        area: 1439
    },
    {
        id: 3,
        name: 'Новосибирск',
        population: 1600000,
        country: 'Россия',
        area: 505
    },
    {
        id: 4,
        name: 'Екатеринбург',
        population: 1500000,
        country: 'Россия',
        area: 1112
    },
    {
        id: 5,
        name: 'Казань',
        population: 1250000,
        country: 'Россия',
        area: 425
    }
];

app.get('/cities', (req, res) => {
    res.json({ count: cities.length, cities });
});

app.get('/cities/:id', (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
        return res.status(400).json({ error: 'ID должен быть целым числом' });
    }

    const city = cities.find(c => c.id === id);
    if (!city) {
        return res.status(404).json({ error: 'Город не найден' });
    }

    res.json(city);
});

app.get('/cities/:id/area', (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
        return res.status(400).json({ error: 'ID должен быть целым числом' });
    }

    const city = cities.find(c => c.id === id);
    if (!city) {
        return res.status(404).json({ error: 'Город не найден' });
    }

    res.json({ city: city.name, area: city.area, unit: 'км²' });
});

app.get('/countries/:country/cities', (req, res) => {
    const country = req.params.country;
    const filtered = cities.filter(c => c.country.toLowerCase() === country.toLowerCase());

    res.json({ country, count: filtered.length, cities: filtered });
});

app.listen(port, () => {
    console.log(`Сервер запущен: http://localhost:${port}`);
});
```

**Основные маршруты для городов**

![Маршрут городов](screenshots/01_cities.png)

*Маршрут городов*

![Маршрут площади](screenshots/02_area.png)

*Маршрут площади*

![Маршрут страны](screenshots/03_country.png)

*Маршрут страны*

## Индивидуальные задания

### Задание 1. Базовый уровень – отели (`obj1.js`)

Получить все отели, один отель по ID, номера выбранного отеля и отели указанного города. Обработать ошибки 400 и 404. Поле `hotelId` связывает номер с отелем.

```javascript
const express = require('express');

const app = express();
const port = 3000;

app.use(express.json());

const hotels = [
    { id: 1, name: 'Hotel Redoran', stars: 3, city: 'Mournhold' },
    { id: 2, name: 'Hotel Nord', stars: 5, city: 'Riften' },
    { id: 3, name: 'Hotel Khadjiit', stars: 2, city: 'Vivec' }
];

const rooms = [
    { hotelId: 1, number: 101, type: 'Одноместный' },
    { hotelId: 1, number: 102, type: 'Двухместный' },
    { hotelId: 2, number: 201, type: 'Одноместный' }
];

app.get('/hotels', (req, res) => {
    res.json({ count: hotels.length, hotels });
});

app.get('/hotels/:id', (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
        return res.status(400).json({ error: 'ID должен быть целым числом' });
    }

    const hotel = hotels.find(h => h.id === id);
    if (!hotel) {
        return res.status(404).json({ error: 'Отель не найден' });
    }

    res.json(hotel);
});

app.get('/hotels/:id/rooms', (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
        return res.status(400).json({ error: 'ID должен быть целым числом' });
    }

    const hotel = hotels.find(h => h.id === id);
    if (!hotel) {
        return res.status(404).json({ error: 'Отель не найден' });
    }

    const filtered = rooms.filter(room => room.hotelId === id);
    res.json({ hotel: hotel.name, count: filtered.length, rooms: filtered });
});

app.get('/cities/:city/hotels', (req, res) => {
    const city = req.params.city;
    const filtered = hotels.filter(h => h.city.toLowerCase() === city.toLowerCase());

    res.json({ city, count: filtered.length, hotels: filtered });
});

app.listen(port, () => {
    console.log(`Сервер запущен: http://localhost:${port}`);
});
```

**Маршруты для отелей**

![Маршрут отелей](screenshots/04_hotels.png)

*Маршрут отелей*

![Маршрут комнат](screenshots/05_rooms.png)

*Маршрут комнат*

![Маршрут отелей в городе](screenshots/06_city_hotel.png)

*Маршрут отелей в городе*

**Проверка ошибок**

![Проверка ID отеля по номеру](screenshots/07_404.png)

*Проверка ID отеля по номеру*

![Проверка ID отеля по названию](screenshots/08_400.png)

*Проверка ID отеля по названию*

## Ответы на контрольные вопросы

1. *Что такое маршрутизация? Как она работает в Express?* 

Маршрутизация связывает метод и путь запроса с функцией. В Express обработчик GET задаётся через `app.get()`.

2. *Чем отличаются req.params, req.query и req.body?* 

В них находятся соответственно параметры пути, параметры строки запроса после `?` и данные тела запроса.

3. *Как получить параметр пути?* 

В Express для пути `/hotels/:id` используется `req.params.id`. Во Flask для пути `/hotels/<int:id>` значение передаётся в аргумент `id` функции.

4. *Что произойдёт, если не преобразовать параметр пути в число?* 

При строгом сравнении строка `"2"` и число `2` различаются. Поэтому `find()` пропустит отель с числовым ID 2.

5. *Что произойдёт, если обязательный параметр пути отсутствует?* 

Express продолжит поиск подходящего маршрута. В этой работе `GET /hotels` попадёт в отдельный обработчик списка. Если ни один путь не подойдёт, ответ будет 404.

6. *Что такое вложенный маршрут?* 

Он обращается к ресурсу внутри другого ресурса. Например, `GET /hotels/1/rooms` запрашивает номера отеля с ID 1.
7. *Какой код возвращают, если ресурс не найден?* `404 Not Found`.

8. *Какой код возвращают при невалидном параметре?* 

`400 Bad Request`.

9. *Как задать необязательный параметр пути в Express?* 

В Express 5 необязательную часть заключают в фигурные скобки. Например, шаблон `/catalog{/:id}` допускает пути `/catalog` и `/catalog/2`.

10. *Почему важен порядок объявления маршрутов?* 

Express проверяет их в порядке объявления. Если для отелей появится путь `/hotels/top`, его следует разместить перед `/hotels/:id`. Иначе обработчик ID получит строку `top` и вернёт 400.

## Выводы

В практическом примере реализованы четыре маршрута для городов. В индивидуальном задании по варианту 13 сервер возвращает список отелей, отель по ID, номера отеля и отели выбранного города. При нечисловом ID сервер отвечает кодом 400, а при отсутствии записи – кодом 404.

### Использованные источники

1. [Методические указания к лабораторной работе №3](../1works/Лабораторная%20работа3.pdf)
2. [Express - маршрутизация](https://expressjs.com/en/guide/routing.html)
3. [Express 5 - объекты запроса и ответа](https://expressjs.com/en/5x/api.html)

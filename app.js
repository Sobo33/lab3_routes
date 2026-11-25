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
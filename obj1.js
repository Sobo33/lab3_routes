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
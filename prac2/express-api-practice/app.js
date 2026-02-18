const express = require('express');
const app = express();
const port = 3000;

// Middleware для парсинга JSON (обязательно для POST/PUT/PATCH)
app.use(express.json());

// Временная база данных (массив в памяти)
let products = [
    { id: 1, name: 'Ноутбук', price: 89990 },
    { id: 2, name: 'Мышка', price: 1500 },
    { id: 3, name: 'Клавиатура', price: 3200 }
];

// 1. GET /products - Получить все товары
app.get('/products', (req, res) => {
    res.json(products);
});

// 2. GET /products/:id - Получить один товар по ID
app.get('/products/:id', (req, res) => {
    const id = parseInt(req.params.id); // Преобразуем id из строки в число
    const product = products.find(p => p.id === id);

    if (product) {
        res.json(product);
    } else {
        res.status(404).json({ message: 'Товар не найден' });
    }
});

// 3. POST /products - Создать новый товар
app.post('/products', (req, res) => {
    const { name, price } = req.body;

    // Простая валидация
    if (!name || !price) {
        return res.status(400).json({ message: 'Необходимо указать название и цену' });
    }

    const newProduct = {
        id: Date.now(), // Генерируем уникальный ID (время в мс)
        name,
        price
    };

    products.push(newProduct);
    res.status(201).json(newProduct);
});

// 4. PATCH /products/:id - Обновить товар (частично)
app.patch('/products/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({ message: 'Товар не найден' });
    }

    const { name, price } = req.body;

    // Обновляем только те поля, которые пришли
    if (name !== undefined) product.name = name;
    if (price !== undefined) product.price = price;

    res.json(product);
});

// 5. DELETE /products/:id - Удалить товар
app.delete('/products/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const productIndex = products.findIndex(p => p.id === id);

    if (productIndex === -1) {
        return res.status(404).json({ message: 'Товар не найден' });
    }

    // Удаляем товар из массива
    products.splice(productIndex, 1);

    // Или можно через filter, как в методичке:
    // products = products.filter(p => p.id !== id);

    res.status(200).json({ message: 'Товар удален' });
});

// Запуск сервера
app.listen(port, () => {
    console.log(`Сервер запущен на http://localhost:${port}`);
});

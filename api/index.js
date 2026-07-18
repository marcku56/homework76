const express = require('express');
const cors = require('cors');
const crypto = require('node:crypto');
const fileDb = require('./fileDb');

const app = express();
const port = 8080;

app.use(cors());
app.use(express.json());

fileDb.init();

app.post('/messages', async (req, res) => {
    try {
        const { author, message } = req.body;

        if (!author || !message || author.trim() === '' || message.trim() === '') {
            return res.status(400).send({
                error: 'Author and message must be present in the request'
            });
        }

        const newMessage = {
            id: crypto.randomUUID(),
            author: author.trim(),
            message: message.trim(),
            datetime: new Date().toISOString()
        };

        await fileDb.addMessage(newMessage);
        res.send(newMessage);
    } catch (error) {
        console.error('Ошибка POST /messages:', error);
        res.status(500).send({ error: 'Внутренняя ошибка сервера' });
    }
});

app.get('/messages', (req, res) => {
    try {
        const queryDate = req.query.datetime;
        const allMessages = fileDb.getMessages();

        const sortedMessages = [...allMessages].sort(
            (a, b) => new Date(a.datetime).getTime() - new Date(b.datetime).getTime()
        );

        if (queryDate) {
            const date = new Date(queryDate);
            if (isNaN(date.getTime())) {
                return res.status(400).send({ error: 'Переданный datetime невалиден' });
            }

            const newMessages = sortedMessages.filter(
                (msg) => new Date(msg.datetime).getTime() > date.getTime()
            );
            return res.send(newMessages);
        }

        const lastThirty = sortedMessages.slice(-30);
        res.send(lastThirty);
    } catch (error) {
        console.error('Ошибка GET /messages:', error);
        res.status(500).send({ error: 'Внутренняя ошибка сервера' });
    }
});

app.listen(port, () => {
    console.log(`Чат-сервер запущен на порту ${port}`);
});
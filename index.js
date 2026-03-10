const express = require('express');
const bodyParser = require('body-parser');
const app = express().use(bodyParser.json());

// 1. Verificación del Webhook para Meta
app.get('/webhook', (req, res) => {
    const verify_token = "M4rtin3mi"; // Pon algo como "bot123"
    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];

    if (mode && token === verify_token) {
        res.status(200).send(challenge);
    } else {
        res.sendStatus(403);
    }
});

// 2. Aquí recibes los mensajes de WhatsApp
app.post('/webhook', async (req, res) => {
    // Aquí es donde tu código de Gemini que ya tienes procesará el mensaje
    console.log("Mensaje recibido de WhatsApp");
    res.sendStatus(200);
});

app.listen(process.env.PORT || 8080, () => console.log('Webhook listo'));

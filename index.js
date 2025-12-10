const express = require("express");
const TelegramBot = require("node-telegram-bot-api");

const app = express();
app.use(express.json()); 

// قراءة القيم من متغيرات البيئة (التي ستضيفها في Render)
const token = process.env.TELEGRAM_BOT_TOKEN; 
const chatId = process.env.TELEGRAM_CHAT_ID;

// تهيئة البوت
const bot = new TelegramBot(token, { polling: false });

app.post("/send", (req, res) => {
    const message = req.body.message; 
    if (!message) return res.status(400).send("No message provided");

    // إرسال الرسالة إلى Telegram
    bot.sendMessage(chatId, message)
        .then(() => {
            console.log(`Message sent to Telegram: ${message}`);
            res.send("Message sent to Telegram");
        })
        .catch(err => {
            console.error("Error sending to Telegram:", err.message);
            res.status(500).send(err.toString());
        });
});

const PORT = process.env.PORT || 10000; // استخدم منفذ 10000 لـ Render
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

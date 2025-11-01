const { Telegraf } = require('telegraf');
const express = require('express');
const path = require('path');

// Конфигурация для Render
const CONFIG = {
    PORT: process.env.PORT || 10000,
    BOT_TOKEN: process.env.BOT_TOKEN || '8567384212:AAElUon-xa3z862TwTrmEtndHiLCJNiJ0Tw',
    WEB_APP_URL: process.env.RENDER_EXTERNAL_URL || 'https://fsociety-1jv4.onrender.com'
};

const app = express();
const bot = new Telegraf(CONFIG.BOT_TOKEN);

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname)); // Раздаем статику из корневой папки

// Маршруты
app.get('/', (req, res) => {
    console.log('📄 Serving index.html from root');
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        service: 'FSOCIETY Bot', 
        timestamp: new Date().toISOString(),
        url: CONFIG.WEB_APP_URL
    });
});

bot.command('start', (ctx) => {
    const welcomeMessage = `🔥 *FSOCIETY DDoS Tool v2.0* 🔥

*Hello, friend...*

🚀 *Real HTTP Requests:*
• GET/POST Requests
• Concurrent Attacks
• Real-time Monitoring
• Connection Pooling

*Commands:*
/start - Show this message  
/web - Open Web App`;

    ctx.reply(welcomeMessage, {
        parse_mode: 'Markdown',
        reply_markup: {
            inline_keyboard: [
                [{
                    text: '🚀 LAUNCH FSOCIETY',
                    web_app: { url: CONFIG.WEB_APP_URL }
                }]
            ]
        }
    });
});

bot.command('web', (ctx) => {
    ctx.reply(`🌐 *Opening FSOCIETY Web App...*`, {
        parse_mode: 'Markdown',
        reply_markup: {
            inline_keyboard: [[
                {
                    text: '🔥 OPEN FSOCIETY',
                    web_app: { url: CONFIG.WEB_APP_URL }
                }
            ]]
        }
    });
});

// Установка команд меню
bot.telegram.setMyCommands([
    { command: 'start', description: 'Start the FSOCIETY bot' },
    { command: 'web', description: 'Open Web App' }
]);

// Обработка ошибок
bot.catch((err, ctx) => {
    console.error(`❌ Bot error:`, err);
});

// Запуск сервера
app.listen(CONFIG.PORT, '0.0.0.0', () => {
    console.log('╔══════════════════════════════════════╗');
    console.log('║           🔥 FSOCIETY BOT           ║');
    console.log('╚══════════════════════════════════════╝');
    console.log(`🌐 Web Server: http://0.0.0.0:${CONFIG.PORT}`);
    console.log(`🤖 Bot Token: ${CONFIG.BOT_TOKEN.substring(0, 10)}...`);
    console.log(`🌍 Web App URL: ${CONFIG.WEB_APP_URL}`);
    console.log(`📁 Current dir: ${__dirname}`);
    console.log('🚀 Starting Telegram Bot...');
});

// Запуск бота
bot.launch().then(() => {
    console.log('✅ Telegram Bot successfully started!');
    console.log('📋 Available commands:');
    console.log('   /start - Start the bot');
    console.log('   /web - Open Web App');
    console.log('');
    console.log('💡 Web App URL: ' + CONFIG.WEB_APP_URL);
}).catch(err => {
    console.error('❌ Failed to start bot:', err);
    process.exit(1);
});

// Graceful shutdown
process.once('SIGINT', () => {
    console.log('\n🛑 Shutting down gracefully...');
    bot.stop('SIGINT');
    process.exit(0);
});

process.once('SIGTERM', () => {
    console.log('\n🛑 Received SIGTERM, shutting down...');
    bot.stop('SIGTERM');
    process.exit(0);
});
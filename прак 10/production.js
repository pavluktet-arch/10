const http = require('http');

// Використовуємо змінні оточення — основа Production
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'production';

const server = http.createServer((req, res) => {
    // HARDENING: Приховуємо інформацію про технології (X-Powered-By)
    // та додаємо базовий захист
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');

    if (req.url === '/health' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ status: 'up', env: NODE_ENV }));
    }

    res.writeHead(404);
    res.end();
});

// HARDENING: Обробка непередбачених помилок, щоб процес не "впав"
process.on('uncaughtException', (err) => {
    console.error('Критична помилка:', err);
    // В реальних умовах тут мав би бути запис у лог-файл
});

// HARDENING: Graceful Shutdown (коректне завершення)
process.on('SIGTERM', () => {
    console.log('Отримано SIGTERM. Закриваємо сервер...');
    server.close(() => {
        console.log('Сервер зупинено.');
        process.exit(0);
    });
});

server.listen(PORT, () => {
    console.log(`Production server running on port ${PORT} in ${NODE_ENV} mode`);
});
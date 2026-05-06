const http = require('http');

// 1. Налаштування порту (Логіка: ENV -> ARGV -> DEFAULT)
// Це критично для Cloud-деплою (наприклад, Heroku чи Render)
const PORT = process.env.PORT || process.argv[2] || 3000;

// 2. Налаштування середовища (development/production)
const NODE_ENV = process.env.NODE_ENV || 'development';

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    
    // Повертаємо поточну конфігурацію для перевірки
    res.end(JSON.stringify({
        status: "OK",
        port: PORT,
        env: NODE_ENV
    }));
});

server.listen(PORT, () => {
    console.log(`Server started in ${NODE_ENV} mode on port ${PORT}`);
});
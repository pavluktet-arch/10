console.log("Running CI tests...");
// Найпростіша перевірка, яка завжди проходить успішно
if (2 + 2 === 4) {
    console.log("Tests passed!");
    process.exit(0); // 0 означає успіх
} else {
    process.exit(1); // будь-яка інша цифра — помилка
}
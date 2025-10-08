const quotes = [
    "You are stronger than you think 🌼",
    "It’s okay to take a break — your mental health matters ",
    "One small positive thought can change your whole day ☀️",
    "Be kind to yourself — you’re doing your best 💫",
    "Healing takes time, and that’s perfectly okay 🌱",
    "Progress, not perfection ",
    "Don’t forget to smile today 😊"
];

const inspireBtn = document.getElementById("inspireBtn");
const quoteDisplay = document.getElementById("quote");

inspireBtn.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const randomQuote = quotes[randomIndex];

    quoteDisplay.style.opacity = 0;
    setTimeout(() => {
        quoteDisplay.textContent = randomQuote;
        quoteDisplay.style.opacity = 1;
    }, 300);
}
);
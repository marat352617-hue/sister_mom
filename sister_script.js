document.addEventListener('mousemove', (e) => {
    const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
    const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
    document.querySelector('.sister-site').style.transform = `translate(${moveX}px, ${moveY}px)`;
});

const predictions = [
    "Ты — самая прекрасная мама во всей вселенной!",
    "Сегодня твоё желание обязательно сбудется!",
    "Мама, ты — настоящий супергерой в красивом платье!",
    "Вечером тебя ждет сюрприз и гора обнимашек!",
    "Звёзды говорят, что ты сегодня просто ослепительна!"
];

function castMagic() {
    const ball = document.getElementById('magic-ball');
    const text = document.getElementById('magic-text');

    // Тряска
    ball.classList.remove('shake');
    void ball.offsetWidth; 
    ball.classList.add('shake');

    document.body.style.backgroundColor = "#4b0082";
    setTimeout(() => {
        document.body.style.backgroundColor = ""; 
    }, 100);

    const randomIdx = Math.floor(Math.random() * predictions.length);
    const result = predictions[randomIdx];
    
    text.style.transform = "scale(0.5) translateY(20px)";
    text.style.filter = "blur(10px)";
    text.style.opacity = 0;

    setTimeout(() => {
        text.innerText = result;
        text.style.transform = "scale(1.1) translateY(0)";
        text.style.filter = "blur(0)";
        text.style.opacity = 1;
        text.style.color = "#fff";
        text.style.textShadow = "0 0 20px #ff00ff, 0 0 30px #ff00ff";
    }, 150);

    createSparkles();
}

function createSparkles() {
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.innerText = '✨';
        particle.style.position = 'fixed';
        particle.style.left = '50%';
        particle.style.top = '50%';
        particle.style.fontSize = Math.random() * 20 + 10 + 'px';
        particle.style.zIndex = '100';
        particle.style.transition = 'all 1s ease-out';
        
        document.body.appendChild(particle);

        const angle = Math.random() * Math.PI * 2;
        const dist = Math.random() * 300 + 100;
        
        setTimeout(() => {
            particle.style.transform = `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist}px)`;
            particle.style.opacity = 0;
        }, 10);

        setTimeout(() => particle.remove(), 1000);
    }
}
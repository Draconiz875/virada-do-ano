// ================================================
// 1. CONFIGURAÇÕES
// ================================================

// 01/01/2027 às 00:00:00, horário de Brasília (UTC-3).
const TARGET_DATE = new Date("2027-01-01T00:00:00-03:00").getTime();

// As fotos precisam estar na pasta Fotos, na raiz do projeto.
// Nomes exatos: foto 1.jfif, foto 2.jfif ... foto 20.jfif.
const MEMORIES = [
    ["UM MOMENTO ESPECIAL", "Aquelas lembranças que ficam.", "Um daqueles momentos que merecem ser lembrados por muito tempo."],
    ["UM DIA PARA GUARDAR", "Momentos simples, sentimentos enormes.", "Porque nem sempre precisamos de grandes acontecimentos para criar boas lembranças."],
    ["UMA BOA RECORDAÇÃO", "Mais uma página da nossa história.", "São esses pequenos registros que fazem cada ano ter um significado diferente."],
    ["QUE VENHAM MUITOS OUTROS", "O melhor ainda está por vir.", "Que o próximo ano traga ainda mais motivos para sorrirmos juntos."],
    ["MAIS UM PEDACINHO DA NOSSA HISTÓRIA", "Tem momentos que merecem replay.", "Uma foto, um sorriso e uma lembrança que fica guardada com carinho."],
    ["LEMBRANÇA FAVORITA", "O tempo passa, a memória fica.", "Que a gente nunca perca a vontade de registrar os momentos bons."],
    ["NOSSO JEITO", "Cada detalhe tem seu valor.", "Até os momentos mais simples podem virar lembranças especiais."],
    ["UM REGISTRO COM CARINHO", "Mais um capítulo para recordar.", "No meio de tantos dias, alguns momentos merecem ficar para sempre."],
    ["DIA BOM É DIA LEMBRADO", "Tem coisa que a foto não explica.", "Mas basta olhar para ela para lembrar do carinho daquele instante."],
    ["PEQUENAS GRANDES COISAS", "A felicidade mora nos detalhes.", "Que nunca faltem momentos simples que fazem o coração sorrir."],
    ["MAIS UMA MEMÓRIA", "Uma história feita de momentos.", "Cada lembrança é uma parte especial de tudo o que ainda vamos viver."],
    ["PARA GUARDAR", "Tem lembrança que dá vontade de voltar.", "E tem outras que fazem a gente agradecer por ter vivido."],
    ["NOSSO ÁLBUM", "Um instante que virou recordação.", "Que essas imagens sejam só o começo de muitas outras histórias."],
    ["UM MOMENTO NOSSO", "A vida fica melhor em boa companhia.", "Que a gente continue encontrando motivos para sorrir e registrar."],
    ["MOMENTO INESQUECÍVEL", "Mais uma lembrança para a coleção.", "Cada foto guarda um pedacinho de uma história que é nossa."],
    ["UM CAPÍTULO BONITO", "O que é especial merece ser lembrado.", "Que os próximos meses tragam novas histórias para colocar neste álbum."],
    ["DO NOSSO JEITO", "Sem precisar de um motivo enorme.", "Às vezes, estar junto e aproveitar o momento já faz tudo valer a pena."],
    ["MAIS UM DIA INESQUECÍVEL", "O calendário muda, as lembranças ficam.", "Que a gente leve o melhor de cada momento para o ano que começa."],
    ["QUASE NO FINAL DO ÁLBUM", "Ainda temos muito para viver.", "Que esta retrospectiva seja apenas uma pequena parte da nossa história."],
    ["PARA FECHAR COM CARINHO", "E que venham mais 365 dias de histórias.", "Feliz 2027, meu bem. Que a gente continue criando lembranças lindas."]
];

// ================================================
// 2. ELEMENTOS E ESTADOS
// ================================================

const lockScreen = document.getElementById("lock-screen");
const pageContent = document.getElementById("page-content");
const tryOpenButton = document.getElementById("try-open");
const earlyMessage = document.getElementById("early-message");

const lockDays = document.getElementById("lock-days");
const lockHours = document.getElementById("lock-hours");
const lockMinutes = document.getElementById("lock-minutes");
const lockSeconds = document.getElementById("lock-seconds");

const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

const countdownStatus = document.querySelector(".countdown-heading");
const celebration = document.getElementById("celebration");

const letterButton = document.getElementById("letter-toggle");
const quickMessage = document.getElementById("quick-message");

let hasUnlocked = false;
let hasCelebrated = false;

let countdownInterval = null;
let fireworksTimer = null;

function formatNumber(number, digits = 2) {
    return String(number).padStart(digits, "0");
}

// ================================================
// 3. CRIAÇÃO DOS 20 SLIDES
// ================================================

const carouselTrack = document.getElementById("carousel-track");

MEMORIES.forEach((memory, index) => {
    const number = index + 1;
    const imagePath = `Fotos/foto ${number}.jfif`;

    const slide = document.createElement("article");
    slide.className = "memory-slide";

    slide.innerHTML = `
        <div class="photo-frame">
            <div class="photo-placeholder">
                <span>MEMÓRIA ${formatNumber(number)}</span>
                <p>Adicione sua foto aqui</p>
                <small>${imagePath}</small>
            </div>

            <img
                src="${imagePath}"
                alt="Foto ${number} da retrospectiva de vocês"
                loading="lazy"
                decoding="async"
            >

            <span class="photo-counter"></span>
        </div>

        <div class="memory-content">
            <span class="memory-category">${memory[0]}</span>
            <h3>${memory[1]}</h3>
            <p>${memory[2]}</p>
            <span class="memory-decoration">♡</span>
        </div>
    `;

    carouselTrack.appendChild(slide);
});

const carouselViewport = document.getElementById("carousel-viewport");

const slides = Array.from(
    document.querySelectorAll(".memory-slide")
);

const dotsContainer = document.getElementById("carousel-dots");

const previousButton = document.getElementById("prev-slide");
const nextButton = document.getElementById("next-slide");

const totalSlides = slides.length;

let currentSlide = 0;
let carouselInterval = null;
let touchStartX = 0;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

// ================================================
// 4. CONTAGEM REGRESSIVA E DESBLOQUEIO
// ================================================

function calculateRemainingTime() {
    const difference = Math.max(0, TARGET_DATE - Date.now());

    return {
        difference,
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60)
    };
}

function unlockExperience() {
    if (hasUnlocked) return;

    hasUnlocked = true;

    document.body.classList.remove("is-locked");

    pageContent.removeAttribute("inert");
    pageContent.setAttribute("aria-hidden", "false");

    lockScreen.classList.add("unlocked");

    setTimeout(() => {
        lockScreen.hidden = true;
    }, 1500);

    lockDays.textContent = "000";
    lockHours.textContent = "00";
    lockMinutes.textContent = "00";
    lockSeconds.textContent = "00";
}

function startCelebration() {
    if (hasCelebrated) return;

    hasCelebrated = true;

    celebration.hidden = false;

    countdownStatus.textContent =
        "O nosso novo capítulo começa agora!";

    unlockExperience();

    // Primeira sequência de fogos.
    for (let i = 0; i < 14; i++) {
        setTimeout(() => launchFirework(), i * 300);
    }

    // Segunda sequência de fogos.
    let fireworksCount = 0;

    fireworksTimer = setInterval(() => {
        launchFirework();
        fireworksCount++;

        if (fireworksCount >= 40) {
            clearInterval(fireworksTimer);
            fireworksTimer = null;
        }
    }, 850);
}

function updateCountdowns() {
    const time = calculateRemainingTime();

    // Tela bloqueada.
    lockDays.textContent = formatNumber(time.days, 3);
    lockHours.textContent = formatNumber(time.hours);
    lockMinutes.textContent = formatNumber(time.minutes);
    lockSeconds.textContent = formatNumber(time.seconds);

    // Tela principal.
    daysElement.textContent = formatNumber(time.days, 3);
    hoursElement.textContent = formatNumber(time.hours);
    minutesElement.textContent = formatNumber(time.minutes);
    secondsElement.textContent = formatNumber(time.seconds);

    if (time.difference <= 0) {
        countdownStatus.textContent =
            "Uma nova história começa agora!";

        startCelebration();
    }
}

tryOpenButton.addEventListener("click", () => {
    if (TARGET_DATE - Date.now() <= 0) {
        startCelebration();
        return;
    }

    earlyMessage.hidden = false;

    tryOpenButton.innerHTML =
        'A surpresa continua guardada <span>♡</span>';

    tryOpenButton.disabled = true;
});

// ================================================
// 5. MENSAGEM EXTRA
// ================================================

letterButton.addEventListener("click", () => {
    const isOpen = !quickMessage.hidden;

    quickMessage.hidden = isOpen;

    letterButton.setAttribute(
        "aria-expanded",
        String(!isOpen)
    );

    letterButton.innerHTML = isOpen
        ? 'Uma surpresa para você <span>♡</span>'
        : 'Fechar mensagem <span>×</span>';
});

// ================================================
// 6. CARROSSEL
// ================================================

const dots = [];

slides.forEach((slide, index) => {
    const dot = document.createElement("button");

    dot.className = "carousel-dot";
    dot.type = "button";

    dot.setAttribute(
        "aria-label",
        `Ir para foto ${index + 1}`
    );

    dot.setAttribute("aria-pressed", "false");

    dot.addEventListener("click", () => {
        showSlide(index);
        restartCarousel();
    });

    dotsContainer.appendChild(dot);
    dots.push(dot);

    // Numeração automática.
    const counter = slide.querySelector(".photo-counter");

    counter.textContent =
        `${formatNumber(index + 1)} / ${formatNumber(totalSlides)}`;

    // Verificação de carregamento da imagem.
    const img = slide.querySelector("img");
    const frame = slide.querySelector(".photo-frame");

    const markLoaded = () => frame.classList.add("has-image");
    const markMissing = () => frame.classList.remove("has-image");

    img.addEventListener("load", markLoaded);
    img.addEventListener("error", markMissing);

    if (img.complete) {
        img.naturalWidth > 0 ? markLoaded() : markMissing();
    }
});

function showSlide(index) {
    if (totalSlides === 0) return;

    currentSlide = (index + totalSlides) % totalSlides;

    carouselTrack.style.transform =
        `translateX(-${currentSlide * 100}%)`;

    // Acessibilidade.
    slides.forEach((slide, position) => {
        slide.setAttribute(
            "aria-hidden",
            String(position !== currentSlide)
        );
    });

    // Indicadores.
    dots.forEach((dot, position) => {
        dot.classList.toggle(
            "active",
            position === currentSlide
        );

        dot.setAttribute(
            "aria-pressed",
            String(position === currentSlide)
        );
    });
}

function startCarousel() {
    stopCarousel();

    if (reducedMotion || totalSlides <= 1) return;

    carouselInterval = setInterval(() => {
        showSlide(currentSlide + 1);
    }, 6000);
}

function stopCarousel() {
    if (carouselInterval !== null) {
        clearInterval(carouselInterval);
        carouselInterval = null;
    }
}

function restartCarousel() {
    stopCarousel();
    startCarousel();
}

// Botões de navegação.
nextButton.addEventListener("click", () => {
    showSlide(currentSlide + 1);
    restartCarousel();
});

previousButton.addEventListener("click", () => {
    showSlide(currentSlide - 1);
    restartCarousel();
});

// Pausa quando o mouse estiver sobre o carrossel.
carouselViewport.addEventListener("mouseenter", stopCarousel);
carouselViewport.addEventListener("mouseleave", startCarousel);

// Pausa durante navegação por teclado.
carouselViewport.addEventListener("focusin", stopCarousel);

carouselViewport.addEventListener("focusout", event => {
    if (!carouselViewport.contains(event.relatedTarget)) {
        startCarousel();
    }
});

// Movimento no celular.
carouselViewport.addEventListener("touchstart", event => {
    touchStartX = event.changedTouches[0].screenX;
}, { passive: true });

carouselViewport.addEventListener("touchend", event => {
    const touchEndX = event.changedTouches[0].screenX;
    const distance = touchStartX - touchEndX;

    if (Math.abs(distance) > 45) {
        showSlide(currentSlide + (distance > 0 ? 1 : -1));
        restartCarousel();
    }
}, { passive: true });

// ================================================
// 7. FOGOS DE ARTIFÍCIO
// ================================================

const canvas = document.getElementById("sky-canvas");
const ctx = canvas.getContext("2d");

let canvasWidth = window.innerWidth;
let canvasHeight = window.innerHeight;

let stars = [];
let fireworks = [];
let particles = [];

const fireworkColors = [43, 330, 190, 270, 355];

function resizeCanvas() {
    const pixelRatio = Math.min(
        window.devicePixelRatio || 1,
        2
    );

    canvasWidth = window.innerWidth;
    canvasHeight = window.innerHeight;

    canvas.width = canvasWidth * pixelRatio;
    canvas.height = canvasHeight * pixelRatio;

    ctx.setTransform(
        pixelRatio,
        0,
        0,
        pixelRatio,
        0,
        0
    );

    createStars();
}

function createStars() {
    stars = [];

    const numberOfStars = Math.min(
        Math.floor((canvasWidth * canvasHeight) / 9000),
        180
    );

    for (let i = 0; i < numberOfStars; i++) {
        stars.push({
            x: Math.random() * canvasWidth,
            y: Math.random() * canvasHeight,
            radius: Math.random() * 1.5 + 0.2,
            opacity: Math.random() * 0.6 + 0.2,
            speed: Math.random() * 0.02 + 0.005,
            phase: Math.random() * Math.PI * 2
        });
    }
}

function drawStars(time) {
    stars.forEach(star => {
        const opacity =
            star.opacity +
            Math.sin(time * star.speed + star.phase) * 0.2;

        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            star.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(255, 239, 206, ${Math.max(0.05, opacity)})`;

        ctx.fill();
    });
}

function launchFirework() {
    const x =
        Math.random() * (canvasWidth * 0.84) +
        canvasWidth * 0.08;

    const targetY =
        Math.random() * (canvasHeight * 0.4) +
        canvasHeight * 0.12;

    const hue =
        fireworkColors[
            Math.floor(Math.random() * fireworkColors.length)
        ];

    fireworks.push({
        x,
        y: canvasHeight + 10,
        previousX: x,
        previousY: canvasHeight + 10,
        velocityX: (Math.random() - 0.5) * 2,
        velocityY: -(Math.random() * 3 + 8),
        targetY,
        hue
    });
}

function explodeFirework(x, y, hue) {
    const particleCount =
        70 + Math.floor(Math.random() * 45);

    for (let i = 0; i < particleCount; i++) {
        const angle = (Math.PI * 2 * i) / particleCount;
        const velocity = Math.random() * 4.5 + 1.2;

        particles.push({
            x,
            y,
            previousX: x,
            previousY: y,
            velocityX: Math.cos(angle) * velocity,
            velocityY: Math.sin(angle) * velocity,
            gravity: 0.045,
            friction: 0.985,
            life: 1,
            decay: Math.random() * 0.012 + 0.006,
            radius: Math.random() * 2 + 1,
            hue: hue + (Math.random() * 25 - 12),
            sparkle: Math.random() > 0.7
        });
    }
}

function updateFireworks() {
    fireworks = fireworks.filter(firework => {
        firework.previousX = firework.x;
        firework.previousY = firework.y;

        firework.x += firework.velocityX;
        firework.y += firework.velocityY;
        firework.velocityY += 0.035;

        ctx.beginPath();

        ctx.moveTo(
            firework.previousX,
            firework.previousY
        );

        ctx.lineTo(
            firework.x,
            firework.y
        );

        ctx.strokeStyle =
            `hsla(${firework.hue}, 95%, 75%, 0.9)`;

        ctx.lineWidth = 2;
        ctx.stroke();

        if (firework.y <= firework.targetY) {
            explodeFirework(
                firework.x,
                firework.y,
                firework.hue
            );

            return false;
        }

        return true;
    });
}

function updateParticles() {
    particles = particles.filter(particle => {
        particle.previousX = particle.x;
        particle.previousY = particle.y;

        particle.velocityX *= particle.friction;
        particle.velocityY *= particle.friction;

        particle.velocityY += particle.gravity;

        particle.x += particle.velocityX;
        particle.y += particle.velocityY;

        particle.life -= particle.decay;

        if (particle.life <= 0) return false;

        const alpha = particle.life;

        ctx.beginPath();

        ctx.moveTo(
            particle.previousX,
            particle.previousY
        );

        ctx.lineTo(
            particle.x,
            particle.y
        );

        ctx.strokeStyle =
            `hsla(${particle.hue}, 100%, 72%, ${alpha})`;

        ctx.lineWidth = particle.radius;
        ctx.stroke();

        if (particle.sparkle && Math.random() > 0.6) {
            ctx.beginPath();

            ctx.arc(
                particle.x,
                particle.y,
                particle.radius * 1.5,
                0,
                Math.PI * 2
            );

            ctx.fillStyle =
                `hsla(${particle.hue}, 100%, 90%, ${alpha})`;

            ctx.fill();
        }

        return true;
    });

    // Limite de segurança de partículas.
    if (particles.length > 1400) {
        particles.splice(0, particles.length - 1400);
    }
}

function animateSky(time) {
    ctx.clearRect(
        0,
        0,
        canvasWidth,
        canvasHeight
    );

    drawStars(time);

    ctx.globalCompositeOperation = "lighter";

    updateFireworks();
    updateParticles();

    ctx.globalCompositeOperation = "source-over";

    requestAnimationFrame(animateSky);
}

// ================================================
// 8. INICIALIZAÇÃO
// ================================================

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

requestAnimationFrame(animateSky);

showSlide(0);
startCarousel();

updateCountdowns();

countdownInterval = setInterval(
    updateCountdowns,
    1000
);

console.log(
    `Surpresa da Gabi carregada com sucesso! ${totalSlides} fotos no carrossel. ♡`
);

console.log(
    "Desbloqueio programado para 01/01/2027 às 00:00 (Brasília)."
);

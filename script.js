
// ================================================
// 1. CONFIGURAÇÕES DO PROJETO
// ================================================

// Data exata da virada:
// 01/01/2027 às 00:00:00
// Horário de Brasília (UTC-3).

const TARGET_DATE = new Date(
    "2027-01-01T00:00:00-03:00"
).getTime();


// ================================================
// 2. ELEMENTOS DA TELA
// ================================================

const lockScreen = document.getElementById("lock-screen");
const pageContent = document.getElementById("page-content");

const tryOpenButton = document.getElementById("try-open");
const earlyMessage = document.getElementById("early-message");


// Elementos do contador bloqueado

const lockDays = document.getElementById("lock-days");
const lockHours = document.getElementById("lock-hours");
const lockMinutes = document.getElementById("lock-minutes");
const lockSeconds = document.getElementById("lock-seconds");


// Elementos do contador principal

const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

const countdownStatus = document.querySelector(
    ".countdown-heading"
);

const celebration = document.getElementById("celebration");


// ================================================
// 3. ESTADOS
// ================================================

let hasUnlocked = false;
let hasCelebrated = false;

let countdownInterval = null;


// Formatação numérica

function formatNumber(number, digits = 2) {

    return String(number).padStart(digits, "0");

}


// ================================================
// 4. CÁLCULO DO TEMPO
// ================================================

function calculateRemainingTime() {

    const difference = Math.max(
        0,
        TARGET_DATE - Date.now()
    );

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    return {
        difference,
        days,
        hours,
        minutes,
        seconds
    };

}


// ================================================
// 5. ATUALIZAÇÃO DOS DOIS CONTADORES
// ================================================

function updateCountdowns() {

    const time = calculateRemainingTime();


    // Tela de bloqueio

    lockDays.textContent = formatNumber(time.days, 3);
    lockHours.textContent = formatNumber(time.hours);
    lockMinutes.textContent = formatNumber(time.minutes);
    lockSeconds.textContent = formatNumber(time.seconds);


    // Tela principal

    daysElement.textContent = formatNumber(time.days, 3);
    hoursElement.textContent = formatNumber(time.hours);
    minutesElement.textContent = formatNumber(time.minutes);
    secondsElement.textContent = formatNumber(time.seconds);


    // Verifica se chegou a virada

    if (time.difference <= 0) {

        countdownStatus.textContent =
            "Uma nova história começa agora!";

        unlockExperience();

        startCelebration();

    }

}


// ================================================
// 6. BOTÃO DE TENTATIVA DE ABERTURA
// ================================================

tryOpenButton.addEventListener("click", () => {

    const remaining = TARGET_DATE - Date.now();


    // Se já chegou a hora

    if (remaining <= 0) {

        unlockExperience();
        startCelebration();

        return;

    }


    // Ainda não chegou a hora

    earlyMessage.hidden = false;

    tryOpenButton.innerHTML =
        'A surpresa continua guardada <span>♡</span>';

    tryOpenButton.disabled = true;

});


// ================================================
// 7. DESBLOQUEIO DO SITE
// ================================================

function unlockExperience() {

    // Impede o desbloqueio duplicado

    if (hasUnlocked) {
        return;
    }

    hasUnlocked = true;


    // Libera a página

    document.body.classList.remove("is-locked");

    pageContent.removeAttribute("inert");

    pageContent.setAttribute("aria-hidden", "false");


    // Inicia a transição visual

    lockScreen.classList.add("unlocked");


    // Remove a tela da página depois da animação

    setTimeout(() => {

        lockScreen.hidden = true;

    }, 1500);


    // Inicia atualização final

    lockDays.textContent = "000";
    lockHours.textContent = "00";
    lockMinutes.textContent = "00";
    lockSeconds.textContent = "00";

}


// ================================================
// 8. SURPRESA DE ANO NOVO
// ================================================

function startCelebration() {

    // Só executa uma vez

    if (hasCelebrated) {
        return;
    }

    hasCelebrated = true;


    // Revela a mensagem especial

    celebration.hidden = false;


    // Atualiza o texto

    countdownStatus.textContent =
        "O nosso novo capítulo começa agora!";


    // Libera o site

    unlockExperience();


    // Primeira sequência de fogos

    for (let i = 0; i < 14; i++) {

        setTimeout(() => {

            launchFirework();

        }, i * 300);

    }


    // Segunda sequência de fogos

    let fireworksCount = 0;

    fireworksTimer = setInterval(() => {

        launchFirework();

        fireworksCount++;


        // Encerra depois de 40 lançamentos

        if (fireworksCount >= 40) {

            clearInterval(fireworksTimer);

            fireworksTimer = null;

        }

    }, 850);

}


// ================================================
// 9. INICIALIZAÇÃO DO CONTADOR
// ================================================

// Atualiza imediatamente ao abrir a página

updateCountdowns();


// Continua atualizando a cada segundo

countdownInterval = setInterval(
    updateCountdowns,
    1000
);


// ================================================
// 10. MENSAGEM EXTRA
// ================================================

const letterButton = document.getElementById("letter-toggle");

const quickMessage = document.getElementById("quick-message");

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
// 11. CARROSSEL DE FOTOS
// ================================================

const carouselTrack = document.getElementById("carousel-track");

const carouselViewport = document.getElementById(
    "carousel-viewport"
);

const slides = Array.from(
    document.querySelectorAll(".memory-slide")
);

const dotsContainer = document.getElementById("carousel-dots");

const previousButton = document.getElementById("prev-slide");
const nextButton = document.getElementById("next-slide");

let currentSlide = 0;
let carouselInterval = null;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

const totalSlides = slides.length;


// ================================================
// 12. CRIAÇÃO AUTOMÁTICA DOS INDICADORES
// ================================================

slides.forEach((slide, index) => {

    // Cria um botão para cada foto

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


    // Atualiza o contador da foto automaticamente

    const counter = slide.querySelector(".photo-counter");

    counter.textContent =
        `${formatNumber(index + 1)} / ${formatNumber(totalSlides)}`;

});

const dots = Array.from(
    document.querySelectorAll(".carousel-dot")
);


// ================================================
// 13. MOSTRAR FOTO
// ================================================

function showSlide(index) {

    if (index >= totalSlides) {
        index = 0;
    }

    if (index < 0) {
        index = totalSlides - 1;
    }

    currentSlide = index;


    // Movimento do carrossel

    carouselTrack.style.transform =
        `translateX(-${currentSlide * 100}%)`;


    // Atualização da acessibilidade

    slides.forEach((slide, position) => {

        slide.setAttribute(
            "aria-hidden",
            String(position !== currentSlide)
        );

    });


    // Atualiza os indicadores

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


// ================================================
// 14. BOTÕES DO CARROSSEL
// ================================================

nextButton.addEventListener("click", () => {

    showSlide(currentSlide + 1);

    restartCarousel();

});


previousButton.addEventListener("click", () => {

    showSlide(currentSlide - 1);

    restartCarousel();

});


// ================================================
// 15. CARROSSEL AUTOMÁTICO
// ================================================

function startCarousel() {

    stopCarousel();

    if (reducedMotion || totalSlides <= 1) {
        return;
    }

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


// Pausa enquanto o mouse estiver sobre o carrossel

carouselViewport.addEventListener(
    "mouseenter",
    stopCarousel
);

carouselViewport.addEventListener(
    "mouseleave",
    startCarousel
);


// Pausa durante navegação por teclado

carouselViewport.addEventListener(
    "focusin",
    stopCarousel
);

carouselViewport.addEventListener(
    "focusout",
    (event) => {

        if (!carouselViewport.contains(event.relatedTarget)) {
            startCarousel();
        }

    }
);


// ================================================
// 16. MOVIMENTO NO CELULAR
// ================================================

let touchStartX = 0;

carouselViewport.addEventListener(
    "touchstart",
    (event) => {

        touchStartX = event.changedTouches[0].screenX;

    },
    { passive: true }
);


carouselViewport.addEventListener(
    "touchend",
    (event) => {

        const touchEndX = event.changedTouches[0].screenX;

        const distance = touchStartX - touchEndX;

        if (Math.abs(distance) > 45) {

            if (distance > 0) {

                showSlide(currentSlide + 1);

            } else {

                showSlide(currentSlide - 1);

            }

            restartCarousel();

        }

    },
    { passive: true }
);


// Inicia o carrossel

showSlide(0);

startCarousel();


// ================================================
// 17. CARREGAMENTO DAS FOTOS
// ================================================

document.querySelectorAll(".photo-frame img").forEach((img) => {

    const frame = img.closest(".photo-frame");


    function imageLoaded() {

        frame.classList.add("has-image");

    }


    function imageMissing() {

        frame.classList.remove("has-image");

    }


    img.addEventListener("load", imageLoaded);

    img.addEventListener("error", imageMissing);


    // Verifica imagens já carregadas

    if (img.complete) {

        if (img.naturalWidth > 0) {

            imageLoaded();

        } else {

            imageMissing();

        }

    }

});


// ================================================
// 18. SISTEMA DE FOGOS DE ARTIFÍCIO
// ================================================

const canvas = document.getElementById("sky-canvas");

const ctx = canvas.getContext("2d");

let canvasWidth = window.innerWidth;
let canvasHeight = window.innerHeight;

let stars = [];

let fireworks = [];

let particles = [];

let fireworksTimer = null;


// Paleta de cores

const fireworkColors = [
    43,     // Dourado
    330,    // Rosa
    190,    // Azul
    270,    // Roxo
    355     // Rosa avermelhado
];


// ================================================
// 19. CONFIGURAÇÃO DO CANVAS
// ================================================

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


window.addEventListener("resize", resizeCanvas);


// ================================================
// 20. CRIAÇÃO DAS ESTRELAS
// ================================================

function createStars() {

    stars = [];

    const numberOfStars = Math.min(
        Math.floor(
            (canvasWidth * canvasHeight) / 9000
        ),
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


// ================================================
// 21. DESENHO DAS ESTRELAS
// ================================================

function drawStars(time) {

    stars.forEach((star) => {

        const opacity =
            star.opacity +
            Math.sin(
                time * star.speed + star.phase
            ) * 0.2;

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


// ================================================
// 22. LANÇAMENTO DOS FOGOS
// ================================================

function launchFirework() {

    const x =
        Math.random() * (canvasWidth * 0.84) +
        canvasWidth * 0.08;

    const targetY =
        Math.random() * (canvasHeight * 0.4) +
        canvasHeight * 0.12;

    const hue =
        fireworkColors[
            Math.floor(
                Math.random() * fireworkColors.length
            )
        ];


    fireworks.push({

        x: x,

        y: canvasHeight + 10,

        previousX: x,

        previousY: canvasHeight + 10,

        velocityX: (Math.random() - 0.5) * 2,

        velocityY: -(Math.random() * 3 + 8),

        targetY: targetY,

        hue: hue

    });

}


// ================================================
// 23. EXPLOSÃO DOS FOGOS
// ================================================

function explodeFirework(x, y, hue) {

    const particleCount =
        70 + Math.floor(Math.random() * 45);

    for (let i = 0; i < particleCount; i++) {

        const angle =
            (Math.PI * 2 * i) / particleCount;

        const velocity =
            Math.random() * 4.5 + 1.2;

        particles.push({

            x: x,

            y: y,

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


// ================================================
// 24. MOVIMENTAÇÃO DOS FOGUETES
// ================================================

function updateFireworks() {

    fireworks = fireworks.filter((firework) => {

        firework.previousX = firework.x;

        firework.previousY = firework.y;

        firework.x += firework.velocityX;

        firework.y += firework.velocityY;

        firework.velocityY += 0.035;


        // Rastro do foguete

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


        // Explosão na altura desejada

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


// ================================================
// 25. PARTÍCULAS DA EXPLOSÃO
// ================================================

function updateParticles() {

    particles = particles.filter((particle) => {

        particle.previousX = particle.x;

        particle.previousY = particle.y;


        // Física

        particle.velocityX *= particle.friction;

        particle.velocityY *= particle.friction;

        particle.velocityY += particle.gravity;

        particle.x += particle.velocityX;

        particle.y += particle.velocityY;

        particle.life -= particle.decay;


        if (particle.life <= 0) {
            return false;
        }


        // Desenho da partícula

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


        // Pequenos brilhos extras

        if (
            particle.sparkle &&
            Math.random() > 0.6
        ) {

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


    // Limite de segurança de partículas

    if (particles.length > 1400) {

        particles.splice(
            0,
            particles.length - 1400
        );

    }

}


// ================================================
// 26. ANIMAÇÃO DO CÉU
// ================================================

function animateSky(time) {

    ctx.clearRect(
        0,
        0,
        canvasWidth,
        canvasHeight
    );


    // Estrelas

    drawStars(time);


    // Fogos e partículas

    ctx.globalCompositeOperation = "lighter";

    updateFireworks();

    updateParticles();


    ctx.globalCompositeOperation = "source-over";


    requestAnimationFrame(animateSky);

}


// ================================================
// 27. INICIALIZAÇÃO DO CÉU
// ================================================

resizeCanvas();

requestAnimationFrame(animateSky);


// ================================================
// 28. FIM
// ================================================

console.log("Surpresa da Gabi carregada com sucesso! ♡");
console.log("Desbloqueio programado para 01/01/2027 às 00:00 (Brasília).");

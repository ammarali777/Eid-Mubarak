// Screen Management
const screens = {
    welcome: document.querySelector('.welcome-screen'),
    greeting: document.querySelector('.greeting-screen'),
    wishes: document.querySelector('.wishes-screen')
};

// Gift Box Click Handler
document.getElementById('giftBox').addEventListener('click', () => {
    goToGreeting();
    createConfetti();
});

function goToGreeting() {
    switchScreen('greeting');
}

function goToWishes() {
    switchScreen('wishes');
}

function goHome() {
    switchScreen('welcome');
}

function switchScreen(screenName) {
    Object.values(screens).forEach(screen => screen.classList.remove('active'));
    if (screens[screenName]) {
        screens[screenName].classList.add('active');
    }
}

// Confetti Animation
function createConfetti() {
    const confettiContainer = document.getElementById('confettiContainer');
    const colors = ['#ff6b9d', '#c44569', '#4ecdc4', '#95e1d3', '#ffd89b', '#f5576c'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animation = `fall ${2 + Math.random() * 1}s linear forwards`;
        confetti.style.transform = `rotateZ(${Math.random() * 360}deg)`;
        confettiContainer.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 3000);
    }
}

// Add confetti fall animation to styles
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        0% {
            opacity: 1;
            transform: translateY(-10px) rotateZ(0deg);
        }
        100% {
            opacity: 0;
            transform: translateY(100vh) rotateZ(720deg);
        }
    }
`;
document.head.appendChild(style);

// Particle System (Canvas)
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 2;
        this.vy = (Math.random() - 0.5) * 2;
        this.radius = Math.random() * 2 + 1;
        this.opacity = Math.random() * 0.5 + 0.2;
        this.color = `rgba(255, 255, 255, ${this.opacity})`;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
    }
}

const particles = [];
for (let i = 0; i < 30; i++) {
    particles.push(new Particle());
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });
    
    requestAnimationFrame(animateParticles);
}

animateParticles();

// Handle window resize
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Wish Cards Interactive
document.querySelectorAll('.wish-card').forEach(card => {
    card.addEventListener('click', function() {
        // Click to view wishes - no further action
    });
});

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const activeBtn = document.activeElement;
        if (activeBtn.classList.contains('next-btn')) {
            activeBtn.click();
        }
    }
});

// Initial Animation on Load
window.addEventListener('load', () => {
    // Add any initial animations here
    console.log('Eid Mubarak Gift App Loaded! 🌙✨');
});

// Easter Egg - Double click gift for hearts
document.getElementById('giftBox').addEventListener('dblclick', () => {
    createHeartConfetti();
});

function createHeartConfetti() {
    const confettiContainer = document.getElementById('confettiContainer');
    const hearts = ['❤️', '💚', '💛', '💜', '🧡'];
    
    for (let i = 0; i < 30; i++) {
        const heart = document.createElement('div');
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.cssText = `
            position: fixed;
            left: ${Math.random() * 100}%;
            font-size: ${Math.random() * 20 + 20}px;
            animation: heartFall ${2 + Math.random() * 1}s ease-in forwards;
            z-index: 999;
            pointer-events: none;
        `;
        confettiContainer.appendChild(heart);
        
        setTimeout(() => heart.remove(), 3000);
    }
}

// Add heart fall animation
const heartStyle = document.createElement('style');
heartStyle.textContent = `
    @keyframes heartFall {
        0% {
            opacity: 1;
            transform: translateY(-10px) rotateZ(0deg);
        }
        100% {
            opacity: 0;
            transform: translateY(100vh) rotateZ(720deg);
        }
    }
`;
document.head.appendChild(heartStyle);

// Initial message
console.log('🎁 Eid Mubarak Gift Loaded! 🌙✨');

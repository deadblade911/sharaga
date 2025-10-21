// Мобильное меню
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Закрытие меню при клике на ссылку
    document.querySelectorAll('.nav-menu a').forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }));
}

// Обработка формы заявки
const applicationForm = document.getElementById('applicationForm');

if (applicationForm) {
    applicationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const submitBtn = this.querySelector('.submit-btn');
        const originalText = submitBtn.textContent;
        
        // Показываем индикатор загрузки
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        
        // Имитация отправки данных
        setTimeout(() => {
            // Убираем индикатор загрузки
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
            
            // Показываем сообщение об успехе
            showFormMessage('Ваша заявка успешно отправлена! Мы свяжемся с вами в ближайшее время.', 'success');
            
            // Очищаем форму
            applicationForm.reset();
        }, 2000);
    });
}

// Функция для показа сообщений формы
function showFormMessage(message, type) {
    // Удаляем предыдущие сообщения
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Создаем новое сообщение
    const messageDiv = document.createElement('div');
    messageDiv.className = `form-message ${type}`;
    messageDiv.textContent = message;
    
    // Вставляем сообщение перед формой
    const form = document.querySelector('.application-form-content');
    form.insertBefore(messageDiv, form.firstChild);
    
    // Автоматически скрываем сообщение через 5 секунд
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}

// Маска для телефона
const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length > 0) {
            if (value[0] === '7' || value[0] === '8') {
                value = value.substring(1);
            }
            
            let formattedValue = '+7 (';
            
            if (value.length > 0) {
                formattedValue += value.substring(0, 3);
            }
            if (value.length > 3) {
                formattedValue += ') ' + value.substring(3, 6);
            }
            if (value.length > 6) {
                formattedValue += '-' + value.substring(6, 8);
            }
            if (value.length > 8) {
                formattedValue += '-' + value.substring(8, 10);
            }
            
            e.target.value = formattedValue;
        }
    });
}

// Плавная прокрутка для якорных ссылок
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== ПАДАЮЩИЕ ЗВЕЗДЫ С РАЗНЫМ РАЗМЕРОМ =====

function initStars() {
    const nightSky = document.getElementById('nightSky');
    if (!nightSky) return;
    
    startStarSystem(nightSky);
}

function startStarSystem(container) {
    setInterval(() => {
        createShootingStar(container);
    }, 240);
}

function createShootingStar(container) {
    const star = document.createElement('div');
    star.className = 'shooting_star';
    
    const startTop = -10;
    const startLeft = Math.random() * 80 + 5;
    const starSize = Math.floor(Math.random() * 6) + 12; // 12px - 17px
    
    star.style.cssText = `
        position: absolute;
        top: ${startTop}%;
        left: ${startLeft}%;
        z-index: 1;
        --star-size: ${starSize}px;
    `;
    
    container.appendChild(star);
    
    setTimeout(() => {
        if (star.parentNode === container) {
            star.remove();
        }
    }, 1500);
}

// Добавляем стили анимации для звезд
function addStarStyles() {
    if (document.querySelector('#star-styles')) return;
    
    const style = document.createElement('style');
    style.id = 'star-styles';
    style.textContent = `
        @keyframes starFall {
            0% {
                transform: translateX(0) translateY(0);
                opacity: 0;
            }
            5% {
                opacity: 1;
            }
            80% {
                opacity: 1;
            }
            100% {
                transform: translateX(400px) translateY(400px);
                opacity: 0;
            }
        }
        
        .shooting_star {
            animation: starFall 1.5s linear forwards !important;
        }
        
        /* Классическая красивая звезда */
        .shooting_star::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: var(--star-size);
            height: var(--star-size);
            background: #ffffff;
            clip-path: polygon(
                50% 0%,
                61% 35%,
                98% 35%,
                68% 57%,
                79% 91%,
                50% 70%,
                21% 91%,
                32% 57%,
                2% 35%,
                39% 35%
            );
            filter: drop-shadow(0 0 8px rgba(255, 255, 255, 0.9));
            z-index: 2;
            animation: starTwinkle 1.2s ease-in-out infinite alternate;
        }
        
        @keyframes starTwinkle {
            0% {
                transform: scale(1);
                filter: drop-shadow(0 0 4px rgba(255, 255, 255, 0.6)) brightness(1);
            }
            50% {
                transform: scale(1.05);
                filter: drop-shadow(0 0 8px rgba(255, 255, 200, 0.9)) brightness(1.3);
            }
            100% {
                transform: scale(1.1);
                filter: drop-shadow(0 0 10px rgba(255, 255, 200, 1)) brightness(1.2);
            }
        }
        
        /* След за звездой */
        .shooting_star::after {
            content: '';
            position: absolute;
            top: calc(var(--star-size) / 2);
            left: calc(var(--star-size) / 2);
            width: 0px;
            height: calc(var(--star-size) / 10);
            background: #ffffff;
            box-shadow: 0 0 8px 1px rgba(255, 255, 255, 0.7);
            border-radius: 0px;
            transform-origin: left center;
            transform: rotate(-135deg);
            animation: trail 1.5s ease-out forwards;
            z-index: 1;
        }
        
        @keyframes trail {
            0% {
                width: 0px;
                opacity: 0;
                box-shadow: 0 0 4px 0px rgba(255, 255, 255, 0);
            }
            10% {
                width: calc(var(--star-size) * 3);
                opacity: 0.9;
                box-shadow: 0 0 8px 1px rgba(255, 255, 255, 0.7);
            }
            30% {
                width: calc(var(--star-size) * 6);
                opacity: 0.7;
                box-shadow: 0 0 6px 1px rgba(255, 255, 255, 0.5);
            }
            60% {
                width: calc(var(--star-size) * 9);
                opacity: 0.4;
                box-shadow: 0 0 4px 1px rgba(255, 255, 255, 0.3);
            }
            90% {
                width: calc(var(--star-size) * 12);
                opacity: 0.1;
                box-shadow: 0 0 2px 0px rgba(255, 255, 255, 0.1);
            }
            100% {
                width: calc(var(--star-size) * 12);
                opacity: 0;
                box-shadow: 0 0 0px 0px rgba(255, 255, 255, 0);
            }
        }
    `;
    document.head.appendChild(style);
}

// Запускаем звезды при загрузке
document.addEventListener('DOMContentLoaded', function() {
    addStarStyles();
    setTimeout(initStars, 300);
    
    // Анимация появления элементов при скролле
    const animatedElements = document.querySelectorAll('.feature-card, .direction-card, .specialty-item, .contact-detail-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    animatedElements.forEach(el => {
        el.style.animationPlayState = 'paused';
        observer.observe(el);
    });
});

// Функция для перезапуска звезд (для тестирования)
function restartStars() {
    const nightSky = document.getElementById('nightSky');
    if (nightSky) {
        nightSky.innerHTML = '';
        initStars();
    }
}
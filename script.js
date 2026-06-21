// ===============================
// БУРГЕР-МЕНЮ
// ===============================
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    nav.classList.toggle('active');
});

// Закрываем меню при клике на ссылку
const navLinks = document.querySelectorAll('.nav__link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        burger.classList.remove('active');
        nav.classList.remove('active');
    });
});


// ===============================
// КНОПКА "НАВЕРХ"
// ===============================
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        scrollTopBtn.classList.add('active');
    } else {
        scrollTopBtn.classList.remove('active');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});


// ===============================
// СЛАЙДЕР ДО/ПОСЛЕ
// ===============================
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
let currentSlide = 0;

function showSlide(index) {
    // Убираем active со всех слайдов и точек
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    // Если вышли за границы — переходим в начало/конец
    if (index >= slides.length) currentSlide = 0;
    else if (index < 0) currentSlide = slides.length - 1;
    else currentSlide = index;
    
    // Активируем нужный слайд и точку
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

// Кнопки навигации
nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));

// Клик по точкам
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => showSlide(index));
});

// Автоматическая прокрутка слайдов каждые 7 секунд
let slideInterval = setInterval(() => showSlide(currentSlide + 1), 7000);

// Останавливаем авто-прокрутку при наведении мыши
const sliderContainer = document.querySelector('.results__slider');
if (sliderContainer) {
    sliderContainer.addEventListener('mouseenter', () => clearInterval(slideInterval));
    sliderContainer.addEventListener('mouseleave', () => {
        slideInterval = setInterval(() => showSlide(currentSlide + 1), 7000);
    });
}


// ===============================
// FAQ АККОРДЕОН
// ===============================
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-item__question');
    
    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Закрываем все остальные FAQ
        faqItems.forEach(faq => faq.classList.remove('active'));
        
        // Открываем текущий (если был закрыт)
        if (!isActive) {
            item.classList.add('active');
        }
    });
});


// ===============================
// ЧАТ-БЛОК
// ===============================
const chatBody = document.getElementById('chatBody');
const chatInput = document.getElementById('chatInput');
const chatSend = document.getElementById('chatSend');
const quickBtns = document.querySelectorAll('.quick-btn');

// Ответы бота на разные сообщения
const botResponses = {
    'цены': '💰 Все цены указаны в разделе "Услуги". Минимальная стоимость лечения — от 2 500 ₽. Также действует беспроцентная рассрочка на 12 месяцев!',
    'записаться': '📅 Записаться можно через форму ниже, по телефону +7 (343) 123-45-67 или прямо в этом чате — напишите ваше имя и удобное время!',
    'имплантация': '🦷 Мы устанавливаем импланты Nobel и Straumann — лучшие в мире. Стоимость от 35 000 ₽. Гарантия 5 лет. Хотите записаться на бесплатную консультацию?',
    'привет': '👋 Здравствуйте! Чем могу помочь?',
    'здравствуйте': '👋 Здравствуйте! Готова ответить на любые вопросы.',
    'default': 'Спасибо за ваше сообщение! 😊 Я передам его специалисту. Также вы можете позвонить нам по номеру +7 (343) 123-45-67 — мы ответим сразу!'
};

function addMessage(text, type) {
    const message = document.createElement('div');
    message.classList.add('message', `message--${type}`);
    message.innerHTML = `<p>${text}</p>`;
    chatBody.appendChild(message);
    
    // Прокручиваем чат вниз
    chatBody.scrollTop = chatBody.scrollHeight;
}

function getBotResponse(userMessage) {
    const message = userMessage.toLowerCase();
    
    for (let key in botResponses) {
        if (message.includes(key)) {
            return botResponses[key];
        }
    }
    
    return botResponses.default;
}

function sendMessage(text) {
    if (!text.trim()) return;
    
    // Добавляем сообщение пользователя
    addMessage(text, 'user');
    chatInput.value = '';
    
    // Добавляем "печатает..." эффект
    setTimeout(() => {
        const typing = document.createElement('div');
        typing.classList.add('message', 'message--bot');
        typing.id = 'typing';
        typing.innerHTML = `<p>✍️ печатает...</p>`;
        chatBody.appendChild(typing);
        chatBody.scrollTop = chatBody.scrollHeight;
    }, 500);
    
    // Через 1.5 секунды отвечаем
    setTimeout(() => {
        const typingMsg = document.getElementById('typing');
        if (typingMsg) typingMsg.remove();
        
        const response = getBotResponse(text);
        addMessage(response, 'bot');
    }, 2000);
}

// Отправка по кнопке
chatSend.addEventListener('click', () => sendMessage(chatInput.value));

// Отправка по Enter
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage(chatInput.value);
});

// Быстрые кнопки
quickBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const msg = btn.getAttribute('data-msg');
        sendMessage(msg);
    });
});


// ===============================
// МНОГОШАГОВАЯ ФОРМА ЗАПИСИ
// ===============================
const bookingSteps = document.querySelectorAll('.booking__step');
const progressSteps = document.querySelectorAll('.step');
const nextButtons = document.querySelectorAll('.booking__next');
const prevButtons = document.querySelectorAll('.booking__prev');

function goToStep(stepNumber) {
    // Скрываем все шаги формы
    bookingSteps.forEach(step => step.classList.remove('active'));
    
    // Показываем нужный шаг
    const targetStep = document.querySelector(`.booking__step[data-step="${stepNumber}"]`);
    if (targetStep) targetStep.classList.add('active');
    
    // Обновляем прогресс-бар
    progressSteps.forEach((step, index) => {
        const stepNum = index + 1;
        step.classList.remove('active', 'completed');
        
        if (stepNum < stepNumber) {
            step.classList.add('completed');
        } else if (stepNum === stepNumber) {
            step.classList.add('active');
        }
    });
}

// Валидация шага перед переходом
function validateStep(stepNumber) {
    const currentStep = document.querySelector(`.booking__step[data-step="${stepNumber}"]`);
    const requiredInputs = currentStep.querySelectorAll('[required]');
    let isValid = true;
    
    requiredInputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = '#ef4444';
        } else {
            input.style.borderColor = '';
        }
    });
    
    return isValid;
}

// Кнопки "Далее"
nextButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const currentStepNum = parseInt(btn.closest('.booking__step').getAttribute('data-step'));
        const nextStepNum = parseInt(btn.getAttribute('data-next'));
        
        // Валидируем текущий шаг
        if (validateStep(currentStepNum)) {
            goToStep(nextStepNum);
        } else {
            alert('⚠️ Пожалуйста, заполните все поля!');
        }
    });
});

// Кнопки "Назад"
prevButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const prevStepNum = parseInt(btn.getAttribute('data-prev'));
        goToStep(prevStepNum);
    });
});

// Отправка формы
const bookingForm = document.getElementById('bookingForm');
bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (validateStep(3)) {
        alert('🎉 Заявка отправлена!\n\nАдминистратор перезвонит вам в течение 5 минут для подтверждения записи.\n\nСпасибо что выбрали WhiteDent! 🦷');
        bookingForm.reset();
        goToStep(1);
    } else {
        alert('⚠️ Пожалуйста, заполните контактные данные!');
    }
});


// ===============================
// УСТАНОВКА МИНИМАЛЬНОЙ ДАТЫ (СЕГОДНЯ)
// ===============================
const dateInputs = document.querySelectorAll('input[type="date"]');
dateInputs.forEach(input => {
    const today = new Date().toISOString().split('T')[0];
    input.setAttribute('min', today);
});


// ===============================
// АНИМАЦИЯ ПОЯВЛЕНИЯ СЕКЦИЙ
// ===============================
const animateElements = document.querySelectorAll('.feature, .service-card, .doctor, .promo, .tech-card, .badge-card, .faq-item');

animateElements.forEach(el => {
    el.classList.add('animate');
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
});

animateElements.forEach(el => observer.observe(el));


// ===============================
// АНИМАЦИЯ ЦИФР В ПРЕИМУЩЕСТВАХ
// ===============================
const featureNumbers = document.querySelectorAll('.feature__number');
let numbersAnimated = false;

function animateNumbers() {
    if (numbersAnimated) return;
    numbersAnimated = true;
    
    featureNumbers.forEach(num => {
        const text = num.textContent;
        const target = parseInt(text.replace(/\D/g, ''));
        const suffix = text.replace(/[0-9]/g, '');
        
        if (isNaN(target)) return; // Если нет цифр (например "5★")
        
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                num.textContent = target + suffix;
                clearInterval(timer);
            } else {
                num.textContent = Math.floor(current) + suffix;
            }
        }, 16);
    });
}

const featuresObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateNumbers();
        }
    });
}, { threshold: 0.3 });

const featuresSection = document.querySelector('.features');
if (featuresSection) featuresObserver.observe(featuresSection);


// ===============================
// АНИМАЦИЯ РЕЙТИНГОВ
// ===============================
const ratingScores = document.querySelectorAll('.badge-card__score');
let ratingsAnimated = false;

function animateRatings() {
    if (ratingsAnimated) return;
    ratingsAnimated = true;
    
    ratingScores.forEach(score => {
        const target = parseFloat(score.textContent);
        let current = 0;
        const duration = 1500;
        const step = target / (duration / 16);
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                score.textContent = target.toFixed(1);
                clearInterval(timer);
            } else {
                score.textContent = current.toFixed(1);
            }
        }, 16);
    });
}

const ratingObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateRatings();
        }
    });
}, { threshold: 0.5 });

const resultsSection = document.querySelector('.results');
if (resultsSection) ratingObserver.observe(resultsSection);


// ===============================
// ЭФФЕКТ ШАПКИ ПРИ СКРОЛЛЕ
// ===============================
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.padding = '12px 0';
        header.style.background = 'rgba(255, 255, 255, 1)';
        header.style.boxShadow = '0 2px 30px rgba(0, 0, 0, 0.08)';
    } else {
        header.style.padding = '18px 0';
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.04)';
    }
});


// ===============================
// АКТИВНАЯ ССЫЛКА В МЕНЮ
// ===============================
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const link = document.querySelector(`.nav__link[href="#${sectionId}"]`);
        
        if (link) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                link.style.color = '#3aa3d6';
            } else {
                link.style.color = '';
            }
        }
    });
});


// ===============================
// ПРИВЕТСТВИЕ В КОНСОЛИ
// ===============================
console.log('%c🦷 WhiteDent - сайт загружен!', 'color: #3aa3d6; font-size: 18px; font-weight: bold;');
console.log('%cРазработано: Webly', 'color: #2d3748; font-size: 12px;');
console.log('%cЗдоровая улыбка — наша работа! ✨', 'color: #4ed1c3; font-size: 14px; font-style: italic;');
// Данные номинаций с иконками
const nominations = [
    {
        id: 1,
        title: "Музыкант года",
        description: "За лучший вокал и музыкальные таланты",
        icon: "fas fa-microphone-alt",
        candidates: [
            { id: 1, name: "Ян", photo: "images/Yan.jpg", description: "Мастер караоке", votes: 666 },
            { id: 2, name: "Андрей", photo: "images/Andrey.jpg", description: "Амбасадор AI", votes: 666 },
            { id: 3, name: "Graz'zt", photo: "images/Grazzt.jpg", description: "Гитарист от бога", votes: 666 },
            { id: 4, name: "Frige Man", photo: "images/Fridge.jpg", description: "Легенда андертейла", votes: 666 }
        ]
    },

    {
        id: 2,
        title: "Мем года",
        description: "Лучший мем, созданный в чате",
        icon: "fas fa-images",
        candidates: [
            { id: 5, name: "Концепт арт Ах", photo: "images/Ah.jpg", description: "Мем от Горохостера", votes: 666 },
            { id: 6, name: "Птычко МистерБиист", photo: "images/Mr.jpg", description: "Ждём в AB Movie 3", votes: 666 },
            { id: 7, name: "Вк.ру", photo: "images/Vk.jpg", description: "Фу, хуйня", votes: 666 },
            { id: 8, name: "Ты меня дауном назвал?", photo: "images/Daun.jpg", description: "(((", votes: 666 },
            { id: 9, name: "ИНИТИ СУКИН СЫН, ГДЕ БЛЯДСКИЕ КАТСЦЕНЫ?!", photo: "images/Cut.jpg", description: "А где?", votes: 666 },
            { id: 10, name: "Дай отлизать)", photo: "images/Genry.jpg", description: "Эх, не дали", votes: 666 }
        ]
    },
    {
        id: 3,
        title: "Человек-Мем года",
        description: "Самый мемный участник чата",
        icon: "fas fa-laugh-squint",
        candidates: [
            { id: 11, name: "Инити", photo: "images/Inity.jpg", description: "Его имя один большой мем", votes: 666 },
            { id: 12, name: "Горохостер", photo: "images/Goroh.jpg", description: "Ах", votes: 666 },
            { id: 13, name: "Чел", photo: "images/Chel.jpg", description: "Попрошайка века", votes: 666 },
            { id: 14, name: "Алексей", photo: "images/Cat.jpg", description: "Альфа-Самец чата", votes: 666 }
        ]
    },
    {
        id: 4,
        title: "Еблан года",
        description: "Главный имбецил чата",
        icon: "fas fa-user-ninja",
        candidates: [
            { id: 15, name: "Инити", photo: "images/Inity.jpg", description: "Голубой петух", votes: 666 },
            { id: 16, name: "Алексей", photo: "images/Cat.jpg", description: "Солнечный ребёнок", votes: 666 },
            { id: 17, name: "Ян", photo: "images/Yan.jpg", description: "Солнечный ребёнок 2", votes: 666 },
            { id: 18, name: "Генри", photo: "images/Genr.png", description: "135кг аутизма", votes: 666 }
        ]
    },
    {
        id: 5,
        title: "Конфликт года",
        description: "Самое эпичное противостояние",
        icon: "fas fa-fist-raised",
        candidates: [
            { id: 19, name: "Чат против Генри", photo: "images/VsGen.jpg", description: "Разгром педофила", votes: 666 },
            { id: 20, name: "Чат против Лин Фея", photo: "images/VsLin.jpg", description: "Предательство века", votes: 666 },
            { id: 21, name: "David Shel против Smg", photo: "images/VsSmg.png", description: "Звезда против главного фаната", votes: 666 },
            { id: 22, name: "Адольф против школьников из AB Russia, AB Media", photo: "images/VsAd.jpg", description: "Бой за здравый смысл", votes: 666 },
            { id: 23, name: "Чат против Валеры/Мишели", photo: "images/VsVa.jpg", description: "Бой за здравый смысл 2", votes: 666 }
        ]
    },
    {
        id: 6,
        title: "Админ года",
        description: "Лучший модератор чата",
        icon: "fas fa-user-shield",
        candidates: [
            { id: 24, name: "David Shel", photo: "images/Monarch.jpg", description: "База", votes: 666 },
            { id: 25, name: "Инити", photo: "images/Inity.jpg", description: "Путин", votes: 666 },
            { id: 26, name: "Адольф Гитлер", photo: "images/Adolf.jpg", description: "Сурово и по делу", votes: 666 },
            { id: 27, name: "juj", photo: "images/Rus.jpg", description: "Палач", votes: 666 }
        ]
    },

    {
        id: 7,
        title: "Бан года",
        description: "Самое эпичное исключение из чата",
        icon: "fas fa-ban",
        candidates: [
            { id: 28, name: "Генри", photo: "images/Genr.png", description: "Дай отлизать)", votes: 666 },
            { id: 29, name: "Лин Фей", photo: "images/Lin.jpg", description: "Куколд века", votes: 666 },
            { id: 30, name: "Рома Жёлудь", photo: "images/Rom.jpg", description: "ЛГУНЬЯ!", votes: 666 },
            { id: 31, name: "Ян", photo: "images/Yan.jpg", description: "Бешенство", votes: 666 }
        ]
    },
    {
        id: 8,
        title: "Легенда года",
        description: "Человек-икона, эталон участника",
        icon: "fas fa-star",
        candidates: [
            { id: 32, name: "Frige Man", photo: "images/Fridge.jpg", description: "С нами с самого начала", votes: 666 },
            { id: 33, name: "Инити", photo: "images/Inity.jpg", description: "Его знают все", votes: 666 },
            { id: 34, name: "David Shel", photo: "images/Monarch.jpg", description: "Божество чата", votes: 666 },
            { id: 35, name: "Андрей", photo: "images/Andrey.jpg", description: "Знаменитый творец", votes: 666 }
        ]
    },
    {
        id: 9,
        title: "Мод года",
        description: "Лучший внешний вид в чате",
        icon: "fas fa-paint-brush",
        candidates: [
            { id: 36, name: "Angry Birds Remastered", photo: "images/Birds.jpg", description: "Долгожданный долгострой", votes: 666 },
            { id: 37, name: "Angry Piggies", photo: "images/Pigs.jpg", description: "Мод к 1 апреля", votes: 666 },
            { id: 38, name: "Angry Birds Space Remastered", photo: "images/Space.jpg", description: "Завершение эпохи модов", votes: 666 }
        ]
    },
    {
        id: 10,
        title: "Видео года",
        description: "Лучшее видео за год",
        icon: "fas fa-video",
        candidates: [
            { id: 39, name: "Glass Invasion Lore #1,2,3", photo: "images/Lore.png", description: "Лор чата от Андрея", votes: 666 },
            { id: 40, name: "Обзоры Леди Баг: Лондон, 6 сезон", photo: "images/Lb.png", description: "Обзоры от David Shel", votes: 666 },
            { id: 41, name: "Трейлеры к модам", photo: "images/Ab.png", description: "Прогрев гоев", votes: 666 },
            { id: 42, name: "Философский подкаст", photo: "images/Fil.png", description: "Легенды о великом", votes: 666 }
        ]
    },
    {
        id: 11,
        title: "Прорыв года",
        description: "Человек взлетевший за год",
        icon: "fas fa-user-graduate",
        candidates: [
            { id: 43, name: "Чел", photo: "images/Chel.jpg", description: "А миня?", votes: 666 },
            { id: 44, name: "Graz'zt", photo: "images/Grazzt.jpg", description: "Юный музыкант", votes: 666 },
            { id: 45, name: "Горохостер", photo: "images/Goroh.jpg", description: "Юный творец", votes: 666 },
            { id: 46, name: "Алексей", photo: "images/Cat.jpg", description: "Начал больше активить в этом году", votes: 666 }
        ]
    },
    {
        id: 12,
        title: "Пассив года",
        description: "Самый незаметный, но ценный участник",
        icon: "fas fa-user-secret",
        candidates: [
            { id: 47, name: "David", photo: "images/David.jpg", description: "Стал меньше писать", votes: 666 },
            { id: 48, name: "Окаянный", photo: "images/Kant.jpg", description: "Наблюдатель из админ состава", votes: 666 },
            { id: 49, name: "Nazar", photo: "images/Nazar.jpg", description: "Источник новостей по AB", votes: 666 },
            { id: 50, name: "Delete", photo: "images/Delete.jpg", description: "По блату", votes: 666 }
        ]
    },
    {
        id: 13,
        title: "Творец года",
        description: "За лучший контент и креатив",
        icon: "fas fa-paint-brush",
        candidates: [
            { id: 51, name: "Андрей", photo: "images/Andrey.jpg", description: "Множество артов и т.д.", votes: 666 },
            { id: 52, name: "Frige Man", photo: "images/Fridge.jpg", description: "Множество артов и т.д.", votes: 666 },
            { id: 53, name: "Горохостер", photo: "images/Goroh.jpg", description: "Множество артов и т.д.", votes: 666 },
            { id: 54, name: "Араб", photo: "images/Arab.jpg", description: "Художник столетия", votes: 666 }
        ]
    },
    {
        id: 14,
        title: "Мужчина года",
        description: "Самый выдающийся участник мужского пола",
        icon: "fas fa-chess-king",
        candidates: [
            { id: 55, name: "Павук", photo: "images/Frog.jpg", description: "42", votes: 666 },
            { id: 56, name: "juj", photo: "images/Rus.jpg", description: "42", votes: 666 },
            { id: 57, name: "Инити", photo: "images/Inity.jpg", description: "42", votes: 666 },
            { id: 58, name: "David Shel", photo: "images/Monarch.jpg", description: "42", votes: 666 },
            { id: 59, name: "Алексей", photo: "images/Cat.jpg", description: "42", votes: 666 },
            { id: 60, name: "Frige Man", photo: "images/Fridge.jpg", description: "42", votes: 666 },
            { id: 61, name: "Адольф Гитлер", photo: "images/Adolf.jpg", description: "42", votes: 666 },
            { id: 62, name: "Чел", photo: "images/Chel.jpg", description: "42", votes: 666 },
            { id: 63, name: "Андрей", photo: "images/Andrey.jpg", description: "42", votes: 666 },
            { id: 64, name: "Горохостер", photo: "images/Goroh.jpg", description: "42", votes: 666 },
            { id: 65, name: "David", photo: "images/David.jpg", description: "42", votes: 666 },
            { id: 66, name: "Тенгиз", photo: "images/Ten.jpg", description: "42", votes: 666 },
            { id: 67, name: "Окаянный", photo: "images/Kant.jpg", description: "42", votes: 666 },
            { id: 68, name: "Nazar", photo: "images/Nazar.jpg", description: "42", votes: 666 }
        ]
    },

    {
        id: 15,
        title: "Женщина года",
        description: "Самая яркая участница чата",
        icon: "fas fa-crown",
        candidates: [
            { id: 69, name: "Араб", photo: "images/Arab.jpg", description: "47", votes: 666 },
            { id: 70, name: "Лимон", photo: "images/Lemon.jpg", description: "47", votes: 666 },
            { id: 71, name: "Ян", photo: "images/Yan.jpg", description: "47", votes: 666 },
        ]
    }
];

// Переменные для состояния
let userVotes = JSON.parse(localStorage.getItem('chatAwardVotes')) || {};
let currentVoteData = null;

// DOM элементы
const nominationsContainer = document.getElementById('nominations-container');
const modal = document.getElementById('confirmation-modal');
const modalCandidateName = document.getElementById('candidate-name');
const modalNominationName = document.getElementById('nomination-name');
const confirmBtn = document.getElementById('confirm-vote');
const cancelBtn = document.getElementById('cancel-vote');
const closeModalBtn = document.querySelector('.close-modal');
const successToast = document.getElementById('success-toast');
const votedCountEl = document.getElementById('voted-count');
const progressFill = document.getElementById('progress-fill');
const progressPercent = document.getElementById('progress-percent');
const nominationsLeft = document.getElementById('nominations-left');

// Таймер обратного отсчета элементы
const daysElement = document.getElementById('days');
const hoursElement = document.getElementById('hours');
const minutesElement = document.getElementById('minutes');
const secondsElement = document.getElementById('seconds');
const countdownProgress = document.getElementById('countdown-progress');
const progressPercentText = document.getElementById('progress-percent-text');

// Дата премии: 31 декабря 2024, 19:00 по Москве
const awardDate = new Date('2024-12-31T19:00:00+03:00'); // Москва GMT+3

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    renderNominations();
    updateStats();
    setupEventListeners();
    updateCountdown();
    startCountdownTimer(); // Запускаем таймер обратного отсчета
    initUser();
});

// Рендеринг номинаций
function renderNominations() {
    nominationsContainer.innerHTML = '';
    
    nominations.forEach(nomination => {
        const isVoted = userVotes[nomination.id];
        const nominationCard = document.createElement('div');
        nominationCard.className = `nomination-card ${isVoted ? 'voted' : ''}`;
        
        const candidatesHTML = nomination.candidates.map(candidate => {
            const isSelected = isVoted?.candidateId === candidate.id;
            return `
            <div class="candidate ${isSelected ? 'selected' : ''}" 
                 data-candidate-id="${candidate.id}">
                <img src="${candidate.photo}" alt="${candidate.name}" class="candidate-photo" 
                     onerror="this.src='https://i.pravatar.cc/150?img=50'">
                <div class="candidate-info">
                    <h4>${candidate.name}</h4>
                    <p>${candidate.description}</p>
                </div>
                <div class="candidate-actions">
                    <span class="vote-count">${candidate.votes} голосов</span>
                    <button class="vote-btn ${isSelected ? 'voted' : ''}"
                            data-nomination-id="${nomination.id}"
                            data-candidate-id="${candidate.id}"
                            ${isVoted ? 'disabled' : ''}>
                        <i class="fas fa-vote-yea"></i>
                        ${isSelected ? 'Ваш выбор' : 'Голосовать'}
                    </button>
                </div>
            </div>
            `;
        }).join('');
        
        nominationCard.innerHTML = `
            <div class="nomination-header">
                <div class="nomination-icon">
                    <i class="${nomination.icon}"></i>
                </div>
                <div class="nomination-title">
                    <h3>${nomination.title}</h3>
                    <p>${nomination.description}</p>
                </div>
                ${isVoted ? 
                    `<div class="nomination-status">
                        <i class="fas fa-check-circle"></i>
                        <span>Вы проголосовали</span>
                    </div>` : ''
                }
            </div>
            <div class="candidates-list">
                ${candidatesHTML}
            </div>
        `;
        
        nominationsContainer.appendChild(nominationCard);
    });
    
    // Добавляем обработчики кнопок
    document.querySelectorAll('.vote-btn:not(:disabled)').forEach(btn => {
        btn.addEventListener('click', handleVoteClick);
    });
}

// Обработка клика на голосование
function handleVoteClick(event) {
    const nominationId = parseInt(event.target.dataset.nominationId);
    const candidateId = parseInt(event.target.dataset.candidateId);
    
    const nomination = nominations.find(n => n.id === nominationId);
    const candidate = nomination.candidates.find(c => c.id === candidateId);
    
    currentVoteData = { nominationId, candidateId, nomination, candidate };
    
    modalCandidateName.textContent = candidate.name;
    modalNominationName.textContent = nomination.title;
    
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

// Настройка обработчиков событий
function setupEventListeners() {
    confirmBtn.addEventListener('click', confirmVote);
    cancelBtn.addEventListener('click', closeModal);
    closeModalBtn.addEventListener('click', closeModal);
    
    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });
}

// Подтверждение голоса
function confirmVote() {
    if (!currentVoteData) return;
    
    const { nominationId, candidateId } = currentVoteData;
    
    userVotes[nominationId] = {
        candidateId,
        timestamp: new Date().toISOString()
    };
    
    localStorage.setItem('chatAwardVotes', JSON.stringify(userVotes));
    updateStats();
    renderNominations();
    showSuccessToast();
    closeModal();
    
    // Добавляем анимацию успешного голосования
    const votedCard = document.querySelector(`[data-nomination-id="${nominationId}"]`)?.closest('.nomination-card');
    if (votedCard) {
        votedCard.classList.add('voted');
        votedCard.style.animation = 'pulse 0.5s ease';
        setTimeout(() => {
            votedCard.style.animation = '';
        }, 500);
    }
}

// Закрытие модального окна
function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    currentVoteData = null;
}

// Показ уведомления об успехе
function showSuccessToast() {
    successToast.style.display = 'flex';
    
    setTimeout(() => {
        successToast.style.display = 'none';
    }, 3000);
}

// Обновление статистики
function updateStats() {
    const votedNominations = Object.keys(userVotes).length;
    const totalNominations = nominations.length;
    const percentage = Math.round((votedNominations / totalNominations) * 100);
    
    votedCountEl.textContent = votedNominations;
    progressFill.style.width = `${percentage}%`;
    progressPercent.textContent = percentage;
    nominationsLeft.textContent = totalNominations - votedNominations;
}

// Таймер обратного отсчета до премии
function startCountdownTimer() {
    function updateCountdownTimer() {
        const now = new Date();
        const timeDiff = awardDate - now;
        
        // Если время премии уже наступило
        if (timeDiff <= 0) {
            daysElement.textContent = '00';
            hoursElement.textContent = '00';
            minutesElement.textContent = '00';
            secondsElement.textContent = '00';
            countdownProgress.style.width = '100%';
            progressPercentText.textContent = '100%';
            return;
        }
        
        // Расчет дней, часов, минут, секунд
        const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);
        
        // Обновление элементов DOM
        daysElement.textContent = days.toString().padStart(2, '0');
        hoursElement.textContent = hours.toString().padStart(2, '0');
        minutesElement.textContent = minutes.toString().padStart(2, '0');
        secondsElement.textContent = seconds.toString().padStart(2, '0');
        
        // Расчет прогресса до премии (от даты начала голосования до премии)
        const votingStartDate = new Date('2024-11-01T00:00:00+03:00'); // Предполагаемая дата начала голосования
        const totalTime = awardDate - votingStartDate;
        const elapsedTime = now - votingStartDate;
        const progressPercentage = Math.min(100, Math.max(0, (elapsedTime / totalTime) * 100));
        
        countdownProgress.style.width = `${progressPercentage}%`;
        progressPercentText.textContent = `${Math.round(progressPercentage)}%`;
        
        // Добавляем эффект пульсации при смене секунд
        if (seconds % 2 === 0) {
            secondsElement.style.transform = 'scale(1.05)';
        } else {
            secondsElement.style.transform = 'scale(1)';
        }
    }
    
    // Обновляем сразу при загрузке
    updateCountdownTimer();
    
    // Обновляем каждую секунду
    setInterval(updateCountdownTimer, 1000);
}

// Обновление таймера в шапке
function updateCountdown() {
    const now = new Date();
    const timeDiff = awardDate - now;
    
    if (timeDiff <= 0) {
        document.getElementById('countdown').textContent = "Премия началась!";
    } else {
        const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        
        if (days > 0) {
            document.getElementById('countdown').textContent = `${days} дней ${hours} часов`;
        } else if (hours > 0) {
            document.getElementById('countdown').textContent = `${hours} часов`;
        } else {
            const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
            document.getElementById('countdown').textContent = `${minutes} минут`;
        }
    }
}

// Инициализация пользователя
function initUser() {
    let userId = localStorage.getItem('chatAwardUserId');
    if (!userId) {
        userId = 'user_' + Math.random().toString(36).substr(2, 9);
        localStorage.setItem('chatAwardUserId', userId);
    }
    return userId;
}

// Функция для сброса голосов (для тестирования)
function resetVotes() {
    if (confirm('Вы уверены, что хотите сбросить все голосы?')) {
        localStorage.removeItem('chatAwardVotes');
        userVotes = {};
        updateStats();
        renderNominations();
        alert('Голосы сброшены!');
    }
}

// Добавляем CSS для анимации пульса
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { box-shadow: 0 0 0 0 rgba(138, 43, 226, 0.7); }
        70% { box-shadow: 0 0 0 20px rgba(138, 43, 226, 0); }
        100% { box-shadow: 0 0 0 0 rgba(138, 43, 226, 0); }
    }
    
    #seconds {
        transition: transform 0.3s ease;
    }
`;
document.head.appendChild(style);

// Добавляем кнопку сброса в консоль для тестирования
console.log('Для сброса голосов введите: resetVotes()');
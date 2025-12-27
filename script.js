// Основной JavaScript код для сайта клана PvPch

document.addEventListener('DOMContentLoaded', function() {
    // Инициализация всех компонентов
    initNavigation();
    initDonateCards();
    initRuleCards();
    initMemberCards();
    initModerationCards();
    initModals();
    initCommandHover();
    animateElements();
    
    // Показать первую секцию
    showSection('description');
});

// Инициализация навигации
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Проверяем, не является ли ссылка внешней
            if (this.getAttribute('href') && this.getAttribute('href').startsWith('http')) {
                return; // Позволяем стандартное поведение для внешних ссылок
            }
            
            e.preventDefault();
            const sectionId = this.getAttribute('data-section');
            
            // Обновить активные элементы навигации
            navLinks.forEach(item => item.classList.remove('active'));
            this.classList.add('active');
            
            // Показать выбранную секцию
            showSection(sectionId);
        });
    });
}

// Показать секцию контента
function showSection(sectionId) {
    // Скрыть все секции
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Показать выбранную секцию
    const activeSection = document.getElementById(sectionId);
    if (activeSection) {
        activeSection.classList.add('active');
        
        // Прокрутить к началу секции
        activeSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Инициализация карточек донатов
function initDonateCards() {
    const donateCards = document.querySelectorAll('.donate-card, .staff-card');
    
    donateCards.forEach(card => {
        // Клик по кнопке "Команды"
        const button = card.querySelector('.open-commands');
        if (button) {
            button.addEventListener('click', function(e) {
                e.stopPropagation();
                const rank = this.getAttribute('data-rank');
                openCommandsModal(rank);
            });
        }
        
        // Наведение на карточку для показа дополнительной информации
        card.addEventListener('mouseenter', function() {
            const hoverInfo = this.querySelector('.rank-hover-info');
            if (hoverInfo) {
                hoverInfo.style.opacity = '1';
                hoverInfo.style.transform = 'translateX(0)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const hoverInfo = this.querySelector('.rank-hover-info');
            if (hoverInfo) {
                hoverInfo.style.opacity = '0';
                hoverInfo.style.transform = 'translateX(20px)';
            }
        });
    });
}

// Инициализация карточек правил
function initRuleCards() {
    const ruleCards = document.querySelectorAll('.rule-card');
    
    ruleCards.forEach(card => {
        // Клик по кнопке "Подробнее"
        const button = card.querySelector('.open-rule-modal');
        if (button) {
            button.addEventListener('click', function(e) {
                e.stopPropagation();
                const ruleNumber = card.getAttribute('data-rule');
                openRuleModal(ruleNumber);
            });
        }
        
        // Наведение на карточку правила
        card.addEventListener('mouseenter', function() {
            const hoverInfo = this.querySelector('.rule-hover-info');
            if (hoverInfo) {
                hoverInfo.style.opacity = '1';
                hoverInfo.style.transform = 'translateX(0)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const hoverInfo = this.querySelector('.rule-hover-info');
            if (hoverInfo) {
                hoverInfo.style.opacity = '0';
                hoverInfo.style.transform = 'translateX(20px)';
            }
        });
    });
}

// Инициализация карточек участников
function initMemberCards() {
    const memberCards = document.querySelectorAll('.member-card');
    
    memberCards.forEach(card => {
        // Клик по кнопке "Профиль"
        const button = card.querySelector('.open-member-modal');
        if (button) {
            button.addEventListener('click', function(e) {
                e.stopPropagation();
                const memberId = this.getAttribute('data-member');
                openMemberModal(memberId);
            });
        }
        
        // Наведение на карточку участника
        card.addEventListener('mouseenter', function() {
            const hoverInfo = this.querySelector('.member-hover-info');
            if (hoverInfo) {
                hoverInfo.style.opacity = '1';
                hoverInfo.style.transform = 'translateX(0)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const hoverInfo = this.querySelector('.member-hover-info');
            if (hoverInfo) {
                hoverInfo.style.opacity = '0';
                hoverInfo.style.transform = 'translateX(20px)';
            }
        });
    });
}

// Инициализация карточек модерации
function initModerationCards() {
    const moderCards = document.querySelectorAll('.moder-card');
    
    moderCards.forEach(card => {
        card.addEventListener('click', function() {
            const moderId = this.getAttribute('data-moder');
            showModerProfile(moderId);
        });
        
        // Эффект при наведении
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Показать профиль модератора
function showModerProfile(moderId) {
    alert('Профиль модератора пока не заполнен. Информация будет добавлена позже.');
}

// Инициализация модальных окон
function initModals() {
    // Закрытие модальных окон
    const closeButtons = document.querySelectorAll('.close-modal, .btn-close');
    closeButtons.forEach(button => {
        button.addEventListener('click', closeModal);
    });
    
    // Закрытие при клике вне модального окна
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal();
            }
        });
    });
    
    // Кнопка истории клана
    const historyBtn = document.querySelector('[data-modal="historyModal"]');
    if (historyBtn) {
        historyBtn.addEventListener('click', function() {
            openHistoryModal();
        });
    }
    
    // Закрытие по Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
}

// Открытие модального окна с командами
function openCommandsModal(rank) {
    const modal = document.getElementById('commandsModal');
    const rankName = document.getElementById('rankName');
    const commandsList = document.getElementById('commandsList');
    const rankData = getRankData(rank);
    
    // Установить название ранга
    rankName.textContent = rankData.name;
    
    // Заполнить список команд
    commandsList.innerHTML = '';
    rankData.commands.forEach(command => {
        const commandElement = document.createElement('div');
        commandElement.className = 'command-item';
        commandElement.setAttribute('data-command', command.id);
        
        commandElement.innerHTML = `
            <div class="command-name">/${command.name}</div>
            <div class="command-desc">${command.description}</div>
        `;
        
        commandElement.addEventListener('mouseenter', function() {
            showCommandInfo(command);
        });
        
        commandsList.appendChild(commandElement);
    });
    
    // Показать первую команду по умолчанию
    if (rankData.commands.length > 0) {
        showCommandInfo(rankData.commands[0]);
    }
    
    // Обновить кнопку "Приобрести" с правильной ссылкой
    const purchaseBtn = modal.querySelector('.btn-donate');
    if (purchaseBtn) {
        // Находим карточку с этим рангом для получения ссылки
        const card = document.querySelector(`.donate-card[data-rank="${rank}"]`);
        const purchaseLink = card ? card.getAttribute('data-link') : 'https://pvpchmine.easydonate.ru/';
        
        // Если кнопка уже ссылка, обновляем href
        if (purchaseBtn.tagName === 'A') {
            purchaseBtn.href = purchaseLink;
        }
    }
    
    // Показать модальное окно
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Показать информацию о команде
function showCommandInfo(command) {
    const infoDetails = document.getElementById('infoDetails');
    
    infoDetails.innerHTML = `
        <h4>/${command.name}</h4>
        <p>${command.fullDescription}</p>
        <p><strong>Использование:</strong> <code>/${command.usage}</code></p>
        <p><strong>Доступно с:</strong> ${command.access}</p>
        ${command.examples ? `<p><strong>Примеры:</strong></p><ul>${command.examples.map(example => `<li><code>${example}</code></li>`).join('')}</ul>` : ''}
        ${command.notes ? `<p><strong>Примечания:</strong> ${command.notes}</p>` : ''}
    `;
}

// Инициализация hover эффектов для команд
function initCommandHover() {
    // Уже реализовано в openCommandsModal через addEventListener
}

// Открытие модального окна с правилом
function openRuleModal(ruleNumber) {
    const modal = document.getElementById('ruleModal');
    const modalTitle = document.getElementById('ruleModalTitle');
    const modalContent = document.getElementById('ruleModalContent');
    const ruleData = getRuleData(ruleNumber);
    
    modalTitle.textContent = ruleData.title;
    modalContent.innerHTML = ruleData.content;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Открытие модального окна с историей
function openHistoryModal() {
    const modal = document.getElementById('historyModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Открытие модального окна с участником
function openMemberModal(memberId) {
    const modal = document.getElementById('memberModal');
    const modalTitle = document.getElementById('memberModalTitle');
    const modalContent = document.getElementById('memberModalContent');
    const memberData = getMemberData(memberId);
    
    modalTitle.textContent = memberData.name;
    modalContent.innerHTML = memberData.content;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Закрытие модального окна
function closeModal() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.style.display = 'none';
    });
    document.body.style.overflow = 'auto';
}

// Анимация элементов при скролле
function animateElements() {
    const animatedCards = document.querySelectorAll('.animated-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    animatedCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
    
    // Анимация главного заголовка
    const mainTitle = document.getElementById('mainTitle');
    if (mainTitle) {
        let hue = 0;
        setInterval(() => {
            hue = (hue + 1) % 360;
            mainTitle.style.background = `linear-gradient(to right, hsl(${hue}, 100%, 60%), hsl(${(hue + 60) % 360}, 100%, 60%), hsl(${(hue + 120) % 360}, 100%, 60%), hsl(${(hue + 180) % 360}, 100%, 60%), hsl(${(hue + 240) % 360}, 100%, 60%))`;
            mainTitle.style.webkitBackgroundClip = 'text';
            mainTitle.style.backgroundClip = 'text';
        }, 100);
    }
}

// Данные о рангах и командах
function getRankData(rankId) {
    const ranks = {
        player: {
            name: "Игрок",
            commands: [
                { id: "help", name: "help", description: "Помощь по командам", fullDescription: "Отображает список доступных команд или информацию о конкретной команде.", usage: "help [команда]", access: "ранга Игрок", examples: ["/help", "/help home"] },
                { id: "msg", name: "msg", description: "Личное сообщение", fullDescription: "Отправляет личное сообщение другому игроку.", usage: "msg <игрок> <сообщение>", access: "ранга Игрок", examples: ["/msg PlayerName привет!"] },
                { id: "list", name: "list", description: "Список игроков", fullDescription: "Показывает список игроков онлайн на сервере.", usage: "list", access: "ранга Игрок", examples: ["/list"] }
            ]
        },
        peasant: {
            name: "Крестьянин",
            commands: [
                { id: "home", name: "home", description: "Телепортация домой", fullDescription: "Телепортирует вас к установленной точке дома. Можно установить несколько домов.", usage: "home [название]", access: "ранга Крестьянин", examples: ["/home", "/home base", "/home set base"] },
                { id: "warp", name: "warp", description: "Телепортация к варпам", fullDescription: "Телепортирует к общедоступным варпам сервера.", usage: "warp <название>", access: "ранга Крестьянин", examples: ["/warp spawn", "/warp shop"] },
                { id: "tpa", name: "tpa", description: "Запрос телепортации", fullDescription: "Отправляет запрос на телепортацию к другому игроку.", usage: "tpa <игрок>", access: "ранга Крестьянин", examples: ["/tpa PlayerName"] },
                { id: "hat", name: "hat", description: "Надеть блок как шляпу", fullDescription: "Помещает блок, который вы держите в руке, на вашу голову как шляпу.", usage: "hat", access: "ранга Крестьянин", examples: ["/hat"] },
                { id: "feed", name: "feed", description: "Восстановить сытость", fullDescription: "Восстанавливает вашу шкалу сытости до максимума.", usage: "feed", access: "ранга Крестьянин", examples: ["/feed"] }
            ]
        },
        warrior: {
            name: "Воин",
            commands: [
                { id: "kit", name: "kit", description: "Получить набор", fullDescription: "Выдает набор предметов, доступный для вашего ранга. Доступно раз в сутки.", usage: "kit [название]", access: "ранга Воин", examples: ["/kit", "/kit warrior"] },
                { id: "repair", name: "repair", description: "Починить предмет", fullDescription: "Чинит предмет, который вы держите в руке.", usage: "repair", access: "ранга Воин", examples: ["/repair"] },
                { id: "workbench", name: "workbench", description: "Открыть верстак", fullDescription: "Открывает интерфейс верстака, где бы вы ни находились.", usage: "workbench", access: "ранга Воин", examples: ["/workbench"] },
                { id: "enderchest", name: "enderchest", description: "Открыть эндерсундук", fullDescription: "Открывает ваш личный эндерсундук из любого места.", usage: "enderchest", access: "ранга Воин", examples: ["/enderchest"] },
                { id: "craft", name: "craft", description: "Открыть стол крафта", fullDescription: "Открывает интерфейс стола крафта.", usage: "craft", access: "ранга Воин", examples: ["/craft"] }
            ]
        },
        wanderer: {
            name: "Странник",
            commands: [
                { id: "fly", name: "fly", description: "Режим полета", fullDescription: "Включает или выключает режим полета. Доступно только в разрешенных мирах.", usage: "fly", access: "ранга Странник", examples: ["/fly"] },
                { id: "speed", name: "speed", description: "Изменение скорости", fullDescription: "Изменяет вашу скорость ходьбы или полета.", usage: "speed <1-10>", access: "ранга Странник", examples: ["/speed 5", "/speed fly 3"] },
                { id: "jump", name: "jump", description: "Телепортация вперед", fullDescription: "Телепортирует вас в направлении взгляда на указанное расстояние.", usage: "jump [расстояние]", access: "ранга Странник", examples: ["/jump", "/jump 10"] },
                { id: "top", name: "top", description: "На верх", fullDescription: "Телепортирует на верхний блок в вашем текущем местоположении.", usage: "top", access: "ранга Странник", examples: ["/top"] }
            ]
        },
        explorer: {
            name: "Исследователь",
            commands: [
                { id: "nightvision", name: "nightvision", description: "Ночное зрение", fullDescription: "Включает или выключает эффект ночного зрения.", usage: "nightvision", access: "ранга Исследователь", examples: ["/nightvision"] },
                { id: "heal", name: "heal", description: "Лечение", fullDescription: "Восстанавливает все ваше здоровье.", usage: "heal", access: "ранга Исследователь", examples: ["/heal"] },
                { id: "ptime", name: "ptime", description: "Личное время", fullDescription: "Изменяет время суток только для вас.", usage: "ptime <время>", access: "ранга Исследователь", examples: ["/ptime day", "/ptime reset"] },
                { id: "pweather", name: "pweather", description: "Личная погода", fullDescription: "Изменяет погоду только для вас.", usage: "pweather <погода>", access: "ранга Исследователь", examples: ["/pweather sun", "/pweather storm"] }
            ]
        },
        baron: {
            name: "Барон",
            commands: [
                { id: "vanish", name: "vanish", description: "Режим невидимости", fullDescription: "Делает вас невидимым для других игроков.", usage: "vanish", access: "ранга Барон", examples: ["/vanish"] },
                { id: "god", name: "god", description: "Режим бога", fullDescription: "Включает неуязвимость к урону.", usage: "god", access: "ранга Барон", examples: ["/god"] },
                { id: "near", name: "near", description: "Ближайшие игроки", fullDescription: "Показывает игроков в радиусе 100 блоков от вас.", usage: "near", access: "ранга Барон", examples: ["/near"] },
                { id: "invsee", name: "invsee", description: "Просмотр инвентаря", fullDescription: "Позволяет просмотреть инвентарь другого игрока.", usage: "invsee <игрок>", access: "ранга Барон", examples: ["/invsee PlayerName"] }
            ]
        },
        prince: {
            name: "Князь",
            commands: [
                { id: "firework", name: "firework", description: "Создать фейерверк", fullDescription: "Создает фейерверк в вашем местоположении.", usage: "firework", access: "ранга Князь", examples: ["/firework"] },
                { id: "lightning", name: "lightning", description: "Молния", fullDescription: "Вызывает молнию в указанном месте или на игроке.", usage: "lightning [игрок]", access: "ранга Князь", examples: ["/lightning", "/lightning PlayerName"] },
                { id: "smite", name: "smite", description: "Наказать игрока", fullDescription: "Наносит урон игроку молнией.", usage: "smite <игрок>", access: "ранга Князь", examples: ["/smite PlayerName"] }
            ]
        },
        emperor: {
            name: "Император",
            commands: [
                { id: "vip", name: "vip", description: "Доступ к VIP зонам", fullDescription: "Телепортирует в специальные VIP зоны сервера.", usage: "vip", access: "ранга Император", examples: ["/vip"] },
                { id: "fixall", name: "fixall", description: "Починить все предметы", fullDescription: "Чинит все предметы в вашем инвентаре.", usage: "fixall", access: "ранга Император", examples: ["/fixall"] },
                { id: "ec", name: "ec", description: "Эндерсундук игрока", fullDescription: "Открывает эндерсундук другого игрока.", usage: "ec <игрок>", access: "ранга Император", examples: ["/ec PlayerName"] },
                { id: "search", name: "search", description: "Поиск предметов", fullDescription: "Ищет предметы в инвентарях других игроков.", usage: "search <игрок> <предмет>", access: "ранга Император", examples: ["/search PlayerName diamond"] }
            ]
        },
        karol: {
            name: "Кароль",
            commands: [
                { id: "karol1", name: "god", description: "Режим бога", fullDescription: "Включает неуязвимость к урону на определенное время.", usage: "god [время]", access: "ранга Кароль", examples: ["/god", "/god 60"] },
                { id: "karol2", name: "vanish", description: "Невидимость", fullDescription: "Делает вас невидимым для других игроков.", usage: "vanish", access: "ранга Кароль", examples: ["/vanish"] },
                { id: "karol3", name: "fly", description: "Полёт", fullDescription: "Включает режим полета в любых мирах.", usage: "fly", access: "ранга Кароль", examples: ["/fly"] },
                { id: "karol4", name: "speed", description: "Скорость", fullDescription: "Устанавливает вашу скорость передвижения.", usage: "speed <1-10>", access: "ранга Кароль", examples: ["/speed 10", "/speed fly 5"] },
                { id: "karol5", name: "heal", description: "Лечение", fullDescription: "Восстанавливает здоровье и сытость.", usage: "heal [игрок]", access: "ранга Кароль", examples: ["/heal", "/heal PlayerName"] }
            ]
        },
        overlord: {
            name: "Повелитель",
            commands: [
                { id: "overlord1", name: "allcommands", description: "Все команды", fullDescription: "Открывает доступ ко всем командам сервера.", usage: "allcommands", access: "ранга Повелитель", examples: ["/allcommands"] },
                { id: "overlord2", name: "tphere", description: "Телепортировать к себе", fullDescription: "Телепортирует игрока к вам.", usage: "tphere <игрок>", access: "ранга Повелитель", examples: ["/tphere PlayerName"] },
                { id: "overlord3", name: "inventorysee", description: "Просмотр инвентаря", fullDescription: "Позволяет просмотреть инвентарь другого игрока.", usage: "inventorysee <игрок>", access: "ранга Повелитель", examples: ["/inventorysee PlayerName"] },
                { id: "overlord4", name: "enderchestsee", description: "Просмотр эндерсундука", fullDescription: "Позволяет просмотреть эндерсундук другого игрока.", usage: "enderchestsee <игрок>", access: "ранга Повелитель", examples: ["/enderchestsee PlayerName"] },
                { id: "overlord5", name: "repairall", description: "Починить всё", fullDescription: "Чинит все предметы в вашем инвентаре.", usage: "repairall", access: "ранга Повелитель", examples: ["/repairall"] }
            ]
        }
    };
    
    return ranks[rankId] || ranks.player;
}

// Данные о правилах
function getRuleData(ruleNumber) {
    const rules = {
        "1": {
            title: "Общие положения",
            content: `
                <div class="rule-detail">
                    <h3>Полное описание правила</h3>
                    <p>Игрок, заходя на сервер, автоматически соглашается со всеми правилами.</p>
                    
                    <h4>Конкретные требования:</h4>
                    <ul>
                        <li>1.1: Игрок, заходя на сервер, автоматически соглашается со всеми правилами.</li>
                        <li>1.2: Незнание правил не освобождает от ответственности.</li>
                        <li>1.3: Администрация имеет полное право на применение мер наказания без предупреждения.</li>
                        <li>1.4: Решение администрации является окончательным и не подлежит обжалованию.</li>
                        <li>1.5: Администрация не обязана объяснять причины наказания.</li>
                        <li>1.6: Игрок несёт полную ответственность за безопасность своего аккаунта.</li>
                        <li>1.7: Запрещено выдавать себя за администратора или представителя проекта.</li>
                    </ul>
                    
                    <h4>Наказания за нарушение:</h4>
                    <ul>
                        <li>Нарушение 1.7: Бан на 30 дней</li>
                        <li>Другие нарушения: По усмотрению администрации</li>
                    </ul>
                </div>
            `
        },
        "2": {
            title: "Игровой процесс",
            content: `
                <div class="rule-detail">
                    <h3>Требования к игровому процессу</h3>
                    <p>Разрешено использовать все игровые механики, если они не нарушают стабильность сервера.</p>
                    
                    <h4>Конкретные требования:</h4>
                    <ul>
                        <li>2.1: Разрешено использовать все игровые механики, если они не нарушают стабильность сервера.</li>
                        <li>2.3: Разрешено создание кланов, союзов.</li>
                        <li>2.4: Администрация не вмешивается в игровые конфликты, если не нарушены основные правила.</li>
                        <li>2.5: Запрещено умышленно перегружать сервер (лаг-машины, чрезмерные редстоун-схемы и т.п.).</li>
                        <li>2.6: Запрещено использовать дыры или недоработки плагинов для получения преимущества.</li>
                    </ul>
                    
                    <h4>Наказания за нарушение:</h4>
                    <ul>
                        <li>2.5: Предупреждение → Бан на 7 дней</li>
                        <li>2.6: Бан на 3 дня до 14 дней</li>
                    </ul>
                </div>
            `
        },
        "3": {
            title: "Клиенты и модификации",
            content: `
                <div class="rule-detail">
                    <h3>Клиенты и модификации</h3>
                    <p>Запрещены любые модификации, дающие преимущество (читы, x-ray, макросы и т.п.).</p>
                    
                    <h4>Конкретные требования:</h4>
                    <ul>
                        <li>3.1: Запрещены любые модификации, дающие преимущество (читы, x-ray, макросы, автокликеры, ESP и т.п.).</li>
                        <li>3.2: Запрещено использование сторонних клиентов (LiquidBounce, Sigma, Aristois и др.).</li>
                        <li>3.3: Разрешены только визуальные моды, не влияющие на баланс (оптимизация, шейдеры, миникарта без игроков).</li>
                        <li>3.4: Попытка скрыть использование запрещённых модов или подменить файлы клиента.</li>
                    </ul>
                    
                    <h4>Наказания за нарушение:</h4>
                    <ul>
                        <li>3.1: Бан от 1 часа до 7 дней</li>
                        <li>3.2: Бан на 20 дней</li>
                        <li>3.4: Бан на 30 дней</li>
                    </ul>
                </div>
            `
        },
        "4": {
            title: "Баги и эксплойты",
            content: `
                <div class="rule-detail">
                    <h3>Баги и эксплойты</h3>
                    <p>Запрещено использование дюпов, эксплойтов, багов инвентаря и гличей блоков.</p>
                    
                    <h4>Конкретные требования:</h4>
                    <ul>
                        <li>4.1: Запрещено использование дюпов, эксплойтов, багов инвентаря и гличей блоков.</li>
                        <li>4.2: Запрещено создание лаг-машин, автогенераторов, устройств для перегрузки сервера.</li>
                        <li>4.3: Обнаружив баг — игрок обязан сообщить администрации.</li>
                    </ul>
                    
                    <h4>Наказания и награды:</h4>
                    <ul>
                        <li>4.1: Бан на 30 дней + удаление ресурсов</li>
                        <li>4.2: Бан на 14 дней</li>
                        <li>4.3: Награда: бонус от администрации</li>
                    </ul>
                </div>
            `
        }
    };
    
    return rules[ruleNumber] || rules["1"];
}

// Данные об участниках
function getMemberData(memberId) {
    const members = {
        "maksspro": {
            name: "MAKSSPRO - Лидер клана",
            content: `
                <div class="member-detail">
                    <div class="member-header">
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Maksspro&backgroundColor=ff00ff" alt="MAKSSPRO" style="width: 120px; height: 120px; border-radius: 50%; border: 3px solid #32CD32;">
                        <div>
                            <h3 style="color: #32CD32; margin-bottom: 5px;">MAKSSPRO</h3>
                            <p style="color: #ffd700; font-size: 1.2rem;">Глава клана, Основатель</p>
                            <p style="color: #b0b0c0;">В клане с: 2014</p>
                            <div class="member-tags">
                                <span class="member-tag" style="background: rgba(50, 205, 50, 0.2); color: #32CD32;">Основатель</span>
                                <span class="member-tag" style="background: rgba(255, 215, 0, 0.2); color: #ffd700;">Стратег</span>
                                <span class="member-tag" style="background: rgba(138, 43, 226, 0.2); color: #8a2be2;">Лидер</span>
                            </div>
                        </div>
                    </div>
                    
                    <div style="margin-top: 30px;">
                        <h4>Биография</h4>
                        <p>Основатель и идейный вдохновитель клана PvPch. Создал клан в 2014 году на сервере PlayMine и привел его в топ-5 среди всех кланов. Под его руководством клан пережил несколько переходов на новые сервера и сохранил свою идентичность.</p>
                        
                        <h4>Достижения</h4>
                        <ul>
                            <li>Основал клан PvPch в 2014 году</li>
                            <li>Привел клан в топ-5 сервера PlayMine в 2015-2016 годах</li>
                            <li>Организовал более 50 успешных клановых войн</li>
                            <li>Разработал систему рангов и внутреннюю экономику клана</li>
                            <li>Заключил 10+ союзных договоров с другими кланами</li>
                        </ul>
                        
                        <h4>Статистика</h4>
                        <div class="member-stats-grid">
                            <div class="stat-item">
                                <div class="stat-value">10.5</div>
                                <div class="stat-label">лет в клане</div>
                            </div>
                            <div class="stat-item">
                                <div class="stat-value">50+</div>
                                <div class="stat-label">побед в войнах</div>
                            </div>
                            <div class="stat-item">
                                <div class="stat-value">300+</div>
                                <div class="stat-label">участников</div>
                            </div>
                            <div class="stat-item">
                                <div class="stat-value">Топ-5</div>
                                <div class="stat-label">лучшая позиция</div>
                            </div>
                        </div>
                        
                        <h4>Контакты</h4>
                        <div class="contact-info">
                            <p><i class="fab fa-discord"></i> Discord: В разработке</p>
                            <p><i class="fab fa-telegram"></i> Telegram: @MAKSSPRO2001</p>
                            <p><i class="fab fa-vk"></i> Вконтакте: В разработке</p>
                        </div>
                    </div>
                </div>
            `
        },
        "karakurt": {
            name: "KARAKURT_ - Главный помощник",
            content: `
                <div class="member-detail">
                    <div class="member-header">
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Karakurt&backgroundColor=ffd700" alt="KARAKURT_" style="width: 120px; height: 120px; border-radius: 50%; border: 3px solid #FF8C00;">
                        <div>
                            <h3 style="color: #FF8C00; margin-bottom: 5px;">KARAKURT_</h3>
                            <p style="color: #ffd700; font-size: 1.2rem;">Главный помощник</p>
                            <p style="color: #b0b0c0;">В клане с: 2022</p>
                            <div class="member-tags">
                                <span class="member-tag" style="background: rgba(255, 140, 0, 0.2); color: #FF8C00;">Дипломат</span>
                                <span class="member-tag" style="background: rgba(30, 144, 255, 0.2); color: #1E90FF;">Переговорщик</span>
                                <span class="member-tag" style="background: rgba(255, 215, 0, 0.2); color: #ffd700;">Помощник</span>
                            </div>
                        </div>
                    </div>
                    
                    <div style="margin-top: 30px;">
                        <h4>Роль в клане</h4>
                        <p>Правая рука главы клана, отвечает за внешние связи и переговоры с другими кланами. Основной дипломат и представитель клана на межклановых встречах.</p>
                        
                        <h4>Достижения</h4>
                        <ul>
                            <li>Заключил 20+ мирных договоров с вражескими кланами</li>
                            <li>Разрешил 15+ межклановых конфликтов без применения силы</li>
                            <li>Представитель клана на всех серверных мероприятиях</li>
                            <li>Организовал 5 успешных альянсов</li>
                            <li>Перевел клановые правила на 3 языка</li>
                        </ul>
                        
                        <h4>Навыки</h4>
                        <div class="skills-list">
                            <span class="skill">Дипломатия</span>
                            <span class="skill">Переговоры</span>
                            <span class="skill">Английский язык</span>
                            <span class="skill">Конфликтология</span>
                            <span class="skill">Публичные выступления</span>
                        </div>
                        
                        <h4>Контакты</h4>
                        <div class="contact-info">
                            <p><i class="fab fa-discord"></i> Discord: В разработке</p>
                            <p><i class="fab fa-telegram"></i> Telegram: @QBuilderllQ</p>
                        </div>
                    </div>
                </div>
            `
        },
        "qwertzxq": {
            name: "qWertzxq - Заместитель лидера",
            content: `
                <div class="member-detail">
                    <div class="member-header">
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Qwertzxq&backgroundColor=1e90ff" alt="qWertzxq" style="width: 120px; height: 120px; border-radius: 50%; border: 3px solid #4169E1;">
                        <div>
                            <h3 style="color: #4169E1; margin-bottom: 5px;">qWertzxq</h3>
                            <p style="color: #ffd700; font-size: 1.2rem;">Заместитель лидера</p>
                            <p style="color: #b0b0c0;">В клане с: 2020</p>
                            <div class="member-tags">
                                <span class="member-tag" style="background: rgba(65, 105, 225, 0.2); color: #4169E1;">Организатор</span>
                                <span class="member-tag" style="background: rgba(50, 205, 50, 0.2); color: #32CD32;">Наставник</span>
                                <span class="member-tag" style="background: rgba(255, 140, 0, 0.2); color: #FF8C00;">Координатор</span>
                            </div>
                        </div>
                    </div>
                    
                    <div style="margin-top: 30px;">
                        <h4>Обязанности</h4>
                        <p>Делает работу, если лидер будет занят. Отвечает за внутренние дела клана, координацию активностей и набор новых участников.</p>
                        
                        <h4>Основные задачи</h4>
                        <ul>
                            <li>Координация ежедневных активностей клана</li>
                            <li>Набор и обучение новых участников</li>
                            <li>Решение внутренних вопросов и конфликтов</li>
                            <li>Организация тренировок и ивентов</li>
                            <li>Ведение клановой статистики</li>
                        </ul>
                        
                        <h4>Статистика</h4>
                        <div class="member-stats-grid">
                            <div class="stat-item">
                                <div class="stat-value">100+</div>
                                <div class="stat-label">обученных новичков</div>
                            </div>
                            <div class="stat-item">
                                <div class="stat-value">30+</div>
                                <div class="stat-label">организованных ивентов</div>
                            </div>
                            <div class="stat-item">
                                <div class="stat-value">8</div>
                                <div class="stat-label">лет в клане</div>
                            </div>
                        </div>
                        
                        <h4>Контакты</h4>
                        <div class="contact-info">
                            <p><i class="fab fa-discord"></i> Telegram: @kyb_player</p>
                            <p>Для вопросов по вступлению в клан</p>
                        </div>
                    </div>
                </div>
            `
        },
        "moriarty": {
            name: "MORIARTY - Технический специалист",
            content: `
                <div class="member-detail">
                    <div class="member-header">
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Moriarty&backgroundColor=9370db" alt="MORIARTY" style="width: 120px; height: 120px; border-radius: 50%; border: 3px solid #DC143C;">
                        <div>
                            <h3 style="color: #DC143C; margin-bottom: 5px;">MORIARTY</h3>
                            <p style="color: #ffd700; font-size: 1.2rem;">Технический специалист</p>
                            <p style="color: #b0b0c0;">В клане с: 2021</p>
                            <div class="member-tags">
                                <span class="member-tag" style="background: rgba(220, 20, 60, 0.2); color: #DC143C;">Техник</span>
                                <span class="member-tag" style="background: rgba(138, 43, 226, 0.2); color: #8a2be2;">Разработчик</span>
                                <span class="member-tag" style="background: rgba(30, 144, 255, 0.2); color: #1E90FF;">Поддержка</span>
                            </div>
                        </div>
                    </div>
                    
                    <div style="margin-top: 30px;">
                        <h4>Специализация</h4>
                        <p>Человек, который помогает по плагинам сервера и техническим вопросам. Отвечает за работоспособность клановых систем и техническую поддержку участников.</p>
                        
                        <h4>Навыки</h4>
                        <ul>
                            <li>Настройка и кастомизация плагинов Minecraft</li>
                            <li>Техническая поддержка участников клана</li>
                            <li>Разработка кастомных функций для сервера</li>
                            <li>Оптимизация производительности</li>
                            <li>Решение технических проблем</li>
                        </ul>
                        
                        <h4>Реализованные проекты</h4>
                        <ul>
                            <li>Система клановой экономики</li>
                            <li>Кастомные PvP арены</li>
                            <li>Автоматическая система репортов</li>
                            <li>Бот для Discord с интеграцией с сервером</li>
                            <li>Система достижений клана</li>
                        </ul>
                        
                        <h4>Контакты</h4>
                        <div class="contact-info">
                            <p><i class="fab fa-discord"></i> В разработке</p>
                            <p>Только по техническим вопросам</p>
                        </div>
                    </div>
                </div>
            `
        },
        "myx": {
            name: "MyX - Главный строитель",
            content: `
                <div class="member-detail">
                    <div class="member-header">
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=MyX&backgroundColor=32cd32" alt="MyX" style="width: 120px; height: 120px; border-radius: 50%; border: 3px solid #FFD700;">
                        <div>
                            <h3 style="color: #FFD700; margin-bottom: 5px;">MyX</h3>
                            <p style="color: #ffd700; font-size: 1.2rem;">Главный строитель</p>
                            <p style="color: #b0b0c0;">В клане с: 2022</p>
                            <div class="member-tags">
                                <span class="member-tag" style="background: rgba(255, 215, 0, 0.2); color: #FFD700;">Архитектор</span>
                                <span class="member-tag" style="background: rgba(50, 205, 50, 0.2); color: #32CD32;">Строитель</span>
                                <span class="member-tag" style="background: rgba(138, 43, 226, 0.2); color: #8a2be2;">Дизайнер</span>
                            </div>
                        </div>
                    </div>
                    
                    <div style="margin-top: 30px;">
                        <h4>Специализация</h4>
                        <p>Отвечает за строительство клановых сооружений, баз и оборонительных структур. Создает уникальные архитектурные проекты для нужд клана.</p>
                        
                        <h4>Построенные объекты</h4>
                        <ul>
                            <li>Главная клановая база "Цитадель PvPch"</li>
                            <li>5 оборонительных форпостов на границах территорий</li>
                            <li>Автоматические фермы ресурсов</li>
                            <li>Торговый комплекс для взаимодействия с другими кланами</li>
                            <li>Тренировочные арены для новичков</li>
                            <li>Система подземных тоннелей и убежищ</li>
                        </ul>
                        
                        <h4>Стиль строительства</h4>
                        <p>Сочетает функциональность с эстетикой. Специализируется на оборонительных сооружениях в средневековом и футуристическом стилях.</p>
                        
                        <h4>Контакты</h4>
                        <div class="contact-info">
                            <p><i class="fab fa-discord"></i> В разработке</p>
                            <p>Для заказов на строительство</p>
                        </div>
                    </div>
                </div>
            `
        },
        "kirilleazy": {
            name: "kirilleazy - Активный участник",
            content: `
                <div class="member-detail">
                    <div class="member-header">
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Kirilleazy&backgroundColor=ff8c00" alt="kirilleazy" style="width: 120px; height: 120px; border-radius: 50%; border: 3px solid #FF4500;">
                        <div>
                            <h3 style="color: #FF4500; margin-bottom: 5px;">kirilleazy</h3>
                            <p style="color: #ffd700; font-size: 1.2rem;">Активный участник</p>
                            <p style="color: #b0b0c0;">В клане с: 2022</p>
                            <div class="member-tags">
                                <span class="member-tag" style="background: rgba(255, 69, 0, 0.2); color: #FF4500;">Помощник</span>
                                <span class="member-tag" style="background: rgba(255, 140, 0, 0.2); color: #FF8C00;">Добытчик</span>
                                <span class="member-tag" style="background: rgba(255, 215, 0, 0.2); color: #ffd700;">Активист</span>
                            </div>
                        </div>
                    </div>
                    
                    <div style="margin-top: 30px;">
                        <h4>Роль в клане</h4>
                        <p>Помогает в различных вопросах клана. Универсальный помощник и активный участник мероприятий. Основной добытчик ресурсов и помощник новичков.</p>
                        
                        <h4>Основные занятия</h4>
                        <ul>
                            <li>Помощь новичкам в освоении механик игры</li>
                            <li>Организация и участие в ивентах</li>
                            <li>Сбор и распределение ресурсов для нужд клана</li>
                            <li>Участие во всех клановых войнах</li>
                            <li>Поддержание активности в клановом чате</li>
                        </ul>
                        
                        <h4>Статистика ресурсов</h4>
                        <div class="member-stats-grid">
                            <div class="stat-item">
                                <div class="stat-value">10k+</div>
                                <div class="stat-label">алмазов добыто</div>
                            </div>
                            <div class="stat-item">
                                <div class="stat-value">50+</div>
                                <div class="stat-label">обученных новичков</div>
                            </div>
                            <div class="stat-item">
                                <div class="stat-value">100%</div>
                                <div class="stat-label">посещаемость войн</div>
                            </div>
                        </div>
                        
                        <h4>Контакты</h4>
                        <div class="contact-info">
                            <p><i class="fab fa-discord"></i> В разработке</p>
                            <p>Для помощи новичкам и вопросов по ресурсам</p>
                        </div>
                    </div>
                </div>
            `
        }
    };
    
    return members[memberId] || members["maksspro"];
}

// Добавление стилей для модальных окон профилей
document.addEventListener('DOMContentLoaded', function() {
    const style = document.createElement('style');
    style.textContent = `
        .member-detail {
            padding: 20px;
        }
        
        .member-header {
            display: flex;
            gap: 25px;
            align-items: center;
            margin-bottom: 30px;
            padding-bottom: 20px;
            border-bottom: 2px solid rgba(138, 43, 226, 0.3);
        }
        
        .member-tags {
            display: flex;
            gap: 10px;
            margin-top: 10px;
            flex-wrap: wrap;
        }
        
        .member-tag {
            padding: 5px 12px;
            border-radius: 20px;
            font-size: 0.9rem;
            font-weight: 600;
        }
        
        .member-stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
            gap: 15px;
            margin: 20px 0;
        }
        
        .stat-item {
            text-align: center;
            padding: 15px;
            background: rgba(30, 30, 60, 0.5);
            border-radius: 10px;
            border: 1px solid rgba(138, 43, 226, 0.2);
        }
        
        .stat-value {
            font-size: 2rem;
            font-weight: 700;
            color: var(--primary-yellow);
            font-family: 'Orbitron', sans-serif;
            margin-bottom: 5px;
        }
        
        .stat-label {
            font-size: 0.9rem;
            color: var(--text-gray);
        }
        
        .skills-list {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            margin: 15px 0;
        }
        
        .skill {
            padding: 8px 15px;
            background: rgba(30, 144, 255, 0.1);
            color: var(--primary-blue);
            border-radius: 5px;
            font-size: 0.9rem;
            border: 1px solid rgba(30, 144, 255, 0.2);
        }
        
        .contact-info {
            background: rgba(20, 20, 40, 0.5);
            padding: 20px;
            border-radius: 10px;
            margin-top: 20px;
            border: 1px solid rgba(138, 43, 226, 0.2);
        }
        
        .contact-info p {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 10px;
            color: var(--text-light);
        }
        
        .contact-info i {
            color: var(--primary-purple);
            width: 20px;
        }
        
        @media (max-width: 768px) {
            .member-header {
                flex-direction: column;
                text-align: center;
            }
            
            .member-tags {
                justify-content: center;
            }
        }
    `;
    document.head.appendChild(style);
});

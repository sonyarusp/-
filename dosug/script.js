const activities = [
    // =========================
    // 1–20 — БАЗОВЫЕ, БЮДЖЕТНЫЕ
    // =========================
    {
        id: 1,
        name: "Посмотреть уютный фильм",
        cost: 0,
        fatigue: [1,2],
        weather: ["домашняя атмосфера", "сильные осадки", "очень холодно"],
        tags: ["пассивный отдых", "домашнее"],
        description: "Включи любимый фильм, укройся пледом и отдохни.",
        searchQuery: "уютный фильм"
    },
    {
        id: 2,
        name: "Прогулка в парке",
        cost: 0,
        fatigue: [2,3,4,5],
        weather: ["солнечно", "пасмурно", "лёгкие осадки"],
        tags: ["активный отдых", "уединение"],
        description: "Просто ходьба на свежем воздухе.",
        searchQuery: "парк рядом"
    },
    {
        id: 3,
        name: "Чтение книги",
        cost: 0,
        fatigue: [1,2,3],
        weather: ["домашняя атмосфера"],
        tags: ["пассивный отдых", "искусство", "домашнее"],
        description: "Находчивый и спокойный способ расслабиться.",
        searchQuery: "книга рекомендации"
    },
    {
        id: 4,
        name: "Медитация 10 минут",
        cost: 0,
        fatigue: [1,2],
        weather: ["домашняя атмосфера"],
        tags: ["уединение", "самостоятельно"],
        description: "Короткая практика для восстановления энергии.",
        searchQuery: "короткая медитация"
    },
    {
        id: 5,
        name: "Тёплая ванна",
        cost: 0,
        fatigue: [1,2],
        weather: ["домашняя атмосфера", "очень холодно"],
        tags: ["пассивный отдых", "домашнее"],
        description: "Расслабиться и снять напряжение.",
        searchQuery: "как сделать расслабляющую ванну"
    },
    {
        id: 6,
        name: "Нарисовать что-нибудь",
        cost: 0,
        fatigue: [2,3,4],
        weather: ["домашняя атмосмосфера"],
        tags: ["творчество", "искусство"],
        description: "Даже простые зарисовки поднимают настроение.",
        searchQuery: "идеи простых рисунков"
    },
    {
        id: 7,
        name: "Записать мысли в блокнот",
        cost: 0,
        fatigue: [1,2,3],
        weather: ["домашняя атмосфера"],
        tags: ["уединение", "самостоятельно"],
        description: "Помогает очистить голову.",
        searchQuery: "journaling prompts"
    },
    {
        id: 8,
        name: "Сделать растяжку",
        cost: 0,
        fatigue: [2,3,4,5],
        weather: ["домашняя атмосфера"],
        tags: ["активный отдых"],
        description: "Мягкая тренировка для тела.",
        searchQuery: "упражнения растяжка"
    },
    {
        id: 9,
        name: "Слушать музыку",
        cost: 0,
        fatigue: [1,2,3,4,5],
        weather: ["домашняя атмосфера"],
        tags: ["домашнее", "пассивный отдых"],
        description: "Сделай подборку под настроение.",
        searchQuery: "атмосферная музыка"
    },
    {
        id: 10,
        name: "Смотреть лекцию",
        cost: 0,
        fatigue: [2,3,4],
        weather: ["домашняя атмосфера"],
        tags: ["наука", "домашнее"],
        description: "Можно узнать что-то новое.",
        searchQuery: "популярные научные лекции"
    },

    // =========================
    // 11–20 — ДЛЯ ДОМА
    // =========================
    {
        id: 11,
        name: "Приготовить новое блюдо",
        cost: 200,
        fatigue: [3,4,5],
        weather: ["домашняя атмосфера", "пасмурно"],
        tags: ["творчество", "домашнее"],
        description: "Попробуй что-то простое и вкусное.",
        searchQuery: "простой рецепт"
    },
    {
        id: 12,
        name: "Устроить мини-фото-сессию дома",
        cost: 0,
        fatigue: [3,4],
        weather: ["домашняя атмосфера"],
        tags: ["творчество"],
        description: "Фото на телефон — тоже искусство!",
        searchQuery: "идеи домашней фотосессии"
    },
    {
        id: 13,
        name: "Разбор гардероба",
        cost: 0,
        fatigue: [3,4],
        weather: ["домашняя атмосфера"],
        tags: ["самостоятельно"],
        description: "Наводим порядок и освобождаем пространство.",
        searchQuery: "как разобрать гардероб"
    },
    {
        id: 14,
        name: "Пройти онлайн-тесты",
        cost: 0,
        fatigue: [2,3],
        weather: ["домашняя атмосфера"],
        tags: ["пассивный отдых"],
        description: "Весело и познавательно.",
        searchQuery: "интересные онлайн тесты"
    },
    {
        id: 15,
        name: "Начать учить новый язык",
        cost: 0,
        fatigue: [3,4,5],
        weather: ["домашняя атмосфера"],
        tags: ["наука"],
        description: "Можно начать с Duolingo или видео.",
        searchQuery: "как начать учить язык"
    },
    {
        id: 16,
        name: "Игры на телефоне/ПК",
        cost: 0,
        fatigue: [1,2,3,4,5],
        weather: ["домашняя атмосфера"],
        tags: ["пассивный отдых", "домашнее"],
        description: "Лёгкое развлечение.",
        searchQuery: "интересные игры"
    },
    {
        id: 17,
        name: "Сортировка фото в телефоне",
        cost: 0,
        fatigue: [1,2,3],
        weather: ["домашняя атмосфера"],
        tags: ["самостоятельно"],
        description: "Уютный и спокойный процесс.",
        searchQuery: "как хранить фото"
    },
    {
        id: 18,
        name: "Выучить танец по видео",
        cost: 0,
        fatigue: [3,4,5],
        weather: ["домашняя атмосфера"],
        tags: ["активный отдых", "творчество"],
        description: "Весело и энергично.",
        searchQuery: "tutorial dance"
    },
    {
        id: 19,
        name: "Собрать пазл",
        cost: 0,
        fatigue: [1,2],
        weather: ["домашняя атмосфера"],
        tags: ["домашнее", "самостоятельно"],
        description: "Медитативное занятие.",
        searchQuery: "онлайн пазл"
    },
    {
        id: 20,
        name: "Смотреть стендап",
        cost: 0,
        fatigue: [1,2,3,4,5],
        weather: ["домашняя атмосфера"],
        tags: ["пассивный отдых"],
        description: "Поднять настроение.",
        searchQuery: "стендап смотреть"
    },

    // =========================
    // 21–40 — УЛИЦА, КОМПАНИЯ, ПАРЫ
    // =========================
    {
        id: 21,
        name: "Мини-гольф",
        cost: 1200,
        fatigue: [3,4,5],
        weather: ["солнечно", "пасмурно"],
        tags: ["активный отдых", "сходить вдвоем"],
        description: "Весёлая прогулка с азартом.",
        searchQuery: "мини гольф"
    },
    {
        id: 22,
        name: "Катание на коньках",
        cost: 500,
        fatigue: [3,4,5],
        weather: ["очень холодно", "лёгкие осадки"],
        tags: ["активный отдых", "для компании"],
        description: "Настоящее зимнее удовольствие.",
        searchQuery: "каток"
    },
    {
        id: 23,
        name: "Кофейня",
        cost: 500,
        fatigue: [1,2,3,4],
        weather: ["солнечно", "пасмурно", "домашняя атмосфера"],
        tags: ["свидания", "общение"],
        description: "Тёплый напиток и приятное общение.",
        searchQuery: "кофейня рядом"
    },
    {
        id: 24,
        name: "Квест-комната",
        cost: 1500,
        fatigue: [4,5],
        weather: ["солнечно", "пасмурно"],
        tags: ["для компании", "сходить вдвоем"],
        description: "Совместные приключения.",
        searchQuery: "квест комната"
    },
    {
        id: 25,
        name: "Боуллинг",
        cost: 1200,
        fatigue: [3,4,5],
        weather: ["солнечно", "пасмурно"],
        tags: ["для компании", "активный отдых"],
        description: "Классический вид отдыха.",
        searchQuery: "боуллинг"
    },
    {
        id: 26,
        name: "Кинотеатр",
        cost: 600,
        fatigue: [1,2,3,4,5],
        weather: ["солнечно", "пасмурно", "лёгкие осадки"],
        tags: ["кино", "сходить вдвоем"],
        description: "Время для хорошего фильма.",
        searchQuery: "кинотеатр"
    },
    {
        id: 27,
        name: "Настольные игры",
        cost: 200,
        fatigue: [2,3,4],
        weather: ["домашняя атмосфера", "пасмурно"],
        tags: ["для компании", "домашнее"],
        description: "Веселье вдвоем или компанией.",
        searchQuery: "настольные игры"
    },
    {
        id: 28,
        name: "Катание на самокате",
        cost: 300,
        fatigue: [3,4,5],
        weather: ["солнечно", "пасмурно"],
        tags: ["активный отдых"],
        description: "Лёгкая прогулка по городу.",
        searchQuery: "электросамокат аренда"
    },
    {
        id: 29,
        name: "Посещение музея",
        cost: 400,
        fatigue: [3,4],
        weather: ["пасмурно", "лёгкие осадки"],
        tags: ["искусство", "наука"],
        description: "Культурный отдых.",
        searchQuery: "музей"
    },
    {
        id: 30,
        name: "Сходить на мастер-класс",
        cost: 800,
        fatigue: [3,4,5],
        weather: ["солнечно", "пасмурно"],
        tags: ["творчество", "свидания"],
        description: "Попробуй новое занятие.",
        searchQuery: "мастер класс"
    },

    // =========================
    // 31–40 — БОЛЕЕ ДВИЖОВЫЕ
    // =========================
    {
        id: 31,
        name: "Скалодром",
        cost: 1500,
        fatigue: [4,5],
        weather: ["солнечно", "пасмурно"],
        tags: ["активный отдых"],
        description: "Хороший способ выплеснуть энергию.",
        searchQuery: "скалодром"
    },
    {
        id: 32,
        name: "Бассейн",
        cost: 800,
        fatigue: [3,4,5],
        weather: ["солнечно", "пасмурно"],
        tags: ["активный отдых"],
        description: "Плавание успокаивает и укрепляет.",
        searchQuery: "бассейн"
    },
    {
        id: 33,
        name: "Пейнтбол",
        cost: 2000,
        fatigue: [4,5],
        weather: ["солнечно"],
        tags: ["для компании", "активный отдых"],
        description: "Экшн и драйв.",
        searchQuery: "пейнтбол"
    },
    {
        id: 34,
        name: "VR клуб",
        cost: 1500,
        fatigue: [3,4,5],
        weather: ["солнечно", "пасмурно"],
        tags: ["для компании"],
        description: "Полное погружение в виртуальный мир.",
        searchQuery: "vr клуб"
    },
    {
        id: 35,
        name: "Батутный центр",
        cost: 1000,
        fatigue: [4,5],
        weather: ["солнечно", "пасмурно"],
        tags: ["активный отдых"],
        description: "Детская радость для взрослых.",
        searchQuery: "батутный центр"
    },
    {
        id: 36,
        name: "Прогулка по набережной",
        cost: 0,
        fatigue: [2,3,4],
        weather: ["солнечно", "пасмурно"],
        tags: ["свидания", "уединение"],
        description: "Приятный отдых у воды.",
        searchQuery: "набережная"
    },
    {
        id: 37,
        name: "Караоке",
        cost: 800,
        fatigue: [3,4,5],
        weather: ["солнечно", "пасмурно"],
        tags: ["для компании", "общение"],
        description: "Пробей в себе звезду.",
        searchQuery: "караоке"
    },
    {
        id: 38,
        name: "Играть в бильярд",
        cost: 700,
        fatigue: [3,4,5],
        weather: ["солнечно", "пасмурно"],
        tags: ["для компании", "сходить вдвоем"],
        description: "Необычное спокойное развлечение.",
        searchQuery: "бильярд"
    },
    {
        id: 39,
        name: "Парк аттракционов",
        cost: 1500,
        fatigue: [4,5],
        weather: ["солнечно"],
        tags: ["активный отдых", "для компании"],
        description: "Адреналин и веселье!",
        searchQuery: "парк аттракционов"
    },
    {
        id: 40,
        name: "Настоящий пикник",
        cost: 300,
        fatigue: [3,4,5],
        weather: ["солнечно"],
        tags: ["сходить вдвоем", "для компании"],
        description: "Открытый воздух и еда.",
        searchQuery: "пикник место"
    },

    // =========================
    // 41–60 — СРЕДНИЙ + ВЫШЕ БЮДЖЕТ
    // =========================
    {
        id: 41,
        name: "Ресторан",
        cost: 3000,
        fatigue: [2,3,4,5],
        weather: ["солнечно", "пасмурно", "лёгкие осадки"],
        tags: ["свидания", "общение"],
        description: "Приятный вечер за едой.",
        searchQuery: "ресторан"
    },
    {
        id: 42,
        name: "Поход в спа",
        cost: 5000,
        fatigue: [1,2,3],
        weather: ["домашняя атмосфера", "пасмурно"],
        tags: ["пассивный отдых"],
        description: "Максимальное расслабление.",
        searchQuery: "spa центр"
    },
    {
        id: 43,
        name: "Кулинарный мастер-класс",
        cost: 4000,
        fatigue: [3,4,5],
        weather: ["пасмурно", "солнечно"],
        tags: ["творчество", "свидания"],
        description: "Интересная практика готовки.",
        searchQuery: "кулинарный мастер класс"
    },
    {
        id: 44,
        name: "Экскурсия по городу",
        cost: 1000,
        fatigue: [3,4,5],
        weather: ["солнечно", "пасмурно"],
        tags: ["наука", "сходить вдвоем"],
        description: "Узнай что-то новое о городе.",
        searchQuery: "экскурсия"
    },
    {
        id: 45,
        name: "Сольная фотосессия",
        cost: 3000,
        fatigue: [3,4],
        weather: ["солнечно", "пасмурно"],
        tags: ["творчество"],
        description: "Профессиональные фото.",
        searchQuery: "фотограф услуги"
    },
    {
        id: 46,
        name: "Антикафе",
        cost: 500,
        fatigue: [2,3,4,5],
        weather: ["солнечно", "пасмурно", "домашняя атмосфера"],
        tags: ["общение", "для компании"],
        description: "Настолки, чай и уют.",
        searchQuery: "антикафе"
    },
    {
        id: 47,
        name: "Покататься на лошадях",
        cost: 3000,
        fatigue: [3,4,5],
        weather: ["солнечно"],
        tags: ["активный отдых", "искусство"],
        description: "Стильный и необычный опыт.",
        searchQuery: "конная прогулка"
    },
    {
        id: 48,
        name: "Кератин / уход за волосами",
        cost: 4000,
        fatigue: [1,2,3],
        weather: ["домашняя атмосфера"],
        tags: ["самостоятельно"],
        description: "Салонная забота о себе.",
        searchQuery: "уход за волосами"
    },
    {
        id: 49,
        name: "Сходить в бар",
        cost: 1500,
        fatigue: [3,4,5],
        weather: ["солнечно", "пасмурно"],
        tags: ["общение"],
        description: "Музыка и разговоры.",
        searchQuery: "бар рядом"
    },
    {
        id: 50,
        name: "Встреча с друзьями",
        cost: 0,
        fatigue: [2,3,4,5],
        weather: ["солнечно", "пасмурно"],
        tags: ["общение", "для компании"],
        description: "Поболтай, поделись новостями.",
        searchQuery: "кафе рядом"
    },

    // =========================
    // 61–80 — ДОРОГИЕ АКТИВНОСТИ
    // =========================
    {
        id: 61,
        name: "Отель на вечер",
        cost: 6000,
        fatigue: [1,2,3,4,5],
        weather: ["домашняя атмосфера"],
        tags: ["свидания", "пассивный отдых"],
        description: "Уютный отдых в другом месте.",
        searchQuery: "отель забронировать"
    },
    {
        id: 62,
        name: "Массаж",
        cost: 3000,
        fatigue: [1,2,3],
        weather: ["домашняя атмосфера", "пасмурно"],
        tags: ["пассивный отдых"],
        description: "Полное расслабление тела.",
        searchQuery: "массаж"
    },
    {
        id: 63,
        name: "Татуировка",
        cost: 8000,
        fatigue: [3,4,5],
        weather: ["солнечно", "пасмурно"],
        tags: ["творчество"],
        description: "Уникальное выражение личности.",
        searchQuery: "тату салон"
    },
    {
        id: 64,
        name: "Сходить на концерт",
        cost: 5000,
        fatigue: [3,4,5],
        weather: ["солнечно", "пасмурно"],
        tags: ["искусство", "для компании"],
        description: "Эмоции и музыка.",
        searchQuery: "концерты"
    },
    {
        id: 65,
        name: "Аренда фотостудии",
        cost: 3000,
        fatigue: [3,4,5],
        weather: ["солнечно", "пасмурно"],
        tags: ["творчество"],
        description: "Красивые снимки в профессиональном пространстве.",
        searchQuery: "фотостудия аренда"
    },
    {
        id: 66,
        name: "Полет на вертолёте",
        cost: 15000,
        fatigue: [5],
        weather: ["солнечно"],
        tags: ["активный отдых"],
        description: "Невероятный опыт с высоты.",
        searchQuery: "полет на вертолете"
    },
    {
        id: 67,
        name: "Катание на гидроцикле",
        cost: 12000,
        fatigue: [5],
        weather: ["солнечно", "очень жарко"],
        tags: ["активный отдых"],
        description: "Море драйва.",
        searchQuery: "гидроцикл аренда"
    },
    {
        id: 68,
        name: "Премиальный ресторан",
        cost: 10000,
        fatigue: [2,3,4,5],
        weather: ["солнечно", "пасмурно"],
        tags: ["свидания", "общение"],
        description: "Особенный вечер.",
        searchQuery: "роскошный ресторан"
    },
    {
        id: 69,
        name: "Сходить в театр",
        cost: 3000,
        fatigue: [2,3,4],
        weather: ["пасмурно", "лёгкие осадки"],
        tags: ["искусство"],
        description: "Эмоциональное погружение.",
        searchQuery: "театр"
    },
    {
        id: 70,
        name: "Спа-день",
        cost: 7000,
        fatigue: [1,2,3],
        weather: ["домашняя атмосфера"],
        tags: ["пассивный отдых"],
        description: "Полное расслабление на весь день.",
        searchQuery: "спа салон"
    },
    {
        id: 71,
        name: "Шопинг в ТЦ",
        cost: 10000,
        fatigue: [3,4,5],
        weather: ["солнечно", "пасмурно"],
        tags: ["самостоятельно", "сходить вдвоем"],
        description: "Обнови гардероб.",
        searchQuery: "торговый центр"
    },
    {
        id: 72,
        name: "Полет в аэротрубе",
        cost: 8000,
        fatigue: [4,5],
        weather: ["солнечно", "пасмурно"],
        tags: ["активный отдых"],
        description: "Экстремальный, но контролируемый опыт.",
        searchQuery: "аэротруба"
    },
    {
        id: 73,
        name: "Полет на воздушном шаре",
        cost: 15000,
        fatigue: [4,5],
        weather: ["солнечно"],
        tags: ["свидания"],
        description: "Невероятные виды.",
        searchQuery: "полет на воздушном шаре"
    },
    {
        id: 74,
        name: "Покататься на квадроцикле",
        cost: 6000,
        fatigue: [4,5],
        weather: ["солнечно"],
        tags: ["активный отдых"],
        description: "Разбавь рутину экстримом.",
        searchQuery: "квадроцикл"
    },
    {
        id: 75,
        name: "Посещение аквапарка",
        cost: 2000,
        fatigue: [3,4,5],
        weather: ["солнечно"],
        tags: ["активный отдых"],
        description: "Много развлечений и воды.",
        searchQuery: "аквапарк"
    },
    {
        id: 76,
        name: "Романтический ужин на крыше",
        cost: 15000,
        fatigue: [2,3,4,5],
        weather: ["солнечно", "пасмурно"],
        tags: ["свидания"],
        description: "Незабываемая атмосфера.",
        searchQuery: "ужин на крыше"
    },
    {
        id: 77,
        name: "Час в флоат-капсуле",
        cost: 3500,
        fatigue: [1,2,3],
        weather: ["домашняя атмосфера"],
        tags: ["пассивный отдых"],
        description: "Полная сенсорная переразгрузка.",
        searchQuery: "флоат капсула"
    },
    {
        id: 78,
        name: "Йога-ретрит на день",
        cost: 5000,
        fatigue: [2,3],
        weather: ["солнечно"],
        tags: ["уединение", "активный отдых"],
        description: "День гармонии с собой.",
        searchQuery: "йога ретрит"
    },
    {
        id: 79,
        name: "Французская кондитерская",
        cost: 2000,
        fatigue: [1,2,3,4,5],
        weather: ["солнечно", "пасмурно"],
        tags: ["общение", "свидания"],
        description: "Попробуй десерты как в фильме.",
        searchQuery: "кондитерская"
    },
    {
        id: 80,
        name: "Экстрим-квест на природе",
        cost: 12000,
        fatigue: [5],
        weather: ["солнечно"],
        tags: ["активный отдых", "для компании"],
        description: "Сложные задания и приключения.",
        searchQuery: "экстрим квест"
    }
];




// =============================
// Получение элементов HTML
// =============================
const fatigueSelect = document.getElementById("fatigue");
const weatherSelect = document.getElementById("weather");
const budgetSelect = document.getElementById("budget");
const results = document.getElementById("results");
const applyBtn = document.getElementById("applyFiltersBtn");
const resetBtn = document.getElementById("resetBtn");

// =============================
// Рендер карточек активностей
// =============================
function renderActivities(list) {
    results.innerHTML = "";

    if (!list || list.length === 0) {
        results.innerHTML = `<p class="no-result">ой, мы ещё не придумали...</p>`;
        return;
    }

    list.forEach(activity => {
        const card = document.createElement("div");
        card.className = "activity-card";

        const searchUrl = activity.searchQuery
            ? "https://www.google.com/search?q=" + encodeURIComponent(activity.searchQuery)
            : "";

        card.innerHTML = `
            <h3>${activity.name}</h3>
            <p>${activity.description}</p>
            <div class="tags">${activity.tags.join(", ")}</div>
            ${searchUrl ? `<button class="search-btn" onclick="window.open('${searchUrl}','_blank')">Найти поблизости</button>` : ""}
        `;

        results.appendChild(card);
    });
}

// =============================
// Фильтрация по выбранным критериям
// =============================
function filterActivities() {
    const fatigueVal = fatigueSelect.value;
    const weatherVal = weatherSelect.value;
    const budgetVal = budgetSelect.value;

    const anyFilterUsed = fatigueVal !== "" || weatherVal !== "" || budgetVal !== "";

    let filtered;

    if (!anyFilterUsed) {
        filtered = activities; // показываем все активности
    } else {
        filtered = activities.filter(act => {
            let match = true; // считаем, что активность подходит

            // --------- Фильтр по усталости ---------
            if (fatigueVal !== "") {
                const f = Number(fatigueVal);
                if (!act.fatigue.includes(f)) match = false;
            }

            // --------- Фильтр по погоде ---------
            if (weatherVal !== "" && !act.weather.includes(weatherVal)) match = false;

            // --------- Фильтр по бюджету с диапазонами ---------
            if (budgetVal !== "") {
                const cost = act.cost;
                switch (budgetVal) {
                    case "1":
                        if (!(cost === 0)) match = false;
                        break;
                    case "2":
                        if (!(cost > 0 && cost <= 500)) match = false;
                        break;
                    case "3":
                        if (!(cost > 500 && cost <= 5000)) match = false;
                        break;
                    case "4": // диапазон 5000–10000
                        if (!(cost >= 5000 && cost <= 10000)) match = false;
                        break;
                    case "5":
                        if (!(cost > 10000)) match = false;
                        break;
                }
            }

            return match;
        });
    }

    renderActivities(filtered);
}

// =============================
// Обработчики кнопок
// =============================
applyBtn.addEventListener("click", filterActivities);

resetBtn.addEventListener("click", () => {
    fatigueSelect.value = "";
    weatherSelect.value = "";
    budgetSelect.value = "";
    renderActivities(activities);
});

// =============================
// Показ всех активностей при загрузке
// =============================
window.onload = () => renderActivities(activities);
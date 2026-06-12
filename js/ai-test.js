/* ==========================================================================
   NEO COLLEGE - AI CAREER SPECIALTY TEST WIDGET (20 QUESTIONS)
   ========================================================================== */

const QUESTIONS = [
    {
        q: {
            kk: "Сілтемелер мен түймелердің қалай жұмыс істейтінін түсіну сізге ұнайды ма?",
            ru: "Вам интересно разбираться, как работают ссылки и кнопки на сайтах?",
            en: "Are you interested in understanding how links and buttons work on websites?"
        },
        options: [
            { text: { kk: "Иә, мен код жазғанды ұнатамын", ru: "Да, мне нравится писать код", en: "Yes, I like writing code" }, category: "it" },
            { text: { kk: "Маған роботтар мен тетіктер жинау қызығырақ", ru: "Мне интереснее собирать роботов и механизмы", en: "I prefer assembling robots and mechanisms" }, category: "robotics" },
            { text: { kk: "Маған сымдар мен электроника ұнайды", ru: "Мне нравятся провода и электроника", en: "I like wires and electronics" }, category: "electronics" },
            { text: { kk: "Маған адамдарды және жобаларды басқарған ұнайды", ru: "Мне нравится управлять людьми и проектами", en: "I like managing people and projects" }, category: "management" }
        ]
    },
    {
        q: {
            kk: "Бос уақытыңызда не істегенді ұнатасыз?",
            ru: "Чем вы любите заниматься в свободное время?",
            en: "What do you like to do in your free time?"
        },
        options: [
            { text: { kk: "Жаңа бағдарламалар немесе ойындар орнату", ru: "Устанавливать новые программы или игры", en: "Install new software or games" }, category: "it" },
            { text: { kk: "Лего немесе басқа конструкторлар жинау", ru: "Собирать Лего или другие конструкторы", en: "Assemble Lego or other constructors" }, category: "robotics" },
            { text: { kk: "Бұзылған құрылғыларды бөлшектеп көру", ru: "Разбирать сломанную технику", en: "Disassemble broken appliances" }, category: "electronics" },
            { text: { kk: "Әлеуметтік желіде парақша жүргізу немесе бизнес идеялар ойлау", ru: "Вести блог в соцсетях или придумывать бизнес-идеи", en: "Maintain blogs or brainstorm business ideas" }, category: "management" }
        ]
    },
    {
        q: {
            kk: "Сізді қандай ғылыми бағыт көбірек қызықтырады?",
            ru: "Какая научная сфера вас больше привлекает?",
            en: "Which scientific field attracts you the most?"
        },
        options: [
            { text: { kk: "Алгоритмдер және жасанды интеллект", ru: "Алгоритмы и искусственный интеллект", en: "Algorithms and Artificial Intelligence" }, category: "it" },
            { text: { kk: "Автоматты басқару жүйелері мен дрон өндірісі", ru: "Системы автоуправления и производство дронов", en: "Automatic control systems and drone manufacturing" }, category: "robotics" },
            { text: { kk: "Жартылай өткізгіштер физикасы және жаңа чиптер", ru: "Физика полупроводников и новые чипы", en: "Semiconductor physics and new microchips" }, category: "electronics" },
            { text: { kk: "Экономика, стартаптар және маркетинг", ru: "Экономика, стартапы и маркетинг", en: "Economics, startups, and marketing" }, category: "management" }
        ]
    },
    {
        q: {
            kk: "Күрделі мәселені қалай шешесіз?",
            ru: "Как вы подходите к решению сложной задачи?",
            en: "How do you approach solving a difficult problem?"
        },
        options: [
            { text: { kk: "Оны логикалық қадамдарға (кодқа) бөлемін", ru: "Разбиваю ее на логические шаги (код)", en: "Break it down into logical steps (code)" }, category: "it" },
            { text: { kk: "Қозғалыс пен механикалық әрекеттер арқылы тексеремін", ru: "Тестирую через физические движения и механизмы", en: "Test it through physical movement and mechanics" }, category: "robotics" },
            { text: { kk: "Физикалық бөлшектерін, схемаларын зерттеймін", ru: "Исследую физические детали, схемы", en: "Investigate physical parts and circuits" }, category: "electronics" },
            { text: { kk: "Басқа адамдардан көмек сұрап, жұмысты ұйымдастырамын", ru: "Делегирую и организую командную работу", en: "Delegate and organize teamwork to solve it" }, category: "management" }
        ]
    },
    {
        q: {
            kk: "Сізге қандай құрылғы сыйлаған ұнар еді?",
            ru: "Какой подарок вы бы предпочли?",
            en: "Which gift would you prefer?"
        },
        options: [
            { text: { kk: "Қуатты бағдарламалау мониторы", ru: "Мощный монитор для программирования", en: "A powerful programming monitor" }, category: "it" },
            { text: { kk: "Бағдарламаланатын дрон немесе робот жинағы", ru: "Программируемый дрон или набор робототехники", en: "A programmable drone or robotics kit" }, category: "robotics" },
            { text: { kk: "Дәнекерлегіш станциясы мен өлшеу құралы (мультиметр)", ru: "Паяльная станция и измерительный прибор", en: "Soldering station and a multimeter" }, category: "electronics" },
            { text: { kk: "Кәсіби дамуға арналған бизнес-тренинг курсы", ru: "Курс бизнес-тренинга для личного роста", en: "A business training course for personal growth" }, category: "management" }
        ]
    },
    {
        q: {
            kk: "Болашақ жұмысыңызды қалай елестетесіз?",
            ru: "Каким вы видите свое будущее рабочее место?",
            en: "How do you imagine your future workplace?"
        },
        options: [
            { text: { kk: "Үйде немесе коворкингте ноутбукпен отыру", ru: "Работа дома или в коворкинге с ноутбуком", en: "Working from home or co-working space with a laptop" }, category: "it" },
            { text: { kk: "Зертханада роботтар мен тетіктер арасында", ru: "В лаборатории среди роботов и деталей", en: "In a laboratory surrounded by robots and parts" }, category: "robotics" },
            { text: { kk: "Өндірісте немесе шеберханада микросхемалармен", ru: "На производстве или в мастерской с платами", en: "In a production plant or workshop with microchips" }, category: "electronics" },
            { text: { kk: "Кеңседе жиналыстар өткізіп, презентация жасау", ru: "В офисе, проводя переговоры и презентации", en: "In a conference room making pitches and presentations" }, category: "management" }
        ]
    },
    {
        q: {
            kk: "Компьютерлік ойын жасасаңыз, қай бөліміне жауапты болар едіңіз?",
            ru: "Если бы вы создавали игру, за какую часть отвечали бы?",
            en: "If you made a video game, which part would you design?"
        },
        options: [
            { text: { kk: "Ойын логикасы, физикасы және коды", ru: "Логика игры, физика и сам код", en: "Game logic, physics, and coding" }, category: "it" },
            { text: { kk: "Ойын бақылаушылары мен VR құрылғыларын қосу", ru: "Подключение джойстиков и VR оборудования", en: "Joystick and VR hardware integration" }, category: "robotics" },
            { text: { kk: "Ойын консолінің платалары мен ішкі дизайны", ru: "Материнская плата консоли и ее железо", en: "Console motherboard design and hardware" }, category: "electronics" },
            { text: { kk: "Ойынды сату, жарнамалау және бюджетті есептеу", ru: "Продажи, маркетинг игры и расчет бюджета", en: "Sales, marketing campaigns, and budgeting" }, category: "management" }
        ]
    },
    {
        q: {
            kk: "Ақпараттық қауіпсіздік туралы естігенде не ойлайсыз?",
            ru: "Что вас больше привлекает в информационной безопасности?",
            en: "What attracts you most in cyber security?"
        },
        options: [
            { text: { kk: "Шифрлау алгоритмдерін және бағдарлама қорғанысын жазу", ru: "Написание алгоритмов шифрования и защиты программ", en: "Writing encryption algorithms and software defense" }, category: "it" },
            { text: { kk: "Автоматты күзет дрон жүйелерін құру", ru: "Разработка автономных охранных дрон-систем", en: "Developing autonomous security drone systems" }, category: "robotics" },
            { text: { kk: "Құрылғыларды бұзудан физикалық чип деңгейінде қорғау", ru: "Защита железа от взлома на уровне чипов", en: "Hardware protection on the chip level" }, category: "electronics" },
            { text: { kk: "Қауіпсіздік ережелерін жасау және қызметкерлерді үйрету", ru: "Разработка правил безопасности и аудит персонала", en: "Drafting security regulations and auditing staff" }, category: "management" }
        ]
    },
    {
        q: {
            kk: "Өзіңіздің мықты қасиетіңізді атаңыз:",
            ru: "Назовите свое сильнейшее качество:",
            en: "What is your strongest personal quality?"
        },
        options: [
            { text: { kk: "Абстрактілі логикалық ойлау", ru: "Абстрактное логическое мышление", en: "Abstract logical reasoning" }, category: "it" },
            { text: { kk: "Кеңістіктік қиял және конструкциялау", ru: "Пространственное воображение и конструирование", en: "Spatial imagination and prototyping" }, category: "robotics" },
            { text: { kk: "Мұқияттылық және шыдамдылық", ru: "Усидчивость и внимание к деталям", en: "Patience and high attention to detail" }, category: "electronics" },
            { text: { kk: "Коммуникация және көшбасшылық", ru: "Коммуникация и лидерство", en: "Communication and leadership skills" }, category: "management" }
        ]
    },
    {
        q: {
            kk: "Сізді «Ақылды үй» (Smart Home) технологиясында не қызықтырады?",
            ru: "Что вас больше интересует в концепции Умного Дома?",
            en: "What interests you most in Smart Home concepts?"
        },
        options: [
            { text: { kk: "Дауыспен басқаратын мобильді қосымша жазу", ru: "Создание мобильного приложения для управления", en: "Developing the mobile app to control it" }, category: "it" },
            { text: { kk: "Датчиктердің бір-бірімен әрекеттесуін бағдарламалау", ru: "Программирование связки датчиков движения", en: "Programming sensors to interact together" }, category: "robotics" },
            { text: { kk: "Датчиктердің платаларын дәнекерлеп, сымдарын қосу", ru: "Сборка и пайка микросхем датчиков", en: "Assembling and soldering the sensor boards" }, category: "electronics" },
            { text: { kk: "Бұл жүйені нарыққа қалай тиімді сатуды ойлау", ru: "Как упаковать и продать эту систему на рынке", en: "How to package and sell this system to customers" }, category: "management" }
        ]
    },
    {
        q: {
            kk: "Мектепте қай пән оңайырақ болды?",
            ru: "Какой предмет в школе давался вам легче?",
            en: "Which school subject was easiest for you?"
        },
        options: [
            { text: { kk: "Информатика", ru: "Информатика", en: "Informatics / CS" }, category: "it" },
            { text: { kk: "Геометрия немесе еңбек оқыту", ru: "Геометрия или труд", en: "Geometry or crafts" }, category: "robotics" },
            { text: { kk: "Физика (электр тоғы бөлімі)", ru: "Физика (раздел электричества)", en: "Physics (electricity section)" }, category: "electronics" },
            { text: { kk: "Құқық, тарих немесе әдебиет", ru: "Право, история или литература", en: "Law, History, or Literature" }, category: "management" }
        ]
    },
    {
        q: {
            kk: "Компьютер бұзылса не істейсіз?",
            ru: "Что вы сделаете, если сломается компьютер?",
            en: "What do you do if your computer breaks?"
        },
        options: [
            { text: { kk: "Windows-ты қайта орнатамын немесе кодтық қатесін іздеймін", ru: "Переустановлю Windows или поищу программную ошибку", en: "Reinstall OS or search for software registry bugs" }, category: "it" },
            { text: { kk: "Шаңын тазалап, желдеткішін ауыстырамын", ru: "Почищу от пыли, заменю кулер", en: "Clean it from dust and replace the fan" }, category: "robotics" },
            { text: { kk: "Платадағы күйіп кеткен бөлшектерді мультиметрмен тексеремін", ru: "Проверю сгоревшие детали мультиметром на плате", en: "Check for blown caps on the motherboard using a tester" }, category: "electronics" },
            { text: { kk: "Сервис орталығына апаруды ұйымдастырамын", ru: "Организую доставку в хороший сервис", en: "Call and arrange shipping to a repair service center" }, category: "management" }
        ]
    },
    {
        q: {
            kk: "Егер сізге зертхана берілсе, не зерттер едіңіз?",
            ru: "Если бы у вас была своя лаборатория, чем бы вы занялись?",
            en: "If you had your own laboratory, what would you study?"
        },
        options: [
            { text: { kk: "Жаңа жасанды интеллект моделін оқыту", ru: "Обучением новой модели искусственного интеллекта", en: "Training a new artificial intelligence model" }, category: "it" },
            { text: { kk: "Адамға көмектесетін андроид робот жасау", ru: "Созданием андроида-помощника для людей", en: "Designing a humanoid helper robot" }, category: "robotics" },
            { text: { kk: "Ең жылдам кванттық процессор чипін жасау", ru: "Разработкой чипа для квантового процессора", en: "Developing a quantum processor chip" }, category: "electronics" },
            { text: { kk: "IT стартаптарды дамыту орталығын ашу", ru: "Организацией инкубатора для IT-стартапов", en: "Structuring an incubator for IT startups" }, category: "management" }
        ]
    },
    {
        q: {
            kk: "Өз жобаңызды топқа қалай таныстырасыз?",
            ru: "Как вы презентуете свой проект группе?",
            en: "How do you present your project to a group?"
        },
        options: [
            { text: { kk: "Жобаның коды мен алгоритмін егжей-тегжейлі көрсетемін", ru: "Показываю код и логику работы алгоритма", en: "Show the source code and explain algorithm logic" }, category: "it" },
            { text: { kk: "Дайын құрылғыны іске қосып, қозғалысын көрсетемін", ru: "Демонстрирую устройство в действии", en: "Show the device in action and demonstrate movements" }, category: "robotics" },
            { text: { kk: "Схемасын және оның қалай құрастырылғанын түсіндіремін", ru: "Объясняю схему сборки платы", en: "Explain the circuit diagram and electrical layout" }, category: "electronics" },
            { text: { kk: "Презентация жасап, жобаның тиімділігін дәлелдеймін", ru: "Делаю красивую презентацию с бизнес-показателями", en: "Create a beautiful pitch deck with business value" }, category: "management" }
        ]
    },
    {
        q: {
            kk: "Жасанды Интеллект (AI) саласында сізге не қызық?",
            ru: "Что вас больше интересует в сфере ИИ?",
            en: "What interests you most in Artificial Intelligence?"
        },
        options: [
            { text: { kk: "Нейрожелі бағдарламасын жазу", ru: "Написание кода нейронных сетей", en: "Coding neural network models" }, category: "it" },
            { text: { kk: "ИИ арқылы роботтардың қозғалысын басқару", ru: "Управление роботами с помощью ИИ", en: "Controlling robotic movement via AI engines" }, category: "robotics" },
            { text: { kk: "ИИ есептеулеріне арналған нейрочиптер әзірлеу", ru: "Разработка нейрочипов для ускорения ИИ", en: "Designing hardware neurochips to accelerate AI" }, category: "electronics" },
            { text: { kk: "ИИ өнімдерін бизнеске енгізіп, пайда табу", ru: "Внедрение ИИ в бизнес-процессы для прибыли", en: "Integrating AI into business workflows for profit" }, category: "management" }
        ]
    },
    {
        q: {
            kk: "Қайсысы сізге жақын мамандық болып көрінеді?",
            ru: "Какая профессия вам кажется более близкой?",
            en: "Which profession seems closest to you?"
        },
        options: [
            { text: { kk: "Fullstack әзірлеуші", ru: "Fullstack-разработчик", en: "Full-Stack Developer" }, category: "it" },
            { text: { kk: "Робототехник-инженер", ru: "Инженер-робототехник", en: "Robotics Systems Engineer" }, category: "robotics" },
            { text: { kk: "Схематехник / Электронщик", ru: "Схемотехник / Электронщик", en: "Circuit Designer / Hardware Engineer" }, category: "electronics" },
            { text: { kk: "IT Жоба менеджері (Product Owner)", ru: "IT Проект-менеджер (Product Owner)", en: "IT Project/Product Manager" }, category: "management" }
        ]
    },
    {
        q: {
            kk: "Болашақта қандай технология әлемді өзгертеді?",
            ru: "Какая технология изменит мир в будущем?",
            en: "Which technology will change the world?"
        },
        options: [
            { text: { kk: "Жаңа бағдарламалық тілдер мен Web3", ru: "Новые языки программирования и Web3", en: "New programming languages and Web3 frameworks" }, category: "it" },
            { text: { kk: "Автономды көліктер мен робот-хирургтар", ru: "Автономный транспорт и роботы-хирурги", en: "Self-driving cars and surgical robots" }, category: "robotics" },
            { text: { kk: "Өте кішкентай нано-процессорлар", ru: "Сверхминиатюрные нано-процессоры", en: "Ultra-small nano-processors" }, category: "electronics" },
            { text: { kk: "Блокчейн негізіндегі жаһандық цифрлық экономика", ru: "Глобальная цифровая экономика на блокчейне", en: "Global digital economy based on blockchain" }, category: "management" }
        ]
    },
    {
        q: {
            kk: "Қиын математикалық есептер шығарғанда өзіңізді қалай сезінесіз?",
            ru: "Как вы себя чувствуете при решении математических задач?",
            en: "How do you feel when solving complex math problems?"
        },
        options: [
            { text: { kk: "Қызығушылық оянады, формуланы кодқа айналдырғым келеді", ru: "Азарт, хочу превратить формулу в рабочий код", en: "Excited, I want to convert the formula into code" }, category: "it" },
            { text: { kk: "Маған оны физикалық есептеулерде қолданған ұнайды", ru: "Предпочитаю применять их в физических расчетах", en: "I prefer applying them in physical calculations" }, category: "robotics" },
            { text: { kk: "Маған тоқ күші мен қуатты есептеген ұнайды", ru: "Мне нравится рассчитывать силу тока и сопротивление", en: "I like calculating current strength and circuit resistance" }, category: "electronics" },
            { text: { kk: "Маған одан гөрі қаржылық шығынды есептеген ұнайды", ru: "Мне интереснее рассчитывать финансовую выгоду", en: "I am more interested in calculating financial return" }, category: "management" }
        ]
    },
    {
        q: {
            kk: "Жұмыста сіз үшін не маңызды?",
            ru: "Что для вас наиболее важно в работе?",
            en: "What is most important for you in a job?"
        },
        options: [
            { text: { kk: "Күрделі кодтық мәселелерді шешу", ru: "Решение сложных алгоритмических задач", en: "Solving complex algorithmic problems" }, category: "it" },
            { text: { kk: "Жұмыстың физикалық нәтижесін көру (қимылдайтын робот)", ru: "Видеть физический результат (двигающийся робот)", en: "Seeing physical results (a moving machine)" }, category: "robotics" },
            { text: { kk: "Құрылғының тұрақты әрі қатесіз жұмыс істеуі", ru: "Стабильная и точная работа микросхем", en: "Stable and precise hardware operation" }, category: "electronics" },
            { text: { kk: "Жобаның сәтті сатылып, танымал болуы", ru: "Успех и популярность созданного продукта", en: "Success and market popularity of the product" }, category: "management" }
        ]
    },
    {
        q: {
            kk: "Өзіңізге командада қандай рөл таңдар едіңіз?",
            ru: "Какую роль в команде вы бы выбрали?",
            en: "What role in a team would you choose?"
        },
        options: [
            { text: { kk: "Аға бағдарламаушы (Lead Dev)", ru: "Ведущий программист (Lead Dev)", en: "Lead Software Developer" }, category: "it" },
            { text: { kk: "Бас инженер (Chief Engineer)", ru: "Главный конструктор (Chief Engineer)", en: "Chief System Engineer" }, category: "robotics" },
            { text: { kk: "Схема техник инженер (Hardware Designer)", ru: "Инженер-схемотехник (Hardware Designer)", en: "Hardware/PCB Designer" }, category: "electronics" },
            { text: { kk: "Жоба жетекшісі (Project Manager)", ru: "Руководитель проекта (Project Manager)", en: "Project Manager (Scrum Master)" }, category: "management" }
        ]
    }
];

class AICareerTest {
    constructor() {
        this.questions = QUESTIONS;
        this.reset();
    }

    reset() {
        this.currentQuestionIndex = 0;
        this.scores = {
            it: 0,
            robotics: 0,
            electronics: 0,
            management: 0
        };
    }

    getCurrentQuestion() {
        return this.questions[this.currentQuestionIndex];
    }

    answer(category) {
        if (this.scores.hasOwnProperty(category)) {
            this.scores[category]++;
        }
        this.currentQuestionIndex++;
        return this.currentQuestionIndex >= this.questions.length;
    }

    getProgress() {
        const total = this.questions.length;
        const current = this.currentQuestionIndex;
        const percent = Math.round((current / total) * 100);
        return { current, total, percent };
    }

    // Process scores and return recommendation results
    getResults(lang = "kk") {
        const totalQuestions = this.questions.length;
        const results = {};
        
        // Calculate percentages
        for (const [cat, score] of Object.entries(this.scores)) {
            results[cat] = Math.round((score / totalQuestions) * 100);
        }

        // Generate recommendations
        const sorted = Object.entries(results).sort((a, b) => b[1] - a[1]);
        const primaryCategory = sorted[0][0];

        const recDetails = {
            it: {
                title: { kk: "IT және бағдарламалау", ru: "IT и программирование", en: "IT and Software Development" },
                desc: {
                    kk: "Сіз аналитикалық және логикалық ойлауға бейімсіз. Сізге «Бағдарламалық қамтамасыз етуді әзірлеу» және «Веб-бағдарламалау» мамандықтары өте қолайлы.",
                    ru: "Вы склонны к аналитическому и логическому мышлению. Вам идеально подходят специальности «Разработка ПО» и «Веб-программирование».",
                    en: "You are highly inclined to analytical and logical thinking. 'Software Engineering' and 'Web Development' are your perfect matches."
                },
                majorId: "1"
            },
            robotics: {
                title: { kk: "Робототехника", ru: "Робототехника", en: "Robotics and Smart Systems" },
                desc: {
                    kk: "Сізге физикалық заттарды бағдарламалап, оларды қозғалысқа келтірген ұнайды. «Робототехника және автоматтандыру» мамандығын таңдауды ұсынамыз.",
                    ru: "Вам нравится программировать физические объекты и заставлять их двигаться. Рекомендуем специальность «Робототехника и автоматизация».",
                    en: "You love programming physical objects and making them move. We recommend you choose 'Robotics and Automation'."
                },
                majorId: "2"
            },
            electronics: {
                title: { kk: "Электроника және инженерия", ru: "Электроника и инженерия", en: "Electronics and Hardware" },
                desc: {
                    kk: "Схемалар, чиптер және физикалық жабдықтар сізді қызықтырады. «Электроника және схематехника» немесе «Желілік технологиялар» мамандығы сізге сәйкес келеді.",
                    ru: "Вас привлекают платы, микросхемы и физическое оборудование. Специальность «Электроника и схемотехника» лучше всего подходит вам.",
                    en: "You are fascinated by circuit boards, microchips, and hardware. 'Electronics and Circuit Engineering' fits you best."
                },
                majorId: "3"
            },
            management: {
                title: { kk: "Цифрлық менеджмент", ru: "Цифровой менеджмент", en: "Digital Management & Business" },
                desc: {
                    kk: "Көшбасшылық қасиеттеріңіз бен бизнеске деген қызығушылығыңыз жоғары. «Цифрлық Менеджмент және Маркетинг» мамандығы сіздің бағытыңыз.",
                    ru: "У вас высокие лидерские качества и интерес к бизнесу. Специальность «Цифровой Менеджмент и Маркетинг» — ваш лучший выбор.",
                    en: "You possess great leadership qualities and interest in business. 'Digital Management and Marketing' is your pathway."
                },
                majorId: "6"
            }
        };

        return {
            percentages: results,
            sortedPercentages: sorted,
            primary: primaryCategory,
            title: recDetails[primaryCategory].title[lang],
            description: recDetails[primaryCategory].desc[lang],
            recommendedMajorId: recDetails[primaryCategory].majorId
        };
    }
}

export const aiCareerTest = new AICareerTest();
export default aiCareerTest;

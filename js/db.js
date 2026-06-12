/* ==========================================================================
   NEO COLLEGE - LOCALSTORAGE MOCK DATABASE ENGINE (2026-2027)
   ========================================================================== */

// Initial Seed Data
const INITIAL_SPECIALTIES = [
    {
        id: "1",
        code: "06130100",
        category: "it",
        duration_kk: "3 жыл 10 ай",
        duration_ru: "3 года 10 месяцев",
        duration_en: "3 years 10 months",
        grants: 120,
        name_kk: "Бағдарламалық қамтамасыз етуді әзірлеу (IT)",
        name_ru: "Разработка программного обеспечения (IT)",
        name_en: "Software Engineering (IT)",
        desc_kk: "Студенттер Web, Mobile және Enterprise қосымшаларды әзірлеуді үйренеді. Python, JavaScript, Java тілдерін және SQL/NoSQL деректер қорын меңгереді.",
        desc_ru: "Студенты обучаются разработке Web, Mobile и Enterprise приложений. Осваивают языки Python, JavaScript, Java и базы данных SQL/NoSQL.",
        desc_en: "Students learn to build Web, Mobile, and Enterprise applications. Master languages like Python, JavaScript, Java, and SQL/NoSQL databases.",
        video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
        id: "2",
        code: "07140500",
        category: "robotics",
        duration_kk: "3 жыл 10 ай",
        duration_ru: "3 года 10 месяцев",
        duration_en: "3 years 10 months",
        grants: 60,
        name_kk: "Робототехника және автоматтандыру",
        name_ru: "Робототехника и автоматизация",
        name_en: "Robotics and Automation",
        desc_kk: "Өндірістік роботтарды бағдарламалау, Arduino, Raspberry Pi микроконтроллерлерімен жұмыс істеу және 3D модельдеу дағдылары оқытылады.",
        desc_ru: "Обучение программированию промышленных роботов, работе с микроконтроллерами Arduino, Raspberry Pi и навыкам 3D-моделирования.",
        desc_en: "Learn industrial robot programming, microcontrollers like Arduino and Raspberry Pi, and 3D modeling skills.",
        video: ""
    },
    {
        id: "3",
        code: "07140100",
        category: "electronics",
        duration_kk: "2 жыл 10 ай",
        duration_ru: "2 года 10 месяцев",
        duration_en: "2 years 10 months",
        grants: 80,
        name_kk: "Электроника және схематехника",
        name_ru: "Электроника и схемотехника",
        name_en: "Electronics and Circuit Engineering",
        desc_kk: "Микросхемаларды жобалау, электронды құрылғыларды жөндеу және диагностикалау,物联网 (IoT) жүйелерін құру бағытында білім беріледі.",
        desc_ru: "Проектирование микросхем, ремонт и диагностика электронных устройств, создание систем интернета вещей (IoT).",
        desc_en: "Design microchips, repair and diagnose electronic devices, and create Internet of Things (IoT) systems.",
        video: ""
    },
    {
        id: "4",
        code: "06130200",
        category: "it",
        duration_kk: "3 жыл 6 ай",
        duration_ru: "3 года 6 месяцев",
        duration_en: "3 years 6 months",
        grants: 100,
        name_kk: "Веб-бағдарламалау және Дизайн",
        name_ru: "Веб-программирование и Дизайн",
        name_en: "Web Development and Digital Design",
        desc_kk: "Заманауи сайттарды жасау, UI/UX дизайн негіздері, React, HTML, CSS және бұлттық технологиялармен жұмыс істеу үйретіледі.",
        desc_ru: "Создание современных сайтов, основы UI/UX дизайна, работа с React, HTML, CSS и облачными технологиями.",
        desc_en: "Creating modern websites, UI/UX design basics, working with React, HTML, CSS, and cloud technologies.",
        video: ""
    },
    {
        id: "5",
        code: "06120100",
        category: "it",
        duration_kk: "3 жыл 10 ай",
        duration_ru: "3 года 10 месяцев",
        duration_en: "3 years 10 months",
        grants: 90,
        name_kk: "Желілік технологиялар және Киберқауіпсіздік",
        name_ru: "Сетевые технологии и Кибербезопасность",
        name_en: "Network Technologies and Cybersecurity",
        desc_kk: "Cisco және Huawei құрылғыларымен желі құру, серверлерді басқару (Linux/Windows) және ақпараттық қауіпсіздікті қорғау дағдылары.",
        desc_ru: "Настройка сетей на оборудовании Cisco и Huawei, администрирование серверов (Linux/Windows) и защита информационной безопасности.",
        desc_en: "Configuring networks on Cisco and Huawei equipment, server administration (Linux/Windows), and cybersecurity protection.",
        video: ""
    },
    {
        id: "6",
        code: "04110100",
        category: "management",
        duration_kk: "2 жыл 10 ай",
        duration_ru: "2 года 10 месяцев",
        duration_en: "2 years 10 months",
        grants: 40,
        name_kk: "Цифрлық Менеджмент және Маркетинг",
        name_ru: "Цифровой Менеджмент и Маркетинг",
        name_en: "Digital Management and Marketing",
        desc_kk: "IT жобаларды басқару (Agile/Scrum), өнім аналитикасы, SEO және әлеуметтік желілерде брендті дамыту стратегиялары оқытылады.",
        desc_ru: "Управление IT-проектами (Agile/Scrum), продуктовая аналитика, SEO и стратегии продвижения бренда в социальных сетях.",
        desc_en: "IT project management (Agile/Scrum), product analytics, SEO, and brand promotion strategies in social networks.",
        video: ""
    }
];

const INITIAL_NEWS = [
    {
        id: "n1",
        category: "announcement",
        date: "2026-06-10",
        title_kk: "Қабылдау комиссиясы 2026 жұмысын бастады",
        title_ru: "Приемная комиссия 2026 начала работу",
        title_en: "Admission Campaign 2026 has Started",
        content_kk: "Құрметті абитуриенттер! NEO College 2026-2027 оқу жылына құжаттар қабылдау науқанының басталғанын хабарлайды. Өтініштер онлайн түрде де, колледж ғимаратында да қабылданады. Мемлекеттік гранттар саны биыл айтарлықтай көбейді! Сұрақтар бойынша біздің AI кеңесшімізден көмек сұрай аласыз.",
        content_ru: "Уважаемые абитуриенты! NEO College объявляет о старте приемной кампании на 2026-2027 учебный год. Заявления принимаются как онлайн, так и в здании колледжа. Количество государственных грантов в этом году значительно увеличилось! По любым вопросам можете обращаться к нашему ИИ-консультанту.",
        content_en: "Dear Applicants! NEO College announces the start of the admission campaign for the 2026-2027 academic year. Applications are accepted both online and at the college building. The number of state grants has increased significantly this year! Feel free to ask our AI assistant for any questions."
    },
    {
        id: "n2",
        category: "educational",
        date: "2026-06-05",
        title_kk: "EPAM компаниясымен жаңа серіктестік келісімі",
        title_ru: "Новое партнерское соглашение с компанией EPAM",
        title_en: "New Partnership Agreement with EPAM Systems",
        content_kk: "Колледж дирекциясы EPAM халықаралық IT компаниясымен ынтымақтастық туралы меморандумға қол қойды. Енді 3-4 курс студенттері EPAM зертханаларында тәжірибеден өтіп, үздіктері оқу бітірмей тұрып жұмысқа орналаса алады. Сондай-ақ бірлескен оқу бағдарламалары енгізіледі.",
        content_ru: "Дирекция колледжа подписала меморандум о сотрудничестве с международной IT-компанией EPAM. Теперь студенты 3-4 курсов смогут проходить практику в лабораториях EPAM, а лучшие - трудоустроиться до окончания учебы. Также будут внедрены совместные учебные программы.",
        content_en: "The college administration signed a memorandum of cooperation with the international IT company EPAM. Now 3rd and 4th-year students can undergo internships in EPAM laboratories, and the best can get hired before graduation. Joint educational programs will also be introduced."
    },
    {
        id: "n3",
        category: "sport",
        date: "2026-05-28",
        title_kk: "Студенттеріміз WorldSkills чемпионатында жеңіске жетті",
        title_ru: "Наши студенты победили в чемпионате WorldSkills",
        title_en: "Our Students Won at the WorldSkills Championship",
        content_kk: "Веб-технологиялар және Желілік басқару бағыты бойынша өткен қалалық WorldSkills чемпионатында NEO College студенттері 1-ші және 2-ші орындарды иеленді. Жеңімпаздарымызды құттықтаймыз және күзде өтетін Ұлттық кезеңде сәттілік тілейміз!",
        content_ru: "Студенты NEO College заняли 1-е и 2-е места на городском чемпионате WorldSkills по направлениям \"Веб-технологии\" и \"Сетевое администрирование\". Поздравляем наших победителей и желаем удачи на Национальном этапе осенью!",
        content_en: "NEO College students won 1st and 2nd places at the city WorldSkills championship in Web Technologies and Network Administration. Congratulations to our winners and good luck in the National Stage this autumn!"
    }
];

const INITIAL_PARTNERS = [
    { name: "Kaspi.kz", type_kk: "IT / Финтех компания", type_ru: "IT / Финтех компания", type_en: "IT / Fintech Company", x: 120, y: 150, address_kk: "Астана қ., Мәңгілік Ел 8", address_ru: "г. Астана, Мәнгилик Ел 8", address_en: "Astana city, Mangilik El 8", desc_kk: "Студенттерді әзірлеу және талдау бағыты бойынша тәжірибеге қабылдайды.", desc_ru: "Принимает студентов на практику по разработке и аналитике.", desc_en: "Accepts students for development and analytics internships." },
    { name: "BTS Digital", type_kk: "IT әзірлеу орталығы", type_ru: "Центр IT разработок", type_en: "IT Development Center", x: 280, y: 220, address_kk: "Астана қ., Қабанбай Батыр 45", address_ru: "г. Астана, Кабанбай Батыра 45", address_en: "Astana city, Kabanbay Batyr 45", desc_kk: "Мобильдік және жасанды интеллект өнімдерін жасау тәжірибесі.", desc_ru: "Практика по созданию мобильных и ИИ продуктов.", desc_en: "Internships for mobile development and AI product design." },
    { name: "EPAM Systems", type_kk: "Халықаралық IT компания", type_ru: "Международная IT компания", type_en: "International IT Corporation", x: 420, y: 110, address_kk: "Астана қ., Достық 18", address_ru: "г. Астана, Достык 18", address_en: "Astana city, Dostyk 18", desc_kk: "Бұлттық шешімдер және ірі бағдарламалық жүйелер тәжірибесі.", desc_ru: "Практика по облачным решениям и крупным софтверным системам.", desc_en: "Cloud solutions and enterprise system engineering internships." },
    { name: "Astana Hub", type_kk: "IT Стартаптар паркі", type_ru: "Технопарк IT-стартапов", type_en: "IT Startups Technopark", x: 550, y: 280, address_kk: "Астана қ., Мәңгілік Ел 55/8", address_ru: "г. Астана, Мәнгилик Ел 55/8", address_en: "Astana city, Mangilik El 55/8", desc_kk: "Студенттік стартаптарды инкубациялау және қолдау орталығы.", desc_ru: "Центр инкубации и поддержки студенческих стартапов.", desc_en: "Incubation center and support for student-led startups." }
];

const INITIAL_HISTORY = [
    { year: "2012", title_kk: "Колледждің негізі қаланды", title_ru: "Основание колледжа", title_en: "College Foundation", desc_kk: "Колледж алғаш рет IT және Компьютерлік технологиялар бағыты бойынша есігін айқара ашты.", desc_ru: "Колледж впервые открыл свои двери по направлению IT и Компьютерных технологий.", desc_en: "College opened its doors for the first time for IT and Computer Technologies majors." },
    { year: "2016", title_kk: "Халықаралық серіктестік", title_ru: "Международное партнерство", title_en: "International Partnership", desc_kk: "Cisco, Microsoft және Huawei академияларымен алғашқы келісімшарттарға қол қойылды.", desc_ru: "Подписаны первые соглашения с академиями Cisco, Microsoft и Huawei.", desc_en: "First agreements signed with Cisco, Microsoft, and Huawei academies." },
    { year: "2020", title_kk: "Цифрлық кампустың ашылуы", title_ru: "Открытие цифрового кампуса", title_en: "Digital Campus Launch", desc_kk: "Заманауи зертханалар, робототехника сыныптары мен жаңа оқу ғимараты пайдалануға берілді.", desc_ru: "Введены в эксплуатацию современные лаборатории, классы робототехники и новый учебный корпус.", desc_en: "State-of-the-art laboratories, robotics classrooms, and a new academic building were launched." },
    { year: "2025", title_kk: "Ең үздік цифрлық колледж мәртебесі", title_ru: "Статус лучшего цифрового колледжа", title_en: "Best Digital College Status", desc_kk: "Оқу-ағарту министрлігінің нұсқасы бойынша цифрландыру деңгейінен 1-ші орын иеленді.", desc_ru: "Занял 1-е место по уровню цифровизации по версии Министерства просвещения РК.", desc_en: "Ranked 1st in digitalization by the Ministry of Education of the Republic of Kazakhstan." }
];

const INITIAL_FAQS = [
    {
        q_kk: "Колледжге түсу үшін емтихан тапсыру қажет пе?",
        q_ru: "Нужно ли сдавать экзамены для поступления?",
        q_en: "Do I need to pass exams for admission?",
        a_kk: "Жоқ, IT және инженерия мамандықтары бойынша емтихан қажет емес. Қабылдау аттестаттың орташа балы негізінде конкурстық негізде өтеді.",
        a_ru: "Нет, для IT и инженерных специальностей экзамены не требуются. Зачисление проводится на конкурсной основе по среднему баллу аттестата.",
        a_en: "No, exams are not required for IT and engineering majors. Enrollment is conducted on a competitive basis based on the GPA of your school certificate."
    },
    {
        q_kk: "Грантқа қалай түсуге болады?",
        q_ru: "Как можно поступить на грант?",
        q_en: "How can I apply for a state grant?",
        a_kk: "Мемлекеттік гранттар конкурсы шілде-тамыз айларында өтеді. Негізгі көрсеткіш — аттестаттағы бейіндік пәндер (математика, физика/информатика) бойынша орташа балл. Неғұрлым жоғары болса, мүмкіндік соғұрлым көп.",
        a_ru: "Конкурс на государственные гранты проходит в июле-августе. Главный показатель — средний балл аттестата по профильным предметам (математика, физика/информатика). Чем он выше, тем больше шансов.",
        a_en: "The competition for state grants takes place in July-August. The main indicator is the GPA of your school certificate in profile subjects (Mathematics, Physics/Computer Science). The higher it is, the more chances you have."
    },
    {
        q_kk: "Жатақхана барлық студенттерге беріледі ме?",
        q_ru: "Предоставляется ли общежитие всем студентам?",
        q_en: "Is the dormitory available for all students?",
        a_kk: "Жатақханадан бірінші кезекте басқа қалалардан келген студенттерге, сондай-ақ әлеуметтік санаттағы отбасылардан шыққан жастарға орындар бөлінеді.",
        a_ru: "Места в общежитии распределяются в первую очередь для иногородних студентов, а также для молодежи из семей льготных социальных категорий.",
        a_en: "Dormitory places are allocated primarily to out-of-town students, as well as young people from families in social priority categories."
    }
];

const INITIAL_APPLICATIONS = [
    {
        id: "APP-4102",
        name: "Сәлімжан Бекзат Жасұланұлы",
        phone: "+7 (777) 123-45-67",
        email: "bekzat@gmail.com",
        specialty: "06130100 - Software Engineering",
        fileName: "attestat_scan.pdf",
        status: "approved",
        date: "2026-06-11 09:30"
    },
    {
        id: "APP-4103",
        name: "Смирнова Ирина Васильевна",
        phone: "+7 (701) 987-65-43",
        email: "ira_smirnova@mail.ru",
        specialty: "07140500 - Robotics and Automation",
        fileName: "udostoverenie.jpg",
        status: "pending",
        date: "2026-06-11 10:15"
    }
];

const INITIAL_COMMENTS = [
    { id: "c1", newsId: "n1", author: "Алихан", text: "Керемет жаңалық! Осы жылы құжат тапсырамын.", date: "2026-06-10" },
    { id: "c2", newsId: "n2", author: "IT_student", text: "EPAM-да тәжірибеден өту үлкен мүмкіндік. Біздің колледжге рақмет!", date: "2026-06-06" }
];

// Database Manager class
class DatabaseManager {
    constructor() {
        this.init();
    }

    init() {
        if (!localStorage.getItem("neo_specialties")) {
            localStorage.setItem("neo_specialties", JSON.stringify(INITIAL_SPECIALTIES));
        }
        if (!localStorage.getItem("neo_news")) {
            localStorage.setItem("neo_news", JSON.stringify(INITIAL_NEWS));
        }
        if (!localStorage.getItem("neo_partners")) {
            localStorage.setItem("neo_partners", JSON.stringify(INITIAL_PARTNERS));
        }
        if (!localStorage.getItem("neo_history")) {
            localStorage.setItem("neo_history", JSON.stringify(INITIAL_HISTORY));
        }
        if (!localStorage.getItem("neo_faqs")) {
            localStorage.setItem("neo_faqs", JSON.stringify(INITIAL_FAQS));
        }
        if (!localStorage.getItem("neo_applications")) {
            localStorage.setItem("neo_applications", JSON.stringify(INITIAL_APPLICATIONS));
        }
        if (!localStorage.getItem("neo_comments")) {
            localStorage.setItem("neo_comments", JSON.stringify(INITIAL_COMMENTS));
        }
    }

    // Specialties methods
    getSpecialties() {
        return JSON.parse(localStorage.getItem("neo_specialties"));
    }

    addSpecialty(specialty) {
        const specs = this.getSpecialties();
        specs.push({
            id: String(specs.length + 1),
            ...specialty
        });
        localStorage.setItem("neo_specialties", JSON.stringify(specs));
        return true;
    }

    // News methods
    getNews() {
        return JSON.parse(localStorage.getItem("neo_news"));
    }

    addNews(newsItem) {
        const news = this.getNews();
        news.unshift({
            id: "n" + (news.length + 1),
            date: new Date().toISOString().split('T')[0],
            ...newsItem
        });
        localStorage.setItem("neo_news", JSON.stringify(news));
        return true;
    }

    // Comments methods
    getComments(newsId) {
        const allComments = JSON.parse(localStorage.getItem("neo_comments")) || [];
        return allComments.filter(c => c.newsId === newsId);
    }

    addComment(newsId, author, text) {
        const allComments = JSON.parse(localStorage.getItem("neo_comments")) || [];
        allComments.push({
            id: "c" + (allComments.length + 1),
            newsId,
            author,
            text,
            date: new Date().toISOString().split('T')[0]
        });
        localStorage.setItem("neo_comments", JSON.stringify(allComments));
        return true;
    }

    // Partners Map
    getPartners() {
        return JSON.parse(localStorage.getItem("neo_partners"));
    }

    // History Timeline
    getHistory() {
        return JSON.parse(localStorage.getItem("neo_history"));
    }

    // FAQs list
    getFaqs() {
        return JSON.parse(localStorage.getItem("neo_faqs"));
    }

    // Applications methods
    getApplications() {
        return JSON.parse(localStorage.getItem("neo_applications")) || [];
    }

    addApplication(app) {
        const apps = this.getApplications();
        const newApp = {
            id: "APP-" + Math.floor(1000 + Math.random() * 9000),
            date: new Date().toISOString().replace('T', ' ').substring(0, 16),
            status: "pending",
            ...app
        };
        apps.unshift(newApp);
        localStorage.setItem("neo_applications", JSON.stringify(apps));
        return newApp;
    }

    updateApplicationStatus(appId, status) {
        const apps = this.getApplications();
        const index = apps.findIndex(a => a.id === appId);
        if (index !== -1) {
            apps[index].status = status;
            localStorage.setItem("neo_applications", JSON.stringify(apps));
            return true;
        }
        return false;
    }
}

export const db = new DatabaseManager();
export default db;

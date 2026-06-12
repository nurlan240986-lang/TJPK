/* ==========================================================================
   NEO COLLEGE - AI CHAT CONSULTANT (CLIENT-SIDE RULE MATCHING)
   ========================================================================== */

// Knowledge base with responses in KK, RU, EN
const KNOWLEDGE_BASE = {
    greetings: {
        keywords: {
            kk: ["сәлем", "салем", "ассалаума", "ассаламу", "кеш жарық", "қайырлы күн"],
            ru: ["привет", "здравствуй", "добрый день", "добрый вечер", "салют"],
            en: ["hello", "hi", "hey", "good morning", "good afternoon"]
        },
        responses: {
            kk: "Сәлеметсіз бе! Мен NEO College-тің виртуалды AI кеңесшісімін. Сізге қабылдау комиссиясы, мамандықтар немесе жатақхана туралы сұрақтарға жауап беруге дайынмын. Не білгіңіз келеді?",
            ru: "Здравствуйте! Я виртуальный ИИ-консультант NEO College. Готов ответить на ваши вопросы о приемной комиссии, специальностях или общежитии. Что вас интересует?",
            en: "Hello! I am the virtual AI advisor for NEO College. I'm ready to answer your questions about the admission process, majors, or the dormitory. How can I help you today?"
        }
    },
    specialties: {
        keywords: {
            kk: ["мамандық", "қандай оқу", "пәндер", "не оқытады", "мамандык"],
            ru: ["специальност", "какие профессии", "профессии", "направления", "обучение"],
            en: ["major", "specialty", "specialities", "courses", "what to study", "career"]
        },
        responses: {
            kk: "NEO College келесі инновациялық мамандықтарды ұсынады:\n1. 💻 **Бағдарламалық қамтамасыз етуді әзірлеу** (IT)\n2. 🤖 **Робототехника және автоматтандыру**\n3. 🔌 **Электроника және схематехника**\n4. 🌐 **Веб-бағдарламалау және Дизайн**\n5. 🛡️ **Желілік технологиялар және Киберқауіпсіздік**\n6. 📊 **Цифрлық Менеджмент**\n\nТолығырақ білу үшін кез келген мамандық атын жазыңыз немесе «Мамандықтар» парақшасына өтіңіз.",
            ru: "NEO College предлагает следующие инновационные специальности:\n1. 💻 **Разработка программного обеспечения** (IT)\n2. 🤖 **Робототехника и автоматизация**\n3. 🔌 **Электроника и схемотехника**\n4. 🌐 **Веб-программирование и Дизайн**\n5. 🛡️ **Сетевые технологии и Кибербезопасность**\n6. 📊 **Цифровой Менеджмент**\n\nДля подробностей напишите название специальности или перейдите на страницу «Специальности».",
            en: "NEO College offers the following innovative majors:\n1. 💻 **Software Engineering** (IT)\n2. 🤖 **Robotics and Automation**\n3. 🔌 **Electronics and Circuit Engineering**\n4. 🌐 **Web Development and Design**\n5. 🛡️ **Network Technologies and Cybersecurity**\n6. 📊 **Digital Management**\n\nFor details, write the name of any major or visit the 'Specialties' page."
        }
    },
    grants: {
        keywords: {
            kk: ["грант", "тегін оқу", "гранттар", "бюджет"],
            ru: ["грант", "бесплатное", "бюджет", "бесплатно"],
            en: ["grant", "scholarship", "free tuition", "free education", "state grant"]
        },
        responses: {
            kk: "Биыл біздің колледжде **450 мемлекеттік грант** бөлінген! Грантқа түсу үшін негізгі көрсеткіш — аттестаттың орташа балы. Конкурс шілде-тамыз айларында өтеді. Информатика және Математика пәндерінің бағалары маңызды.",
            ru: "В этом году в нашем колледже выделено **450 государственных грантов**! Главный критерий для получения гранта — средний балл аттестата. Конкурс проходит в июле-августе. Оценки по математике и информатике имеют приоритет.",
            en: "This year, our college has allocated **450 state grants**! The main criteria for getting a grant is your school certificate GPA. The competition runs in July-August. Grades in Math and Computer Science are highly important."
        }
    },
    documents: {
        keywords: {
            kk: ["құжат", "кужат", "не өткіземіз", "қандай кағаз", "кағаздар", "тизім", "тізім"],
            ru: ["документ", "какие документы", "список документов", "справка", "паспорт", "аттестат"],
            en: ["document", "documents", "required papers", "what is needed", "apply papers", "certificate"]
        },
        responses: {
            kk: "Оқуға түсу үшін қажетті құжаттар:\n1. Өтініш (колледжде немесе сайтта онлайн)\n2. Аттестат (түпнұсқа)\n3. № 075-У медициналық анықтамасы\n4. 4 фотосурет (3х4 см)\n5. Жеке куәлік немесе туу туралы куәлік көшірмесі\n\nОларды «Қабылдау комиссиясы» бөлімінде онлайн жүктей аласыз.",
            ru: "Документы для поступления:\n1. Заявление (в колледже или онлайн на сайте)\n2. Аттестат (оригинал)\n3. Мед. справка формы № 075-У\n4. 4 фотографии (3х4 см)\n5. Копия удостоверения личности или свидетельства о рождении\n\nВы можете загрузить их онлайн в разделе «Приемная комиссия».",
            en: "Documents required for admission:\n1. Application form (filled online or at college)\n2. School certificate (original)\n3. Medical certificate Form № 075-U\n4. 4 photos (size 3x4 cm)\n5. Copy of ID card or birth certificate\n\nYou can upload these documents online in the 'Admission' section."
        }
    },
    deadlines: {
        keywords: {
            kk: ["мерзім", "уақыт", "қашанға дейін", "кашанға", "басталады", "аяқталады", "мерзим"],
            ru: ["срок", "когда прием", "до какого", "дата", "когда заканчивается", "начало приема"],
            en: ["deadline", "date", "when start", "schedule", "when ends", "period", "until when"]
        },
        responses: {
            kk: "Құжаттарды қабылдау мерзімдері:\n• Басталуы: **20 маусым**\n• Аяқталуы: **25 тамыз**\n• Шығармашылық емтихандар (қажет болса): 15 шілде - 20 тамыз аралығында.\n• Қабылдау бұйрығы: 25-31 тамыз аралығында шығады.",
            ru: "Сроки приема документов:\n• Начало: **20 июня**\n• Окончание: **25 августа**\n• Творческие экзамены (при наличии): с 15 июля по 20 августа.\n• Приказ о зачислении: с 25 по 31 августа.",
            en: "Important dates & deadlines:\n• Submission starts: **June 20**\n• Submission deadline: **August 25**\n• Creative tests (if applicable): July 15 - August 20.\n• Enrollment orders: August 25 - August 31."
        }
    },
    dormitory: {
        keywords: {
            kk: ["жатақхана", "жатакхана", "бөлме", "орын бар ма", "комната", "жататын орын"],
            ru: ["общежитие", "общага", "где жить", "жилье", "комната в общежитии", "проживание"],
            en: ["dormitory", "dorm", "hostel", "accommodation", "living room", "where to stay", "housing"]
        },
        responses: {
            kk: "Колледжде заманауи **450 орындық жатақхана** бар. Оқу ғимаратының қасында орналасқан. Ішінде жоғары жылдамдықты Wi-Fi, спортзал, ас үй және кір жуу бөлмелері бар. Айлық төлемі — **15,000 ₸**. Толығырақ ақпаратты «Жатақхана» парақшасындағы 360° турдан көре аласыз.",
            ru: "В колледже есть современное **общежитие на 450 мест** рядом с учебным корпусом. Внутри имеются высокоскоростной Wi-Fi, спортзал, кухни и прачечные. Ежемесячная оплата — **15,000 ₸**. Посмотреть комнаты можно в 360° туре на странице «Общежитие».",
            en: "The college has a modern **450-bed dormitory** located next to the campus. Amenities include high-speed Wi-Fi, a gym, shared kitchens, and laundry facilities. The monthly fee is **15,000 KZT**. Check out rooms via the 360° virtual tour in our 'Dormitory' section."
        }
    },
    pricing: {
        keywords: {
            kk: ["бағасы", "оқу ақысы", "қанша тұрады", "акша", "ақылы", "оку акысы", "багасы"],
            ru: ["стоимость", "сколько стоит", "платное", "цена обучения", "оплата", "платное отделение"],
            en: ["price", "cost", "tuition fee", "how much", "fees", "paid education"]
        },
        responses: {
            kk: "Ақылы негізде оқу құны таңдалған мамандыққа байланысты жылына **350,000 ₸** мен **450,000 ₸** аралығында. Оқу ақысын екіге бөліп (семестр сайын) немесе ай сайын төлеу мүмкіндігі бар.",
            ru: "Стоимость платного обучения составляет от **350,000 ₸** до **450,000 ₸** в год в зависимости от специальности. Есть возможность оплаты по семестрам или помесячно.",
            en: "The tuition fee for paid programs ranges from **350,000 KZT** to **450,000 KZT** per year depending on the major. Installment payments (per semester or monthly) are available."
        }
    },
    contacts: {
        keywords: {
            kk: ["байланыс", "телефон", "мекенжай", "адрес", "пошта", "номер", "карта"],
            ru: ["контакты", "телефон", "адрес", "почта", "номер телефона", "где находится"],
            en: ["contact", "phone", "address", "email", "number", "location", "map"]
        },
        responses: {
            kk: "Біздің байланыс мәліметтеріміз:\n• 📍 Мекенжай: Астана қаласы, Мәңгілік Ел даңғылы, 55\n• 📞 Телефондар: +7 (7172) 55-00-55, +7 (707) 555-00-55\n• ✉️ Email: info@neocollege.edu.kz\n• 💬 Толық ақпарат «Байланыс» бөлімінде бар.",
            ru: "Наши контактные данные:\n• 📍 Адрес: г. Астана, проспект Мәңгілік Ел, 55\n• 📞 Телефоны: +7 (7172) 55-00-55, +7 (707) 555-00-55\n• ✉️ Email: info@neocollege.edu.kz\n• 💬 Полная информация доступна в разделе «Контакты».",
            en: "Our contact details:\n• 📍 Address: 55 Mangilik El Avenue, Astana city\n• 📞 Phone: +7 (7172) 55-00-55, +7 (707) 555-00-55\n• ✉️ Email: info@neocollege.edu.kz\n• 💬 More information is available on our 'Contacts' page."
        }
    }
};

// Help helper triggers
const FALLBACK_RESPONSES = {
    kk: "Кешіріңіз, сұрағыңызды толық түсінбедім. Мына тақырыптардың бірін таңдап көріңіз немесе басқаша сұраңыз:\n• *Мамандықтар* (қандай мамандықтар бар)\n• *Құжаттар* (қандай құжаттар керек)\n• *Гранттар* (тегін оқу шарттары)\n• *Жатақхана* (орындар мен бағасы)\n• *Байланыс* (телефон, мекенжай)",
    ru: "Извините, я не совсем понял ваш вопрос. Пожалуйста, выберите одну из тем ниже или переформулируйте вопрос:\n• *Специальности* (какие есть профессии)\n• *Документы* (что нужно для поступления)\n• *Гранты* (условия бесплатного обучения)\n• *Общежитие* (места и цены)\n• *Контакты* (телефон, адрес)",
    en: "Sorry, I didn't quite get that. Please select one of the topics below or rephrase your question:\n• *Specialties* (available majors)\n• *Documents* (required documents)\n• *Grants* (scholarship requirements)\n• *Dormitory* (capacity & fees)\n• *Contacts* (phone & address)"
};

class AIConsultant {
    constructor() {
        this.history = [];
    }

    // Process a user text query and return a string response
    query(textInput, lang = "kk") {
        const text = textInput.toLowerCase().trim();
        this.history.push({ role: "user", text: textInput });

        // Search in Knowledge Base
        for (const [topic, data] of Object.entries(KNOWLEDGE_BASE)) {
            const keywords = data.keywords[lang] || [];
            // Check if any keyword matches
            const isMatch = keywords.some(keyword => text.includes(keyword));
            if (isMatch) {
                const response = data.responses[lang];
                this.history.push({ role: "bot", text: response });
                return response;
            }
        }

        // Specific major subquery matching
        const majorsResponse = this.checkSpecificMajors(text, lang);
        if (majorsResponse) {
            this.history.push({ role: "bot", text: majorsResponse });
            return majorsResponse;
        }

        // Fallback response
        const fallback = FALLBACK_RESPONSES[lang];
        this.history.push({ role: "bot", text: fallback });
        return fallback;
    }

    checkSpecificMajors(text, lang) {
        // Simple matchers for individual majors
        const majors = {
            it: {
                keywords: {
                    kk: ["бағдарламалау", "it", "софт", "код", "developer", "программист"],
                    ru: ["программирование", "it", "разработка", "код", "девелопер", "программист"],
                    en: ["programming", "software", "it", "developer", "coding", "programmer"]
                },
                responses: {
                    kk: "💻 **Бағдарламалық қамтамасыз етуді әзірлеу** мамандығы:\n• Код: 06130100\n• Мерзімі: 3 жыл 10 ай\n• Гранттар: 120\n• Бұл мамандықта Python, JavaScript, Java тілдерін және веб/мобильді қосымшалар жасауды үйренесіз. Сұраныс өте жоғары!",
                    ru: "💻 Специальность **Разработка программного обеспечения**:\n• Код: 06130100\n• Срок: 3 года 10 месяцев\n• Гранты: 120\n• Вы изучите языки Python, JavaScript, Java и научитесь создавать веб- и мобильные приложения. Спрос огромен!",
                    en: "💻 **Software Engineering** major:\n• Code: 06130100\n• Duration: 3 years 10 months\n• Grants: 120\n• You will study Python, JavaScript, Java, and learn to build web & mobile applications. Extremely high demand!"
                }
            },
            robotics: {
                keywords: {
                    kk: ["робот", "автоматтандыру", "мехатроника", "ардуино", "arduino"],
                    ru: ["робот", "автоматизация", "мехатроника", "ардуино", "arduino"],
                    en: ["robot", "robotics", "automation", "mechatronics", "arduino"]
                },
                responses: {
                    kk: "🤖 **Робототехника және автоматтандыру** мамандығы:\n• Код: 07140500\n• Мерзімі: 3 жыл 10 ай\n• Гранттар: 60\n• Студенттер роботтарды бағдарламалауды, 3D басып шығаруды және микроконтроллерлермен өндірістік процестерді автоматтандыруды үйренеді.",
                    ru: "🤖 Специальность **Робототехника и автоматизация**:\n• Код: 07140500\n• Срок: 3 года 10 месяцев\n• Гранты: 60\n• Студенты учатся программировать роботов, осваивают 3D-печать и автоматизацию производственных процессов на микроконтроллерах.",
                    en: "🤖 **Robotics and Automation** major:\n• Code: 07140500\n• Duration: 3 years 10 months\n• Grants: 60\n• Students learn to program robots, master 3D printing, and automate industrial processes using microcontrollers."
                }
            },
            cybersecurity: {
                keywords: {
                    kk: ["желі", "киберқауіпсіздік", "қауіпсіздік", "хакер", "защита", "cisco"],
                    ru: ["сетевые", "кибербезопасность", "хакер", "безопасность", "защита", "cisco"],
                    en: ["network", "cybersecurity", "security", "hacker", "cisco", "network administrator"]
                },
                responses: {
                    kk: "🛡️ **Желілік технологиялар және Киберқауіпсіздік** мамандығы:\n• Код: 06120100\n• Мерзімі: 3 жыл 10 ай\n• Гранттар: 90\n• Cisco және Huawei құрылғыларында желіні баптау, Linux/Windows серверлерін басқару және хакерлік шабуылдардан қорғау дағдылары оқытылады.",
                    ru: "🛡️ Специальность **Сетевые технологии и Кибербезопасность**:\n• Код: 06120100\n• Срок: 3 года 10 месяцев\n• Гранты: 90\n• Обучение настройке сетей на оборудовании Cisco/Huawei, администрированию Linux/Windows серверов и защите от хакерских атак.",
                    en: "🛡️ **Network Technologies and Cybersecurity** major:\n• Code: 06120100\n• Duration: 3 years 10 months\n• Grants: 90\n• Training includes setting up networks on Cisco/Huawei, Linux/Windows administration, and defense against hacking attempts."
                }
            }
        };

        for (const [key, data] of Object.entries(majors)) {
            const keywords = data.keywords[lang] || [];
            const isMatch = keywords.some(keyword => text.includes(keyword));
            if (isMatch) {
                return data.responses[lang];
            }
        }
        return null;
    }
}

export const aiConsultant = new AIConsultant();
export default aiConsultant;

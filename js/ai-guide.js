/* ==========================================================================
   NEO COLLEGE - AI VIRTUAL SPEAKING GUIDE (WEB SPEECH SYNTHESIS API)
   ========================================================================== */

const GUIDE_SCRIPTS = {
    home: {
        kk: "Болашақ цифрлық NEO College платформасына қош келдіңіз! Мұнда сіз озық IT, робототехника және киберқауіпсіздік мамандықтарын оқи аласыз. Таңдау жасау үшін менімен чатта сөйлесіңіз немесе мамандық тестінен өтіңіз.",
        ru: "Добро пожаловать на цифровую платформу NEO College! Здесь вы можете обучиться передовым специальностям в IT, робототехнике и кибербезопасности. Пройдите наш интеллектуальный тест или задайте мне вопрос в чате.",
        en: "Welcome to the digital platform of NEO College! Here you can study cutting-edge majors in IT, robotics, and cybersecurity. Chat with me or take the career test to find your perfect fit."
    },
    about: {
        kk: "Біздің колледж екі мың он екінші жылы құрылған. Екі мың жиырма бес жылы Оқу-ағарту министрлігінің нұсқасы бойынша Қазақстандағы ең үздік цифрлық колледж мәртебесін алдық. Біздің түлектердің тоқсан сегіз пайызы жұмысқа орналасады.",
        ru: "Наш колледж основан в две тысячи двенадцатом году. В две тысячи двадцать пятом году мы признаны лучшим цифровым коллеждем Казахстана. Девяносто восемь процентов наших выпускников успешно трудоустраиваются.",
        en: "Our college was founded in twenty twelve. In twenty twenty-five, we were recognized as the best digital college in Kazakhstan. Ninety-eight percent of our graduates find jobs within three months."
    },
    specialties: {
        kk: "Мамандықтар бөліміне қош келдіңіз. Мұнда бағдарламалау, роботтар жинау, желілерді баптау және цифрлық менеджмент сияқты алты түрлі бағыт бар. Толық оқу мерзімі мен грант санын білу үшін мамандық карточкасын басыңыз.",
        ru: "Добро пожаловать в отделение специальностей. У нас представлено шесть направлений, включая программирование, робототехнику, сетевые технологии и цифровой бизнес. Нажмите на карточку, чтобы узнать детали.",
        en: "Welcome to the department of majors. We offer six distinct programs including programming, robotics, networking, and digital management. Click any card to view study duration and grants."
    },
    admission: {
        kk: "Қабылдау комиссиясы құжаттарды жиырмасыншы маусым мен жиырма бесінші тамыз аралығында қабылдайды. Өтінімді осы бетте онлайн тапсыра аласыз. Сұрақтарыңыз болса, төмендегі жиі қойылатын сұрақтарды оқыңыз.",
        ru: "Приемная комиссия принимает документы с двадцатого июня по двадцать пятое августа. Вы можете подать заявление онлайн прямо на этой странице. При возникновении вопросов изучите наш раздел часто задаваемых вопросов.",
        en: "The admission campaign is open from June twentieth to August twenty-fifth. You can submit your application online right on this page. If you have questions, check out our FAQ accordion below."
    },
    internships: {
        kk: "Біз Каспи, Бэ Тэ Эс Диджитал, Епам және Астана Хаб сияқты ірі IT компаниялармен серіктеспіз. Картадағы белгілерді басып, тәжірибеден өту орындары туралы толық ақпаратты оқи аласыз.",
        ru: "Мы сотрудничаем с такими компаниями, как Каспи, Бэ Тэ Эс Диджитал, Епам и Астана Хаб. Нажмите на маркеры на карте, чтобы узнать подробности о местах прохождения производственной практики.",
        en: "We partner with leading tech companies like Kaspi, BTS Digital, EPAM, and Astana Hub. Click on the map markers to view detailed information about student internship opportunities."
    },
    dormitory: {
        kk: "Біздің жатақхана төрт жүз елу орынға арналған және айына он бес мың теңгені құрайды. Бөлмелердің ішкі жағдайын көру үшін осы беттегі үш жүз алпыс градустық виртуалды турды айналдырып көріңіз.",
        ru: "Наше общежитие рассчитано на четыреста пятьдесят мест, стоимость составляет пятнадцать тысяч тенге в месяц. Чтобы осмотреть комнаты, воспользуйтесь интерактивным виртуальным туром на триста шестьдесят градусов.",
        en: "Our modern dormitory accommodates four hundred fifty students and costs fifteen thousand tenge per month. Rotate the three hundred sixty degree virtual tour on this page to explore the living rooms."
    },
    gallery: {
        kk: "Галереяда біздің оқу зертханаларымыздың, студенттік өмірдің және спорттық жарыстардың қызықты фото мен видео есептері жинақталған. Сүзгі арқылы қажетті шараны таңдай аласыз.",
        ru: "В галерее собраны фото- и видеоотчеты о наших учебных лабораториях, студенческой жизни и спортивных соревнованиях. Используйте фильтры для выбора нужного альбома.",
        en: "The gallery features photo and video records of our educational laboratories, student life, and sports championships. Use filter buttons to browse specific albums."
    },
    news: {
        kk: "Мұнда біздің соңғы жетістіктеріміз бен маңызды оқиғаларымыз жарияланады. Мақаланы оқу үшін оны басыңыз, сонымен қатар төменде өз пікіріңізді қалдыра аласыз.",
        ru: "Здесь публикуются наши последние достижения и важные события. Нажмите на новость, чтобы прочитать полный текст, также вы можете оставить свой комментарий.",
        en: "This section contains our latest achievements and announcements. Click any news card to read the full article and feel free to leave your comments at the bottom."
    },
    contacts: {
        kk: "Біз Астана қаласы, Мәңгілік Ел даңғылы, елу бес мекенжайында орналасқанбыз. Осы беттегі кері байланыс формасы арқылы сұрақ жолдауыңызға немесе QR кодты сканерлеп, сайтты достарыңызбен бөлісуге болады.",
        ru: "Мы находимся по адресу: город Астана, проспект Мәнгилик Ел, пятьдесят пять. Отправьте нам сообщение через форму обратной связи или отсканируйте ку эр код, чтобы поделиться сайтом с друзьями.",
        en: "We are located at fifty-five Mangilik El Avenue, Astana. Send us a message via the feedback form or scan the QR code to share our digital platform with your friends."
    }
};

class AIVirtualGuide {
    constructor() {
        this.synth = window.speechSynthesis;
        this.utterance = null;
        this.speaking = false;
        this.currentLang = "kk";
        this.currentPage = "home";
        
        // DOM bindings
        this.widget = null;
        this.textEl = null;
        this.playPauseBtn = null;
        this.stopBtn = null;
    }

    bindDOM(widgetId, textElId, playPauseBtnId, stopBtnId) {
        this.widget = document.getElementById(widgetId);
        this.textEl = document.getElementById(textElId);
        this.playPauseBtn = document.getElementById(playPauseBtnId);
        this.stopBtn = document.getElementById(stopBtnId);
        
        this.setupSpeechEvents();
    }

    setupSpeechEvents() {
        if (!this.synth) return;
        
        // Listen for speech finish
        this.synth.addEventListener('voiceschanged', () => {
            // Optional trigger
        });
    }

    // Speak text according to page and language
    speak(page, lang) {
        if (!this.synth) return;
        
        this.synth.cancel(); // Stop any current speech
        
        this.currentPage = page;
        this.currentLang = lang;
        
        const scriptText = (GUIDE_SCRIPTS[page] && GUIDE_SCRIPTS[page][lang]) || GUIDE_SCRIPTS.home[lang];
        
        // Update bubble UI text
        if (this.textEl) {
            this.textEl.innerText = scriptText;
        }

        this.utterance = new SpeechSynthesisUtterance(scriptText);
        
        // Select appropriate voice
        this.setLanguageVoice(lang);

        this.utterance.onstart = () => {
            this.speaking = true;
            this.widget.classList.add("speaking");
            this.updateControlsUI();
        };

        this.utterance.onend = () => {
            this.speaking = false;
            this.widget.classList.remove("speaking");
            this.updateControlsUI();
        };

        this.utterance.onerror = (e) => {
            console.error("SpeechSynthesis error:", e);
            this.speaking = false;
            this.widget.classList.remove("speaking");
            this.updateControlsUI();
        };

        this.synth.speak(this.utterance);
    }

    setLanguageVoice(lang) {
        if (!this.utterance || !this.synth) return;
        
        const voices = this.synth.getVoices();
        let voiceLocale = "kk-KZ";
        
        if (lang === "ru") {
            voiceLocale = "ru-RU";
        } else if (lang === "en") {
            voiceLocale = "en-US";
        }

        // Try to find exact locale match
        let selectedVoice = voices.find(v => v.lang === voiceLocale || v.lang.startsWith(lang));
        
        // Fallback checks
        if (!selectedVoice && lang === "kk") {
            // If Kazakh voice is missing, fall back to Russian voice with accent
            selectedVoice = voices.find(v => v.lang.startsWith("ru"));
        }
        if (!selectedVoice) {
            selectedVoice = voices.find(v => v.lang.startsWith("en")) || voices[0];
        }

        if (selectedVoice) {
            this.utterance.voice = selectedVoice;
            this.utterance.lang = selectedVoice.lang;
        }
        
        // Set pacing
        this.utterance.rate = lang === "kk" ? 0.95 : 1.0; 
        this.utterance.pitch = 1.1; // Friendly higher tone
    }

    playPause() {
        if (!this.synth) return;
        
        if (this.synth.speaking) {
            if (this.synth.paused) {
                this.synth.resume();
                this.speaking = true;
                this.widget.classList.add("speaking");
            } else {
                this.synth.pause();
                this.speaking = false;
                this.widget.classList.remove("speaking");
            }
        } else {
            // Start speaking current page
            this.speak(this.currentPage, this.currentLang);
        }
        this.updateControlsUI();
    }

    stop() {
        if (!this.synth) return;
        this.synth.cancel();
        this.speaking = false;
        this.widget.classList.remove("speaking");
        this.updateControlsUI();
    }

    updateControlsUI() {
        if (!this.playPauseBtn) return;
        const icon = this.playPauseBtn.querySelector("i");
        
        if (this.synth.speaking && !this.synth.paused) {
            icon.setAttribute("data-lucide", "pause");
            this.playPauseBtn.classList.add("active");
        } else {
            icon.setAttribute("data-lucide", "play");
            this.playPauseBtn.classList.remove("active");
        }
        // Force lucide to render
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }
}

// Export singleton instance
export const aiVirtualGuide = new AIVirtualGuide();
export default aiVirtualGuide;

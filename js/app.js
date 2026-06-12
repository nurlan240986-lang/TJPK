/* ==========================================================================
   NEO COLLEGE - MAIN APPLICATION SCRIPT & EVENT ORCHESTRATOR
   ========================================================================== */

import { translations } from './translations.js';
import { db } from './db.js';
import { aiConsultant } from './ai-advisor.js';
import { aiCareerTest } from './ai-test.js';
import { aiVirtualGuide } from './ai-guide.js';
import { dormitory360 } from './dormitory-360.js';
import { practiceMap } from './practice-map.js';
import { qrCodeGen } from './qrcode-gen.js';

// Application State
let currentLang = localStorage.getItem("neo_lang") || "kk";
let isDarkTheme = !document.body.classList.contains("light-theme");
let isGuideActive = false;
let isAdminLoggedIn = localStorage.getItem("neo_admin_logged") === "true";

// Elements cache
const themeToggle = document.getElementById("theme-toggle");
const langBtn = document.getElementById("lang-btn");
const currentLangText = document.getElementById("current-lang");
const langDropdown = document.getElementById("lang-dropdown");
const navMenu = document.getElementById("nav-menu");
const mobileToggle = document.getElementById("mobile-toggle");
const adminQuickBtn = document.getElementById("admin-quick-btn");
const adminNavLink = document.querySelector(".admin-nav-link");

// Initialize application
document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initLanguage();
    initRouter();
    initSpecialties();
    initAdmissionPage();
    initInternshipsPage();
    initDormitoryPage();
    initGalleryPage();
    initNewsPage();
    initContactsPage();
    initAdminPanel();
    initAILounge();
    initPushNotifications();
    
    // Smooth scrolling header
    window.addEventListener("scroll", () => {
        const header = document.querySelector(".header");
        if (window.scrollY > 20) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // Mobile Navigation burger menu
    mobileToggle.addEventListener("click", () => {
        navMenu.classList.toggle("active");
        mobileToggle.querySelector(".menu-open").style.display = navMenu.classList.contains("active") ? "none" : "block";
        mobileToggle.querySelector(".menu-close").style.display = navMenu.classList.contains("active") ? "block" : "none";
    });

    // Close mobile nav when link is clicked
    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");
            mobileToggle.querySelector(".menu-open").style.display = "block";
            mobileToggle.querySelector(".menu-close").style.display = "none";
        });
    });

    // Lucide Icons initialization
    if (window.lucide) {
        window.lucide.createIcons();
    }
});

/* ==========================================================================
   THEME MANAGER
   ========================================================================== */
function initTheme() {
    const savedTheme = localStorage.getItem("neo_theme");
    if (savedTheme === "light") {
        document.body.classList.remove("dark-theme");
        document.body.classList.add("light-theme");
        isDarkTheme = false;
    } else {
        document.body.classList.remove("light-theme");
        document.body.classList.add("dark-theme");
        isDarkTheme = true;
    }

    themeToggle.addEventListener("click", () => {
        if (isDarkTheme) {
            document.body.classList.remove("dark-theme");
            document.body.classList.add("light-theme");
            localStorage.setItem("neo_theme", "light");
            isDarkTheme = false;
        } else {
            document.body.classList.remove("light-theme");
            document.body.classList.add("dark-theme");
            localStorage.setItem("neo_theme", "dark");
            isDarkTheme = true;
        }
        // Regenerate QR on color scheme change
        qrCodeGen.generate("page-qr-canvas", window.location.href, isDarkTheme ? "#060814" : "#ffffff", isDarkTheme ? "#00f0ff" : "#0f766e");
    });
}

/* ==========================================================================
   LANGUAGE MANAGER (i18n)
   ========================================================================== */
function initLanguage() {
    // Current lang text
    currentLangText.innerText = currentLang.toUpperCase();
    updateTranslations();

    // Toggle Dropdown
    langBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        langDropdown.classList.toggle("open");
    });

    document.addEventListener("click", () => {
        langDropdown.classList.remove("open");
    });

    // Set Language Option
    document.querySelectorAll(".lang-option").forEach(opt => {
        opt.addEventListener("click", () => {
            const selected = opt.getAttribute("data-lang");
            currentLang = selected;
            localStorage.setItem("neo_lang", selected);
            currentLangText.innerText = selected.toUpperCase();
            
            // Trigger UI updates
            updateTranslations();
            practiceMap.updateLanguage(selected);
            
            // Refresh components that require dynamic texts
            initSpecialties();
            initNewsPage();
            initAdmissionPage();
            initDormitoryPage();
            
            if (window.lucide) window.lucide.createIcons();
        });
    });
}

function updateTranslations() {
    const dict = translations[currentLang];
    if (!dict) return;

    // Search for data-translate elements
    document.querySelectorAll("[data-translate]").forEach(el => {
        const key = el.getAttribute("data-translate");
        if (dict[key]) {
            el.innerText = dict[key];
        }
    });

    // Search placeholders
    document.querySelectorAll("[data-translate-placeholder]").forEach(el => {
        const key = el.getAttribute("data-translate-placeholder");
        if (dict[key]) {
            el.setAttribute("placeholder", dict[key]);
        }
    });
}

/* ==========================================================================
   CLIENT-SIDE ROUTER
   ========================================================================== */
function initRouter() {
    const handleRoute = () => {
        const hash = window.location.hash || "#home";
        const pageKey = hash.replace("#", "");
        
        // Check if page element exists
        const targetSection = document.getElementById(`page-${pageKey}`);
        if (!targetSection) return;

        // Hide all pages
        document.querySelectorAll(".page-section").forEach(sec => {
            sec.classList.remove("active");
        });

        // Show active page
        targetSection.classList.add("active");

        // Set navbar active class
        document.querySelectorAll(".nav-link").forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === hash) {
                link.classList.add("active");
            }
        });

        // Trigger Voice Guide speak when page changes (if guide is active)
        if (isGuideActive) {
            aiVirtualGuide.speak(pageKey, currentLang);
        }

        // Trigger stats animation if home
        if (pageKey === "home") {
            animateStatsCounters();
        }

        // Scroll to top
        window.scrollTo(0, 0);
    };

    window.addEventListener("hashchange", handleRoute);
    // Initial trigger
    handleRoute();
}

/* ==========================================================================
   HOME PAGE - STATS COUNTER ANIMATION
   ========================================================================== */
function animateStatsCounters() {
    const counterElements = document.querySelectorAll(".stat-card-num");
    counterElements.forEach(el => {
        const targetVal = parseInt(el.getAttribute("data-val"));
        let currentVal = 0;
        const duration = 1500; // ms
        const increment = targetVal / (duration / 30);
        
        el.innerText = "0+";

        const interval = setInterval(() => {
            currentVal += increment;
            if (currentVal >= targetVal) {
                el.innerText = targetVal + "+";
                clearInterval(interval);
            } else {
                el.innerText = Math.floor(currentVal) + "+";
            }
        }, 30);
    });
}

/* ==========================================================================
   SPECIALTIES (MAJORS) RENDER & SLIDER
   ========================================================================== */
function initSpecialties() {
    const specialties = db.getSpecialties();
    
    // 1. RENDER SLIDER ITEMS (Home Page)
    const sliderTrack = document.getElementById("specialties-slider-track");
    if (sliderTrack) {
        let sliderHTML = "";
        // Take top 4 for home slider
        specialties.slice(0, 4).forEach(spec => {
            sliderHTML += createSpecialtyCardMarkup(spec);
        });
        sliderTrack.innerHTML = sliderHTML;
    }

    // Bind Home Slider Navigation
    const nextBtn = document.getElementById("slider-next");
    const prevBtn = document.getElementById("slider-prev");
    let currentSlide = 0;

    if (nextBtn && prevBtn && sliderTrack) {
        const slideWidth = 340; // Card w(320) + gap(20)
        
        nextBtn.addEventListener("click", () => {
            const maxSlides = specialties.length - 2;
            if (currentSlide < maxSlides) {
                currentSlide++;
                sliderTrack.style.transform = `translateX(-${currentSlide * slideWidth}px)`;
            }
        });

        prevBtn.addEventListener("click", () => {
            if (currentSlide > 0) {
                currentSlide--;
                sliderTrack.style.transform = `translateX(-${currentSlide * slideWidth}px)`;
            }
        });
    }

    // 2. RENDER GRID (Specialties Page)
    const gridContainer = document.getElementById("specialties-grid-container");
    if (gridContainer) {
        renderSpecialtiesGrid(specialties);
    }

    // Bind Filter Buttons (Specialties Page)
    const filterContainer = document.getElementById("specialty-filter-btns");
    if (filterContainer) {
        filterContainer.querySelectorAll(".filter-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                filterContainer.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                
                const filter = btn.getAttribute("data-filter");
                filterAndSearchSpecialties(filter, document.getElementById("specialty-search").value);
            });
        });
    }

    // Bind Search Input
    const searchInput = document.getElementById("specialty-search");
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            const activeFilter = filterContainer ? filterContainer.querySelector(".filter-btn.active").getAttribute("data-filter") : "all";
            filterAndSearchSpecialties(activeFilter, e.target.value);
        });
    }

    // 3. SPECIALTY CARD CLICKS (Detail Modal)
    document.addEventListener("click", (e) => {
        const cardLink = e.target.closest(".view-specialty-details-btn");
        if (cardLink) {
            e.preventDefault();
            const specId = cardLink.getAttribute("data-id");
            showSpecialtyDetailModal(specId);
        }
    });

    const modalClose = document.getElementById("specialty-modal-close");
    const specModal = document.getElementById("specialty-modal");
    
    if (modalClose && specModal) {
        modalClose.addEventListener("click", () => {
            specModal.style.display = "none";
        });
        specModal.addEventListener("click", (e) => {
            if (e.target === specModal) specModal.style.display = "none";
        });
    }
}

function createSpecialtyCardMarkup(spec) {
    const name = spec[`name_${currentLang}`] || spec.name_kk;
    const desc = spec[`desc_${currentLang}`] || spec.desc_kk;
    const duration = spec[`duration_${currentLang}`] || spec.duration_kk;
    const viewDetailsText = currentLang === "kk" ? "Толығырақ" : currentLang === "ru" ? "Подробнее" : "Read More";
    const durationText = currentLang === "kk" ? "Оқу мерзімі" : currentLang === "ru" ? "Срок обучения" : "Duration";
    const grantsText = currentLang === "kk" ? "Грант саны" : currentLang === "ru" ? "Кол-во грантов" : "Grants";

    return `
    <div class="specialty-card ${spec.category}">
        <div class="specialty-card-header">
            <span class="specialty-code">${spec.code}</span>
            <div class="specialty-icon-box">
                <i data-lucide="${getSpecialtyIcon(spec.category)}"></i>
            </div>
        </div>
        <h3 class="specialty-title">${name}</h3>
        <p class="specialty-desc">${desc}</p>
        <div class="specialty-stats">
            <div class="spec-stat-item">
                <span class="spec-stat-lbl">${durationText}</span>
                <span class="spec-stat-val">${duration}</span>
            </div>
            <div class="spec-stat-item">
                <span class="spec-stat-lbl">${grantsText}</span>
                <span class="spec-stat-val">${spec.grants}</span>
            </div>
        </div>
        <button class="btn btn-secondary btn-full view-specialty-details-btn" data-id="${spec.id}">
            <span>${viewDetailsText}</span>
            <i data-lucide="eye"></i>
        </button>
    </div>
    `;
}

function getSpecialtyIcon(cat) {
    switch(cat) {
        case "it": return "code";
        case "robotics": return "cpu";
        case "electronics": return "zap";
        case "management": return "bar-chart-3";
        default: return "book";
    }
}

function renderSpecialtiesGrid(specs) {
    const gridContainer = document.getElementById("specialties-grid-container");
    let gridHTML = "";
    specs.forEach(spec => {
        gridHTML += createSpecialtyCardMarkup(spec);
    });
    gridContainer.innerHTML = gridHTML;
    if (window.lucide) window.lucide.createIcons();
}

function filterAndSearchSpecialties(filter, searchQuery) {
    const specs = db.getSpecialties();
    const query = searchQuery.toLowerCase().trim();

    const filtered = specs.filter(spec => {
        const matchesCategory = filter === "all" || spec.category === filter;
        const name = (spec[`name_${currentLang}`] || spec.name_kk).toLowerCase();
        const code = spec.code.toLowerCase();
        const desc = (spec[`desc_${currentLang}`] || spec.desc_kk).toLowerCase();
        
        const matchesSearch = name.includes(query) || code.includes(query) || desc.includes(query);
        return matchesCategory && matchesSearch;
    });

    renderSpecialtiesGrid(filtered);
}

function showSpecialtyDetailModal(specId) {
    const specModal = document.getElementById("specialty-modal");
    const modalBody = document.getElementById("specialty-modal-body");
    const specs = db.getSpecialties();
    const spec = specs.find(s => s.id === specId);
    
    if (!spec || !specModal || !modalBody) return;

    const name = spec[`name_${currentLang}`] || spec.name_kk;
    const desc = spec[`desc_${currentLang}`] || spec.desc_kk;
    const duration = spec[`duration_${currentLang}`] || spec.duration_kk;
    
    const applyText = currentLang === "kk" ? "Осы мамандыққа өтініш беру" : currentLang === "ru" ? "Подать заявку на специальность" : "Apply for this Specialty";
    const durationText = currentLang === "kk" ? "Оқу мерзімі" : currentLang === "ru" ? "Срок обучения" : "Study Duration";
    const grantsText = currentLang === "kk" ? "Грант саны" : currentLang === "ru" ? "Количество грантов" : "Available Grants";
    const curriculumText = currentLang === "kk" ? "Негізгі пәндер" : currentLang === "ru" ? "Профильные дисциплины" : "Curriculum Core";
    
    // Simulated video embed (if none, show rotating 3D model placeholder)
    let mediaSection = "";
    if (spec.video) {
        mediaSection = `
        <div class="modal-media-wrapper mt-4">
            <iframe width="100%" height="280" src="${spec.video}" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
        </div>
        `;
    } else {
        // Futuristic rotating SVG object based on category
        mediaSection = `
        <div class="modal-media-wrapper mt-4 d-flex justify-content-center align-items-center bg-dark-glow position-relative" style="height:250px; background:#080c1d; border-radius:12px; border:1px solid rgba(0,240,255,0.15); overflow:hidden;">
            <div class="holo-grid" style="transform: rotateX(75deg); width:150%; height:150%;"></div>
            <div class="simulated-3d-model spinning">
                <i data-lucide="${getSpecialtyIcon(spec.category)}" style="width:72px; height:72px; color:var(--neon-cyan); filter:drop-shadow(0 0 15px rgba(0,240,255,0.8));"></i>
            </div>
            <span class="badge neon-border" style="position:absolute; bottom:15px; left:50%; transform:translateX(-50%); font-size:10px;">Simulated 3D Model</span>
        </div>
        `;
    }

    modalBody.innerHTML = `
    <div class="modal-spec-header">
        <span class="badge neon-border mb-2">${spec.code}</span>
        <h2 class="modal-spec-title">${name}</h2>
    </div>
    
    <div class="modal-spec-body mt-3">
        <p class="modal-spec-desc">${desc}</p>
        
        <div class="modal-spec-stats-row mt-4">
            <div class="modal-stat-box">
                <span class="m-lbl">${durationText}</span>
                <span class="m-val">${duration}</span>
            </div>
            <div class="modal-stat-box">
                <span class="m-lbl">${grantsText}</span>
                <span class="m-val">${spec.grants}</span>
            </div>
        </div>

        <div class="curriculum-box mt-4">
            <h3 class="curriculum-title">${curriculumText}</h3>
            <ul class="curriculum-list mt-2">
                <li><i data-lucide="check" class="cyan"></i> Algorithms & Data Structures</li>
                <li><i data-lucide="check" class="cyan"></i> Advanced Object-Oriented Programming</li>
                <li><i data-lucide="check" class="cyan"></i> Database Design & SQL</li>
                <li><i data-lucide="check" class="cyan"></i> UI/UX Prototyping</li>
            </ul>
        </div>

        ${mediaSection}
    </div>

    <div class="modal-spec-footer mt-4">
        <a href="#admission" class="btn btn-primary btn-full modal-apply-btn-trigger">
            <span>${applyText}</span>
            <i data-lucide="arrow-right"></i>
        </a>
    </div>
    `;

    specModal.style.display = "flex";
    if (window.lucide) window.lucide.createIcons();

    // Bind applying directly from modal
    const modalApplyTrigger = modalBody.querySelector(".modal-apply-btn-trigger");
    modalApplyTrigger.addEventListener("click", () => {
        specModal.style.display = "none";
        
        // Select specialty in form
        const formSelect = document.getElementById("apply-specialty");
        if (formSelect) {
            formSelect.value = `${spec.code} - ${spec[`name_en`] || spec.name_kk}`;
            // Trigger input styling
            formSelect.classList.add("filled");
            // Scroll to form area
            setTimeout(() => {
                const formElement = document.getElementById("online-admission-form");
                if (formElement) formElement.scrollIntoView({ behavior: 'smooth' });
            }, 300);
        }
    });
}

/* ==========================================================================
   ADMISSION PANEL & FORM MANAGER
   ========================================================================== */
function initAdmissionPage() {
    // 1. FAQ ACCORDION
    const faqs = db.getFaqs();
    const faqContainer = document.getElementById("faq-accordion-container");
    if (faqContainer) {
        let faqHTML = "";
        faqs.forEach((faq, index) => {
            const q = faq[`q_${currentLang}`] || faq.q_kk;
            const a = faq[`a_${currentLang}`] || faq.a_kk;
            faqHTML += `
            <div class="faq-item glass-panel mb-2">
                <button class="faq-trigger" data-index="${index}">
                    <span>${q}</span>
                    <i data-lucide="chevron-down" class="faq-chevron"></i>
                </button>
                <div class="faq-content" id="faq-content-${index}">
                    <p>${a}</p>
                </div>
            </div>
            `;
        });
        faqContainer.innerHTML = faqHTML;

        // Bind accordion triggers
        faqContainer.querySelectorAll(".faq-trigger").forEach(trigger => {
            trigger.addEventListener("click", () => {
                const item = trigger.closest(".faq-item");
                const content = item.querySelector(".faq-content");
                const chevron = trigger.querySelector(".faq-chevron");
                const isOpen = item.classList.contains("open");

                // Close all
                faqContainer.querySelectorAll(".faq-item").forEach(i => {
                    i.classList.remove("open");
                    i.querySelector(".faq-content").style.maxHeight = null;
                });

                if (!isOpen) {
                    item.classList.add("open");
                    content.style.maxHeight = content.scrollHeight + "px";
                }
            });
        });
    }

    // 2. FORM SPECIALTY OPTION LIST SEEDING
    const specialties = db.getSpecialties();
    const formSelect = document.getElementById("apply-specialty");
    if (formSelect) {
        let selectHTML = `<option value="" disabled selected>${currentLang === 'kk' ? 'Мамандықты таңдаңыз...' : currentLang === 'ru' ? 'Выберите специальность...' : 'Select a major...'}</option>`;
        specialties.forEach(spec => {
            selectHTML += `<option value="${spec.code} - ${spec.name_en}">${spec.code} - ${spec[`name_${currentLang}`] || spec.name_kk}</option>`;
        });
        formSelect.innerHTML = selectHTML;
    }

    // 3. FILE DROP ZONE
    const dropzone = document.getElementById("file-dropzone");
    const fileInput = document.getElementById("apply-file");
    const previewBox = document.getElementById("file-preview-box");
    const previewName = document.getElementById("file-preview-name");
    const removeFileBtn = document.getElementById("remove-file-btn");

    if (dropzone && fileInput && previewBox) {
        dropzone.addEventListener("click", () => fileInput.click());

        dropzone.addEventListener("dragover", (e) => {
            e.preventDefault();
            dropzone.classList.add("drag-over");
        });

        dropzone.addEventListener("dragleave", () => {
            dropzone.classList.remove("drag-over");
        });

        dropzone.addEventListener("drop", (e) => {
            e.preventDefault();
            dropzone.classList.remove("drag-over");
            if (e.dataTransfer.files.length > 0) {
                handleUploadedFile(e.dataTransfer.files[0]);
            }
        });

        fileInput.addEventListener("change", (e) => {
            if (e.target.files.length > 0) {
                handleUploadedFile(e.target.files[0]);
            }
        });

        removeFileBtn.addEventListener("click", () => {
            fileInput.value = "";
            previewBox.style.display = "none";
            dropzone.style.display = "flex";
            updateTelegramBotPreview();
        });
    }

    function handleUploadedFile(file) {
        previewName.innerText = file.name;
        dropzone.style.display = "none";
        previewBox.style.display = "flex";
        
        // Update live Telegram preview
        updateTelegramBotPreview();
    }

    // 4. TELEGRAM PREVIEW SYNC
    const admissionForm = document.getElementById("online-admission-form");
    if (admissionForm) {
        const nameInput = document.getElementById("apply-name");
        const phoneInput = document.getElementById("apply-phone");
        const emailInput = document.getElementById("apply-email");

        [nameInput, phoneInput, emailInput, formSelect].forEach(input => {
            if (input) input.addEventListener("input", updateTelegramBotPreview);
        });

        admissionForm.addEventListener("submit", handleAdmissionSubmit);
    }
}

function updateTelegramBotPreview() {
    const previewBody = document.getElementById("tg-bot-preview-message");
    if (!previewBody) return;

    const name = document.getElementById("apply-name").value || "...";
    const phone = document.getElementById("apply-phone").value || "...";
    const email = document.getElementById("apply-email").value || "...";
    const spec = document.getElementById("apply-specialty").value || "...";
    
    const fileInput = document.getElementById("apply-file");
    const hasFile = fileInput.files.length > 0 ? "📎 " + fileInput.files[0].name : "❌ Жоқ";

    const timestamp = new Date().toTimeString().substring(0, 5);

    previewBody.innerHTML = `
    <div class="tg-message-bubble incoming">
        <span class="tg-message-lbl">🤖 NEO College Admission Bot</span>
        <div class="tg-text-block">
📍 <b>Жаңа онлайн өтінім:</b>
• <b>Аты-жөні:</b> ${name}
• <b>Телефон:</b> ${phone}
• <b>Email:</b> ${email}
• <b>Мамандық:</b> ${spec}
• <b>Құжат жүктелді:</b> ${hasFile}
        </div>
        <span class="tg-time">${timestamp}</span>
    </div>
    `;
}

function handleAdmissionSubmit(e) {
    e.preventDefault();

    const name = document.getElementById("apply-name").value;
    const phone = document.getElementById("apply-phone").value;
    const email = document.getElementById("apply-email").value;
    const specialty = document.getElementById("apply-specialty").value;
    
    const fileInput = document.getElementById("apply-file");
    const fileName = fileInput.files.length > 0 ? fileInput.files[0].name : "no_document.pdf";

    // Save in LocalStorage via DB
    const newApp = db.addApplication({
        name,
        phone,
        email,
        specialty,
        fileName
    });

    // Reset Form
    e.target.reset();
    document.getElementById("file-preview-box").style.display = "none";
    document.getElementById("file-dropzone").style.display = "flex";

    // Refresh Telegram Simulator
    const previewBody = document.getElementById("tg-bot-preview-message");
    if (previewBody) {
        previewBody.innerHTML = `
        <div class="tg-message-bubble system">
            <p class="tg-message-text">${currentLang === 'kk' ? 'Форма сәтті жіберілді!' : currentLang === 'ru' ? 'Форма успешно отправлена!' : 'Form submitted successfully!'}</p>
        </div>
        `;
    }

    // Trigger push notification toast
    showPushNotification(
        currentLang === 'kk' ? "Жаңа өтініш тіркелді!" : "Новая заявка зарегистрирована!", 
        `${name} (${newApp.id})`
    );

    // Alert
    const successMsg = currentLang === 'kk' 
        ? `Рақмет! Сіздің өтінішіңіз қабылданды. ID нөміріңіз: ${newApp.id}. Жақын арада хабарласамыз.` 
        : currentLang === 'ru' 
        ? `Спасибо! Ваша заявка принята. Ваш ID номер: ${newApp.id}. Мы свяжемся с вами в ближайшее время.` 
        : `Thank you! Your application is registered. Your ID is ${newApp.id}. We will contact you soon.`;
    
    alert(successMsg);

    // Sync admin views if open
    syncAdminApplicationsTable();
}

/* ==========================================================================
   INTERNSHIPS PAGE MAP INITIALIZATION
   ========================================================================== */
function initInternshipsPage() {
    practiceMap.init("svg-map-container", "map-popover", currentLang);

    // Seed partners list
    const partners = db.getPartners();
    const listContainer = document.getElementById("partners-company-list");
    if (listContainer) {
        let listHTML = "";
        partners.forEach(p => {
            const type = p[`type_${currentLang}`] || p.type_kk;
            const desc = p[`desc_${currentLang}`] || p.desc_kk;
            
            listHTML += `
            <div class="partner-item">
                <div class="partner-logo-box">${p.name.substring(0, 2).toUpperCase()}</div>
                <div class="partner-info">
                    <h4 class="partner-name">${p.name}</h4>
                    <span class="partner-type">${type}</span>
                    <p class="block-text mt-1" style="font-size:0.8rem;">${desc}</p>
                </div>
            </div>
            `;
        });
        listContainer.innerHTML = listHTML;
    }
}

/* ==========================================================================
   DORMITORY PAGE (360° TOUR INTERACTIVITY)
   ========================================================================== */
function initDormitoryPage() {
    // 1. Initialize canvas 360 tour
    dormitory360.init("dormitory-tour-canvas", "tour-overlay-inst");

    // Bind room selectors
    ["1", "2", "3"].forEach(num => {
        const btn = document.getElementById(`tour-room-${num}`);
        if (btn) {
            btn.addEventListener("click", () => {
                document.querySelectorAll(".tour-btn").forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                dormitory360.switchRoom(`room${num}`);
            });
        }
    });

    // 2. Dormitory photo gallery seeding
    const roomsGrid = document.getElementById("dorm-rooms-grid");
    if (roomsGrid) {
        const rooms = [
            { id: 1, name_kk: "Жайлы жатын орын", name_ru: "Комфортная спальня", name_en: "Comfortable Bedroom", desc_kk: "Екі адамдық бөлме, төсек орындарымен және шкафтармен жабдықталған.", desc_ru: "Двухместная комната, оборудованная кроватями и шкафами.", desc_en: "Double room equipped with beds, pillows, and wardrobes." },
            { id: 2, name_kk: "Жаттығу залы", name_ru: "Спортзал", name_en: "Fitness Gym", desc_kk: "Студенттердің шынығуы үшін барлық тренажерлер тегін беріледі.", desc_ru: "Все тренажеры предоставляются бесплатно для тренировок студентов.", desc_en: "All workout machines are free for students to train daily." },
            { id: 3, name_kk: "Ас үй", name_ru: "Кухня", name_en: "Shared Kitchen", desc_kk: "Заманауи плиталармен, қысқа толқынды пештермен және тоңазытқышпен жабдықталған.", desc_ru: "Оборудована современными плитами, микроволновыми печами и холодильником.", desc_en: "Equipped with modern stoves, microwaves, and a large refrigerator." }
        ];

        let roomsHTML = "";
        rooms.forEach(r => {
            const title = r[`name_${currentLang}`] || r.name_kk;
            const desc = r[`desc_${currentLang}`] || r.desc_kk;

            roomsHTML += `
            <div class="room-photo-card">
                <div class="room-img-placeholder">
                    <i data-lucide="image" class="large-icon"></i>
                </div>
                <div class="room-overlay-info">
                    <h4 class="room-photo-title">${title}</h4>
                    <p class="room-photo-desc">${desc}</p>
                </div>
            </div>
            `;
        });
        roomsGrid.innerHTML = roomsHTML;
    }
}

/* ==========================================================================
   MEDIA GALLERY PAGE
   ========================================================================== */
function initGalleryPage() {
    const items = [
        { cat: "campus", type: "photo", label: "Кампус ғимараты" },
        { cat: "campus", type: "photo", label: "IT зертханасы" },
        { cat: "events", type: "video", label: "WorldSkills 2025" },
        { cat: "students", type: "photo", label: "Коворкинг оқу сәті" },
        { cat: "events", type: "photo", label: "Диплом тапсыру рәсімі" },
        { cat: "students", type: "photo", label: "Хакатон жеңімпаздары" }
    ];

    const galleryGrid = document.getElementById("gallery-grid-container");
    if (!galleryGrid) return;

    renderGallery(items);

    // Filter bindings
    const filterContainer = document.getElementById("gallery-filter-btns");
    if (filterContainer) {
        filterContainer.querySelectorAll(".filter-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                filterContainer.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                
                const filter = btn.getAttribute("data-filter");
                const filtered = filter === "all" ? items : items.filter(i => i.cat === filter);
                renderGallery(filtered);
            });
        });
    }
}

function renderGallery(items) {
    const galleryGrid = document.getElementById("gallery-grid-container");
    let gridHTML = "";
    items.forEach(item => {
        gridHTML += `
        <div class="gallery-item" data-category="${item.cat}">
            <div class="gallery-img-placeholder">
                <i data-lucide="${item.type === 'video' ? 'video' : 'image'}" class="large-icon"></i>
                <span style="font-size:0.85rem;">${item.label}</span>
            </div>
            <div class="gallery-overlay">
                <i data-lucide="zoom-in" class="large-icon"></i>
            </div>
            ${item.type === 'video' ? '<div class="play-badge"><i data-lucide="play" class="tiny-icon" style="width:14px; height:14px;"></i></div>' : ''}
        </div>
        `;
    });
    galleryGrid.innerHTML = gridHTML;
    if (window.lucide) window.lucide.createIcons();
}

/* ==========================================================================
   NEWS BLOG PAGE
   ========================================================================== */
function initNewsPage() {
    const news = db.getNews();

    // 1. TEASER NEWS (Home Page)
    const teaserGrid = document.getElementById("news-teaser-grid");
    if (teaserGrid) {
        let html = "";
        news.slice(0, 3).forEach(n => {
            html += createNewsCardMarkup(n);
        });
        teaserGrid.innerHTML = html;
    }

    // 2. NEWS LIST GRID (News Page)
    const listGrid = document.getElementById("news-list-grid-container");
    if (listGrid) {
        renderNewsGrid(news);
    }

    // Filters and Search (News Page)
    const searchInput = document.getElementById("news-search");
    const filterContainer = document.getElementById("news-filter-btns");

    if (filterContainer) {
        filterContainer.querySelectorAll(".filter-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                filterContainer.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                filterAndSearchNews(btn.getAttribute("data-filter"), searchInput ? searchInput.value : "");
            });
        });
    }

    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            const activeFilter = filterContainer ? filterContainer.querySelector(".filter-btn.active").getAttribute("data-filter") : "all";
            filterAndSearchNews(activeFilter, e.target.value);
        });
    }

    // 3. NEWS MODALS (Article detail view & comments)
    document.addEventListener("click", (e) => {
        const detailBtn = e.target.closest(".view-news-details-btn");
        if (detailBtn) {
            e.preventDefault();
            const id = detailBtn.getAttribute("data-id");
            showNewsDetailModal(id);
        }
    });

    const newsModal = document.getElementById("news-modal");
    const newsClose = document.getElementById("news-modal-close");
    if (newsClose && newsModal) {
        newsClose.addEventListener("click", () => newsModal.style.display = "none");
        newsModal.addEventListener("click", (e) => {
            if (e.target === newsModal) newsModal.style.display = "none";
        });
    }
}

function createNewsCardMarkup(n) {
    const title = n[`title_${currentLang}`] || n.title_kk;
    const content = n[`content_${currentLang}`] || n.content_kk;
    
    // Category mapping text
    let catText = currentLang === 'kk' ? 'Жаңалық' : currentLang === 'ru' ? 'Новость' : 'News';
    if (n.category === 'announcement') catText = currentLang === 'kk' ? 'Хабарландыру' : currentLang === 'ru' ? 'Объявление' : 'Announcement';
    if (n.category === 'educational') catText = currentLang === 'kk' ? 'Оқу процесі' : currentLang === 'ru' ? 'Обучение' : 'Academic';

    const readText = currentLang === 'kk' ? 'Толығырақ оқу' : currentLang === 'ru' ? 'Читать далее' : 'Read Article';

    return `
    <div class="news-card">
        <div class="news-header-visual">
            <span class="badge news-card-badge">${catText}</span>
            <i data-lucide="newspaper" class="large-icon"></i>
        </div>
        <div class="news-body">
            <span class="news-date"><i data-lucide="calendar" class="tiny-icon" style="width:12px; height:12px; display:inline-block;"></i> ${n.date}</span>
            <h3 class="news-card-title">${title}</h3>
            <p class="news-excerpt">${content}</p>
        </div>
        <div class="news-footer-act">
            <button class="btn btn-outline btn-sm view-news-details-btn" data-id="${n.id}">
                <span>${readText}</span>
                <i data-lucide="chevron-right"></i>
            </button>
        </div>
    </div>
    `;
}

function renderNewsGrid(news) {
    const container = document.getElementById("news-list-grid-container");
    let html = "";
    news.forEach(n => {
        html += createNewsCardMarkup(n);
    });
    container.innerHTML = html;
    if (window.lucide) window.lucide.createIcons();
}

function filterAndSearchNews(filter, searchQuery) {
    const news = db.getNews();
    const query = searchQuery.toLowerCase().trim();

    const filtered = news.filter(n => {
        const matchesCategory = filter === "all" || n.category === filter;
        const title = (n[`title_${currentLang}`] || n.title_kk).toLowerCase();
        const content = (n[`content_${currentLang}`] || n.content_kk).toLowerCase();
        
        const matchesSearch = title.includes(query) || content.includes(query);
        return matchesCategory && matchesSearch;
    });

    renderNewsGrid(filtered);
}

function showNewsDetailModal(id) {
    const newsModal = document.getElementById("news-modal");
    const body = document.getElementById("news-modal-body");
    const news = db.getNews();
    const article = news.find(n => n.id === id);

    if (!article || !newsModal || !body) return;

    const title = article[`title_${currentLang}`] || article.title_kk;
    const content = article[`content_${currentLang}`] || article.content_kk;
    const commentsTitle = currentLang === 'kk' ? "Пікірлер" : currentLang === 'ru' ? "Комментарии" : "Comments";
    const commentPlaceholder = currentLang === 'kk' ? "Пікір жазыңыз..." : currentLang === 'ru' ? "Напишите комментарий..." : "Write a comment...";
    const commentSubmitText = currentLang === 'kk' ? "Жіберу" : currentLang === 'ru' ? "Отправить" : "Send";
    const commentAuthorPlaceholder = currentLang === 'kk' ? "Есіміңіз" : currentLang === 'ru' ? "Ваше имя" : "Name";

    body.innerHTML = `
    <h2 class="modal-news-title">${title}</h2>
    <div class="modal-news-meta">
        <span><i data-lucide="calendar" class="tiny-icon"></i> ${article.date}</span>
        <span><i data-lucide="folder" class="tiny-icon"></i> ${article.category}</span>
    </div>
    
    <p class="modal-news-text">${content}</p>

    <div class="comments-section">
        <h3 class="comments-title">${commentsTitle} (<span id="news-comments-count">0</span>)</h3>
        
        <div class="comments-list" id="modal-comments-list-box">
            <!-- Dynamic comments -->
        </div>

        <form class="comment-form mt-4" id="news-comment-add-form">
            <input type="text" id="comment-author" placeholder="${commentAuthorPlaceholder}" required style="width:120px; flex-grow:0;">
            <input type="text" id="comment-text" placeholder="${commentPlaceholder}" required>
            <button type="submit" class="btn btn-primary btn-sm">${commentSubmitText}</button>
        </form>
    </div>
    `;

    newsModal.style.display = "flex";
    if (window.lucide) window.lucide.createIcons();

    // Load comments list
    renderArticleComments(id);

    // Bind comment form submission
    const form = document.getElementById("news-comment-add-form");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const author = document.getElementById("comment-author").value;
        const text = document.getElementById("comment-text").value;

        db.addComment(id, author, text);
        
        // Reset comment text only
        document.getElementById("comment-text").value = "";
        
        // Refresh comments list
        renderArticleComments(id);
    });
}

function renderArticleComments(newsId) {
    const list = db.getComments(newsId);
    const box = document.getElementById("modal-comments-list-box");
    const countBadge = document.getElementById("news-comments-count");

    if (countBadge) countBadge.innerText = list.length;
    if (!box) return;

    if (list.length === 0) {
        box.innerHTML = `<p class="block-text text-muted italic" style="font-size:0.85rem;">${currentLang === 'kk' ? 'Әлі пікір жазылмаған. Бірінші болып қалдырыңыз!' : currentLang === 'ru' ? 'Еще нет комментариев. Оставьте первый!' : 'No comments yet. Write the first one!'}</p>`;
        return;
    }

    let html = "";
    list.forEach(c => {
        html += `
        <div class="comment-bubble">
            <div class="comment-author-row">
                <span class="comment-author">${c.author}</span>
                <span class="comment-date">${c.date}</span>
            </div>
            <p class="comment-text">${c.text}</p>
        </div>
        `;
    });
    box.innerHTML = html;
    
    // Auto scroll comments to bottom
    box.scrollTop = box.scrollHeight;
}

/* ==========================================================================
   CONTACTS PAGE & INSTANT QR CODE
   ========================================================================== */
function initContactsPage() {
    // 1. Generate QR code sharing current URL
    qrCodeGen.generate("page-qr-canvas", window.location.href, isDarkTheme ? "#060814" : "#ffffff", isDarkTheme ? "#00f0ff" : "#0f766e");

    // QR Download button
    const dlBtn = document.getElementById("download-qr-btn");
    if (dlBtn) {
        dlBtn.addEventListener("click", () => {
            qrCodeGen.download("neocollege_admission_qr.png");
        });
    }

    // 2. Feedback form handler
    const fbForm = document.getElementById("feedback-form");
    if (fbForm) {
        fbForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("fb-name").value;
            fbForm.reset();

            const thankMsg = currentLang === 'kk' 
                ? `Құрметті ${name}! Кері байланысыңыз үшін рақмет. Біз сізбен тез арада байланысамыз.`
                : currentLang === 'ru'
                ? `Уважаемый ${name}! Спасибо за обратную связь. Мы ответим вам в ближайшее время.`
                : `Dear ${name}! Thank you for your feedback. We will get back to you shortly.`;

            alert(thankMsg);
        });
    }
}

/* ==========================================================================
   ADMIN PANEL DASHBOARD & CONTROL OPERATIONS
   ========================================================================== */
function initAdminPanel() {
    const authBtn = document.getElementById("admin-quick-btn");
    const loginModal = document.getElementById("admin-login-modal");
    const loginClose = document.getElementById("admin-login-modal-close");
    const loginForm = document.getElementById("admin-login-form");
    const logoutBtn = document.getElementById("logout-admin-btn");

    // Show/hide Admin Nav link based on login state
    if (isAdminLoggedIn && adminNavLink) {
        adminNavLink.style.display = "block";
    }

    // Toggle Login modal
    if (authBtn) {
        authBtn.addEventListener("click", () => {
            if (isAdminLoggedIn) {
                // If already logged in, redirect to admin page
                window.location.hash = "#admin";
            } else {
                loginModal.style.display = "flex";
            }
        });
    }

    if (loginClose) {
        loginClose.addEventListener("click", () => loginModal.style.display = "none");
    }

    // Admin login form logic
    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const user = document.getElementById("admin-username").value;
            const pass = document.getElementById("admin-password").value;
            const errEl = document.getElementById("admin-login-error");

            if (user === "admin" && pass === "admin123") {
                // Success
                isAdminLoggedIn = true;
                localStorage.setItem("neo_admin_logged", "true");
                if (adminNavLink) adminNavLink.style.display = "block";
                loginModal.style.display = "none";
                errEl.style.display = "none";
                
                // Sync charts & tables
                syncAdminDashboard();
                window.location.hash = "#admin";
            } else {
                errEl.style.display = "block";
            }
        });
    }

    // Logout
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            isAdminLoggedIn = false;
            localStorage.setItem("neo_admin_logged", "false");
            if (adminNavLink) adminNavLink.style.display = "none";
            window.location.hash = "#home";
        });
    }

    // 1. Admin Tabs navigation bindings
    document.querySelectorAll(".admin-tab-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".admin-tab-btn").forEach(b => b.classList.remove("active"));
            document.querySelectorAll(".admin-tab-content").forEach(c => c.classList.remove("active"));

            btn.classList.add("active");
            const tabKey = btn.getAttribute("data-tab");
            document.getElementById(`admin-tab-${tabKey}`).classList.add("active");
        });
    });

    // 2. Add major form submission
    const addMajorForm = document.getElementById("admin-add-major-form");
    if (addMajorForm) {
        addMajorForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            const code = document.getElementById("major-code").value;
            const nameKk = document.getElementById("major-name-kk").value;
            const nameRu = document.getElementById("major-name-ru").value;
            const nameEn = document.getElementById("major-name-en").value;
            const category = document.getElementById("major-category").value;
            const duration = document.getElementById("major-duration").value;
            const grants = parseInt(document.getElementById("major-grants").value) || 0;
            const descKk = document.getElementById("major-desc-kk").value;
            const descRu = document.getElementById("major-desc-ru").value;
            const descEn = document.getElementById("major-desc-en").value;

            db.addSpecialty({
                code,
                category,
                duration_kk: duration,
                duration_ru: duration,
                duration_en: duration,
                grants,
                name_kk: nameKk,
                name_ru: nameRu,
                name_en: nameEn,
                desc_kk: descKk,
                desc_ru: descRu,
                desc_en: descEn
            });

            addMajorForm.reset();
            alert("Мамандық сәтті қосылды!");

            // Re-render components and dashboard
            initSpecialties();
            initAdmissionPage();
            syncAdminDashboard();
        });
    }

    // 3. Add news form submission
    const addNewsForm = document.getElementById("admin-add-news-form");
    if (addNewsForm) {
        addNewsForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const titleKk = document.getElementById("news-title-kk").value;
            const titleRu = document.getElementById("news-title-ru").value;
            const titleEn = document.getElementById("news-title-en").value;
            const category = document.getElementById("news-category").value;
            const contentKk = document.getElementById("news-content-kk").value;
            const contentRu = document.getElementById("news-content-ru").value;
            const contentEn = document.getElementById("news-content-en").value;

            db.addNews({
                category,
                title_kk: titleKk,
                title_ru: titleRu,
                title_en: titleEn,
                content_kk: contentKk,
                content_ru: contentRu,
                content_en: contentEn
            });

            addNewsForm.reset();
            alert("Жаңалық сәтті жарияланды!");

            // Re-render news & dashboard
            initNewsPage();
            syncAdminDashboard();
        });
    }

    // Initialize/Sync Dashboard details initially if logged in
    if (isAdminLoggedIn) {
        syncAdminDashboard();
    }
}

function syncAdminDashboard() {
    const apps = db.getApplications();
    const specs = db.getSpecialties();
    const news = db.getNews();

    const pendingApps = apps.filter(a => a.status === "pending").length;

    // Set applications badge on tab
    const badge = document.getElementById("admin-app-count-badge");
    if (badge) badge.innerText = pendingApps;

    // Render Stats Grid
    const dashboardGrid = document.getElementById("admin-dashboard-grid");
    if (dashboardGrid) {
        dashboardGrid.innerHTML = `
        <div class="admin-stat-card">
            <div class="admin-stat-top">
                <span>Жалпы өтінімдер</span>
                <i data-lucide="inbox" class="admin-stat-icon"></i>
            </div>
            <h3 class="admin-stat-num">${apps.length}</h3>
            <span class="admin-stat-trend"><i data-lucide="trending-up"></i> +12% осы аптада</span>
        </div>
        <div class="admin-stat-card">
            <div class="admin-stat-top">
                <span>Өңделмеген өтінімдер</span>
                <i data-lucide="clock" class="admin-stat-icon"></i>
            </div>
            <h3 class="admin-stat-num">${pendingApps}</h3>
            <span class="admin-stat-trend ${pendingApps > 0 ? 'down' : ''}">
                <i data-lucide="${pendingApps > 0 ? 'alert-circle' : 'check'}"></i> 
                ${pendingApps > 0 ? 'Жауап күтуде' : 'Барлығы өңделген'}
            </span>
        </div>
        <div class="admin-stat-card">
            <div class="admin-stat-top">
                <span>Жалпы мамандықтар</span>
                <i data-lucide="graduation-cap" class="admin-stat-icon"></i>
            </div>
            <h3 class="admin-stat-num">${specs.length}</h3>
            <span class="admin-stat-trend"><i data-lucide="plus"></i> Жаңа бағыттар қосылды</span>
        </div>
        <div class="admin-stat-card">
            <div class="admin-stat-top">
                <span>Жаңалықтар мен оқиғалар</span>
                <i data-lucide="newspaper" class="admin-stat-icon"></i>
            </div>
            <h3 class="admin-stat-num">${news.length}</h3>
            <span class="admin-stat-trend"><i data-lucide="award"></i> Белсенді блог</span>
        </div>
        `;
    }

    syncAdminApplicationsTable();
    if (window.lucide) window.lucide.createIcons();
}

function syncAdminApplicationsTable() {
    const tableBody = document.getElementById("admin-applications-table-body");
    if (!tableBody) return;

    const apps = db.getApplications();

    if (apps.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="8" class="text-center text-muted italic">Өтініштер тізімі бос.</td></tr>`;
        return;
    }

    let rowsHTML = "";
    apps.forEach(app => {
        // Status class mapping
        let statusClass = "pending";
        let statusText = currentLang === 'kk' ? 'Күтуде' : 'В ожидании';
        
        if (app.status === "approved") {
            statusClass = "approved";
            statusText = currentLang === 'kk' ? 'Мақұлданды' : 'Одобрено';
        } else if (app.status === "rejected") {
            statusClass = "rejected";
            statusText = currentLang === 'kk' ? 'Қабылданбады' : 'Отклонено';
        }

        const viewFileText = currentLang === 'kk' ? 'Көру' : 'Просмотр';

        rowsHTML += `
        <tr id="admin-row-${app.id}">
            <td><b>${app.id}</b></td>
            <td>${app.name}</td>
            <td>${app.phone}</td>
            <td>${app.email}</td>
            <td><span style="font-size:0.75rem;">${app.specialty}</span></td>
            <td><a href="#" class="table-link simulated-file-click-view"><i data-lucide="file-text"></i> ${viewFileText}</a></td>
            <td><span class="status-badge ${statusClass}">${statusText}</span></td>
            <td class="admin-actions-cell">
                <button class="table-btn approve admin-action-trigger" data-id="${app.id}" data-action="approved" title="Approve"><i data-lucide="check"></i></button>
                <button class="table-btn reject admin-action-trigger" data-id="${app.id}" data-action="rejected" title="Reject"><i data-lucide="x"></i></button>
            </td>
        </tr>
        `;
    });
    tableBody.innerHTML = rowsHTML;

    // Bind action buttons click
    tableBody.querySelectorAll(".admin-action-trigger").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-id");
            const action = btn.getAttribute("data-action");
            db.updateApplicationStatus(id, action);
            syncAdminDashboard();
        });
    });

    // Simulated file view click
    tableBody.querySelectorAll(".simulated-file-click-view").forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            alert(currentLang === 'kk' 
                ? "Құжат қауіпсіз бұлтты қоймада сақталған. Сканерлеу вирустардан таза деп расталды."
                : "Документ безопасно сохранен в облачном хранилище. Сканирование подтвердило отсутствие вирусов."
            );
        });
    });
}

/* ==========================================================================
   AI LOUNGE (CHAT ENGINE, CAREER TEST, VOICE SPEAKER GUIDE)
   ========================================================================== */
function initAILounge() {
    // 1. FLOATING CHAT WIDGET TOGGLES
    const trigger = document.getElementById("ai-advisor-trigger");
    const chatPanel = document.getElementById("ai-chat-panel");
    const chatClose = document.getElementById("ai-chat-close");

    if (trigger && chatPanel && chatClose) {
        trigger.addEventListener("click", () => {
            const isVisible = chatPanel.style.display === "flex";
            chatPanel.style.display = isVisible ? "none" : "flex";
            if (!isVisible) {
                // Seed initial message if chat is empty
                seedInitialBotMessage();
                document.getElementById("ai-chat-input").focus();
            }
        });

        chatClose.addEventListener("click", () => {
            chatPanel.style.display = "none";
        });
    }

    // Trigger AI Chatbot from Hero CTA Button
    const heroAIChatBtn = document.getElementById("hero-ai-btn");
    if (heroAIChatBtn && chatPanel) {
        heroAIChatBtn.addEventListener("click", () => {
            chatPanel.style.display = "flex";
            seedInitialBotMessage();
            document.getElementById("ai-chat-input").focus();
        });
    }

    // Form Submission
    const chatForm = document.getElementById("ai-chat-form");
    if (chatForm) {
        chatForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const inputEl = document.getElementById("ai-chat-input");
            const text = inputEl.value.trim();
            if (!text) return;

            // User bubble
            appendChatBubble(text, "user");
            inputEl.value = "";

            // Bot query response (simulated processing delay)
            const thinkingText = currentLang === 'kk' ? "Ойлануда..." : currentLang === 'ru' ? "Думает..." : "Thinking...";
            const tempId = appendChatBubble(thinkingText, "bot thinking");

            setTimeout(() => {
                // Remove thinking loader
                const tempBubble = document.getElementById(tempId);
                if (tempBubble) tempBubble.remove();

                const botReply = aiConsultant.query(text, currentLang);
                appendChatBubble(botReply, "bot");
            }, 700);
        });
    }

    function seedInitialBotMessage() {
        const messagesBox = document.getElementById("ai-chat-messages");
        if (messagesBox && messagesBox.children.length === 0) {
            const greeting = translations[currentLang]["ai.advisorName"] + ": " + 
                (currentLang === 'kk' ? 'Сәлеметсіз бе! Мен NEO College AI көмекшісімін. Сізге мамандық таңдауға немесе қабылдау комиссиясы туралы сұрақтарға жауап беруге дайынмын.' 
                                     : currentLang === 'ru' ? 'Здравствуйте! Я AI-помощник NEO College. Помогу выбрать специальность или отвечу на вопросы о поступлении.' 
                                                           : 'Hello! I am the NEO College AI Assistant. I can help you choose a major or answer admission questions.');
            
            appendChatBubble(greeting, "bot");
        }
    }

    function appendChatBubble(text, sender) {
        const box = document.getElementById("ai-chat-messages");
        if (!box) return "";

        const bubble = document.createElement("div");
        bubble.className = `chat-msg ${sender}`;
        const uniqueId = "bubble_" + Math.random().toString(36).substring(2, 9);
        bubble.id = uniqueId;

        // Support markdown lines
        bubble.innerHTML = text.replace(/\n/g, "<br>").replace(/\*\*(.*?)\*\*/g, "<b>$1</b>");

        // If bot responds with instructions to check out specialties, add helper trigger links
        if (sender === "bot" && (text.includes("Бағдарламалық") || text.includes("разработка") || text.includes("Software"))) {
            const checkLink = document.createElement("span");
            checkLink.className = "chat-msg-specialties-btn";
            checkLink.innerText = currentLang === 'kk' ? "➡ Мамандықты көру" : "➡ Посмотреть специальность";
            checkLink.addEventListener("click", () => {
                showSpecialtyDetailModal("1"); // Software Engineering id
            });
            bubble.appendChild(checkLink);
        }

        box.appendChild(bubble);
        box.scrollTop = box.scrollHeight;
        return uniqueId;
    }

    // 2. AI CAREER TEST (Psychometric quiz orchestration)
    const testTriggerBtn = document.getElementById("ai-guide-toggle-btn"); // Shared header trigger or specific widget triggers
    const testModal = document.getElementById("ai-test-modal");
    const testClose = document.getElementById("ai-test-close");
    const chatTestTriggerBtn = document.getElementById("ai-test-trigger-btn"); // Inside chat header

    if (chatTestTriggerBtn && testModal) {
        chatTestTriggerBtn.addEventListener("click", () => {
            // Close chat panel first
            chatPanel.style.display = "none";
            testModal.style.display = "flex";
            aiCareerTest.reset();
            showTestStep("intro");
        });
    }

    if (testClose) {
        testClose.addEventListener("click", () => testModal.style.display = "none");
    }

    // Start Test
    const startTestBtn = document.getElementById("start-test-btn");
    if (startTestBtn) {
        startTestBtn.addEventListener("click", () => {
            showTestStep("question");
            renderTestQuestion();
        });
    }

    function showTestStep(stepKey) {
        document.getElementById("test-intro-step").style.display = stepKey === "intro" ? "flex" : "none";
        document.getElementById("test-question-step").style.display = stepKey === "question" ? "block" : "none";
        document.getElementById("test-result-step").style.display = stepKey === "result" ? "block" : "none";
    }

    function renderTestQuestion() {
        const question = aiCareerTest.getCurrentQuestion();
        const prog = aiCareerTest.getProgress();
        
        // Update Progress UI
        document.getElementById("test-progress-num").innerText = `${currentLang === 'kk' ? 'Сұрақ' : currentLang === 'ru' ? 'Вопрос' : 'Question'}: ${prog.current + 1} / ${prog.total}`;
        document.getElementById("test-progress-percent").innerText = `${prog.percent}%`;
        document.getElementById("test-progress-fill").style.width = `${prog.percent}%`;

        // Set text
        document.getElementById("question-text").innerText = question.q[currentLang] || question.q.kk;

        // Options
        const optionsBox = document.getElementById("question-options");
        optionsBox.innerHTML = "";
        
        question.options.forEach(opt => {
            const btn = document.createElement("button");
            btn.className = "option-btn";
            btn.innerHTML = `<span class="option-dot"></span> <span>${opt.text[currentLang] || opt.text.kk}</span>`;
            
            btn.addEventListener("click", () => {
                const finished = aiCareerTest.answer(opt.category);
                if (finished) {
                    showTestStep("result");
                    renderTestResults();
                } else {
                    renderTestQuestion();
                }
            });
            optionsBox.appendChild(btn);
        });
    }

    function renderTestResults() {
        const results = aiCareerTest.getResults(currentLang);

        // Render detailed feedback texts
        document.getElementById("result-recommendations-list").innerHTML = `
        <div class="rec-item glass-panel" style="border-left: 4px solid var(--neon-cyan);">
            <div class="rec-info-col">
                <span class="rec-title">${results.title}</span>
                <span class="rec-desc">${results.description}</span>
            </div>
            <div class="rec-match-box">
                <span class="rec-match-percent">${results.percentages[results.primary]}%</span>
                <span class="rec-match-lbl">${currentLang === 'kk' ? 'Сәйкестік' : 'Совпадение'}</span>
            </div>
        </div>
        `;

        // Render dynamic matches SVG chart
        const chartBox = document.getElementById("result-radar-chart");
        
        const it = results.percentages.it;
        const robotics = results.percentages.robotics;
        const electronics = results.percentages.electronics;
        const mgmt = results.percentages.management;

        // Custom Neon matches Bar Chart
        chartBox.innerHTML = `
        <svg viewBox="0 0 300 200" width="100%" height="200" xmlns="http://www.w3.org/2000/svg">
            <!-- Grid lines -->
            <line x1="80" y1="20" x2="280" y2="20" stroke="rgba(255,255,255,0.05)" />
            <line x1="80" y1="65" x2="280" y2="65" stroke="rgba(255,255,255,0.05)" />
            <line x1="80" y1="110" x2="280" y2="110" stroke="rgba(255,255,255,0.05)" />
            <line x1="80" y1="155" x2="280" y2="155" stroke="rgba(255,255,255,0.05)" />

            <!-- Labels -->
            <text x="70" y="32" fill="#94a3b8" font-size="11px" font-weight="bold" text-anchor="end">IT / Code</text>
            <text x="70" y="77" fill="#94a3b8" font-size="11px" font-weight="bold" text-anchor="end">Robotics</text>
            <text x="70" y="122" fill="#94a3b8" font-size="11px" font-weight="bold" text-anchor="end">Hardware</text>
            <text x="70" y="167" fill="#94a3b8" font-size="11px" font-weight="bold" text-anchor="end">Biz / Mgmt</text>

            <!-- Bars -->
            <rect x="80" y="20" width="${it * 1.8}" height="15" rx="3" fill="url(#cyanGrad)" />
            <rect x="80" y="65" width="${robotics * 1.8}" height="15" rx="3" fill="url(#magentaGrad)" />
            <rect x="80" y="110" width="${electronics * 1.8}" height="15" rx="3" fill="url(#yellowGrad)" />
            <rect x="80" y="155" width="${mgmt * 1.8}" height="15" rx="3" fill="url(#purpleGrad)" />

            <!-- Percent Text overlays -->
            <text x="${85 + it * 1.8}" y="32" fill="#00f0ff" font-size="10px" font-family="Orbitron">${it}%</text>
            <text x="${85 + robotics * 1.8}" y="77" fill="#ff007f" font-size="10px" font-family="Orbitron">${robotics}%</text>
            <text x="${85 + electronics * 1.8}" y="122" fill="#ffde00" font-size="10px" font-family="Orbitron">${electronics}%</text>
            <text x="${85 + mgmt * 1.8}" y="167" fill="#9d00ff" font-size="10px" font-family="Orbitron">${mgmt}%</text>

            <!-- Definitions -->
            <defs>
                <linearGradient id="cyanGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stop-color="#00f0ff" />
                    <stop offset="100%" stop-color="#3b82f6" />
                </linearGradient>
                <linearGradient id="magentaGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stop-color="#ff007f" />
                    <stop offset="100%" stop-color="#ec4899" />
                </linearGradient>
                <linearGradient id="yellowGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stop-color="#ffde00" />
                    <stop offset="100%" stop-color="#f59e0b" />
                </linearGradient>
                <linearGradient id="purpleGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stop-color="#9d00ff" />
                    <stop offset="100%" stop-color="#8b5cf6" />
                </linearGradient>
            </defs>
        </svg>
        `;

        // Bind Apply button trigger
        const applyBtn = document.getElementById("test-apply-specialty-btn");
        applyBtn.onclick = () => {
            testModal.style.display = "none";
            showSpecialtyDetailModal(results.recommendedMajorId);
        };
    }

    // Restart Test
    const restartBtn = document.getElementById("restart-test-btn");
    if (restartBtn) {
        restartBtn.addEventListener("click", () => {
            aiCareerTest.reset();
            showTestStep("question");
            renderTestQuestion();
        });
    }

    // 3. AI VIRTUAL SPEAKING GUIDE
    const guideTrigger = document.getElementById("ai-guide-toggle-btn"); // volume icon inside chat panel
    const guideWidget = document.getElementById("ai-guide-widget");
    const guideClose = document.getElementById("ai-guide-widget-close");

    if (guideTrigger && guideWidget) {
        guideTrigger.addEventListener("click", () => {
            // Close chat panel
            chatPanel.style.display = "none";
            
            // Toggle active state
            isGuideActive = !isGuideActive;
            guideWidget.style.display = isGuideActive ? "flex" : "none";
            
            if (isGuideActive) {
                // Initialize guide DOM
                aiVirtualGuide.bindDOM(
                    "ai-guide-widget",
                    "ai-guide-text",
                    "guide-speech-play-pause",
                    "guide-speech-stop"
                );
                
                // Speak current active page script
                const activeHash = window.location.hash || "#home";
                const pageKey = activeHash.replace("#", "");
                aiVirtualGuide.speak(pageKey, currentLang);
            } else {
                aiVirtualGuide.stop();
            }
        });
    }

    if (guideClose) {
        guideClose.addEventListener("click", () => {
            aiVirtualGuide.stop();
            isGuideActive = false;
            guideWidget.style.display = "none";
        });
    }

    // Speech synthesis Controls
    const playPauseBtn = document.getElementById("guide-speech-play-pause");
    const stopSpeechBtn = document.getElementById("guide-speech-stop");

    if (playPauseBtn) {
        playPauseBtn.addEventListener("click", () => aiVirtualGuide.playPause());
    }
    if (stopSpeechBtn) {
        stopSpeechBtn.addEventListener("click", () => aiVirtualGuide.stop());
    }
}

/* ==========================================================================
   PUSH NOTIFICATIONS MODULE
   ========================================================================== */
function initPushNotifications() {
    const closeBtn = document.getElementById("push-close-btn");
    const toast = document.getElementById("push-toast");

    if (closeBtn && toast) {
        closeBtn.addEventListener("click", () => {
            toast.style.display = "none";
        });
    }

    // Trigger initial notification after 5 seconds
    setTimeout(() => {
        const title = currentLang === 'kk' ? "Сәлем, Абитуриент!" : currentLang === 'ru' ? "Привет, Абитуриент!" : "Welcome, Applicant!";
        const desc = currentLang === 'kk' ? "Оқуға түсу туралы сұрақтарыңыз болса, AI кеңесшімізді қосыңыз." 
                                          : currentLang === 'ru' ? "Есть вопросы по поступлению? Спросите нашего ИИ." 
                                                                 : "Need help? Try our AI Consultant in the bottom right corner.";
        showPushNotification(title, desc);
    }, 6000);
}

function showPushNotification(title, desc) {
    const toast = document.getElementById("push-toast");
    if (!toast) return;

    const titleEl = toast.querySelector(".push-title");
    const descEl = toast.querySelector(".push-desc");

    if (titleEl) titleEl.innerText = title;
    if (descEl) descEl.innerText = desc;

    toast.style.display = "flex";

    // Play notification sound frequency via Web Audio API (WOW effect!)
    playNotificationBeep();

    // Auto hide after 6 seconds
    setTimeout(() => {
        toast.style.display = "none";
    }, 6000);
}

function playNotificationBeep() {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (!audioCtx) return;
        
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        osc.type = "sine";
        osc.frequency.setValueAtTime(880, audioCtx.currentTime); // high note
        gainNode.gain.setValueAtTime(0.04, audioCtx.currentTime); // low volume
        
        osc.start();
        osc.stop(audioCtx.currentTime + 0.15); // beep duration
    } catch(e) {
        // Audio context block silent fallback
    }
}

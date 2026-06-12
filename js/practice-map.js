/* ==========================================================================
   NEO COLLEGE - PARTNER INTERNSHIP BASES INTERACTIVE MAP ENGINE
   ========================================================================== */

import { db } from './db.js';

// SVG map markup that simulates a city grid (Astana)
const SVG_MAP_MARKUP = `
<svg viewBox="0 0 800 400" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <!-- Map Styling -->
    <style>
        .map-bg { fill: #070919; }
        .map-road { fill: none; stroke: #1e293b; stroke-width: 8; stroke-linecap: round; }
        .map-river { fill: none; stroke: #0f172a; stroke-width: 30; stroke-linejoin: round; }
        .map-grid { fill: none; stroke: rgba(0, 240, 255, 0.03); stroke-width: 1; }
        .map-landmark { fill: #1e293b; opacity: 0.3; }
    </style>

    <!-- Background Grid -->
    <rect width="800" height="400" class="map-bg"/>
    <path d="M 0,50 L 800,50 M 0,100 L 800,100 M 0,150 L 800,150 M 0,200 L 800,200 M 0,250 L 800,250 M 0,300 L 800,300 M 0,350 L 800,350
             M 100,0 L 100,400 M 200,0 L 200,400 M 300,0 L 300,400 M 400,0 L 400,400 M 500,0 L 500,400 M 600,0 L 600,400 M 700,0 L 700,400" 
          class="map-grid"/>

    <!-- River (Sarkyrama/Ishim River Simulation) -->
    <path d="M -50,300 C 150,280 200,180 350,150 C 500,120 550,50 850,20" class="map-river"/>

    <!-- Landmarks / Parks -->
    <rect x="50" y="80" width="80" height="60" rx="10" class="map-landmark"/>
    <circle cx="500" cy="220" r="50" class="map-landmark"/>
    <path d="M 650,150 L 750,180 L 700,250 Z" class="map-landmark"/>

    <!-- Main Roads Grid -->
    <!-- Mangilik El Avenue (Horizontal) -->
    <path d="M -10,180 L 810,180" class="map-road"/>
    <!-- Kabanbay Batyr (Diagonal) -->
    <path d="M -10,100 L 400,240 L 810,240" class="map-road"/>
    <!-- Ring Road (Vertical) -->
    <path d="M 300,-10 L 300,410" class="map-road"/>
    <path d="M 600,-10 L 600,410" class="map-road"/>

    <!-- Dynamic Pins will be overlayed here -->
    <g id="map-pins-group-target"></g>
</svg>
`;

class PracticeMap {
    constructor() {
        this.container = null;
        this.popover = null;
        this.currentLang = "kk";
    }

    init(containerId, popoverId, lang = "kk") {
        this.container = document.getElementById(containerId);
        this.popover = document.getElementById(popoverId);
        this.currentLang = lang;

        if (!this.container) return;

        // Inject Base Map
        this.container.innerHTML = SVG_MAP_MARKUP;

        // Render Partners Pins
        this.renderPins();
        this.setupMapEvents();
    }

    renderPins() {
        const pinsTarget = this.container.querySelector("#map-pins-group-target");
        if (!pinsTarget) return;

        const partners = db.getPartners() || [];
        
        let pinsHTML = "";
        partners.forEach((partner, index) => {
            // SVG Pin elements
            // Translating label tag
            const name = partner.name;
            const type = partner[`type_${this.currentLang}`] || partner.type_kk;

            pinsHTML += `
            <g class="map-pin-group" id="map-pin-${index}" data-index="${index}">
                <!-- Glow ring -->
                <circle cx="${partner.x}" cy="${partner.y}" r="14" fill="none" stroke="rgba(0, 240, 255, 0.3)" stroke-width="2">
                    <animate attributeName="r" values="8;18;8" dur="3s" repeatCount="indefinite"/>
                    <animate attributeName="opacity" values="1;0;1" dur="3s" repeatCount="indefinite"/>
                </circle>
                <!-- Pin dot -->
                <circle cx="${partner.x}" cy="${partner.y}" r="7" />
                
                <!-- Tiny Label showing on hover -->
                <text x="${partner.x}" y="${partner.y - 15}" 
                      text-anchor="middle" 
                      fill="#ffffff" 
                      font-size="10px" 
                      font-weight="bold" 
                      font-family="Orbitron, sans-serif"
                      style="pointer-events: none; opacity: 0.8;">
                      ${name}
                </text>
            </g>
            `;
        });

        pinsTarget.innerHTML = pinsHTML;
    }

    setupMapEvents() {
        // Close Popover
        const closeBtn = document.getElementById("popover-close");
        if (closeBtn && this.popover) {
            closeBtn.addEventListener("click", () => {
                this.popover.style.display = "none";
                this.deactivateAllPins();
            });
        }

        // Bind clicks to pins
        const pinGroups = this.container.querySelectorAll(".map-pin-group");
        pinGroups.forEach(pin => {
            pin.addEventListener("click", (e) => {
                const index = parseInt(pin.getAttribute("data-index"));
                this.showPopover(index);
                
                // Toggle active class
                this.deactivateAllPins();
                pin.classList.add("active");
            });
        });
    }

    showPopover(index) {
        const partners = db.getPartners();
        const partner = partners[index];
        if (!partner || !this.popover) return;

        const titleEl = document.getElementById("popover-title");
        const typeEl = document.getElementById("popover-type");
        const descEl = document.getElementById("popover-desc");
        const addrEl = document.getElementById("popover-address");

        if (titleEl) titleEl.innerText = partner.name;
        if (typeEl) typeEl.innerText = partner[`type_${this.currentLang}`] || partner.type_kk;
        if (descEl) descEl.innerText = partner[`desc_${this.currentLang}`] || partner.desc_kk;
        if (addrEl) addrEl.innerText = partner[`address_${this.currentLang}`] || partner.address_kk;

        // Position adjustment: Show it and let CSS slide-up handle it
        this.popover.style.display = "block";
    }

    deactivateAllPins() {
        const pinGroups = this.container.querySelectorAll(".map-pin-group");
        pinGroups.forEach(p => p.classList.remove("active"));
    }

    updateLanguage(lang) {
        this.currentLang = lang;
        this.renderPins();
        this.setupMapEvents();
        // Hide popover to avoid half-translated states
        if (this.popover) this.popover.style.display = "none";
    }
}

export const practiceMap = new PracticeMap();
export default practiceMap;

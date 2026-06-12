/* ==========================================================================
   NEO COLLEGE - DORMITORY 360° VIRTUAL TOUR CANVAS ENGINE
   ========================================================================== */

// Room layouts defined in 360 degrees (0 to 2000 virtual pixels)
const PANORAMA_WIDTH = 2000;

const ROOMS_DATA = {
    room1: {
        name: { kk: "2-бөлмелі бөлме", ru: "2-х местная комната", en: "Double Room" },
        bgColor: "#090c24",
        highlights: "#00f0ff", // cyan
        elements: [
            // Ceiling & Floor guidelines
            { type: "horizon", y: 200, color: "rgba(0,240,255,0.08)" },
            // Window showing city lights
            { type: "window", x: 200, w: 250, h: 180, title: "City View" },
            // Bed 1
            { type: "bed", x: 600, w: 180, color: "#ff007f", owner: "Bed A" },
            // Desk with laptop
            { type: "desk", x: 950, w: 150, hasLaptop: true },
            // Closet
            { type: "closet", x: 1250, w: 120, h: 280 },
            // Bed 2
            { type: "bed", x: 1550, w: 180, color: "#ff9f00", owner: "Bed B" },
            // Door
            { type: "door", x: 1850, w: 100 }
        ]
    },
    room2: {
        name: { kk: "3-бөлмелі бөлме", ru: "3-х местная комната", en: "Triple Room" },
        bgColor: "#0f081d",
        highlights: "#ff007f", // magenta
        elements: [
            { type: "horizon", y: 200, color: "rgba(255,0,127,0.08)" },
            // Bed 1
            { type: "bed", x: 150, w: 160, color: "#00f0ff", owner: "Bed A" },
            // Window
            { type: "window", x: 450, w: 200, h: 160, title: "Forest View" },
            // Bed 2
            { type: "bed", x: 800, w: 160, color: "#9d00ff", owner: "Bed B" },
            // Study desk
            { type: "desk", x: 1100, w: 200, hasLaptop: true },
            // Bed 3
            { type: "bed", x: 1450, w: 160, color: "#ffde00", owner: "Bed C" },
            // Closet
            { type: "closet", x: 1750, w: 110, h: 260 }
        ]
    },
    room3: {
        name: { kk: "Коворкинг / Оқу залы", ru: "Коворкинг / Учебный зал", en: "Co-working / Study Hall" },
        bgColor: "#090616",
        highlights: "#9d00ff", // purple
        elements: [
            { type: "horizon", y: 200, color: "rgba(157,0,255,0.08)" },
            // Giant windows
            { type: "window", x: 100, w: 350, h: 220, title: "Skyline View" },
            // Circular study table
            { type: "round-table", x: 600, w: 220 },
            // Bookshelves
            { type: "bookshelf", x: 1000, w: 180 },
            // Computer workstations
            { type: "desk", x: 1350, w: 300, hasLaptop: true, multi: true },
            // Sofa chill area
            { type: "sofa", x: 1750, w: 180 }
        ]
    }
};

class Dormitory360 {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.currentRoomKey = "room1";
        this.panX = 300; // Starting viewpoint center offset
        
        // Interaction variables
        this.isDragging = false;
        this.startX = 0;
        this.active = false;

        // Visual loop control
        this.animationFrameId = null;
    }

    init(canvasId, overlayId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext("2d");
        this.overlay = document.getElementById(overlayId);

        this.setupEvents();
        this.resizeCanvas();
        this.active = true;
        
        // Start Render Loop
        this.render();
    }

    setupEvents() {
        // Mouse Events
        this.canvas.addEventListener("mousedown", (e) => this.dragStart(e.clientX));
        window.addEventListener("mousemove", (e) => this.dragMove(e.clientX));
        window.addEventListener("mouseup", () => this.dragEnd());

        // Touch Events
        this.canvas.addEventListener("touchstart", (e) => {
            if (e.touches.length > 0) this.dragStart(e.touches[0].clientX);
        });
        window.addEventListener("touchmove", (e) => {
            if (e.touches.length > 0) this.dragMove(e.touches[0].clientX);
        });
        window.addEventListener("touchend", () => this.dragEnd());

        // Resize
        window.addEventListener("resize", () => this.resizeCanvas());
    }

    resizeCanvas() {
        if (!this.canvas) return;
        const rect = this.canvas.parentElement.getBoundingClientRect();
        this.canvas.width = rect.width || 600;
        this.canvas.height = 350;
    }

    dragStart(clientX) {
        if (!this.active) return;
        this.isDragging = true;
        this.startX = clientX;
        this.canvas.style.cursor = "grabbing";

        // Hide overlay instruction on first click
        if (this.overlay) {
            this.overlay.style.opacity = "0";
            setTimeout(() => {
                if (this.overlay) this.overlay.style.display = "none";
            }, 500);
        }
    }

    dragMove(clientX) {
        if (!this.isDragging || !this.active) return;
        const deltaX = clientX - this.startX;
        this.startX = clientX;
        
        // Update pan offset with wrapping
        this.panX = (this.panX - deltaX * 1.5) % PANORAMA_WIDTH;
        if (this.panX < 0) this.panX += PANORAMA_WIDTH;
    }

    dragEnd() {
        this.isDragging = false;
        if (this.canvas) this.canvas.style.cursor = "grab";
    }

    switchRoom(roomKey) {
        if (ROOMS_DATA[roomKey]) {
            this.currentRoomKey = roomKey;
        }
    }

    render() {
        if (!this.canvas || !this.ctx || !this.active) return;

        const w = this.canvas.width;
        const h = this.canvas.height;
        const room = ROOMS_DATA[this.currentRoomKey];

        // 1. Draw Background
        this.ctx.fillStyle = room.bgColor;
        this.ctx.fillRect(0, 0, w, h);

        // 2. Draw Gridlines for 3D Cyberpunk depth (perspective guidelines)
        this.drawRoomShell(w, h, room.highlights);

        // 3. Draw Room Elements
        room.elements.forEach(el => {
            this.drawElement(el, w, h, room.highlights);
        });

        // 4. Draw HUD/Compass
        this.drawHUD(w, h, room.highlights);

        // Keep loop going
        this.animationFrameId = requestAnimationFrame(() => this.render());
    }

    drawRoomShell(w, h, highlightColor) {
        this.ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
        this.ctx.lineWidth = 1;

        // Draw horizontal room lines
        const horizon = h / 2;
        
        // Draw ceiling/wall joints and wall/floor joints
        // Ceiling line
        this.ctx.beginPath();
        this.ctx.moveTo(0, 60);
        this.ctx.lineTo(w, 60);
        this.ctx.stroke();

        // Floor line
        this.ctx.beginPath();
        this.ctx.moveTo(0, h - 60);
        this.ctx.lineTo(w, h - 60);
        this.ctx.stroke();

        // Vertical corner lines drifting with pan
        const gridSpacing = 400;
        this.ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
        
        for (let x = 0; x < PANORAMA_WIDTH; x += gridSpacing) {
            const screenX = this.getScreenX(x, w);
            if (screenX >= -50 && screenX <= w + 50) {
                // Corner lines
                this.ctx.beginPath();
                this.ctx.moveTo(screenX, 0);
                this.ctx.lineTo(screenX, h);
                this.ctx.stroke();
                
                // Draw decorative glowing dots on corners
                this.ctx.fillStyle = highlightColor;
                this.ctx.beginPath();
                this.ctx.arc(screenX, 60, 3, 0, Math.PI * 2);
                this.ctx.arc(screenX, h - 60, 3, 0, Math.PI * 2);
                this.ctx.fill();
            }
        }
    }

    drawElement(el, canvasW, canvasH, highlightColor) {
        const x = this.getScreenX(el.x, canvasW);
        const yCenter = canvasH / 2;

        // Draw relative to pan coordinate (wrapping checks)
        if (x < -el.w && x > canvasW + el.w) return; 

        this.ctx.shadowBlur = 0; // reset glow

        switch (el.type) {
            case "window":
                // Glow cityscape window
                this.ctx.fillStyle = "#02030d";
                this.ctx.fillRect(x, 60, el.w, el.h);
                
                // Draw window frame
                this.ctx.strokeStyle = highlightColor;
                this.ctx.lineWidth = 2;
                this.ctx.strokeRect(x, 60, el.w, el.h);

                // Draw neon buildings (simulated cityscape)
                this.ctx.fillStyle = "rgba(0, 240, 255, 0.15)";
                this.ctx.fillRect(x + 20, 60 + el.h - 80, 40, 80);
                this.ctx.fillStyle = "rgba(255, 0, 127, 0.15)";
                this.ctx.fillRect(x + 80, 60 + el.h - 110, 50, 110);
                this.ctx.fillStyle = "rgba(157, 0, 255, 0.15)";
                this.ctx.fillRect(x + 160, 60 + el.h - 60, 45, 60);

                // Draw starry sky
                this.ctx.fillStyle = "white";
                for (let i = 0; i < 10; i++) {
                    const starX = x + 15 + (i * 23) % (el.w - 30);
                    const starY = 60 + 15 + (i * 13) % (el.h - 100);
                    this.ctx.fillRect(starX, starY, 1.5, 1.5);
                }
                
                // Text label
                this.ctx.fillStyle = "#94a3b8";
                this.ctx.font = "10px Outfit";
                this.ctx.fillText(el.title, x + 10, 80);
                break;

            case "bed":
                // 3D Isometric-like vector Bed
                const bedY = canvasH - 140;

                // Base / Frame
                this.ctx.fillStyle = "#1e293b";
                this.ctx.fillRect(x, bedY, el.w, 40);
                this.ctx.strokeStyle = "rgba(255,255,255,0.1)";
                this.ctx.strokeRect(x, bedY, el.w, 40);

                // Mattress / Sheet
                this.ctx.fillStyle = el.color;
                this.ctx.fillRect(x + 5, bedY - 15, el.w - 10, 20);

                // Pillow
                this.ctx.fillStyle = "#ffffff";
                this.ctx.fillRect(x + 15, bedY - 25, 35, 15);

                // Bed owner text
                this.ctx.fillStyle = "#ffffff";
                this.ctx.font = "bold 11px Outfit";
                this.ctx.fillText(el.owner, x + 60, bedY - 2);
                break;

            case "desk":
                const deskY = canvasH - 120;

                // Table board
                this.ctx.fillStyle = "#0f172a";
                this.ctx.fillRect(x, deskY, el.w, 15);
                this.ctx.strokeStyle = highlightColor;
                this.ctx.strokeRect(x, deskY, el.w, 15);

                // Legs
                this.ctx.strokeStyle = "rgba(255,255,255,0.3)";
                this.ctx.lineWidth = 3;
                this.ctx.beginPath();
                this.ctx.moveTo(x + 10, deskY + 15);
                this.ctx.lineTo(x + 10, canvasH - 60);
                this.ctx.moveTo(x + el.w - 10, deskY + 15);
                this.ctx.lineTo(x + el.w - 10, canvasH - 60);
                this.ctx.stroke();

                // Laptop on desk
                if (el.hasLaptop) {
                    this.ctx.fillStyle = "#475569";
                    // Keyboard base
                    this.ctx.fillRect(x + el.w/2 - 20, deskY - 8, 40, 8);
                    // Glowing screen
                    this.ctx.fillStyle = highlightColor;
                    this.ctx.fillRect(x + el.w/2 - 18, deskY - 30, 36, 22);
                    this.ctx.strokeStyle = "#ffffff";
                    this.ctx.strokeRect(x + el.w/2 - 18, deskY - 30, 36, 22);
                }
                break;

            case "closet":
                // Wardrobe
                const closetY = canvasH - 320;
                this.ctx.fillStyle = "#1e293b";
                this.ctx.fillRect(x, closetY, el.w, el.h);
                this.ctx.strokeStyle = "rgba(255,255,255,0.1)";
                this.ctx.strokeRect(x, closetY, el.w, el.h);

                // Doors divider
                this.ctx.beginPath();
                this.ctx.moveTo(x + el.w / 2, closetY);
                this.ctx.lineTo(x + el.w / 2, closetY + el.h);
                this.ctx.stroke();

                // Handles
                this.ctx.fillStyle = highlightColor;
                this.ctx.fillRect(x + el.w/2 - 4, closetY + el.h/2 - 20, 3, 30);
                this.ctx.fillRect(x + el.w/2 + 2, closetY + el.h/2 - 20, 3, 30);
                break;

            case "door":
                // Entrance door
                const doorY = canvasH - 260;
                this.ctx.fillStyle = "#111827";
                this.ctx.fillRect(x, doorY, el.w, 200);
                this.ctx.strokeStyle = highlightColor;
                this.ctx.strokeRect(x, doorY, el.w, 200);

                // Door handle
                this.ctx.fillStyle = "#facc15";
                this.ctx.beginPath();
                this.ctx.arc(x + el.w - 15, doorY + 100, 4, 0, Math.PI*2);
                this.ctx.fill();
                break;

            case "round-table":
                // Study Hall round table
                const rY = canvasH - 120;
                this.ctx.fillStyle = "rgba(255,255,255,0.05)";
                this.ctx.strokeStyle = highlightColor;
                this.ctx.lineWidth = 2;
                
                // Ellipse simulation
                this.ctx.beginPath();
                this.ctx.ellipse(x + el.w/2, rY, el.w/2, 20, 0, 0, Math.PI * 2);
                this.ctx.fill();
                this.ctx.stroke();

                // Center support column
                this.ctx.fillStyle = "#334155";
                this.ctx.fillRect(x + el.w/2 - 10, rY + 20, 20, canvasH - 60 - (rY + 20));
                break;

            case "bookshelf":
                const bsY = canvasH - 300;
                this.ctx.fillStyle = "#1e293b";
                this.ctx.fillRect(x, bsY, el.w, 240);
                this.ctx.strokeStyle = "rgba(255,255,255,0.15)";
                this.ctx.strokeRect(x, bsY, el.w, 240);

                // Shelves
                for (let i = 1; i <= 3; i++) {
                    const sy = bsY + i * 60;
                    this.ctx.beginPath();
                    this.ctx.moveTo(x, sy);
                    this.ctx.lineTo(x + el.w, sy);
                    this.ctx.stroke();

                    // Render books
                    this.ctx.fillStyle = i % 2 === 0 ? "#ff007f" : "#00f0ff";
                    this.ctx.fillRect(x + 20, sy - 45, 12, 45);
                    this.ctx.fillStyle = "#ffde00";
                    this.ctx.fillRect(x + 35, sy - 40, 15, 40);
                    this.ctx.fillStyle = "#9d00ff";
                    this.ctx.fillRect(x + 70, sy - 50, 10, 50);
                }
                break;

            case "sofa":
                const sofaY = canvasH - 130;
                // Backrest
                this.ctx.fillStyle = "#4c1d95";
                this.ctx.fillRect(x, sofaY, el.w, 40);
                // Seat
                this.ctx.fillStyle = "#6d28d9";
                this.ctx.fillRect(x, sofaY + 20, el.w, 30);
                // Border
                this.ctx.strokeStyle = highlightColor;
                this.ctx.strokeRect(x, sofaY, el.w, 50);
                break;
        }
    }

    // Helper to compute screenspace X coord from virtual panoramic coordinate
    getScreenX(elemX, canvasW) {
        // Find position relative to pan point
        let dx = elemX - this.panX;
        
        // Wrap to the closest coordinate range
        if (dx > PANORAMA_WIDTH / 2) dx -= PANORAMA_WIDTH;
        if (dx < -PANORAMA_WIDTH / 2) dx += PANORAMA_WIDTH;

        // Position at the center of the screen
        return canvasW / 2 + dx;
    }

    drawHUD(w, h, color) {
        // Compass at the top center
        const compassX = w / 2;
        const compassY = 25;
        
        this.ctx.fillStyle = "rgba(6, 8, 20, 0.7)";
        this.ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
        this.ctx.lineWidth = 1;
        this.ctx.beginPath();
        this.ctx.arc(compassX, compassY, 18, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.stroke();

        // Arrow calculation
        const angle = (this.panX / PANORAMA_WIDTH) * Math.PI * 2;
        const arrowX = compassX + Math.sin(angle) * 12;
        const arrowY = compassY - Math.cos(angle) * 12;

        this.ctx.strokeStyle = color;
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.moveTo(compassX, compassY);
        this.ctx.lineTo(arrowX, arrowY);
        this.ctx.stroke();

        // Small dot
        this.ctx.fillStyle = "#ffffff";
        this.ctx.beginPath();
        this.ctx.arc(compassX, compassY, 2, 0, Math.PI * 2);
        this.ctx.fill();
    }

    destroy() {
        this.active = false;
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
        }
    }
}

export const dormitory360 = new Dormitory360();
export default dormitory360;

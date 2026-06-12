/* ==========================================================================
   NEO COLLEGE - OFFLINE QR CODE CANVAS GENERATOR (MOCK HASHED ALGORITHM)
   ========================================================================== */

class QRCodeGen {
    constructor() {
        this.canvas = null;
        this.ctx = null;
    }

    // Generate a QR code pattern on the canvas for a given string
    generate(canvasId, text = window.location.href, darkColor = "#060814", lightColor = "#00f0ff") {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext("2d");

        const size = 150;
        this.canvas.width = size;
        this.canvas.height = size;

        // Clear Canvas
        this.ctx.fillStyle = "#ffffff";
        this.ctx.fillRect(0, 0, size, size);

        // Generate matrix dimensions (standard Version 2 QR = 25x25 grid)
        const gridSize = 25;
        const cellSize = size / gridSize;

        // Draw Finder Patterns (Top-Left, Top-Right, Bottom-Left)
        this.drawFinderPattern(0, 0, cellSize);
        this.drawFinderPattern(gridSize - 7, 0, cellSize);
        this.drawFinderPattern(0, gridSize - 7, cellSize);

        // Simple hash function to get pseudo-random grid values based on text input
        let hash = this.hashCode(text);

        // Fill remaining squares
        this.ctx.fillStyle = darkColor;
        
        for (let r = 0; r < gridSize; r++) {
            for (let c = 0; c < gridSize; c++) {
                // Skip finder patterns areas (7x7 corners)
                if (r < 7 && c < 7) continue;
                if (r < 7 && c >= gridSize - 7) continue;
                if (r >= gridSize - 7 && c < 7) continue;

                // Also draw alignment patterns or timing patterns
                if (r === 6 || c === 6) {
                    // Timing pattern (alternating dots)
                    if ((r + c) % 2 === 0) {
                        this.ctx.fillRect(c * cellSize, r * cellSize, cellSize, cellSize);
                    }
                    continue;
                }

                // Deterministic pseudo-randomness based on text hash
                const cellHash = this.hashCode(text + `_r${r}_c${c}`);
                const filled = (Math.abs(cellHash) % 100) > 45; // ~55% density

                if (filled) {
                    this.ctx.fillRect(c * cellSize, r * cellSize, cellSize, cellSize);
                }
            }
        }
    }

    // Helper to draw standard 7x7 QR finding pattern
    drawFinderPattern(col, row, cellSize) {
        this.ctx.fillStyle = "#060814";
        
        // Outer 7x7 square
        this.ctx.fillRect(col * cellSize, row * cellSize, 7 * cellSize, 7 * cellSize);

        // Inner 5x5 white square
        this.ctx.fillStyle = "#ffffff";
        this.ctx.fillRect((col + 1) * cellSize, (row + 1) * cellSize, 5 * cellSize, 5 * cellSize);

        // Center 3x3 dark square
        this.ctx.fillStyle = "#060814";
        this.ctx.fillRect((col + 2) * cellSize, (row + 2) * cellSize, 3 * cellSize, 3 * cellSize);
    }

    hashCode(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = (hash << 5) - hash + char;
            hash |= 0; // Convert to 32bit integer
        }
        return hash;
    }

    // Download the QR code as PNG image
    download(filename = "neocollege_qr.png") {
        if (!this.canvas) return;
        const link = document.createElement("a");
        link.download = filename;
        link.href = this.canvas.toDataURL("image/png");
        link.click();
    }
}

export const qrCodeGen = new QRCodeGen();
export default qrCodeGen;

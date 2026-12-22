import { beforeEach, describe, expect, it, vi } from "vitest";

// MyGame.ts startet beim Import sofort das Spiel und exportiert nichts.
// Deshalb werden die Browser-APIs gemockt und das Verhalten über den Canvas geprüft.
const WHITE = "#ffffff";

let nextFrame: FrameRequestCallback;
let time: number;
let rects: { x: number; y: number; w: number; h: number; color: string }[];
let circles: { x: number; y: number; r: number; color: string }[];
let canvas: any;

beforeEach(async () => {
    vi.resetModules();
    rects = [];
    circles = [];

    const ctx = {
        fillStyle: "",
        fillRect(x: number, y: number, w: number, h: number) {
            rects.push({ x, y, w, h, color: this.fillStyle });
        },
        arc(x: number, y: number, r: number) {
            circles.push({ x, y, r, color: this.fillStyle });
        },
        clearRect: vi.fn(),
        beginPath: vi.fn(),
        fill: vi.fn(),
    };
    canvas = { width: 0, height: 0, getContext: () => ctx, addEventListener: vi.fn() };

    vi.stubGlobal("document", { getElementById: () => canvas });
    vi.stubGlobal("window", { addEventListener: vi.fn() });
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
        nextFrame = cb;
        return 1;
    });

    await import("./MyGame.js");
    time = 1000;
    nextFrame(time); // erster Frame: deltaTime = 0
});

/** Führt einen Frame aus und liefert die Positionen aller Formen. */
function step(seconds: number) {
    rects = [];
    circles = [];
    time += seconds * 1000;
    nextFrame(time);
    return shapes();
}

function shapes() {
    const [purple, blue] = rects.filter((r) => r.color !== WHITE);
    return { purple: purple!, blue: blue!, circle: circles[0]! };
}

describe("MyGame", () => {
    it("setzt die Canvas-Größe auf 800x400", () => {
        expect(canvas.width).toBe(800);
        expect(canvas.height).toBe(400);
    });

    it("zeichnet drei Formen an den Startpositionen", () => {
        const { purple, blue, circle } = shapes();
        expect(purple).toEqual({ x: 0, y: 0, w: 50, h: 50, color: "purple" });
        expect(blue).toEqual({ x: 100, y: 100, w: 50, h: 50, color: "blue" });
        // arc() bekommt den Mittelpunkt: Position (200, 200) + Radius 25
        expect(circle).toEqual({ x: 225, y: 225, r: 25, color: "green" });
    });

    it("bewegt die Formen mit 100 px/s (x) und 50 px/s (y)", () => {
        const { purple, blue, circle } = step(1);
        expect(purple).toMatchObject({ x: 100, y: 50 });
        expect(blue).toMatchObject({ x: 200, y: 150 });
        expect(circle).toMatchObject({ x: 325, y: 275 });
    });

    it("prallt am unteren Rand ab", () => {
        for (let i = 0; i < 4; i++) step(1); // Kreis: y = 400, Grenze ist 350
        expect(step(1).circle.y).toBe(400 - 50 + 25);
    });

    it("prallt am rechten Rand ab", () => {
        for (let i = 0; i < 6; i++) step(1); // Kreis: x = 800, Grenze ist 750
        expect(step(1).circle.x).toBe(700 + 25);
    });

    // Bekannter Fehler: it.fails ist "grün", solange der Test fehlschlägt.
    // Nach dem Fix in Shape.update() zu it() ändern.
    it.fails("bleibt auch nach einem langen Frame im Spielfeld", () => {
        step(10); // z. B. Tab war im Hintergrund
        let pos = step(0.016);
        for (let i = 0; i < 10; i++) pos = step(0.016);
        expect(pos.purple.x).toBeLessThanOrEqual(750);
    });
});

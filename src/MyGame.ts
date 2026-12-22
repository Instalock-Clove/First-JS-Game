import { Game, GameFramework } from "./index.js";

abstract class Shape {
    protected x: number;
    protected y: number;
    protected color: string;
    protected speedX: number = 100;
    protected speedY: number = 50;

    constructor(x: number, y: number, color: string = "red") {
        this.x = x;
        this.y = y;
        this.color = color;
    }

    protected abstract getSize(): number;

    public update(deltaTime: number, width: number, height: number): void {
        this.x += deltaTime * this.speedX;
        this.y += deltaTime * this.speedY;

        const size = this.getSize();
        if (this.x < 0 || this.x > width - size) this.speedX *= -1;
        if (this.y < 0 || this.y > height - size) this.speedY *= -1;
    }

    public abstract render(ctx: CanvasRenderingContext2D): void;
}

class circle extends Shape {
    private radius: number;

    constructor(x: number, y: number, color: string = "red", radius: number = 25) {
        super(x, y, color);
        this.radius = radius;
    }

    protected getSize(): number {
        return this.radius * 2;
    }

    public render(ctx: CanvasRenderingContext2D): void {
        ctx.beginPath();
        ctx.fillStyle = this.color;
        ctx.arc(this.x + this.radius, this.y + this.radius, this.radius, 0, Math.PI * 2);
        ctx.fill();
    }
}

class rectangle extends Shape {
    private readonly size: number = 50;

    constructor(x: number, y: number, color: string = "red") {
        super(x, y, color);
    }

    protected getSize(): number {
        return this.size;
    }

    public render(ctx: CanvasRenderingContext2D): void {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.size, this.size);
    }
}

class MyGame extends Game {
    private shapes: Shape[] = [];
    private readonly width: number = 800;
    private readonly height: number = 400;

    init(): void {
        this.shapes.push(new rectangle(0, 0, "purple"));
        this.shapes.push(new rectangle(100, 100, "blue"));
        this.shapes.push(new circle(200, 200, "green", 25));
    }

    update(deltaTime: number): void {
        for (const shape of this.shapes) {
            shape.update(deltaTime, this.width, this.height);
        }
    }

    render(ctx: CanvasRenderingContext2D): void {
        ctx.clearRect(0, 0, this.width, this.height);
        for (const shape of this.shapes) {
            shape.render(ctx);
        }
    }
}

const game = new MyGame();
const framework = new GameFramework(game, 800, 400, "canvas");
framework.start();
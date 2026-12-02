import { Game, GameFramework } from "./index.js";

class rectangle {
    private x: number;
    private y: number;
    constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
    }

    private speedX: number = 100;
    private speedY: number = 50;
    private readonly size: number = 50;

    public update(deltaTime: number, width: number, height: number): void {
        this.x += deltaTime * this.speedX;
        this.y += deltaTime * this.speedY;

        if (this.x < 0 || this.x > width - this.size) this.speedX *= -1;
        if (this.y < 0 || this.y > height - this.size) this.speedY *= -1;
    }

    public render(ctx: CanvasRenderingContext2D): void {
        ctx.fillStyle = "red";
        ctx.fillRect(this.x, this.y, this.size, this.size);
    }
}

class MyGame extends Game {
    private myRect1: rectangle = new rectangle(0, 0);
    private myRect2: rectangle = new rectangle(100, 100);
    private readonly width: number = 800;
    private readonly height: number = 400;

    init(): void {}

    update(deltaTime: number): void {
        this.myRect1.update(deltaTime, this.width, this.height);
        this.myRect2.update(deltaTime, this.width, this.height);
    }

    render(ctx: CanvasRenderingContext2D): void {
        ctx.clearRect(0, 0, this.width, this.height);
        this.myRect1.render(ctx);
        this.myRect2.render(ctx);
    }
}

const game = new MyGame();
const framework = new GameFramework(game, 800, 400, "canvas");
framework.start();
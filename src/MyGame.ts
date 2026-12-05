import { Game, GameFramework } from "./index.js";

class circle {
    private x: number;
    private y: number;
    private color: string;
    private radius: number;
    constructor(x: number, y: number, color:string = "red", radius:number = 25) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.radius = radius;
    }
   
    private speedX: number = 100;
    private speedY: number = 50;

    public update(deltaTime: number, width: number, height: number): void {
        this.x += deltaTime * this.speedX;
        this.y += deltaTime * this.speedY;

        if (this.x < 0 || this.x > width - this.radius * 2) this.speedX *= -1;
        if (this.y < 0 || this.y > height - this.radius * 2) this.speedY *= -1;
    }
    public render(ctx: CanvasRenderingContext2D): void {
        ctx.beginPath();
        ctx.fillStyle = this.color;
        ctx.arc(this.x + this.radius, this.y + this.radius, this.radius, 0, Math.PI * 2);
        ctx.fill();
    }
}

class rectangle {
    private x: number;
    private y: number;
    private color: string;
    constructor(x: number, y: number, color:string = "red") {
        this.x = x;
        this.y = y;
        this.color = color;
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
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.size, this.size);
    }
}

class MyGame extends Game {
    private myRect1: rectangle = new rectangle(0, 0, "purple");
    private myRect2: rectangle = new rectangle(100, 100, "blue");
    private myCircle: circle = new circle(200, 200, "green", 25);
    private readonly width: number = 800;
    private readonly height: number = 400;

    init(): void {}

    update(deltaTime: number): void {
        this.myRect1.update(deltaTime, this.width, this.height);
        this.myRect2.update(deltaTime, this.width, this.height);
        this.myCircle.update(deltaTime, this.width, this.height);
    }

    render(ctx: CanvasRenderingContext2D): void {
        ctx.clearRect(0, 0, this.width, this.height);
        this.myRect1.render(ctx);
        this.myRect2.render(ctx);
        this.myCircle.render(ctx);
    }
}

const game = new MyGame();
const framework = new GameFramework(game, 800, 400, "canvas");
framework.start();
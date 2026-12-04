export default class Player {
    constructor() {
        this.x = 500;
        this.y = 500;
        this.radius = 25;
        this.color = "yellow";
        this.keyMap = new Map();
        this.initPlayerInput();
    }
    update(ctx) {
        if (this.keyMap.get("w")) {
            this.y -= 5;
        }
        if (this.keyMap.get("s")) {
            this.y += 5;
        }
        if (this.keyMap.get("a")) {
            this.x -= 5;
        }
        if (this.keyMap.get("d")) {
            this.x += 5;
        }
        if (this.x - this.radius < 0) {
            this.x = this.radius;
        }
        if (this.x + this.radius > ctx.canvas.width) {
            this.x = ctx.canvas.width - this.radius;
        }
        if (this.y - this.radius < 0) {
            this.y = this.radius;
        }
        if (this.y + this.radius > ctx.canvas.height) {
            this.y = ctx.canvas.height - this.radius;
        }
    }
    draw(ctx) {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
    }
    initPlayerInput() {
        document.addEventListener("keydown", (e) => {
            console.log(e.key);
            this.keyMap.set(e.key.toLowerCase(), true);
        });
        document.addEventListener("keyup", (e) => {
            console.log(e.key);
            this.keyMap.set(e.key.toLowerCase(), false);
        });
    }
}
import Player from './Player.js';
export default class Game {
    constructor(width, height) {
    this.width = width;
    this.height = height;
    this.player = new Player();
    }
    update() {
        this.player.update();
    }
    draw(ctx) {
        ctx.fillStyle = 'purple';
        ctx.fillRect(0, 0, this.width, this.height);
        this.player.draw(ctx);
    }
}
import Game from './Game.js';

const canv = document.querySelector('canvas');
const ctx = canv.getContext('2d');
canv.width = window.innerWidth;
canv.height = window.innerHeight;
const game = new Game(canv.width, canv.height);

let x = 0;
function gameLoop() {
  game.update();
  game.draw(ctx);
}

setInterval(gameLoop, 17);
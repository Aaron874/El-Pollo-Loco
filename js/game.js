let canvas;
let world;
let keyboard = new Keyboard();
let startScreen;
let ctx;
let endScreen;
let dialog;
let sounds = new Sounds();
let intervalIds = [];

function init() {
    dialog = document.getElementById('dialog');
    canvas = document.getElementById('canvas');
    ctx = canvas.getContext('2d');
    startScreen = new NewScreen('img/9_intro_outro_screens/start/startscreen_1.png', 0);
    startScreen.img.onload = () => { startScreen.draw(ctx) };
}

function startGame() {
    initLevel1();
    world = new World(canvas, keyboard);
    document.getElementById('start-game').style.display = 'none';
    sounds.music.currentTime = 0;
    sounds.music.play();
}

function gameOver() {
    endScreen = new NewScreen('img/You won, you lost/Game over A.png', 0);
    endScreen.img.onload = () => { endScreen.draw(ctx); };
    showRestartButton();
    sounds.music.pause();
    sounds.gameOverSound.play();
}

function youWon() {
    endScreen = new NewScreen('img/You won, you lost/You Won B.png', 0);
    endScreen.img.onload = () => { endScreen.draw(ctx) };
    showRestartButton();
    sounds.music.pause();
    sounds.winningSound.play();
}

window.addEventListener("keydown", (event) => {
    if (event.keyCode == 39) {
        keyboard.RIGHT = true;
    }
    if (event.keyCode == 37) {
        keyboard.LEFT = true;
    }
    if (event.keyCode == 38) {
        keyboard.UP = true;
    }
    if (event.keyCode == 40) {
        keyboard.DOWN = true;
    }
    if (event.keyCode == 32) {
        keyboard.SPACE = true;
    }
    if (event.keyCode == 68 && !event.repeat) {
        world.throwBottle();
    }
});

window.addEventListener("keyup", (event) => {
    if (event.keyCode == 39) {
        keyboard.RIGHT = false;
    }
    if (event.keyCode == 37) {
        keyboard.LEFT = false;
    }
    if (event.keyCode == 38) {
        keyboard.UP = false;
    }
    if (event.keyCode == 40) {
        keyboard.DOWN = false;
    }
    if (event.keyCode == 32) {
        keyboard.SPACE = false;
    }
    if (event.keyCode == 68) {
        keyboard.D = false;
    }
});

document.addEventListener('click', (event) => {
    if (event.target.id === 'game-explanation') {
        dialog.showModal();
    }
});

document.addEventListener('click', (event) => {
    if (event.target.id === 'dialog' || event.target.id === 'dialog-closing-button') {
        dialog.close();
    }
});

function showRestartButton() {
    let restartButton = document.getElementById('restart-button');
    restartButton.style.display = 'flex';
}

function restartGame() {
    let restartButton = document.getElementById('restart-button');
    restartButton.style.display = 'none';
    stopWorld();
    startGame();
}

function stopWorld() {
    intervalIds.forEach((id) => {
        clearInterval(id);
    });
    intervalIds = [];
}
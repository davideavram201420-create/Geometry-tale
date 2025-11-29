const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Game State
let gameState = 'MENU';
let currentLevelId = 1;
let attempt = 1;
let countdown = 0;
let isCountingDown = false;

// Physics
const GRAVITY = 0.6;
const JUMP_FORCE = -10.5;
const SPEED = 5;
const ROTATION_SPEED = 0.15;

// Player
const player = {
    x: 100,
    y: 300,
    width: 30,
    height: 30,
    dy: 0,
    rotation: 0,
    onGround: false,
    mode: 'cube'
};

// Camera
let cameraX = 0;

// Level Data
let obstacles = [];
let portals = [];
let levelLength = 0;

// Inputs
const keys = {};
let mouseDown = false;

window.addEventListener('keydown', (e) => {
    keys[e.code] = true;
    if ((e.code === 'Space' || e.code === 'Arrow Up') && gameState === 'PLAYING') {
        handleInput();
    }
});

window.addEventListener('keyup', (e) => {
    keys[e.code] = false;
});

canvas.addEventListener('mousedown', () => {
    mouseDown = true;
    if (gameState === 'PLAYING') {
        handleInput();
    }
});

canvas.addEventListener('mouseup', () => {
    mouseDown = false;
});

function handleInput() {
    if (isCountingDown) return;

    if (player.mode === 'cube') {
        if (player.onGround) {
            player.dy = JUMP_FORCE;
            player.onGround = false;
        }
    } else if (player.mode === 'ship') {
        player.dy = -7;
    } else if (player.mode === 'ball') {
        player.dy = -player.dy * 0.95;
    } else if (player.mode === 'ufo') {
        player.dy = JUMP_FORCE * 0.6;
    } else if (player.mode === 'wave') {
        player.dy = -0.7;
    }
}

function startGame(levelId) {
    currentLevelId = levelId;
    attempt = 1;
    resetLevel();
}

function startCountdown() {
    isCountingDown = true;
    countdown = 3;

    const interval = setInterval(() => {
        countdown--;
        if (countdown <= 0) {
            isCountingDown = false;
            clearInterval(interval);
        }
    }, 1000);
}

function showHome() {
    gameState = 'MENU';
    document.getElementById('home-screen').classList.remove('hidden');
    document.getElementById('home-screen').classList.add('active');
    document.getElementById('game-over-screen').classList.remove('active');
    document.getElementById('game-over-screen').classList.add('hidden');
    document.getElementById('victory-screen').classList.remove('active');
    document.getElementById('victory-screen').classList.add('hidden');
    document.getElementById('hud').classList.add('hidden');
}

function resetLevel() {
    player.y = 300;
    player.dy = 0;
    player.rotation = 0;
    player.onGround = true;
    player.mode = 'cube';
    cameraX = 0;

    loadLevel(currentLevelId);
    gameState = 'PLAYING';

    document.getElementById('home-screen').classList.remove('active');
    document.getElementById('home-screen').classList.add('hidden');
    document.getElementById('game-over-screen').classList.remove('active');
    document.getElementById('game-over-screen').classList.add('hidden');
    document.getElementById('victory-screen').classList.remove('active');
    document.getElementById('victory-screen').classList.add('hidden');
    document.getElementById('hud').classList.remove('hidden');

    startCountdown();
    updateHUD();
}

function gameOver() {
    gameState = 'GAMEOVER';
    attempt++;

    const messages = [
        "* geeettttt dunked on!!!",
        "*You died! But it refused to matter.",
        "* Despite everything, you're still trying.",
        "* Maybe jumping would help?"
    ];

    document.getElementById('death-message').innerText = messages[Math.floor(Math.random() * messages.length)];
    document.getElementById('attempt-display').innerText = attempt;
    document.getElementById('game-over-screen').classList.remove('hidden');
    document.getElementById('game-over-screen').classList.add('active');
    document.getElementById('hud').classList.add('hidden');
}

function victory() {
    gameState = 'VICTORY';
    document.getElementById('victory-attempts').innerText = attempt;
    document.getElementById('victory-screen').classList.remove('hidden');
    document.getElementById('victory-screen').classList.add('active');
    document.getElementById('hud').classList.add('hidden');
}

function nextLevel() {
    if (currentLevelId < 12) {
        startGame(currentLevelId + 1);
    } else {
        showHome();
    }
}

function updateHUD() {
    const names = ["", "Ruins of Rhythm", "Snowdin Sprint", "Waterfall Waves", "Hotland Hazard", "Determination Protocol", "Spider Dance Challenge", "Megalovania Madness", "Heartache Heights", "CORE Processing", "Hopes and Dreams", "SAVE the World", "Long Elevator"];
    document.getElementById('level-name').innerText = `LEVEL ${currentLevelId}`;
    document.getElementById('level-title').innerText = names[currentLevelId];
    document.getElementById('attempt-counter').innerText = `Attempt: ${attempt}`;
    document.getElementById('mode-display').innerText = player.mode.toUpperCase();
}

function loadLevel(id) {
    obstacles = [];
    portals = [];

    switch (id) {
        case 1:
            levelLength = 2500;
            addObstacle(500, 350, 'SPIKE');
            addObstacle(800, 350, 'SPIKE');
            addObstacle(1000, 300, 'BLOCK');
            addObstacle(1300, 350, 'SPIKE');
            addObstacle(1600, 300, 'BLOCK');
            addObstacle(1900, 350, 'SPIKE');
            addObstacle(2200, 300, 'BLOCK');
            addPortal(1100, 'ship');
            break;
        case 2:
            levelLength = 3000;
            addObstacle(500, 350, 'SPIKE');
            addObstacle(530, 350, 'SPIKE');
            addObstacle(700, 300, 'BLOCK');
            addObstacle(900, 350, 'SPIKE');
            addObstacle(1100, 250, 'BLOCK');
            addObstacle(1300, 350, 'SPIKE');
            addObstacle(1600, 300, 'BLOCK');
            addObstacle(1900, 350, 'SPIKE');
            addObstacle(2200, 250, 'BLOCK');
            addObstacle(2500, 350, 'SPIKE');
            addPortal(1500, 'ball');
            break;
        case 3:
            levelLength = 3500;
            for (let i = 0; i < 18; i++) {
                const x = 400 + i * 150;
                if (i % 3 === 0) addObstacle(x, 350, 'SPIKE');
                else if (i % 3 === 1) addObstacle(x, 300, 'BLOCK');
                else addObstacle(x, 250, 'BLOCK');
            }
            addPortal(1200, 'ufo');
            addPortal(2500, 'wave');
            break;
        case 4:
            levelLength = 4000;
            for (let i = 0; i < 22; i++) {
                const x = 400 + i * 160;
                if (i % 3 === 0) addObstacle(x, 350, 'SPIKE');
                else addObstacle(x, 280, 'BLOCK');
            }
            addPortal(1500, 'ship');
            break;
        case 5:
            levelLength = 4500;
            for (let i = 0; i < 25; i++) {
                const x = 350 + i * 150;
                if (i % 2 === 0) {
                    addObstacle(x, 350, 'SPIKE');
                    addObstacle(x, 250, 'BLOCK');
                } else {
                    addObstacle(x, 300, 'BLOCK');
                }
            }
            break;
        case 6:
            levelLength = 4200;
            for (let i = 0; i < 24; i++) {
                const x = 350 + i * 150;
                if (i % 4 === 0) {
                    addObstacle(x, 350, 'SPIKE');
                    addObstacle(x + 30, 350, 'SPIKE');
                } else {
                    addObstacle(x, 270, 'BLOCK');
                }
            }
            break;
        case 7:
            levelLength = 5500;
            for (let i = 0; i < 38; i++) {
                const x = 300 + i * 130;
                addObstacle(x, 350, 'SPIKE');
                if (i % 3 === 0) addObstacle(x, 250, 'BLOCK');
                if (i % 5 === 0) addObstacle(x + 60, 350, 'SPIKE');
            }
            break;
        case 8:
            levelLength = 4000;
            for (let i = 0; i < 26; i++) {
                const x = 350 + i * 140;
                if (i % 3 === 0) {
                    addObstacle(x, 300, 'BLOCK');
                    addObstacle(x, 200, 'BLOCK');
                } else {
                    addObstacle(x, 350, 'SPIKE');
                }
            }
            break;
        case 9:
            levelLength = 6000;
            for (let i = 0; i < 42; i++) {
                const x = 300 + i * 130;
                if (i % 2 === 0) {
                    addObstacle(x, 350, 'SPIKE');
                    addObstacle(x + 30, 350, 'SPIKE');
                } else {
                    addObstacle(x, 260, 'BLOCK');
                }
            }
            break;
        case 10:
            levelLength = 6500;
            for (let i = 0; i < 48; i++) {
                const x = 280 + i * 120;
                addObstacle(x, 350, 'SPIKE');
                if (i % 3 === 0) {
                    addObstacle(x, 240, 'BLOCK');
                    addObstacle(x + 30, 240, 'BLOCK');
                }
            }
            break;
        case 11:
            levelLength = 7500;
            for (let i = 0; i < 60; i++) {
                const x = 250 + i * 110;
                if (i % 4 === 0) {
                    addObstacle(x, 350, 'SPIKE');
                    addObstacle(x + 30, 350, 'SPIKE');
                    addObstacle(x + 60, 350, 'SPIKE');
                } else {
                    addObstacle(x, 270, 'BLOCK');
                }
            }
            break;
        case 12:
            levelLength = 3000;
            break;
    }
}

function addObstacle(x, y, type) {
    let w = 30, h = 30;
    if (type === 'SPIKE' && y === 350) y = 320;
    if (type === 'BLOCK') {
        if (y === 350) y = 320;
        if (y === 300) y = 270;
        if (y === 250) y = 220;
        if (y === 200) y = 170;
    }
    obstacles.push({ x, y, w, h, type });
}

function addPortal(x, mode) {
    portals.push({ x, y: 300, mode });
}

function update() {
    if (gameState !== 'PLAYING' || isCountingDown) return;

    cameraX += SPEED;

    if (cameraX > levelLength) {
        victory();
        return;
    }

    if (player.mode === 'ship' && (mouseDown || keys['Space'])) {
        player.dy -= 0.5;
    } else if (player.mode === 'wave' && (mouseDown || keys['Space'])) {
        player.dy = -0.7;
    } else {
        player.dy += GRAVITY;
    }

    player.y += player.dy;

    if (player.y + player.height > 350) {
        player.y = 350 - player.height;
        player.dy = 0;
        player.onGround = true;
        player.rotation = Math.round(player.rotation / (Math.PI / 2)) * (Math.PI / 2);
    } else {
        player.onGround = false;
        if (player.mode === 'cube') player.rotation += ROTATION_SPEED;
    }

    if (player.y < 0) {
        player.y = 0;
        player.dy = 0;
    }

    checkCollisions();
}

function checkCollisions() {
    const playerWorldX = cameraX + player.x;
    const playerRect = { x: playerWorldX, y: player.y, w: player.width, h: player.height };

    for (let obs of obstacles) {
        if (collides(playerRect, obs)) {
            if (obs.type === 'SPIKE') {
                gameOver();
                return;
            } else if (obs.type === 'BLOCK') {
                const prevY = player.y - player.dy;
                if (prevY + player.height <= obs.y) {
                    player.y = obs.y - player.height;
                    player.dy = 0;
                    player.onGround = true;
                } else {
                    gameOver();
                }
            }
        }
    }

    for (let portal of portals) {
        if (Math.abs(playerWorldX - portal.x) < 40) {
            player.mode = portal.mode;
            updateHUD();
        }
    }
}

function collides(r1, r2) {
    return r1.x < r2.x + r2.w && r1.x + r1.w > r2.x && r1.y < r2.y + r2.h && r1.y + r1.h > r2.y;
}

function draw() {
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 350);
    ctx.lineTo(canvas.width, 350);
    ctx.stroke();

    for (let obs of obstacles) {
        const screenX = obs.x - cameraX;
        if (screenX < -50 || screenX > canvas.width + 50) continue;

        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#FFFFFF';

        if (obs.type === 'BLOCK') {
            ctx.strokeRect(screenX, obs.y, obs.w, obs.h);
            ctx.fillRect(screenX + 5, obs.y + 5, obs.w - 10, obs.h - 10);
        } else {
            ctx.beginPath();
            ctx.moveTo(screenX, obs.y + obs.h);
            ctx.lineTo(screenX + obs.w / 2, obs.y);
            ctx.lineTo(screenX + obs.w, obs.y + obs.h);
            ctx.closePath();
            ctx.fill();
        }
    }

    for (let portal of portals) {
        const screenX = portal.x - cameraX;
        if (screenX < -50 || screenX > canvas.width + 50) continue;

        ctx.strokeStyle = '#00FFFF';
        ctx.lineWidth = 3;
        ctx.strokeRect(screenX, portal.y, 20, 50);
        ctx.fillStyle = '#00FFFF';
        ctx.font = '12px Arial';
        ctx.fillText(portal.mode[0].toUpperCase(), screenX + 5, portal.y + 30);
    }

    if (gameState === 'PLAYING') {
        ctx.save();
        ctx.translate(player.x + player.width / 2, player.y + player.height / 2);
        if (player.mode === 'cube') ctx.rotate(player.rotation);

        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2;
        ctx.strokeRect(-player.width / 2, -player.height / 2, player.width, player.height);

        ctx.fillStyle = '#FF0000';
        drawHeart(ctx, 0, 0, 8);

        ctx.restore();
    }

    if (isCountingDown && countdown > 0) {
        ctx.fillStyle = '#FFFF00';
        ctx.font = '80px VT323';
        ctx.textAlign = 'center';
        ctx.fillText(countdown, canvas.width / 2, canvas.height / 2);
        ctx.textAlign = 'left';
    }
}

function drawHeart(ctx, x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x, y + size / 4);
    ctx.bezierCurveTo(x, y, x - size, y, x - size, y - size / 2);
    ctx.bezierCurveTo(x - size, y - size * 1.5, x - size / 3, y - size * 1.5, x, y - size);
    ctx.bezierCurveTo(x + size / 3, y - size * 1.5, x + size, y - size * 1.5, x + size, y - size / 2);
    ctx.bezierCurveTo(x + size, y, x, y, x, y + size / 4);
    ctx.fill();
}

function loop() {
    update();
    draw();
    requestAnimationFrame(loop);
}

loop();

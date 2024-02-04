let keysPressed = {};
let useGyro = false;
let playerY = 0

function toggleGyro(event) {
    useGyro = !useGyro;
    if (useGyro) {
        event.target.style.background = 'green';
        running = true;
    } else {
        event.target.style.background = 'red';
    }
}

window.addEventListener('deviceorientation', (eventData) => {
    if(useGyro) {
        if (eventData.beta > 0) {
            inputManager(-1);
        }
        if (eventData.beta < 0) {
            inputManager(1);
        }
        console.log(eventData.beta);
    }
});

document.body.addEventListener('touchmove', function(event) {
    if (window.scrollY === 0) {
        event.preventDefault();
    }
}, { passive: false });


document.addEventListener('keydown', (event) => {
    keysPressed[event.key] = true;
});

document.addEventListener('keyup', (event) => {
    keysPressed[event.key] = false;
});

update();
function update() {
    if (keysPressed['ArrowUp']) {
        inputManager(-1);
    }
    if (keysPressed['ArrowDown']) {
        inputManager(1);
    }
    requestAnimationFrame(update);
}

document.addEventListener('touchstart', (event) => {
    
});

document.addEventListener('touchmove', (event) => {
    if (!useGyro) {
        if (event.touches[0].clientY < event.touches[0].target.clientHeight / 2) {
            inputManager(-1);
        }
        if (event.touches[0].clientY > event.touches[0].target.clientHeight / 2) {
            inputManager(1);
        }
    }
});

function inputManager(direction) {
    if (running) {
        const gameFieldHeight = 450;
        switch (playerIndex) {
            case 0:
                const paddle_left = document.getElementById('paddle_left');
                const height_left = parseInt(getComputedStyle(paddle_left).height);
                const top_left = parseInt(getComputedStyle(paddle_left).top);
                let newTop_left = top_left + 20 * direction;
                newTop_left = Math.max(0, Math.min(gameFieldHeight - height_left, newTop_left));
                paddle_left.style.top = `${newTop_left}px`;
                playerY = newTop_left;
                sendPlayer();
                break;
            case 1:
                const paddle_right = document.getElementById('paddle_right');
                const height_right = parseInt(getComputedStyle(paddle_right).height);
                const top_right = parseInt(getComputedStyle(paddle_right).top);
                let newTop_right = top_right + 20 * direction;
                newTop_right = Math.max(0, Math.min(gameFieldHeight - height_right, newTop_right));
                paddle_right.style.top = `${newTop_right}px`;
                playerY = newTop_right;
                sendPlayer();
                break;
        }
    }
}
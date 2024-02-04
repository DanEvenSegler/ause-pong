let running = false;
let waiting = true;
let finished = false;
let winner = null;
let playerIndex = 0;

function render(data) {
    const gamePanel = document.querySelector('#game-panel');
    const objectContainer = document.querySelector('#object-container');

    running = data.state.running;
    waiting = data.state.waiting;
    finished = data.state.finished;
    winner = data.state.winner;
    playerIndex = data.playerinfo.index;
    document.getElementById('level-name').innerHTML = data.leveinfo.name;

    console.log(data);

    let isInitialized = false;

    if (running) {
        document.querySelectorAll('.ball').forEach(ball => {
            ball.remove();
        });

        data.balls.forEach((ball, index) => {
            let newObject = document.createElement('div');
            newObject.setAttribute('pongID', index);
            newObject.classList.add('ball');
            newObject.style.left = `${ball.x}px`;
            newObject.style.top = `${ball.y}px`;
            newObject.style.height = `${data.leveinfo.ballsize}px`;
            gamePanel.appendChild(newObject);
        });

        switch (data.playerinfo.index) {
            case 0:
                document.querySelector('#paddle_right').style.top = `${data.paddle.y}px`;
                break;
            case 1:
                document.querySelector('#paddle_left').style.top = `${data.paddle.y}px`;
                break;
        }
    }

    document.querySelectorAll('.player-paddle').forEach(paddle => {
        paddle.style.height = `${data.pongsize}%`;
    });

    objectContainer.innerHTML = "";
    data.objects.forEach((object, index) => {
        let newObject = document.createElement('div');
        newObject.setAttribute('ballID', object.id);
        newObject.classList.add(object.type);
        newObject.style.left = `${object.x - 20}px`;
        newObject.style.top = `${object.y - 20}px`;
        objectContainer.appendChild(newObject);
    });

    if (!isInitialized) {
        isInitialized = true;
    }
}
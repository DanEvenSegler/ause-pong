const urlParams = new URLSearchParams(window.location.search);
let url = window.location.hostname;
let socket = new WebSocket(`ws://${url}:3004`);

socket.onopen = () => {
    console.log('Connected to WebSocket server');
}

socket.onmessage = (event) => {
    render(JSON.parse(event.data));
}

// on window load init player
window.onload = () => {
    initPlayer();
}

function initPlayer() {
    socket.send(JSON.stringify({
        sessionID: urlParams.get('sessionID'),
        nickname: urlParams.get('nickname'),
        y: 0,
        agent: navigator.userAgent
    }));
}

function sendPlayer() {
    socket.send(JSON.stringify({
        sessionID: urlParams.get('sessionID'),
        nickname: urlParams.get('nickname'),
        y: playerY,
        agent: navigator.userAgent
    }));
}
const sessionShareModal = document.getElementById("session-share-modal");
const modal1 = document.getElementById('create-game-modal');
const modal = document.getElementById('session-share-modal');
let gamemode = 0;

function setMode(event) {
    event.classList.toggle("slider-btn-right");

    if (event.classList.contains("slider-btn-right")) {
        gamemode = 1;
    } else {
        gamemode = 0;
    }
}

function toggleCreateGame() {
    if (modal1.classList.contains('fade-in')) {
        fadeOut1();
    } else {
        fadeIn1();
    }
}

function toggleJoin() {
    if (modal.classList.contains('fade-in')) {
        fadeOut();
    } else {
        fadeIn();
    }
}

function fadeIn() {
    modal.classList.add('fade-in');
}

function fadeOut() {
    modal.classList.remove('fade-in');
}

function fadeIn1() {
    modal1.classList.add('fade-in');
}

function fadeOut1() {
    modal1.classList.remove('fade-in');
}
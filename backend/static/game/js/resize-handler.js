window.addEventListener('DOMContentLoaded', resizeField);
window.addEventListener('resize', resizeField);

function resizeField() {
    var gamePanel = document.getElementById('game-panel');
    var deviceWidth = window.innerWidth;
    var deviceHeight = window.innerHeight;
    var targetWidth = 700;
    var targetHeight = 600;

    var scaleX = deviceWidth / targetWidth;
    var scaleY = deviceHeight / targetHeight;
    var scale = Math.min(scaleX, scaleY);

    gamePanel.style.transform = 'scale(' + scale + ')';
}
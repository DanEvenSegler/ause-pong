const scrollableElement = document.getElementById('level-btn-list').parentElement;

let isDragging = false;
let startX, startY;

scrollableElement.addEventListener('mousedown', function (event) {
    isDragging = true;
    startX = event.clientX;
    startY = event.clientY;
});

scrollableElement.addEventListener('mousemove', function (event) {
    if (!isDragging) return;

    const deltaX = event.clientX - startX;
    const deltaY = event.clientY - startY;

    scrollableElement.scrollLeft -= deltaX;
    scrollableElement.scrollTop -= deltaY;

    startX = event.clientX;
    startY = event.clientY;
});

scrollableElement.addEventListener('mouseup', function () {
    isDragging = false;
});

scrollableElement.addEventListener('mouseleave', function () {
    isDragging = false;
});
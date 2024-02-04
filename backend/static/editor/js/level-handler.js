let gameJSON =
{
    "levels": []
};

window.onload = function () {
    createNewLevel();
}

function createNewLevel() {
    let levelCount = gameJSON.levels.length;
    // console.log(levelCount);
    let newLevel = {
        "name": "Level " + (levelCount + 1),
        "pongsize": 50,
        "balls": {
            "amount": 1,
            "speed": 1,
            "size": 1,
        },
        "objects": []
    };
    gameJSON.levels.push(newLevel);

    let levelBtnList = document.getElementById("level-btn-list");
    let newLevelBtn = document.createElement("button");
    newLevelBtn.classList.add("level-btn");
    newLevelBtn.setAttribute("level", levelCount + 1);
    newLevelBtn.innerHTML = levelCount + 1;
    newLevelBtn.onclick = function () {
        selectLevel(this);
    };
    levelBtnList.insertBefore(newLevelBtn, levelBtnList.lastElementChild);

    levelBtnList.lastElementChild.scrollIntoView(false);

    selectLevel(newLevelBtn);
}

let selectedLevel;

function selectLevel(object) {
    let levelBtns = document.getElementsByClassName("level-btn");
    for (let i = 0; i < levelBtns.length; i++) {
        levelBtns[i].classList.remove("active");
    }
    object.classList.add("active");
    selectedLevel = gameJSON.levels[object.getAttribute("level") - 1];
    loadLevel();
}

function deleteLevel() {
    if (!(gameJSON.levels.length <= 1)) {
        let levelBtns = document.getElementsByClassName("level-btn");
        let prevBtn = null;
        for (let i = 0; i < levelBtns.length; i++) {
            if (levelBtns[i].classList.contains("active")) {
                prevBtn = levelBtns[i - 1];
            }
        }
        let index = gameJSON.levels.indexOf(selectedLevel);
        gameJSON.levels.splice(index, 1);
        reloadLevels();
    }
}

function loadLevel() {
    const { pongsize, name, balls: { amount, speed, size } } = selectedLevel;

    document.getElementById("pong_size").value = pongsize;
    document.getElementById("level_name").value = name;
    document.getElementById("ball_amount").value = amount;
    document.getElementById("ball_speed").value = speed;
    document.getElementById("ball_size").value = size;
    setPaddleSize();

    let objectContainer = document.getElementById("object-container");
    while (objectContainer.firstChild) {
        objectContainer.removeChild(objectContainer.firstChild);
    }
    
    let objects = selectedLevel.objects;
    for (let i = 0; i < objects.length; i++) {
        let { id, type, x, y} = objects[i];
        placeObjects(type, id, x, y);
    }

    unselectObject();
}

document.getElementById('level_properties').addEventListener('change', updateLevel);

function updateLevel() {
    selectedLevel.pongsize = document.getElementById("pong_size").value;
    selectedLevel.name = document.getElementById("level_name").value;
    selectedLevel.balls.amount = document.getElementById("ball_amount").value;
    selectedLevel.balls.speed = document.getElementById("ball_speed").value;
    selectedLevel.balls.size = document.getElementById("ball_size").value;
    setPaddleSize();
    // console.log(selectedLevel);
}
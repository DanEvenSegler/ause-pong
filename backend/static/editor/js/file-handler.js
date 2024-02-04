function loadGameFile() {
    let inputElement = document.createElement('input');
    inputElement.type = 'file';
    inputElement.style.display = 'none';
    inputElement.onchange = function (event) {
        let file = event.target.files[0];
        let reader = new FileReader();
        reader.onload = function (e) {
            let fileContent = e.target.result;
            try {
                gameJSON = JSON.parse(fileContent);
                reloadLevels(fileContent);
                document.getElementById("warning-container").classList.remove("show");
            } catch (e) {
                document.getElementById("warning-container").classList.add("show");
            }
        };

        reader.onerror = function (e) {
            console.error('Reading file failed', e);
            document.getElementById("warning-container").classList.add("show");
        };
        reader.readAsText(file);
    }
    document.body.appendChild(inputElement);
    inputElement.click();
    document.body.removeChild(inputElement);
}

function reloadLevels() {
    let levelBtnList = document.getElementById("level-btn-list");
    while (levelBtnList.firstChild) {
        levelBtnList.removeChild(levelBtnList.firstChild);
    }

    let addLevelBtn = document.createElement("button");
    addLevelBtn.classList.add("add-level-btn");
    addLevelBtn.onclick = function () {
        createNewLevel();
    };
    addLevelBtn.innerHTML = "+";
    levelBtnList.appendChild(addLevelBtn);

    for (let i = 0; i < gameJSON.levels.length; i++) {
        let newLevelBtn = document.createElement("button");
        newLevelBtn.classList.add("level-btn");
        newLevelBtn.setAttribute("level", i + 1);
        newLevelBtn.innerHTML = i + 1;
        newLevelBtn.onclick = function () {
            selectLevel(this);
        };
        levelBtnList.insertBefore(newLevelBtn, levelBtnList.lastElementChild);
    }

    selectLevel(levelBtnList.firstChild);
}

function saveGameFile() {
    let gameJSONString = JSON.stringify(gameJSON);
    let blob = new Blob([gameJSONString], { type: "text/plain;charset=utf-8" });
    let url = URL.createObjectURL(blob);
    let a = document.createElement("a");
    a.href = url;
    a.download = "game.json";
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}
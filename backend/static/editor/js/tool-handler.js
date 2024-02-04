let selectedTool = 1;

function setPaddleSize() {
    let paddle_left = document.getElementById("paddle_left");
    let paddle_right = document.getElementById("paddle_right");
    let slider_value = document.getElementById("pong_size").value;
    paddle_left.style.height = slider_value + "%";
    paddle_right.style.height = slider_value + "%";
}

function setTool(action) {
    let parent = action.parentElement;
    for (let i = 0; i < parent.children.length; i++) {
        parent.children[i].classList.remove('active');
    }
    action.classList.add('active');
    selectedTool = parseInt(action.getAttribute('tool'));
    unselectObject();
}

document.getElementById("game-editor-window").addEventListener("click", gameMouseClick);
document.getElementById("game-editor-window").addEventListener("mousemove", gameMouseMove);
document.getElementById("game-editor-window").addEventListener("mouseleave", gameMouseLeave);

function gameMouseClick(event) {
    switch (selectedTool) {
        case 3:
            addObject(event);
            break;
        case 4:
            addObject(event);
            break;
    }
}

function gameMouseMove(event) {
    switch (selectedTool) {
        case 3:
            addPlacePreview(event);
            break;
        case 4:
            addPlacePreview(event);
            break;
    }
}

function gameMouseLeave() {
    switch (selectedTool) {
        case 3:
            removePlacePreview();
            break;
        case 4:
            removePlacePreview();
            break;
    }
}

function addObject(event) {
    const containerRect = document.getElementById("object-container").getBoundingClientRect();
    const MouseX = Math.max(20, Math.min(500, Math.floor(event.clientX - containerRect.left)));
    const MouseY = Math.max(20, Math.min(430, Math.floor(event.clientY - containerRect.top)));
    const gridSize = 10;
    const gridX = Math.floor(MouseX / gridSize) * gridSize;
    const gridY = Math.floor(MouseY / gridSize) * gridSize;
    const MirroredX = containerRect.width - gridX;
    const MirroredY = containerRect.height - gridY;
    const newObjectID = ((document.getElementById("object-container").childElementCount - 1) / 2) + 1;
    let objectCLass;

    switch (selectedTool) {
        case 3:
            objectCLass = "box";
            break;
        case 4:
            objectCLass = "point";
            break;
    }

    placeObjects(objectCLass, newObjectID, gridX, gridY);
    placeObjects(objectCLass, newObjectID, MirroredX, MirroredY);

    selectedLevel.objects.push({
        "id": newObjectID,
        "type": objectCLass,
        "x": gridX,
        "y": gridY
    });

    selectedLevel.objects.push({
        "id": newObjectID,
        "type": objectCLass,
        "x": MirroredX,
        "y": MirroredY
    });
}

let previewDiv;

function addPlacePreview(event) {
    const containerRect = document.getElementById("object-container").getBoundingClientRect();
    const MouseX = Math.max(20, Math.min(500, Math.floor(event.clientX - containerRect.left)));
    const MouseY = Math.max(20, Math.min(430, Math.floor(event.clientY - containerRect.top)));
    const gridSize = 10;
    const gridX = Math.floor(MouseX / gridSize) * gridSize;
    const gridY = Math.floor(MouseY / gridSize) * gridSize;
    let objectCLass;

    switch (selectedTool) {
        case 3:
            objectCLass = "box";
            break;
        case 4:
            objectCLass = "point";
            break;
    }

    if (!previewDiv) {
        previewDiv = document.createElement("div");
        previewDiv.classList.add(objectCLass, "preview");
        document.getElementById("object-container").appendChild(previewDiv);
        previewDiv.style.left = gridX - 20 + "px";
        previewDiv.style.top = gridY - 20 + "px";
    } else {
        previewDiv.style.left = gridX - 20 + "px";
        previewDiv.style.top = gridY - 20 + "px";
    }

    // TODO: Set area which is not allowed to place objects?
}

function removePlacePreview() {
    if (previewDiv) {
        previewDiv.remove();
        previewDiv = null;
    }
}

function placeObjects(objectCLass, objectID, objectX, objectY) {
    const div = document.createElement("div");
    div.classList.add(objectCLass, "boxnew");
    div.setAttribute("objectID", objectID);
    div.style.left = objectX - 20 + "px";
    div.style.top = objectY - 20 + "px";
    div.onclick = (event) => {
        objectClick(event);
    }
    document.getElementById("object-container").appendChild(div);
}

function objectClick(objectID) {
    switch (selectedTool) {
        case 1:
            selectObect(objectID);
            break;
        case 2:
            deleteObject(objectID);
            break;
    }
}

let selectedObect;

function selectObect(objectID) {
    let objects = document.getElementById("object-container").querySelectorAll('[objectid="' + objectID.target.getAttribute('objectid') + '"]');
    let id = objectID.target.getAttribute('objectid');
    let classType;
    document.getElementById("object-edit").style.display = "block";

    document.getElementById("object-container").querySelectorAll(".selected").forEach((element) => {
        element.classList.remove("selected");
    });

    for (let i = 0; i < objects.length; i++) {
        objects[i].classList.add("selected");
    }

    for (let i = 0; i < selectedLevel.objects.length; i++) {
        if (selectedLevel.objects[i].id == id) {
            classType = selectedLevel.objects[i].type;
            selectedObect = selectedLevel.objects[i].id;
        }
    }

    document.getElementById("object_type").value = classType;
    console.log(selectedObect);
}

function updateObject(event) {
    let objects = document.getElementById("object-container").querySelectorAll('[objectid="' + selectedObect + '"]');
    let classType;

    for (let i = 0; i < selectedLevel.objects.length; i++) {
        if (selectedLevel.objects[i].id == selectedObect) {
            classType = selectedLevel.objects[i].type;
        }
    }

    for (let i = 0; i < objects.length; i++) {
        objects[i].classList.remove(classType);
        objects[i].classList.add(document.getElementById("object_type").value);
    }

    for (let i = 0; i < selectedLevel.objects.length; i++) {
        if (selectedLevel.objects[i].id == selectedObect) {
            selectedLevel.objects[i].type = document.getElementById("object_type").value;
        }
    }
}

function unselectObject() {
    document.getElementById("object-container").querySelectorAll(".selected").forEach((element) => {
        element.classList.remove("selected");
    });

    document.getElementById("object-edit").style.display = "none";
    selectedObect = null;
}

function deleteObject(objectID) {
    let objects = document.getElementById("object-container").querySelectorAll('[objectid="' + objectID.target.getAttribute('objectid') + '"]');
    let id = objectID.target.getAttribute('objectid');

    for (let i = 0; i < objects.length; i++) {
        objects[i].remove();
    }

    for (let i = selectedLevel.objects.length - 1; i >= 0; i--) {
        if (selectedLevel.objects[i].id == id) {
            selectedLevel.objects.splice(i, 1);
        }
    }
}
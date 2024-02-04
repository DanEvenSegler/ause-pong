let sessionID = "";

function setSessionID() {
    let level = gameJSON.levels;

    fetch('/api/session/new', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            gamemode: gamemode,
            game: {
                levels: level
            }
        })
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("HTTP error " + response.status);
        }
        return response.json();
    })
    .then(data => {
        sessionID = data.sessionID;
        document.getElementById("session_id").value = sessionID;
    })
    .catch(function() {
        // 
    });
}

function enterGame() {
    window.location.href = "/enter/" + "?sessionID=" + sessionID, _new;
}
let sessionID = "";

function setSessionID() {
    let level = [];

    fetch('../shared/levels/predefined.json')
    .then(response => {
        if (!response.ok) {
            throw new Error("HTTP error " + response.status);
        }
        return response.json();
    })
    .then(json => {
        level = json;

        fetch('/api/session/new', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                gamemode: gamemode,
                game: {
                    levels: level.levels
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
    })
    .catch(() => {
        // Error
    });
}

function enterGame() {
    window.location.href = "/enter/" + "?sessionID=" + sessionID, _new;
}
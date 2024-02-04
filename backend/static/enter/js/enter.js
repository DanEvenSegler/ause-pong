window.onload = function() {
    const urlParams = new URLSearchParams(window.location.search);
    const sessionID = urlParams.get('sessionID');

    if (sessionID != null) {
        document.getElementById("session_id").value = sessionID;
    }
}

function enterSession() {
    const session_id = document.getElementById("session_id");
    const nickname = document.getElementById("nickname");
    if (session_id.value.length > 4 && nickname.value.length > 0) {

        fetch("/game" + "?sessionID=" + session_id.value)
            .then(response => {
                if (response.status == 200) {
                    window.location.href = "/game" + "?sessionID=" + session_id.value + "&nickname=" + nickname.value;
                } else {
                    document.getElementById("warning-container").classList.add("show");

                    setTimeout(() => {
                        document.getElementById("warning-container").classList.remove("show");
                    }, 3000);
                }
            });
    } else {
        session_id.value = "";
        nickname.value = "";
    }
}
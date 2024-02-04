function startGane() {
    fetch('/api/session/state', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            sessionID: urlParams.get('sessionID'),
            running: true,
        })
    })
    .then(res => res.json())
    .then(data => {
        if (data.status === 'ok') {
            console.log('Game started');
        } else {
            console.log('Game not started');
        }
    }
    );
}

function stopGame() {
    fetch('/api/session/state', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            sessionID: urlParams.get('sessionID'),
            running: false,
        })
    })
    .then(res => res.json())
    .then(data => {
        if (data.status === 'ok') {
            console.log('Game stopped');
        } else {
            console.log('Game not stopped');
        }
    }
    );
}
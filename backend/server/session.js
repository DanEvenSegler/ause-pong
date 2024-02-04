let sessions = [];

function createSession(req, res) {
    const levels = req.body.game.levels;
    const firstLevel = levels[0];
    const ballCount = firstLevel.balls.amount;

    let initialBalls = [];

    for (let i = 0; i < ballCount; i++) {
        initialBalls.push({
            x: 0,
            y: 0,
            vx: 0,
            vy: 0
        });
    }

    const session = {
        sessionID: Math.random().toString(26).slice(2).toLocaleUpperCase(),
        gamemode: parseInt(req.body.gamemode),
        state: {
            level: 0,
            running: false,
            paused: false,
            waiting: true,
            finished: false,
            winner: null
        },
        balls: initialBalls,
        players: [],
        levels: levels
    };
    sessions.push(session);
    res.json({ sessionID: session.sessionID });

    console.log(sessions);
}

function getSession(sessionID) {
    return sessions.find(session => session.sessionID === sessionID);
}

function getClientSession(clientID) {
    return sessions.find(session => session.players.find(player => player.clientID === clientID));
}

function addPlayer(sessionID, nickname, y, agent, clientID) {
    let session = getSession(sessionID);

    switch (session.gamemode) {
        case 0:
            if (!session.players.length > 0) {
                session.players.push({
                    nickname: nickname,
                    y: y,
                    agent: agent,
                    clientID: clientID,
                    index: 0
                });
                session.state.waiting = false;
            } else {
                if (session.players.find(player => player.clientID === clientID)) {
                    session.players.find(player => player.clientID === clientID).y = y;
                }
            }
            break;
        case 1:
            if (session.players.length < 2) {
                const existingPlayer = session.players.find(player => player.clientID === clientID);
                let index = 0;

                if (session.players.length === 1) {
                    if (session.players[0].index === 0) {
                        index = 1;
                    } else {
                        index = 0;
                    }
                } else {
                    index = 0;
                }

                if (!existingPlayer) {
                    session.players.push({
                        nickname: nickname,
                        y: y,
                        agent: agent,
                        clientID: clientID,
                        index: index
                    });

                    if (session.players.length === 2) {
                        session.state.waiting = false;
                    }
                } else {
                    existingPlayer.y = y;
                    console.log(y)
                }
            }
    }
}

function removePlayer(clientID) {
    let session = sessions.find(session => session.players.find(player => player.clientID === clientID));

    if (session !== undefined) {
        let playerIndex = session.players.findIndex(player => player.clientID === clientID);

        if (playerIndex !== -1) {
            session.players.splice(playerIndex, 1);
            session.state.running = false;
            session.state.waiting = true;
        }

        if (session.players.length === 0 && !session.state.finished) {
            session.state.waiting = true;
        }
    }
}

function updateState(sessionID, data, res) {
    let session = getSession(sessionID);

    if (session) {
        switch (session.gamemode) {
            case 0:
                if (session.players.length > 0) {
                    if (data.running) {
                        session.state.running = data.running;
                        session.state.paused = false;
                        session.state.waiting = false;
                    } else {
                        session.state.running = data.running;
                        session.state.paused = true;
                        session.state.waiting = false;
                    }
                    res.json({ status: 'ok' });
                } else {
                    res.status(404).json({ status: 'error' });
                }
                break;
            case 1:
                if (session.players.length === 2) {
                    if (data.running) {
                        session.state.running = data.running;
                        session.state.paused = false;
                        session.state.waiting = false;
                    } else {
                        session.state.running = data.running;
                        session.state.paused = true;
                        session.state.waiting = false;
                    }
                    res.json({ status: 'ok' });
                } else {
                    res.status(404).json({ status: 'error' });
                }
        }
    } else {
        res.status(404).json({ status: 'error' });
    }
}

module.exports = {
    sessions,
    createSession,
    getSession,
    getClientSession,
    addPlayer,
    removePlayer,
    updateState
}
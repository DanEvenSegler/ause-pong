const WebSocket = require('ws');
const { v4: uuidv4 } = require('uuid');
const session = require('./session');
const { set } = require('./routes');
const port = 3004;
const wss = new WebSocket.Server({ port: port });


let clients = [];

wss.on('connection', ws => {
    let clientID = uuidv4();
    const newClient = {
        id: clientID,
        ws: ws
    }
    clients.push(newClient);

    ws.on('close', connection => {
        session.removePlayer(clientID);
        clients.splice(clients.indexOf(clientID), 1);

    });

    ws.on('message', connection => {
        let data = JSON.parse(connection);
        session.addPlayer(data.sessionID, data.nickname, data.y, data.agent, clientID);
        sessionData = session.getSession(data.sessionID);
        let level = sessionData.levels[sessionData.state.level];
        
        ws.send(JSON.stringify({
            state: {
                running: sessionData.state.running,
                paused: sessionData.state.paused,
                waiting: sessionData.state.waiting,
                finished: sessionData.state.finished,
                winner: sessionData.state.winner
            },
            leveinfo: {
                name: level.name
            },
            pongsize: level.pongsize,
            playerinfo: {
                index: sessionData.players.find(player => player.clientID === clientID).index
            },
            objects: sessionData.levels[sessionData.state.level].objects
        }));
        console.log(data);
    });
});

// console log when server is running
wss.on('listening', () => {
    console.log(`Websocket Server läuft auf Port: ${port}`);
});

module.exports = {
    wss: wss,
    clients: clients
}
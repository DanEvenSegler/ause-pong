const express = require('express');
const path = require('path');
const session = require('./session')
const highscore = require('./highscore')
const router = express();
const port = 3003;

const staticPath = path.join(__dirname, '../static');
router.use(express.static(staticPath));


// Load Static Websites
router.get('/', (req, res) => {
    const filePath = path.join(__dirname, '../static/start/start.html');
    res.sendFile(filePath);
});

router.get('/editor', (req, res) => {
    const filePath = path.join(__dirname, '../static/editor/editor.html');
    res.sendFile(filePath);
});

router.get('/highscore', (req, res) => {
    const filePath = path.join(__dirname, '../static/highscore/highscore.html');
    res.sendFile(filePath);
});

router.get('/create', (req, res) => {
    const filePath = path.join(__dirname, '../static/create/create.html');
    res.sendFile(filePath);
});

router.get('/enter', (req, res) => {
    const filePath = path.join(__dirname, '../static/enter/enter.html');
    res.sendFile(filePath);
});


// Requests
router.get('/game', express.json(), (req, res) => {
    const sessionID = req.query.sessionID;
    const nickname = req.query.nickname;

    const sessionsArray = session.sessions;
    const inSession = sessionsArray.find((session) => session.sessionID === sessionID);

    if (inSession) {
        const filePath = path.join(__dirname, '../static/game/game.html');
        res.sendFile(filePath);
    } else {
        res.status(404).send('Session nicht gefunden');
    }
});

router.get('/testgame', (req, res) => {
    const filePath = path.join(__dirname, '../static/game/game.html');
    res.sendFile(filePath);
});

// Create Session
router.post('/api/session/new', express.json(), (req, res) => {
    session.createSession(req, res);
});

router.post('/api/session/state', express.json(), (req, res) => {
    let data = req.body;
    session.updateState(data.sessionID, data, res);
});

router.get('/api/highscore', express.json(), (req, res) => {
    res.json(highscore.highscore);
});

// ----------- Admin routes -----------
// Get all sessions
router.get('/api/session/list', (req, res) => {
    res.json(session.sessions);
});

// Delete session
router.post('/api/session/delete', express.json(), (req, res) => {
    const sessionID = req.body.sessionID;
    const sessionsArray = session.sessions;
    const inSession = sessionsArray.find((session) => session.sessionID === sessionID);

    if (inSession) {
        sessionsArray.splice(sessionsArray.indexOf(inSession), 1);
        res.json({status: 'ok'});
    }
    else {
        res.status(404).json({status: 'error'});
    }
});

// Redirect to Startpage
router.use((req, res) => {
    res.redirect('/');
});

// Start Server
router.listen(port, () => {
    const interfaces = require('os').networkInterfaces();
    const addresses = [];
    for (const k in interfaces) {
        for (const k2 in interfaces[k]) {
            const address = interfaces[k][k2];
            if (address.family === 'IPv4') {
                addresses.push(address.address);
            }
        }
    }
    addresses.forEach((address) => {
        console.log(`Pong WebServer läuft auf http://${address}:${port}`);
    });
});

module.exports = router;
const wss = require('./websocket.js');
const session = require('./session.js');
const highscore = require('./highscore.js');
const fps = 60;
const tickrate = 1000 / fps;

setInterval(() => {
    session.sessions.forEach(game => {
        let players = [];

        game.players.forEach(player => {
            players.push({
                clientID: player.clientID,
                index: player.index,
                y: player.y
            });
        });

        if (game.state.running) {
            const ballSpeed = game.levels[game.state.level].balls.speed;
            const ballSize = game.levels[game.state.level].balls.size;
            let secondPaddelY = 0;

            game.balls.forEach(ball => {
                if (ball.vx === 0 && ball.vy === 0) {
                    ball.vx = (Math.random() < 0.5 ? 1 : -1) * (Math.random() * 0.2 + 0.3) * 5;
                    ball.vy = (Math.random() < 0.5 ? 1 : -1) * (Math.random() * 0.2 + 0.3) * 5;
                    ball.x = 250 + 40;
                    ball.y = 225 + 46;
                }

                ball.x += ball.vx * ballSpeed;
                ball.y += ball.vy * ballSpeed;

                if (ball.x < 0 || ball.x + ballSize > 600) {
                    ball.vx *= -1;
                    console.log(ball.x);
                }

                if (ball.y < -10 || ball.y > 510 || ball.x < -10 || ball.x > 610) {
                    ball.x = 250 + 40;
                    ball.y = 225 + 46;
                }

                if (ball.y < 0 + 46 || ball.y + ballSize > 496) {
                    ball.vy *= -1;
                }

                // // Check if ball is tocuhing walls
                if (ball.x >= 0 || ball.x + ballSize >= 600) {
                    // console.log(`${ball.x} ${ball.y}`);
                    // TODO: on which wall is the ball touching?
                }

                // calculate collision with objects
                game.levels[game.state.level].objects.forEach(object => {
                    if (object.type === 'box') {
                        if (ball.x + ballSize > object.x - 20 + 40 && ball.x - ballSize < object.x - 20 + 40 + 40) {
                            if (ball.y + ballSize > object.y - 20 + 46 && ball.y - ballSize < object.y - 20 + 46 + 40) {
                                if (ball.x + ballSize > object.x - 20 + 40 && ball.x - ballSize < object.x - 20 + 40 + 40) {
                                    ball.vx *= -1;
                                }
                                if (ball.y + ballSize > object.y - 20 + 46 && ball.y - ballSize < object.y - 20 + 46 + 40) {
                                    ball.vy *= -1;
                                }
                            }
                        }
                    }
                });

                const paddleSize = game.levels[game.state.level].pongsize;
                let paddlePX = 450 / 100 * paddleSize;

                switch (game.gamemode) {
                    case 0:
                        let playerY = players[0].y
                        if (ball.x < 20) {
                            if (ball.y + ballSize < playerY || ball.y > playerY + paddlePX) {
                                ball.vy *= -1;
                            } else if (ball.y + ballSize > playerY && ball.y < playerY + paddlePX) {
                                ball.vx *= -1;
                            }
                        }

                        if (ball.x > 600 - 100) {
                            let targetY = ball.y - paddlePX / 2;

                            targetY = Math.max(0, targetY);
                            targetY = Math.min(450 - paddlePX, targetY);
                            secondPaddelY = targetY;
                        }

                        if (ball.x > 580) {
                            if (ball.y + ballSize > secondPaddelY && ball.y < secondPaddelY + paddlePX) {
                                ball.vx *= -1;
                            } else if (ball.y + ballSize < secondPaddelY || ball.y > secondPaddelY + paddlePX) {
                                ball.vy *= -1;
                            }
                        }

                        if (ball.x <= 0) {
                            game.state.running = false;
                            game.state.winner = 1;
                        }

                        if (ball.x >= 600) {
                            game.state.running = false;
                            game.state.winner = 0;
                            highscore.addHighscore(game.players[0].nickname, game.players[0].agent, 1);
                        }
                        break;
                    case 1:
                        // foreach player
                        game.players.forEach(player => {
                            let playerY = player.y
                            if (player.index == 0) {
                                if (ball.x < 20) {
                                    if (ball.y + ballSize < playerY || ball.y > playerY + paddlePX) {
                                        ball.vy *= -1;
                                    } else if (ball.y + ballSize > playerY && ball.y < playerY + paddlePX) {
                                        ball.vx *= -1;
                                    }
                                }
                            }
                            if (player.index == 1) {
                                if (ball.x > 580) {
                                    if (ball.y + ballSize > playerY && ball.y < playerY + paddlePX) {
                                        ball.vx *= -1;
                                    } else if (ball.y + ballSize < playerY || ball.y > playerY + paddlePX) {
                                        ball.vy *= -1;
                                    }
                                }
                            }
                        });
                        break;
                }
            });
            
            sendToClients(players, game, secondPaddelY);

        } else {
            // TODO: send waiting state to clients
        }
    });
}, tickrate);

function sendToClients(players, game, secondPaddelY) {
    wss.clients.forEach(client => {
        if (players.find(player => player.clientID === client.id)) {
            switch (game.gamemode) {
                case 0:
                    client.ws.send(JSON.stringify({
                        state: {
                            running: game.state.running,
                            paused: game.state.paused,
                            waiting: game.state.waiting,
                            finished: game.state.finished,
                            winner: game.state.winner
                        },
                        paddle: {
                            y: secondPaddelY
                        },
                        pongsize: game.levels[game.state.level].pongsize,
                        playerinfo: {
                            index: 0
                        },
                        players: [
                            {
                                nickname: game.players[0].nickname,
                                index: 0
                            },
                            {
                                nickname: "Computer",
                                index: 1
                            }
                        ],
                        leveinfo: {
                            level: game.state.level,
                            name: game.levels[game.state.level].name,
                            ballsize: game.levels[game.state.level].balls.size,
                        },
                        balls: game.balls,
                        objects: game.levels[game.state.level].objects
                    }));
                    break;
                case 1:
                    let players = [];
                    game.players.forEach(player => {
                        players.push({
                            nickname: player.nickname,
                            index: player.index
                        });
                    });

                    let sessionData = session.getClientSession(client.id);
                    let playerIndex = sessionData.players.find(player => player.clientID === client.id).index;
                    let otherPlayerPaddle = sessionData.players.find(player => player.index !== playerIndex).y;
                    // console.log(otherPlayerPaddle);

                    client.ws.send(JSON.stringify({
                        state: {
                            running: game.state.running,
                            paused: game.state.paused,
                            waiting: game.state.waiting,
                            finished: game.state.finished,
                            winner: game.state.winner
                        },
                        paddle: {
                            size: game.levels[game.state.level].pongsize,
                            y: otherPlayerPaddle
                        },
                        playerinfo: {
                            index: playerIndex
                        },
                        players: players,
                        leveinfo: {
                            level: game.state.level,
                            name: game.levels[game.state.level].name,
                            ballsize: game.levels[game.state.level].balls.size,
                        },
                        balls: game.balls,
                        objects: game.levels[game.state.level].objects
                    }));
            }
        }
    });
}

function sendWaitToClients() {

}
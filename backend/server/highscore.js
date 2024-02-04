let highscore = [];

function addHighscore(nickname, agent, score) {
    highscore.push({
        nickname: nickname,
        agent: agent, 
        score: score
    });
}

module.exports = {
    highscore,
    addHighscore
}
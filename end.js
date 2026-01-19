console.log("end.js loaded");

const username = document.getElementById("username");
const saveScoreBtn = document.getElementById("submitScoreBtn");
const finalScore = document.getElementById("finalScore");

const mostRecentScore = Number(localStorage.getItem("mostRecentScore")) || 0;
finalScore.innerText = mostRecentScore;

// get existing high scores or empty array
const highScores = JSON.parse(localStorage.getItem("highScores")) || [];
console.log("High scores:", highScores);

// disable button by default
saveScoreBtn.disabled = true;

// enable button when username is typed
username.addEventListener("keyup", () => {
    saveScoreBtn.disabled = username.value.trim() === "";
});

// ✅ CONNECT FUNCTION TO BUTTON
saveScoreBtn.addEventListener("click", saveHighScore);

function saveHighScore(e) {
    e.preventDefault();

    const score = {
        score: mostRecentScore,   // ✅ REAL SCORE
        name: username.value.trim()
    };

    highScores.push(score);

    highScores.sort((a, b) => b.score - a.score);
    highScores.splice(5); // keep top 5

    localStorage.setItem("highScores", JSON.stringify(highScores));

    console.log("Saved scores:", highScores);

    window.location.assign("index.html");
}

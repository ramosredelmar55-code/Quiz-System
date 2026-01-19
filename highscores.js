const highScoresList = document.getElementById("highScoresList");
const resetBtn = document.getElementById("resetBtn"); // Make sure you have a button with this ID in your HTML
let highScores = JSON.parse(localStorage.getItem("highScores")) || [];


// Function to display high scores
function displayHighScores() {
    highScoresList.innerHTML = highScores.map(score => {
        return `<li class="high-score">${score.name} - ${score.score}</li>`;
    }).join("");
    console.log("Loaded high scores:", highScores);
}

// Reset high scores
resetBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to reset all high scores?")) {
        localStorage.removeItem("highScores"); // Remove saved scores
        highScores = []; // Clear local array
        displayHighScores(); // Update the displayed list
    }
});

// Initial display
displayHighScores();

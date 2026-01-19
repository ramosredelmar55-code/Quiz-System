const question = document.getElementById("question");
const choices = Array.from(document.getElementsByClassName("choice-text"));
const progressText = document.getElementById("progressText");
const scoreText = document.getElementById("score");
const progressBarFull = document.getElementById("progressBarFull");
const loader = document.querySelector(".loader");
const game = document.getElementById("game");


let currentQuestion = {};
let acceptingAnswers = true;
let score = 0;
let questionCounter = 0;
let availableQuestions = [];
let questions = [];
let MAX_QUESTIONS = 0; // Set after fetch

const CORRECT_BONUS = 10;

// Fetch questions
// Try to load questions from localStorage (teacher-created)
let storedQuestions = JSON.parse(localStorage.getItem("questions"));

if (storedQuestions && storedQuestions.length > 0) {
    // Use teacher-created questions
    questions = storedQuestions;
    MAX_QUESTIONS = questions.length;

    setTimeout(() => {
        loader.classList.add("hidden");
        game.classList.remove("hidden");
        startGame();
    }, 800);

} else {
    // Fallback to question.json
    fetch("question.json")
        .then(res => res.json())
        .then(loadedQuestions => {
            questions = loadedQuestions;
            MAX_QUESTIONS = questions.length;

            setTimeout(() => {
                loader.classList.add("hidden");
                game.classList.remove("hidden");
                startGame();
            }, 800);
        })
        .catch(err => {
            console.error(err);
            alert("Failed to load quiz questions.");
        });
}

// Start the quiz
function startGame() {
    questionCounter = 0;
    score = 0;
    availableQuestions = [...questions];
    scoreText.innerText = score; // reset score display
    getNewQuestion();
}

// Load a new question
function getNewQuestion() {
    if (availableQuestions.length === 0 || questionCounter >= MAX_QUESTIONS) {
        localStorage.setItem('mostRecentScore', score);
        return window.location.assign('end.html');
    }

    questionCounter++;
    progressText.innerText = `Question ${questionCounter}/${MAX_QUESTIONS}`;
    progressBarFull.style.width = `${(questionCounter / MAX_QUESTIONS) * 100}%`;

    const questionIndex = Math.floor(Math.random() * availableQuestions.length);
    currentQuestion = availableQuestions[questionIndex];
    question.innerText = currentQuestion.question;

    choices.forEach(choice => {
        const number = choice.dataset['number'];
        choice.innerText = currentQuestion['choice' + number];
    });

    availableQuestions.splice(questionIndex, 1);
    acceptingAnswers = true;
}

// Handle answer click
choices.forEach(choice => {
    choice.addEventListener('click', e => {
        if (!acceptingAnswers) return;

        acceptingAnswers = false;
        const selectedChoice = e.target;
        const selectedAnswer = selectedChoice.dataset['number'];

        const classToApply = selectedAnswer == currentQuestion.answer ? 'correct' : 'incorrect';

        if (classToApply === 'correct') incrementScore(CORRECT_BONUS);

        selectedChoice.parentElement.classList.add(classToApply);

        setTimeout(() => {
            selectedChoice.parentElement.classList.remove(classToApply);
            getNewQuestion();
        }, 1000);
    });
});

// Increment score
function incrementScore(num) {
    score += num;
    scoreText.innerText = score;
}

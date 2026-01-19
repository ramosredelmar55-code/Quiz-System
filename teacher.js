const TEACHER_PASSWORD = "teacher123"; // change this!

const loginBox = document.getElementById("loginBox");
const editor = document.getElementById("editor");
const questionList = document.getElementById("questionList");

let questions = JSON.parse(localStorage.getItem("questions")) || [];

// LOGIN
function login() {
  const pass = document.getElementById("password").value;
  if (pass === TEACHER_PASSWORD) {
    loginBox.classList.add("hidden");
    editor.classList.remove("hidden");
    renderQuestions();
  } else {
    document.getElementById("loginError").innerText = "Wrong password";
  }
}

// ADD QUESTION
function addQuestion() {
  const q = document.getElementById("question").value;
  const c1 = document.getElementById("c1").value;
  const c2 = document.getElementById("c2").value;
  const c3 = document.getElementById("c3").value;
  const c4 = document.getElementById("c4").value;
  const a = document.getElementById("answer").value;

  if (!q || !c1 || !c2 || !c3 || !c4 || !a) {
    alert("Fill in all fields");
    return;
  }

  questions.push({
    question: q,
    choice1: c1,
    choice2: c2,
    choice3: c3,
    choice4: c4,
    answer: Number(a)
  });

  localStorage.setItem("questions", JSON.stringify(questions));
  renderQuestions();
  clearForm();
}

// SHOW QUESTIONS
function renderQuestions() {
  questionList.innerHTML = "";
  questions.forEach((q, i) => {
    questionList.innerHTML += `
      <li>
        ${i + 1}. ${q.question}
        <button onclick="deleteQuestion(${i})">❌</button>
      </li>
    `;
  });
}

// DELETE QUESTION
function deleteQuestion(index) {
  questions.splice(index, 1);
  localStorage.setItem("questions", JSON.stringify(questions));
  renderQuestions();
}

// EXPORT JSON
function exportJSON() {
  const blob = new Blob([JSON.stringify(questions, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "question.json";
  a.click();
}

// CLEAR FORM
function clearForm() {
  document.querySelectorAll("input").forEach(i => i.value = "");
  document.getElementById("answer").value = "";
}

// 1. Questions Array
const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Hyperlink and Text Management Language",
            "Home Tool Markup Language"
        ],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "Which CSS property is used to change the text color of an element?",
        options: ["font-color", "text-color", "color", "background-color"],
        answer: "color"
    },
    {
        question: "Which HTML tag is used to define an internal style sheet?",
        options: ["<css>", "<script>", "<style>", "<link>"],
        answer: "<style>"
    },
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        options: ["<!-- -->", "/* */", "//", "#"],
        answer: "//"
    },
    {
        question: "Which method is used to select an element by its ID in JavaScript?",
        options: [
            "document.querySelectorAll()",
            "document.getElementById()",
            "document.getElementsByClass()",
            "document.findElement()"
        ],
        answer: "document.getElementById()"
    }
];

let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 15;
let timerInterval;
let answered = false;

// DOM Elements
const questionNumberEl = document.getElementById("question-number");
const timerEl = document.getElementById("timer");
const progressFillEl = document.getElementById("progress-fill");
const questionTextEl = document.getElementById("question-text");
const optionsContainerEl = document.getElementById("options-container");
const feedbackSectionEl = document.getElementById("feedback-section");
const scoreDisplayEl = document.getElementById("score-display");
const submitBtn = document.getElementById("submit-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

// 2. Randomly shuffles the questions
function shuffleQuestions() {
    for (let i = questions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [questions[i], questions[j]] = [questions[j], questions[i]];
    }
}

// 3. Sets a countdown timer for answering each question
function startTimer() {
    clearInterval(timerInterval);
    timeLeft = 15;
    timerEl.textContent = `${timeLeft}s`;

    timerInterval = setInterval(() => {
        timeLeft--;
        timerEl.textContent = `${timeLeft}s`;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleTimeOut();
        }
    }, 1000);
}

function handleTimeOut() {
    if (!answered) {
        answered = true;
        const currentQ = questions[currentQuestionIndex];
        feedbackSectionEl.textContent = `Time's up! Correct answer: ${currentQ.answer}`;
        feedbackSectionEl.className = "feedback incorrect";
        disableOptions();
        submitBtn.style.display = "none";
        nextBtn.style.display = "inline-block";
    }
}

// 4. Displays the current question and answer options
function displayQuestion() {
    answered = false;
    feedbackSectionEl.textContent = "";
    submitBtn.style.display = "inline-block";
    nextBtn.style.display = "none";
    restartBtn.style.display = "none";

    const currentQ = questions[currentQuestionIndex];
    questionNumberEl.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
    questionTextEl.textContent = currentQ.question;

    // Update progress bar
    const progressPercent = ((currentQuestionIndex + 1) / questions.length) * 100;
    progressFillEl.style.width = `${progressPercent}%`;

    const letters = ["A", "B", "C", "D"];
    optionsContainerEl.innerHTML = "";

    currentQ.options.forEach((option, index) => {
        const label = document.createElement("label");
        label.className = "option-label";

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "quiz-option";
        radio.value = option;

        const keyBadge = document.createElement("span");
        keyBadge.className = "option-key";
        keyBadge.textContent = letters[index];

        const textSpan = document.createElement("span");
        textSpan.textContent = option;

        label.appendChild(radio);
        label.appendChild(keyBadge);
        label.appendChild(textSpan);
        optionsContainerEl.appendChild(label);
    });
}

function disableOptions() {
    const radios = document.querySelectorAll('input[name="quiz-option"]');
    radios.forEach((radio) => (radio.disabled = true));
}

// 5. Checks whether the selected answer is correct and updates the score
function checkAnswer() {
    if (answered) return;

    const selectedOption = document.querySelector('input[name="quiz-option"]:checked');
    if (!selectedOption) {
        feedbackSectionEl.textContent = "Please choose an option before submitting!";
        feedbackSectionEl.className = "feedback incorrect";
        return;
    }

    answered = true;
    clearInterval(timerInterval);
    disableOptions();

    const userAnswer = selectedOption.value;
    const correctAnswer = questions[currentQuestionIndex].answer;

    if (userAnswer === correctAnswer) {
        score++;
        feedbackSectionEl.textContent = "Spot on! That is the correct answer.";
        feedbackSectionEl.className = "feedback correct";
    } else {
        feedbackSectionEl.textContent = `Not quite. The correct answer is: ${correctAnswer}`;
        feedbackSectionEl.className = "feedback incorrect";
    }

    scoreDisplayEl.textContent = `Score: ${score} / ${questions.length}`;
    submitBtn.style.display = "none";
    nextBtn.style.display = "inline-block";
}

// 6. Moves to the next question, resetting the timer and updating the score
function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        displayQuestion();
        startTimer();
    } else {
        clearInterval(timerInterval);
        questionNumberEl.textContent = "Completed";
        timerEl.textContent = "0s";
        questionTextEl.textContent = `Great job! You scored ${score} out of ${questions.length}.`;
        optionsContainerEl.innerHTML = "";
        feedbackSectionEl.textContent = "";
        scoreDisplayEl.textContent = `Final Score: ${score} / ${questions.length}`;

        submitBtn.style.display = "none";
        nextBtn.style.display = "none";
        restartBtn.style.display = "inline-block";
    }
}

// 7. Starts the quiz
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    scoreDisplayEl.textContent = `Score: ${score} / ${questions.length}`;
    shuffleQuestions();
    displayQuestion();
    startTimer();
}

window.onload = startQuiz;

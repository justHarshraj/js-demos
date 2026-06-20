const quizData = [
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Tabular Markup Language", "None of these"],
        answer: 0
    },
    {
        question: "Which of the following is NOT a JavaScript data type?",
        options: ["String", "Boolean", "Float", "Undefined"],
        answer: 2
    },
    {
        question: "Which property is used to change the background color in CSS?",
        options: ["color", "background-color", "bgcolor", "background"],
        answer: 1
    },
    {
        question: "What is the correct syntax for referring to an external script called 'xxx.js'?",
        options: ["<script href='xxx.js'>", "<script name='xxx.js'>", "<script src='xxx.js'>", "<link href='xxx.js'>"],
        answer: 2
    },
    {
        question: "How do you write 'Hello World' in an alert box?",
        options: ["msg('Hello World');", "alertBox('Hello World');", "msgBox('Hello World');", "alert('Hello World');"],
        answer: 3
    },
    {
        question: "Which HTML attribute specifies an alternate text for an image, if the image cannot be displayed?",
        options: ["title", "src", "alt", "href"],
        answer: 2
    },
    {
        question: "What does CSS stand for?",
        options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"],
        answer: 1
    },
    {
        question: "How do you create a function in JavaScript?",
        options: ["function:myFunction()", "function myFunction()", "function = myFunction()", "myFunction():function"],
        answer: 1
    },
    {
        question: "How do you add a comment in a CSS file?",
        options: ["// this is a comment", "/* this is a comment */", "<!-- this is a comment -->", "' this is a comment"],
        answer: 1
    },
    {
        question: "Which event occurs when the user clicks on an HTML element?",
        options: ["onmouseclick", "onchange", "onclick", "onmouseover"],
        answer: 2
    }
];

// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const questionCount = document.getElementById('question-count');
const scoreDisplay = document.getElementById('score-display');
const progressBar = document.getElementById('progress');
const timeLeftDisplay = document.getElementById('time-left');
const timerPath = document.getElementById('timer-path');

const finalScore = document.getElementById('final-score');
const percentageText = document.getElementById('percentage-text');
const feedbackText = document.getElementById('feedback-text');

// Quiz State
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let timeInterval;
const TIME_LIMIT = 15;
let timeRemaining = TIME_LIMIT;

// Initialize App
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < currentQuestions.length) {
        loadQuestion();
    } else {
        showResults();
    }
});
restartBtn.addEventListener('click', startQuiz);

function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function startQuiz() {
    startScreen.classList.remove('active');
    resultScreen.classList.remove('active');
    quizScreen.classList.add('active');

    // Reset state
    currentQuestions = shuffleArray(quizData);
    currentQuestionIndex = 0;
    score = 0;
    scoreDisplay.innerText = `Score: ${score}`;
    
    loadQuestion();
}

function loadQuestion() {
    resetState();
    
    const currentQuestion = currentQuestions[currentQuestionIndex];
    questionText.innerText = currentQuestion.question;
    questionCount.innerText = `Question ${currentQuestionIndex + 1}/${currentQuestions.length}`;
    
    // Update Progress Bar
    const progressPercentage = ((currentQuestionIndex) / currentQuestions.length) * 100;
    progressBar.style.width = `${progressPercentage}%`;

    // Render Options
    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.innerText = option;
        button.classList.add('option');
        button.dataset.index = index;
        button.addEventListener('click', selectAnswer);
        optionsContainer.appendChild(button);
    });

    startTimer();
}

function resetState() {
    nextBtn.classList.add('hidden');
    optionsContainer.innerHTML = '';
    clearInterval(timeInterval);
    
    // Reset Timer UI
    timeRemaining = TIME_LIMIT;
    timeLeftDisplay.innerText = timeRemaining;
    timerPath.style.strokeDashoffset = 0;
    timerPath.style.stroke = 'var(--success)';
}

function startTimer() {
    timeInterval = setInterval(() => {
        timeRemaining--;
        timeLeftDisplay.innerText = timeRemaining;
        
        // Update circular timer
        const offset = 283 - (timeRemaining / TIME_LIMIT) * 283;
        timerPath.style.strokeDashoffset = offset;

        // Color change based on time
        if (timeRemaining <= 5) {
            timerPath.style.stroke = 'var(--danger)';
        } else if (timeRemaining <= 10) {
            timerPath.style.stroke = '#f59e0b'; // warning color
        }

        if (timeRemaining <= 0) {
            clearInterval(timeInterval);
            handleTimeOut();
        }
    }, 1000);
}

function selectAnswer(e) {
    clearInterval(timeInterval);
    const selectedBtn = e.target;
    const selectedIndex = parseInt(selectedBtn.dataset.index);
    const correctIndex = currentQuestions[currentQuestionIndex].answer;
    
    const isCorrect = selectedIndex === correctIndex;
    
    if (isCorrect) {
        selectedBtn.classList.add('correct');
        score++;
        scoreDisplay.innerText = `Score: ${score}`;
    } else {
        selectedBtn.classList.add('wrong');
        // Highlight correct answer
        optionsContainer.children[correctIndex].classList.add('correct');
    }

    disableOptions();
    nextBtn.classList.remove('hidden');
}

function handleTimeOut() {
    const correctIndex = currentQuestions[currentQuestionIndex].answer;
    optionsContainer.children[correctIndex].classList.add('correct');
    disableOptions();
    nextBtn.classList.remove('hidden');
}

function disableOptions() {
    Array.from(optionsContainer.children).forEach(button => {
        button.disabled = true;
    });
}

function showResults() {
    quizScreen.classList.remove('active');
    resultScreen.classList.add('active');

    finalScore.innerText = score;
    const percentage = (score / currentQuestions.length) * 100;
    percentageText.innerText = `You scored ${percentage}%`;

    if (percentage === 100) {
        feedbackText.innerText = "Perfect! You're a Trivia Master!";
    } else if (percentage >= 70) {
        feedbackText.innerText = "Great job! You know your stuff.";
    } else if (percentage >= 40) {
        feedbackText.innerText = "Good effort, but there's room for improvement.";
    } else {
        feedbackText.innerText = "You might want to study up and try again!";
    }
}

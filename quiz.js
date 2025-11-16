// State
let questions = [];
let currentQuestionIndex = 0;
let answers = {};
let timeRemaining = 300;
let timerInterval = null;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const user = getUser();
    if (!user) {
        window.location.href = 'login.html';
        return;
    }
    
    document.getElementById('userName').textContent = user.name;
    
    // Load settings and questions
    const settings = getSettings();
    const allQuestions = getQuestions();
    
    if (allQuestions.length === 0) {
        alert('No questions available. Please contact the admin.');
        window.location.href = 'index.html';
        return;
    }
    
    // Select random questions based on settings
    questions = shuffleArray(allQuestions).slice(0, Math.min(settings.numberOfQuestions, allQuestions.length));
    
    // Set timer based on settings
    timeRemaining = settings.timeInMinutes * 60;
    
    // Initialize answers
    questions.forEach(q => {
        answers[q.id] = null;
    });
    
    // Update UI
    updateUI();
    startTimer();
    renderQuestion();
    renderDots();
});

// Get data from localStorage
function getUser() {
    const stored = localStorage.getItem('quizUser');
    return stored ? JSON.parse(stored) : null;
}

function getSettings() {
    const stored = localStorage.getItem('quizSettings');
    if (stored) {
        return JSON.parse(stored);
    }
    return {
        numberOfQuestions: 10,
        timeInMinutes: 5
    };
}

function getQuestions() {
    const stored = localStorage.getItem('quizQuestions');
    return stored ? JSON.parse(stored) : [];
}

// Shuffle array
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// Timer
function startTimer() {
    updateTimer();
    timerInterval = setInterval(() => {
        timeRemaining--;
        updateTimer();
        
        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            submitQuiz();
        }
    }, 1000);
}

function updateTimer() {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    const timerElement = document.getElementById('timer');
    const timerBox = document.getElementById('timerBox');
    
    timerElement.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    
    // Update timer color based on time remaining
    timerBox.classList.remove('warning', 'danger');
    if (timeRemaining < 60) {
        timerBox.classList.add('danger');
    } else if (timeRemaining < 120) {
        timerBox.classList.add('warning');
    }
}

// Render question
function renderQuestion() {
    const question = questions[currentQuestionIndex];
    
    document.getElementById('questionNumber').textContent = currentQuestionIndex + 1;
    document.getElementById('questionText').textContent = question.question;
    
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = ['A', 'B', 'C', 'D'].map(letter => {
        const optionText = question[`option${letter}`];
        const isSelected = answers[question.id] === letter;
        
        return `
            <div class="option ${isSelected ? 'selected' : ''}" onclick="selectAnswer('${letter}')">
                <div class="option-letter">${letter}</div>
                <div class="option-text">${escapeHtml(optionText)}</div>
            </div>
        `;
    }).join('');
}

// Select answer
function selectAnswer(letter) {
    const question = questions[currentQuestionIndex];
    answers[question.id] = letter;
    renderQuestion();
    updateUI();
}

// Navigation
function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        renderQuestion();
        updateUI();
        renderDots();
    }
}

function nextQuestion() {
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        renderQuestion();
        updateUI();
        renderDots();
    } else {
        submitQuiz();
    }
}

function goToQuestion(index) {
    currentQuestionIndex = index;
    renderQuestion();
    updateUI();
    renderDots();
}

// Render navigation dots
function renderDots() {
    const container = document.getElementById('questionDots');
    container.innerHTML = questions.map((q, index) => {
        const isCurrent = index === currentQuestionIndex;
        const isAnswered = answers[q.id] !== null;
        
        return `
            <button class="question-dot ${isCurrent ? 'current' : ''} ${isAnswered ? 'answered' : ''}" 
                    onclick="goToQuestion(${index})">
                ${index + 1}
            </button>
        `;
    }).join('');
}

// Update UI
function updateUI() {
    const totalQuestions = questions.length;
    const answeredCount = Object.values(answers).filter(a => a !== null).length;
    const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;
    
    document.getElementById('currentQ').textContent = currentQuestionIndex + 1;
    document.getElementById('totalQ').textContent = totalQuestions;
    document.getElementById('answeredCount').textContent = answeredCount;
    document.getElementById('totalQuestions').textContent = totalQuestions;
    document.getElementById('progressFill').style.width = progress + '%';
    
    // Update navigation buttons
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    prevBtn.disabled = currentQuestionIndex === 0;
    
    if (currentQuestionIndex === questions.length - 1) {
        nextBtn.innerHTML = `
            Submit Quiz
        `;
    } else {
        nextBtn.innerHTML = `
            Next
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="m9 18 6-6-6-6"/>
            </svg>
        `;
    }
}

// Submit quiz
function submitQuiz() {
    clearInterval(timerInterval);
    
    const results = questions.map(q => ({
        questionId: q.id,
        selectedAnswer: answers[q.id]
    }));
    
    localStorage.setItem('quizAnswers', JSON.stringify(results));
    localStorage.setItem('quizQuestionsUsed', JSON.stringify(questions));
    window.location.href = 'results.html';
}

// Logout
function handleLogout() {
    if (confirm('Are you sure you want to logout? Your progress will be lost.')) {
        clearInterval(timerInterval);
        localStorage.removeItem('quizUser');
        localStorage.removeItem('quizRememberMe');
        window.location.href = 'index.html';
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

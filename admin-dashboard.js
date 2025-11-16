// State
let questions = [];
let editingId = null;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initializeQuestions();
    loadQuestions();
    loadSettings();
    updateStats();
});

// Handle form submission
document.getElementById('addEditForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = {
        question: document.getElementById('question').value.trim(),
        optionA: document.getElementById('optionA').value.trim(),
        optionB: document.getElementById('optionB').value.trim(),
        optionC: document.getElementById('optionC').value.trim(),
        optionD: document.getElementById('optionD').value.trim(),
        correctAnswer: document.getElementById('correctAnswer').value
    };
    
    // Validate
    if (!formData.question || !formData.optionA || !formData.optionB || 
        !formData.optionC || !formData.optionD) {
        showToast('Please fill in all fields', 'error');
        return;
    }
    
    if (editingId) {
        updateQuestion(editingId, formData);
        showToast('Question updated successfully!', 'success');
    } else {
        addQuestion(formData);
        showToast('Question added successfully!', 'success');
    }
    
    loadQuestions();
    updateStats();
    resetForm();
});

// Initialize with default questions
function initializeQuestions() {
    const stored = localStorage.getItem('quizQuestions');
    if (!stored) {
        const defaultQuestions = [
            {
                id: '1',
                question: 'What is the capital of France?',
                optionA: 'London',
                optionB: 'Berlin',
                optionC: 'Paris',
                optionD: 'Madrid',
                correctAnswer: 'C'
            },
            {
                id: '2',
                question: 'Which planet is known as the Red Planet?',
                optionA: 'Venus',
                optionB: 'Mars',
                optionC: 'Jupiter',
                optionD: 'Saturn',
                correctAnswer: 'B'
            },
            {
                id: '3',
                question: 'Who painted the Mona Lisa?',
                optionA: 'Vincent van Gogh',
                optionB: 'Pablo Picasso',
                optionC: 'Leonardo da Vinci',
                optionD: 'Michelangelo',
                correctAnswer: 'C'
            },
            {
                id: '4',
                question: 'What is the largest ocean on Earth?',
                optionA: 'Atlantic Ocean',
                optionB: 'Indian Ocean',
                optionC: 'Arctic Ocean',
                optionD: 'Pacific Ocean',
                correctAnswer: 'D'
            },
            {
                id: '5',
                question: 'In which year did World War II end?',
                optionA: '1943',
                optionB: '1944',
                optionC: '1945',
                optionD: '1946',
                correctAnswer: 'C'
            },
            {
                id: '6',
                question: 'What is the smallest prime number?',
                optionA: '0',
                optionB: '1',
                optionC: '2',
                optionD: '3',
                correctAnswer: 'C'
            },
            {
                id: '7',
                question: 'Which element has the chemical symbol "O"?',
                optionA: 'Gold',
                optionB: 'Oxygen',
                optionC: 'Silver',
                optionD: 'Osmium',
                correctAnswer: 'B'
            },
            {
                id: '8',
                question: 'What is the tallest mammal in the world?',
                optionA: 'Elephant',
                optionB: 'Giraffe',
                optionC: 'Blue Whale',
                optionD: 'Hippopotamus',
                correctAnswer: 'B'
            },
            {
                id: '9',
                question: 'How many continents are there on Earth?',
                optionA: '5',
                optionB: '6',
                optionC: '7',
                optionD: '8',
                correctAnswer: 'C'
            },
            {
                id: '10',
                question: 'What is the speed of light in vacuum?',
                optionA: '299,792 km/s',
                optionB: '150,000 km/s',
                optionC: '500,000 km/s',
                optionD: '1,000,000 km/s',
                correctAnswer: 'A'
            }
        ];
        localStorage.setItem('quizQuestions', JSON.stringify(defaultQuestions));
    }
}

// Load questions from localStorage
function loadQuestions() {
    const stored = localStorage.getItem('quizQuestions');
    questions = stored ? JSON.parse(stored) : [];
    renderQuestions();
}

// Save questions to localStorage
function saveQuestions() {
    localStorage.setItem('quizQuestions', JSON.stringify(questions));
}

// Add new question
function addQuestion(data) {
    const newQuestion = {
        ...data,
        id: Date.now().toString()
    };
    questions.push(newQuestion);
    saveQuestions();
}

// Update existing question
function updateQuestion(id, data) {
    const index = questions.findIndex(q => q.id === id);
    if (index !== -1) {
        questions[index] = { ...data, id };
        saveQuestions();
    }
}

// Delete question
function deleteQuestion(id) {
    if (confirm('Are you sure you want to delete this question?')) {
        questions = questions.filter(q => q.id !== id);
        saveQuestions();
        loadQuestions();
        updateStats();
        showToast('Question deleted successfully!', 'success');
    }
}

// Edit question
function editQuestion(id) {
    const question = questions.find(q => q.id === id);
    if (question) {
        editingId = id;
        document.getElementById('formTitle').textContent = 'Edit Question';
        document.getElementById('submitBtnText').textContent = 'Update Question';
        document.getElementById('question').value = question.question;
        document.getElementById('optionA').value = question.optionA;
        document.getElementById('optionB').value = question.optionB;
        document.getElementById('optionC').value = question.optionC;
        document.getElementById('optionD').value = question.optionD;
        document.getElementById('correctAnswer').value = question.correctAnswer;
        
        document.getElementById('addQuestionBtn').style.display = 'none';
        document.getElementById('questionForm').style.display = 'block';
        document.getElementById('questionForm').scrollIntoView({ behavior: 'smooth' });
    }
}

// Render questions
function renderQuestions() {
    const container = document.getElementById('questionsList');
    document.getElementById('questionCount').textContent = questions.length;
    
    if (questions.length === 0) {
        container.innerHTML = '<div style="text-align: center; padding: 3rem; color: var(--text-medium);">No questions available. Add your first question!</div>';
        return;
    }
    
    container.innerHTML = questions.map((q, index) => `
        <div class="question-item">
            <div class="question-item-header">
                <div class="question-item-content">
                    <div class="question-item-title">
                        <span class="question-item-badge">Q${index + 1}</span>
                        <span class="question-item-text">${escapeHtml(q.question)}</span>
                    </div>
                    <div class="question-item-options">
                        <div class="question-item-option ${q.correctAnswer === 'A' ? 'correct' : 'normal'}">
                            A: ${escapeHtml(q.optionA)}
                        </div>
                        <div class="question-item-option ${q.correctAnswer === 'B' ? 'correct' : 'normal'}">
                            B: ${escapeHtml(q.optionB)}
                        </div>
                        <div class="question-item-option ${q.correctAnswer === 'C' ? 'correct' : 'normal'}">
                            C: ${escapeHtml(q.optionC)}
                        </div>
                        <div class="question-item-option ${q.correctAnswer === 'D' ? 'correct' : 'normal'}">
                            D: ${escapeHtml(q.optionD)}
                        </div>
                    </div>
                </div>
                <div class="question-item-actions">
                    <button class="btn-edit" onclick="editQuestion('${q.id}')">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>
                        </svg>
                    </button>
                    <button class="btn-delete" onclick="deleteQuestion('${q.id}')">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M3 6h18"/>
                            <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/>
                            <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Settings
function loadSettings() {
    const settings = getSettings();
    document.getElementById('numQuestions').value = settings.numberOfQuestions;
    document.getElementById('quizTime').value = settings.timeInMinutes;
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

function saveSettings() {
    const numberOfQuestions = parseInt(document.getElementById('numQuestions').value);
    const timeInMinutes = parseInt(document.getElementById('quizTime').value);
    
    // Validate
    if (numberOfQuestions < 1) {
        showToast('Number of questions must be at least 1', 'error');
        return;
    }
    
    if (numberOfQuestions > questions.length) {
        showToast(`You only have ${questions.length} questions. Add more questions or reduce the number.`, 'error');
        return;
    }
    
    if (timeInMinutes < 1) {
        showToast('Time must be at least 1 minute', 'error');
        return;
    }
    
    const settings = { numberOfQuestions, timeInMinutes };
    localStorage.setItem('quizSettings', JSON.stringify(settings));
    showToast('Settings saved successfully!', 'success');
    updateStats();
    toggleSettings();
}

function toggleSettings() {
    const form = document.getElementById('settingsForm');
    const btn = document.getElementById('toggleSettings');
    
    if (form.style.display === 'none' || !form.style.display) {
        form.style.display = 'block';
        btn.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M18 6 6 18"/>
                <path d="m6 6 12 12"/>
            </svg>
            Hide Settings
        `;
    } else {
        form.style.display = 'none';
        btn.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/>
                <circle cx="12" cy="12" r="3"/>
            </svg>
            Show Settings
        `;
    }
}

// Update stats
function updateStats() {
    const settings = getSettings();
    document.getElementById('totalQuestions').textContent = questions.length;
    document.getElementById('quizDuration').textContent = settings.timeInMinutes + (settings.timeInMinutes === 1 ? ' Minute' : ' Minutes');
    document.getElementById('questionsInQuiz').textContent = settings.numberOfQuestions;
}

// UI Functions
function showAddForm() {
    document.getElementById('addQuestionBtn').style.display = 'none';
    document.getElementById('questionForm').style.display = 'block';
    document.getElementById('questionForm').scrollIntoView({ behavior: 'smooth' });
}

function resetForm() {
    editingId = null;
    document.getElementById('formTitle').textContent = 'Add New Question';
    document.getElementById('submitBtnText').textContent = 'Save Question';
    document.getElementById('addEditForm').reset();
    document.getElementById('questionForm').style.display = 'none';
    document.getElementById('addQuestionBtn').style.display = 'block';
}

function logout() {
    window.location.href = 'index.html';
}

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = 'toast show ' + type;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// State
let results = [];
let questions = [];
let score = 0;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const user = getUser();
    if (!user) {
        window.location.href = 'login.html';
        return;
    }
    
    // Get answers and questions
    const answers = getAnswers();
    questions = getQuestionsUsed();
    
    if (!answers || !questions || questions.length === 0) {
        window.location.href = 'quiz.html';
        return;
    }
    
    // Calculate results
    results = questions.map(q => {
        const answer = answers.find(a => a.questionId === q.id);
        const selectedAnswer = answer ? answer.selectedAnswer : null;
        const isCorrect = selectedAnswer === q.correctAnswer;
        
        if (isCorrect) score++;
        
        return {
            question: q,
            selectedAnswer,
            isCorrect
        };
    });
    
    // Display results
    displayResults(user.name);
});

function displayResults(userName) {
    document.getElementById('userName').textContent = userName;
    
    const totalQuestions = results.length;
    const wrongCount = totalQuestions - score;
    const percentage = (score / totalQuestions) * 100;
    
    document.getElementById('scoreMain').textContent = `${score} / ${totalQuestions}`;
    document.getElementById('scorePercentage').textContent = `${percentage.toFixed(0)}%`;
    document.getElementById('percentageValue').textContent = `${percentage.toFixed(0)}%`;
    document.getElementById('correctCount').textContent = score;
    document.getElementById('wrongCount').textContent = wrongCount;
    
    // Set message and color
    const messageElement = document.getElementById('scoreMessage');
    const percentageElement = document.getElementById('scorePercentage');
    
    if (percentage >= 90) {
        messageElement.textContent = 'Outstanding! 🌟';
        messageElement.style.color = '#4CAF50';
        percentageElement.style.color = '#4CAF50';
    } else if (percentage >= 75) {
        messageElement.textContent = 'Excellent Work! 🎉';
        messageElement.style.color = '#4CAF50';
        percentageElement.style.color = '#4CAF50';
    } else if (percentage >= 60) {
        messageElement.textContent = 'Good Job! 👍';
        messageElement.style.color = '#2196F3';
        percentageElement.style.color = '#2196F3';
    } else if (percentage >= 40) {
        messageElement.textContent = 'Not Bad! Keep Practicing 💪';
        messageElement.style.color = '#FF9800';
        percentageElement.style.color = '#FF9800';
    } else {
        messageElement.textContent = 'Keep Trying! You Can Do Better 📚';
        messageElement.style.color = '#FF5722';
        percentageElement.style.color = '#FF5722';
    }
    
    renderReview();
}

function renderReview() {
    const container = document.getElementById('reviewList');
    
    container.innerHTML = results.map((result, index) => {
        const q = result.question;
        const correctClass = result.isCorrect ? 'correct' : 'incorrect';
        
        return `
            <div class="review-item ${correctClass}">
                <div class="review-header">
                    ${result.isCorrect ? `
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4CAF50" stroke-width="2">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                            <path d="m9 11 3 3L22 4"/>
                        </svg>
                    ` : `
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f44336" stroke-width="2">
                            <circle cx="12" cy="12" r="10"/>
                            <path d="m15 9-6 6"/>
                            <path d="m9 9 6 6"/>
                        </svg>
                    `}
                    <div style="flex: 1;">
                        <div class="review-question">
                            <span class="review-badge">Q${index + 1}</span>
                            <span>${escapeHtml(q.question)}</span>
                        </div>
                        
                        <div class="review-options">
                            ${['A', 'B', 'C', 'D'].map(letter => {
                                const optionText = q[`option${letter}`];
                                const isCorrect = letter === q.correctAnswer;
                                const isSelected = letter === result.selectedAnswer;
                                
                                let optionClass = 'neutral';
                                if (isCorrect) {
                                    optionClass = 'correct-answer';
                                } else if (isSelected && !isCorrect) {
                                    optionClass = 'wrong-answer';
                                }
                                
                                return `
                                    <div class="review-option ${optionClass}">
                                        <span class="review-option-letter">${letter}</span>
                                        <span style="flex: 1; font-size: 0.875rem;">${escapeHtml(optionText)}</span>
                                        ${isCorrect ? `
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4CAF50" stroke-width="2">
                                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                                                <path d="m9 11 3 3L22 4"/>
                                            </svg>
                                        ` : ''}
                                        ${isSelected && !isCorrect ? `
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f44336" stroke-width="2">
                                                <circle cx="12" cy="12" r="10"/>
                                                <path d="m15 9-6 6"/>
                                                <path d="m9 9 6 6"/>
                                            </svg>
                                        ` : ''}
                                    </div>
                                `;
                            }).join('')}
                        </div>
                        
                        ${!result.isCorrect ? `
                            <div class="review-warning">
                                ${result.selectedAnswer 
                                    ? `You selected: <strong>Option ${result.selectedAnswer}</strong>` 
                                    : 'You did not answer this question'}
                            </div>
                        ` : ''}
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function toggleReview() {
    const section = document.getElementById('reviewSection');
    const btn = document.getElementById('toggleReview');
    
    if (section.style.display === 'none' || !section.style.display) {
        section.style.display = 'block';
        btn.textContent = 'Hide Answer Review';
    } else {
        section.style.display = 'none';
        btn.textContent = 'Show Answer Review';
    }
}

function retryQuiz() {
    localStorage.removeItem('quizAnswers');
    localStorage.removeItem('quizQuestionsUsed');
    window.location.href = 'quiz.html';
}

function goHome() {
    localStorage.removeItem('quizAnswers');
    localStorage.removeItem('quizQuestionsUsed');
    window.location.href = 'index.html';
}

function getUser() {
    const stored = localStorage.getItem('quizUser');
    return stored ? JSON.parse(stored) : null;
}

function getAnswers() {
    const stored = localStorage.getItem('quizAnswers');
    return stored ? JSON.parse(stored) : null;
}

function getQuestionsUsed() {
    const stored = localStorage.getItem('quizQuestionsUsed');
    return stored ? JSON.parse(stored) : [];
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Load settings and update UI
document.addEventListener('DOMContentLoaded', function() {
    const settings = getSettings();
    
    document.getElementById('numQuestions').textContent = settings.numberOfQuestions;
    document.getElementById('statQuestions').textContent = settings.numberOfQuestions;
    document.getElementById('statTime').textContent = settings.timeInMinutes + ' Min';
});

// Get settings from localStorage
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

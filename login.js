// Check if user should be remembered
document.addEventListener('DOMContentLoaded', function() {
    const rememberMe = localStorage.getItem('quizRememberMe');
    if (rememberMe === 'true') {
        const user = getUser();
        if (user) {
            document.getElementById('name').value = user.name;
            document.getElementById('email').value = user.email || '';
            document.getElementById('rememberMe').checked = true;
        }
    }
});

// Handle form submission
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const rememberMe = document.getElementById('rememberMe').checked;
    
    // Clear previous errors
    document.getElementById('nameError').textContent = '';
    document.getElementById('emailError').textContent = '';
    
    // Validate
    let isValid = true;
    
    if (!name) {
        document.getElementById('nameError').textContent = 'Name is required';
        isValid = false;
    }
    
    if (email && !validateEmail(email)) {
        document.getElementById('emailError').textContent = 'Please enter a valid email';
        isValid = false;
    }
    
    if (!isValid) return;
    
    // Save user
    const user = { name, email };
    localStorage.setItem('quizUser', JSON.stringify(user));
    localStorage.setItem('quizRememberMe', rememberMe);
    
    // Redirect to quiz
    window.location.href = 'quiz.html';
});

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function getUser() {
    const stored = localStorage.getItem('quizUser');
    if (stored) {
        return JSON.parse(stored);
    }
    return null;
}

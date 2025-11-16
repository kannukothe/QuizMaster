// Handle admin login
document.getElementById('adminLoginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorAlert = document.getElementById('errorAlert');
    
    errorAlert.style.display = 'none';
    
    if (!username || !password) {
        showError('Please enter both username and password');
        return;
    }
    
    // Check credentials
    if (username === 'admin' && password === '12345') {
        window.location.href = 'admin-dashboard.html';
    } else {
        showError('Invalid credentials. Please try again.');
        document.getElementById('password').value = '';
    }
});

function showError(message) {
    const errorAlert = document.getElementById('errorAlert');
    errorAlert.textContent = message;
    errorAlert.style.display = 'block';
}

document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const loginError = document.getElementById('loginError');

    // Sample user credentials (for demonstration only)
    // In a real application, these would be stored securely on a server
    const users = [
        { username: 'student', password: 'password', role: 'student', redirectUrl: 'dashboard.html' },
        { username: 'faculty', password: 'password', role: 'faculty', redirectUrl: 'faculty_dashboard.html' },
        { username: 'admin', password: 'password', role: 'admin', redirectUrl: 'admin_dashboard.html' }
    ];

    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();

        if (username === '' || password === '') {
            loginError.textContent = 'Please enter both username/email and password.';
            return;
        }

        loginError.textContent = 'Logging in...'; // Indicate loading

        // Simulate server delay
        setTimeout(() => {
            // Find user with matching credentials
            const user = users.find(u => u.username === username && u.password === password);

            if (user) {
                // Successful login
                localStorage.setItem('authUser', JSON.stringify({
                    username: user.username,
                    role: user.role
                }));

                // Redirect to appropriate dashboard
                window.location.href = user.redirectUrl;
            } else {
                // Login failed
                loginError.textContent = 'Invalid username or password. Please try again.';
            }
        }, 1000); // 1 second delay to simulate network request
    });
});
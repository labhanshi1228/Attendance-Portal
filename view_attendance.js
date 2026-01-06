document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const authUser = JSON.parse(localStorage.getItem('authUser') || '{}');
    
    if (!authUser.username) {
        // Redirect to login if not logged in
        window.location.href = 'index.html';
        return;
    }

    // Handle logout
    const logoutLink = document.querySelector('a[href="index.html"]');
    if (logoutLink) {
        logoutLink.addEventListener('click', function(event) {
            event.preventDefault();
            
            // Clear authentication data
            localStorage.removeItem('authUser');
            
            // Redirect to login page
            window.location.href = 'index.html';
        });
    }
});

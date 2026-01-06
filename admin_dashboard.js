document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const authUser = JSON.parse(localStorage.getItem('authUser') || '{}');
    
    if (!authUser.username || authUser.role !== 'admin') {
        // Redirect to login if not logged in or not an admin
        window.location.href = 'index.html';
        return;
    }

    // Update header if needed
    const headerTitle = document.querySelector('header h1');
    if (headerTitle) {
        headerTitle.textContent = `Admin Dashboard - ${authUser.username}`;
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

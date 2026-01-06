const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from the current directory
app.use(express.static(__dirname));

// Serve index.html for the root route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Mock API endpoint for login
app.post('/api/login', express.json(), (req, res) => {
  const { username, password } = req.body;
  
  // Simple mock authentication
  const users = [
    { username: 'student', password: 'password', role: 'student', redirectUrl: 'dashboard.html' },
    { username: 'faculty', password: 'password', role: 'faculty', redirectUrl: 'faculty_dashboard.html' },
    { username: 'admin', password: 'password', role: 'admin', redirectUrl: 'admin_dashboard.html' }
  ];
  
  const user = users.find(u => u.username === username && u.password === password);
  
  if (user) {
    // Successful login
    res.json({
      success: true,
      message: 'Login successful',
      token: 'mock-jwt-token-' + Date.now(),
      redirectUrl: user.redirectUrl,
      role: user.role
    });
  } else {
    // Failed login
    res.status(401).json({
      success: false,
      message: 'Invalid username or password'
    });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`Open your browser and navigate to http://localhost:${PORT} to view the attendance portal`);
});

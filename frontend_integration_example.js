// === EXAMPLE FRONTEND INTEGRATION CODE ===
// You can use these examples in your existing frontend JavaScript files (e.g., login.html/register.html scripts)

const API_URL = 'http://localhost:5000/api/auth';

/**
 * 1. Function to handle User Registration
 */
async function registerUser(name, email, password) {
  try {
    const response = await fetch(`${API_URL}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      // Send the data as a JSON string
      body: JSON.stringify({ name, email, password })
    });

    const data = await response.json();

    if (response.ok) {
      console.log('Registration successful:', data);
      alert('Registration successful! You can now log in.');
      
      // Redirect to the login page (uncomment to use)
      // window.location.href = 'login.html';
    } else {
      console.error('Registration failed:', data.message);
      alert(`Registration Error: ${data.message}`);
    }
  } catch (error) {
    console.error('Network error:', error);
    alert('Could not connect to the server. Is the backend running?');
  }
}

/**
 * 2. Function to handle User Login
 */
async function loginUser(email, password) {
  try {
    const response = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      // Send the data as a JSON string
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (response.ok) {
      console.log('Login successful:', data);
      alert(`Welcome back, ${data.data.name}!`);
      
      // Save user info to localStorage to keep them logged in
      localStorage.setItem('user', JSON.stringify(data.data));

      // Redirect to the home page (uncomment to use)
      // window.location.href = 'home.html';
    } else {
      console.error('Login failed:', data.message);
      alert(`Login Error: ${data.message}`);
    }
  } catch (error) {
    console.error('Network error:', error);
    alert('Could not connect to the server. Is the backend running?');
  }
}

// ==========================================
// EXAMPLE: How to hook these up to your HTML forms
// ==========================================

/*
// Assuming your register form has an ID 'registerForm' and inputs with IDs 'name', 'email', 'password'
document.getElementById('registerForm').addEventListener('submit', (e) => {
  e.preventDefault(); // Stop the page from reloading
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  
  registerUser(name, email, password);
});

// Assuming your login form has an ID 'loginForm' and inputs with IDs 'login-email', 'login-password'
document.getElementById('loginForm').addEventListener('submit', (e) => {
  e.preventDefault(); // Stop the page from reloading
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;
  
  loginUser(email, password);
});
*/

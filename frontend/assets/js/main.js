

// --- ADD THIS at the top ---
const API_BASE_URL = 'http://localhost:5000';

document.addEventListener('DOMContentLoaded', () => {
  const registerForm = document.getElementById('registerForm');
  const loginForm = document.getElementById('loginForm');

  // --- Handle Registration ---
  if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      const role = document.getElementById('role').value;

      try {
        // --- FIX: Use full URL ---
        const res = await fetch(`${API_BASE_URL}/api/users/register`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ name, email, password, role }),
        });

        const data = await res.json();

        if (res.ok) {
          // alert('Registration successful! Redirecting to login...');
          window.location.href = 'login.html';
        } else {
          alert(`Error: ${data.message}`);
        }
      } catch (error) {
        console.error('Registration error:', error);
        alert('An error occurred. Please try again.');
      }
    });
  }

  // --- Handle Login ---
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;

      try {
        // --- FIX: Use full URL ---
        const res = await fetch(`${API_BASE_URL}/api/users/login`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          // --- FIX: This tells the browser to send/receive cookies ---
          credentials: 'include',
          body: JSON.stringify({ email, password }),
        });

        const data = await res.json();

        if (res.ok) {
          // alert('Login successful! Redirecting to dashboard...');
          window.location.href = 'index.html';
        } else {
          alert(`Error: ${data.message}`);
        }
      } catch (error) {
        console.error('Login error:', error);
        alert('An error occurred. Please try again.');
      }
    });
  }
});


document.addEventListener('DOMContentLoaded', () => {
  // --- Load Navbar ---
  fetch('assets/components/navbar.html')
    .then((res) => res.text())
    .then((data) => {
      document.getElementById('navbar').innerHTML = data;
      // After navbar loads, check auth status
      checkAuthStatus();
    });

  // --- Load Footer ---
  fetch('assets/components/footer.html')
    .then((res) => res.text())
    .then((data) => {
      document.getElementById('footer').innerHTML = data;
    });
});

// --- Check User Login Status ---
const checkAuthStatus = () => {
  const isLoggedIn = document.cookie.includes('jwt=');
  const navLinks = document.getElementById('nav-links');
  if (!navLinks) return;

  if (isLoggedIn) {
    // --- UPDATED LOGGED-IN LINKS ---
    navLinks.innerHTML = `
       <li><a href="index.html">
      <img src="../images/community.jpg" alt="Home Icon" class="nav-icon"> Home
    </a></li>

    <li><a href="share.html">
      <img src="../images/tools/tractor.jpg" alt="Share Icon" class="nav-icon"> Share
    </a></li>

    <li><a href="rent.html">
      <img src="../images/equipments/plough.jpg" alt="Rent Icon" class="nav-icon"> Rent
    </a></li>

    <li><a href="training.html">
      <img src="../images/trainings/trainer1.jpg" alt="Training Icon" class="nav-icon"> Training
    </a></li>

    <li><a href="about.html">
      <img src="../images/about/community-group.jpg" alt="About Icon" class="nav-icon"> About
    </a></li>

    <li><a href="contact.html">
      <img src="../images/contact.jpg" alt="Contact Icon" class="nav-icon"> Contact
    </a></li>

    <li><a href="login.html" class="login-btn">
      <img src="../images/auth-bg.jpg" alt="Login Icon" class="nav-icon"> Login
    </a></li>
    `;

    // Add event listener for the logout button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', async (e) => {
        e.preventDefault();
        await fetch('http://localhost:5000/api/users/logout', { 
          method: 'POST',
          credentials: 'include' 
        });
        alert('You have been logged out.');
        window.location.href = 'index.html';
      });
    }
  } else {
    // --- UPDATED LOGGED-OUT LINKS ---
    navLinks.innerHTML = `
      <li><a href="index.html">
      <img src="../images/community.jpg" alt="Home Icon" class="nav-icon"> Home
    </a></li>

    <li><a href="share.html">
      <img src="../images/tools/tractor.jpg" alt="Share Icon" class="nav-icon"> Share
    </a></li>

    <li><a href="rent.html">
      <img src="../images/equipments/plough.jpg" alt="Rent Icon" class="nav-icon"> Rent
    </a></li>

    <li><a href="training.html">
      <img src="../images/trainings/trainer1.jpg" alt="Training Icon" class="nav-icon"> Training
    </a></li>

    <li><a href="about.html">
      <img src="../images/about/community-group.jpg" alt="About Icon" class="nav-icon"> About
    </a></li>

    <li><a href="contact.html">
      <img src="../images/contact.jpg" alt="Contact Icon" class="nav-icon"> Contact
    </a></li>

    <li><a href="login.html" class="login-btn">
      <img src="../images/auth-bg.jpg" alt="Login Icon" class="nav-icon"> Login
    </a></li>
    `;
  }
};


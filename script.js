// script.js — Login / Signup logic, local storage demo, validation, theme

(function() {
  // ---------- THEME TOGGLE (shared across pages) ----------
  function initTheme() {
    const savedTheme = localStorage.getItem('auth_theme');
    if (savedTheme === 'dark') {
      document.body.classList.add('dark');
      const toggleBtn = document.getElementById('themeToggleBtn');
      if (toggleBtn) toggleBtn.textContent = '☀️';
    } else {
      document.body.classList.remove('dark');
      const toggleBtn = document.getElementById('themeToggleBtn');
      if (toggleBtn) toggleBtn.textContent = '🌙';
    }
  }

  function toggleTheme() {
    if (document.body.classList.contains('dark')) {
      document.body.classList.remove('dark');
      localStorage.setItem('auth_theme', 'light');
      const btn = document.getElementById('themeToggleBtn');
      if (btn) btn.textContent = '🌙';
    } else {
      document.body.classList.add('dark');
      localStorage.setItem('auth_theme', 'dark');
      const btn = document.getElementById('themeToggleBtn');
      if (btn) btn.textContent = '☀️';
    }
  }

  // attach theme toggle if button exists
  const themeBtn = document.getElementById('themeToggleBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', toggleTheme);
  }

  // ---------- Helper: get stored users ----------
  function getUsers() {
    const users = localStorage.getItem('auth_users');
    return users ? JSON.parse(users) : [];
  }

  function saveUsers(users) {
    localStorage.setItem('auth_users', JSON.stringify(users));
  }

  // ---------- SIGNUP LOGIC ----------
  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // clear previous errors
      document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');

      const fullName = document.getElementById('fullName').value.trim();
      const email = document.getElementById('signupEmail').value.trim();
      const password = document.getElementById('signupPassword').value;
      const confirm = document.getElementById('confirmPassword').value;

      let isValid = true;

      // name validation
      if (fullName === '') {
        document.getElementById('fullNameError').textContent = 'Full name is required.';
        isValid = false;
      } else if (fullName.length < 2) {
        document.getElementById('fullNameError').textContent = 'Name must be at least 2 characters.';
        isValid = false;
      }

      // email validation
      const emailRegex = /^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/;
      if (email === '') {
        document.getElementById('signupEmailError').textContent = 'Email is required.';
        isValid = false;
      } else if (!emailRegex.test(email)) {
        document.getElementById('signupEmailError').textContent = 'Enter a valid email address.';
        isValid = false;
      } else {
        // check if email already registered
        const users = getUsers();
        if (users.some(u => u.email === email)) {
          document.getElementById('signupEmailError').textContent = 'Email already registered. Please login.';
          isValid = false;
        }
      }

      // password
      if (password === '') {
        document.getElementById('signupPasswordError').textContent = 'Password is required.';
        isValid = false;
      } else if (password.length < 6) {
        document.getElementById('signupPasswordError').textContent = 'Password must be at least 6 characters.';
        isValid = false;
      }

      // confirm password
      if (confirm !== password) {
        document.getElementById('confirmPasswordError').textContent = 'Passwords do not match.';
        isValid = false;
      }

      if (!isValid) return;

      // create new user
      const newUser = {
        id: Date.now(),
        fullName: fullName,
        email: email,
        password: password   // In real app, hash it; demo purpose only
      };
      const users = getUsers();
      users.push(newUser);
      saveUsers(users);

      alert('🎉 Account created successfully! Please login.');
      window.location.href = 'login.html';
    });
  }

  // ---------- LOGIN LOGIC ----------
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();

      document.getElementById('loginEmailError').textContent = '';
      document.getElementById('loginPasswordError').textContent = '';

      const email = document.getElementById('loginEmail').value.trim();
      const password = document.getElementById('loginPassword').value;

      let valid = true;
      if (email === '') {
        document.getElementById('loginEmailError').textContent = 'Email is required.';
        valid = false;
      }
      if (password === '') {
        document.getElementById('loginPasswordError').textContent = 'Password is required.';
        valid = false;
      }
      if (!valid) return;

      const users = getUsers();
      const user = users.find(u => u.email === email && u.password === password);
      if (user) {
        // store logged in user session (simple)
        localStorage.setItem('auth_current_user', JSON.stringify({ email: user.email, name: user.fullName }));
        alert(`✅ Welcome back, ${user.fullName}! Login successful.`);
        // redirect to a dashboard or home (you can replace with any page)
        window.location.href = 'login.html?success=true'; // just to simulate
        // for better UX, you could redirect to a dashboard; but for demo we stay
        // you may also just show success.
        if (window.location.pathname.includes('login.html')) {
          setTimeout(() => {
            window.location.href = 'login.html'; // reload clean state
          }, 500);
        }
      } else {
        document.getElementById('loginPasswordError').textContent = 'Invalid email or password.';
      }
    });
  }

  // on page load, init theme
  initTheme();

  // Optional: show success message if redirected from signup
  if (window.location.search.includes('success=true') && document.querySelector('.auth-header p')) {
    const msg = document.createElement('div');
    msg.className = 'success-toast';
    msg.textContent = '✨ Login successful!';
    msg.style.cssText = 'background:#10b981; color:white; border-radius:2rem; padding:0.5rem; text-align:center; margin-bottom:1rem; font-size:0.8rem;';
    const container = document.querySelector('.auth-header');
    if (container && !document.querySelector('.success-toast')) container.insertAdjacentElement('afterend', msg);
    setTimeout(() => msg.remove(), 2500);
  }
})();
// public/js/main.js - handles register and login fetch calls
document.addEventListener('DOMContentLoaded', () => {
  const regForm = document.getElementById('registerForm');
  const loginForm = document.getElementById('loginForm');
  const regMsg = document.getElementById('regMsg');
  const loginMsg = document.getElementById('loginMsg');

  regForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    regMsg.textContent = 'Registering...';
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ name, email, password })
      });
      const data = await res.json();
      regMsg.textContent = data.message || JSON.stringify(data);
      if (data.ok) regForm.reset();
    } catch (err) {
      regMsg.textContent = 'Network error';
      console.error(err);
    }
  });

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    loginMsg.textContent = 'Logging in...';
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      loginMsg.textContent = data.message || JSON.stringify(data);
      if (data.ok) {
        // simple success action for beginners
        alert('Welcome, ' + (data.user?.name || 'User') + '!');
        loginForm.reset();
      }
    } catch (err) {
      loginMsg.textContent = 'Network error';
      console.error(err);
    }
  });
});

// ---- QUICKHIRE MAIN JS ----

// NAV SCROLL EFFECT
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (nav) {
    nav.style.background = window.scrollY > 50
      ? 'rgba(10,22,40,0.98)' : 'rgba(10,22,40,0.85)';
  }
});

// HAMBURGER MENU
const ham = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
if (ham) {
  ham.addEventListener('click', () => {
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '70px';
    navLinks.style.left = '0';
    navLinks.style.right = '0';
    navLinks.style.background = 'rgba(10,22,40,0.98)';
    navLinks.style.padding = '1rem 5%';
    navLinks.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
  });
}

// TOAST NOTIFICATION
function showToast(msg, type = 'success') {
  const t = document.createElement('div');
  t.className = 'toast';
  t.style.borderColor = type === 'success' ? 'var(--sky)' : '#ef4444';
  t.innerHTML = `<span>${type === 'success' ? '✅' : '❌'}</span> ${msg}`;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3500);
}

// COUNTER ANIMATION
function animateCount(el, target, duration = 1500) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { start = target; clearInterval(timer); }
    el.textContent = Math.floor(start).toLocaleString() + (el.dataset.suffix || '');
  }, 16);
}

// INTERSECTION OBSERVER FOR ANIMATIONS
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('fade-in');
      if (e.target.dataset.count) {
        animateCount(e.target, parseInt(e.target.dataset.count));
      }
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.feature-card, .game-card, .service-cat, .profile-card, .testimonial, [data-count]').forEach(el => observer.observe(el));

// ROLE SELECTOR (signup)
document.querySelectorAll('.role-option').forEach(opt => {
  opt.addEventListener('click', () => {
    document.querySelectorAll('.role-option').forEach(o => o.classList.remove('active'));
    opt.classList.add('active');
    const roleInput = document.getElementById('selectedRole');
    if (roleInput) roleInput.value = opt.dataset.role;
  });
});

// LOGIN HANDLER
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    if (!email || !password) { showToast('Please fill all fields', 'error'); return; }
    // Simulate login
    localStorage.setItem('qh_user', JSON.stringify({ email, name: email.split('@')[0], role: 'jobseeker', points: 0 }));
    showToast('Login successful! Redirecting...');
    setTimeout(() => window.location.href = 'dashboard/index.html', 1000);
  });
}

// SIGNUP HANDLER
const signupForm = document.getElementById('signupForm');
if (signupForm) {
  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('fullname').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirm = document.getElementById('confirmPassword').value;
    if (!name || !email || !password) { showToast('Please fill all fields', 'error'); return; }
    if (password !== confirm) { showToast('Passwords do not match', 'error'); return; }
    localStorage.setItem('qh_user', JSON.stringify({ email, name, role: 'jobseeker', points: 0 }));
    showToast('Account created! Welcome to QuickHire! 🎉');
    setTimeout(() => window.location.href = 'dashboard/index.html', 1200);
  });
}

// AUTH GUARD
function checkAuth() {
  const user = JSON.parse(localStorage.getItem('qh_user') || 'null');
  if (!user && window.location.pathname.includes('dashboard')) {
    // Navigate up to pages/ then to login.html
    window.location.href = '../login.html';
  }
  return user;
}

// POPULATE USER INFO
function populateUser() {
  const user = JSON.parse(localStorage.getItem('qh_user') || '{"name":"User","email":"","points":0,"role":"Job Seeker"}');
  document.querySelectorAll('.user-name').forEach(el => el.textContent = user.name);
  document.querySelectorAll('.user-email').forEach(el => el.textContent = user.email);
  document.querySelectorAll('.user-points').forEach(el => el.textContent = user.points || 0);
  document.querySelectorAll('.user-role').forEach(el => el.textContent = user.role || 'Job Seeker');
}
if (document.querySelector('.user-name')) populateUser();

// LOGOUT
function logout() {
  localStorage.removeItem('qh_user');
  window.location.href = '../index.html';
}

// SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// ACTIVE NAV
const currentPage = window.location.pathname.split('/').pop();
document.querySelectorAll('.sidebar-nav a').forEach(a => {
  if (a.getAttribute('href') === currentPage) a.classList.add('active');
});

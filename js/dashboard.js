// DASHBOARD SHARED COMPONENTS
// Injects nav and sidebar into dashboard pages

function injectDashboardLayout() {
  const user = JSON.parse(localStorage.getItem('qh_user') || '{"name":"User","email":"","points":0,"role":"Job Seeker"}');
  
  const nav = `
  <nav>
    <a href="../../index.html" class="brand">Quick<span>Hire</span> ⚡</a>
    <ul class="nav-links" style="display:flex">
      <li><a href="index.html">Dashboard</a></li>
      <li><a href="jobs.html">Jobs</a></li>
      <li><a href="games.html">Games</a></li>
      <li><a href="services.html">Squad</a></li>
      <li>
        <div style="display:flex;align-items:center;gap:0.5rem;cursor:pointer" onclick="logout()">
          <div style="width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,var(--sky),var(--accent));display:flex;align-items:center;justify-content:center;font-size:0.85rem;color:var(--navy);font-weight:700">${user.name.slice(0,2).toUpperCase()}</div>
          <span style="font-size:0.85rem;color:var(--sky-pale)">${user.name.split(' ')[0]}</span>
        </div>
      </li>
    </ul>
  </nav>`;

  const sidebar = `
  <aside class="sidebar">
    <div class="sidebar-user">
      <div class="sidebar-avatar">${user.name.slice(0,2).toUpperCase()}</div>
      <div class="sidebar-name user-name">${user.name}</div>
      <div class="sidebar-role user-role">${user.role || 'Job Seeker'}</div>
      <div class="sidebar-pts">⭐ <span class="user-points">${user.points || 0}</span> pts</div>
    </div>
    <p class="sidebar-section-title">Main</p>
    <ul class="sidebar-nav">
      <li><a href="index.html">🏠 Dashboard</a></li>
      <li><a href="jobs.html">💼 Browse Jobs</a></li>
      <li><a href="applications.html">📋 Applications</a></li>
      <li><a href="profile.html">👤 My Profile</a></li>
    </ul>
    <p class="sidebar-section-title">Skills & Games</p>
    <ul class="sidebar-nav">
      <li><a href="games.html">🎮 Skill Games</a></li>
      <li><a href="leaderboard.html">🏆 Leaderboard</a></li>
      <li><a href="badges.html">🏅 My Badges</a></li>
    </ul>
    <p class="sidebar-section-title">Earn</p>
    <ul class="sidebar-nav">
      <li><a href="services.html">🏠 Squad Services</a></li>
      <li><a href="services.html">👥 My Squad</a></li>
      <li><a href="earnings.html">💰 Earnings</a></li>
    </ul>
    <p class="sidebar-section-title">Account</p>
    <ul class="sidebar-nav">
      <li><a href="messages.html">💬 Messages <span style="background:var(--sky);color:var(--navy);font-size:0.7rem;padding:0.1rem 0.4rem;border-radius:50px;margin-left:0.3rem">3</span></a></li>
      <li><a href="settings.html">⚙️ Settings</a></li>
      <li><a href="#" onclick="logout()">🚪 Logout</a></li>
    </ul>
  </aside>`;

  document.body.insertAdjacentHTML('afterbegin', nav);
  document.querySelector('.dashboard-layout').insertAdjacentHTML('afterbegin', sidebar);
  
  // Set active nav
  const page = window.location.pathname.split('/').pop();
  document.querySelectorAll('.sidebar-nav a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });
}

document.addEventListener('DOMContentLoaded', injectDashboardLayout);

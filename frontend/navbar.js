// navbar.js — inject shared navbar
(function() {
  const nav = document.createElement('nav');
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  
  const pages = [
    { href: 'index.html',     icon: '⬡', label: 'Home' },
    { href: 'dashboard.html', icon: '⊞', label: 'Dashboard' },
    { href: 'upload.html',    icon: '⬆', label: 'Upload' },
    { href: 'verify.html',    icon: '✦', label: 'Verify' },
    { href: 'solutions.html', icon: '◈', label: 'Solutions' },
    { href: 'about.html',     icon: '◉', label: 'About' },
  ];

  nav.innerHTML = `
    <a href="index.html" class="nav-logo">
      <div class="nav-logo-icon">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
        </svg>
      </div>
      <span class="nav-logo-text">Proof<span>Chain</span></span>
    </a>

    <ul class="nav-links">
      ${pages.map(p => `
        <li><a href="${p.href}" class="${currentPage === p.href ? 'active' : ''}">
          ${p.label}
        </a></li>
      `).join('')}
    </ul>

    <div class="nav-cta">
      <a href="login.html" class="btn btn-ghost">Login</a>
      <a href="admin.html" class="btn btn-primary">Admin ↗</a>
    </div>

    <button class="nav-hamburger" aria-label="Menu">
      <span></span><span></span><span></span>
    </button>
  `;

  document.body.insertBefore(nav, document.body.firstChild);

  // hamburger
  const hamburger = nav.querySelector('.nav-hamburger');
  hamburger.addEventListener('click', () => {
    nav.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    if (nav.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans.forEach(s => s.style = '');
    }
  });
})();

const logoutBtn = document.createElement("button");
logoutBtn.innerText = "Logout";
logoutBtn.className = "btn btn-ghost";

logoutBtn.onclick = () => {
  localStorage.removeItem("auth");
  window.location.href = "login.html";
};

document.querySelector(".nav-cta").appendChild(logoutBtn);
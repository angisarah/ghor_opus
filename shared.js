// shared.js — International Medical Corps Clone
// Shared across all pages

// Mobile nav toggle
function toggleNav() {
  document.getElementById('mobileNav').classList.toggle('open');
}

// Cookie banner dismiss
document.addEventListener('DOMContentLoaded', function () {
  const btn = document.querySelector('.cookie-btn');
  if (btn) btn.addEventListener('click', function () {
    document.getElementById('cookieBanner').style.display = 'none';
  });

  // Highlight active nav link based on current page filename
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav.main-nav .nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href === page) link.classList.add('active');
  });

  // Scroll-triggered fade-in
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
});

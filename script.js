// ==========================================
// NEXUSGAMING — JAVASCRIPT
// ==========================================

// NAVBAR TOGGLE (mobile)
function toggleNav() {
  const nav = document.getElementById('navLinks');
  const ham = document.getElementById('hamburger');
  nav.classList.toggle('open');
  ham.classList.toggle('open');
}

// NAVBAR scroll effect
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(6,8,18,0.98)';
  } else {
    navbar.style.background = 'rgba(6,8,18,0.85)';
  }
});

// LEADERBOARD FILTER
function filterLB(btn, game) {
  // Update active tab
  document.querySelectorAll('.lb-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');

  // Filter rows
  const rows = document.querySelectorAll('.lb-row[data-game]');
  rows.forEach(row => {
    if (game === 'all' || row.dataset.game === game) {
      row.style.display = '';
    } else {
      row.style.display = 'none';
    }
  });

  // Re-number visible ranks
  let rank = 1;
  rows.forEach(row => {
    if (row.style.display !== 'none') {
      const rankSpan = row.querySelector('.rank');
      if (rankSpan) {
        if (rank === 1) {
          row.className = 'lb-row gold';
          rankSpan.innerHTML = '<i class="fas fa-crown"></i> 1';
        } else if (rank === 2) {
          row.className = 'lb-row silver';
          rankSpan.innerHTML = '2';
        } else if (rank === 3) {
          row.className = 'lb-row bronze';
          rankSpan.innerHTML = '3';
        } else {
          row.className = 'lb-row';
          rankSpan.innerHTML = rank;
        }
      }
      rank++;
    }
  });
}

// FAQ TOGGLE
function toggleFAQ(btn) {
  const answer = btn.nextElementSibling;
  const isOpen = btn.classList.contains('open');

  // Close all
  document.querySelectorAll('.faq-q').forEach(q => {
    q.classList.remove('open');
    q.nextElementSibling.style.display = 'none';
  });

  // Open clicked if was closed
  if (!isOpen) {
    btn.classList.add('open');
    answer.style.display = 'block';
  }
}

// CONTACT FORM HANDLER
function handleSubmit(e) {
  e.preventDefault();
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');

  // Simple animation
  const btn = form.querySelector('button[type="submit"]');
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  btn.disabled = true;

  setTimeout(() => {
    form.style.display = 'none';
    success.style.display = 'block';
  }, 1500);
}

// SCROLL REVEAL ANIMATION
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Apply to cards and sections
document.addEventListener('DOMContentLoaded', () => {
  const animateElements = document.querySelectorAll(
    '.game-card, .feature-card, .t-card, .step-card, .winner-card, .team-card, .cs-card, .info-card, .game-detail-card'
  );

  animateElements.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.5s ease ${i * 0.05}s, transform 0.5s ease ${i * 0.05}s`;
    observer.observe(el);
  });

  // Animate stats counter on home page
  animateCounters();
});

// COUNTER ANIMATION
function animateCounters() {
  const counters = document.querySelectorAll('.stat-num, .cs-num');
  counters.forEach(counter => {
    const text = counter.textContent;
    const num = parseInt(text.replace(/[^0-9]/g, ''));
    if (!num) return;

    const suffix = text.replace(/[0-9]/g, '');
    let current = 0;
    const step = num / 60;
    const timer = setInterval(() => {
      current += step;
      if (current >= num) {
        counter.textContent = text;
        clearInterval(timer);
      } else {
        counter.textContent = Math.floor(current).toLocaleString() + suffix;
      }
    }, 20);
  });
}

// HAMBURGER ANIMATION
document.addEventListener('DOMContentLoaded', () => {
  const ham = document.getElementById('hamburger');
  if (ham) {
    ham.addEventListener('click', () => {
      const spans = ham.querySelectorAll('span');
      if (ham.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      }
    });
  }
});

// CURSOR GLOW EFFECT (desktop only)
if (window.innerWidth > 768) {
  document.addEventListener('mousemove', (e) => {
    const glow = document.getElementById('cursor-glow');
    if (glow) {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    }
  });
}

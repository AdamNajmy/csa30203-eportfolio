// ==========================================================================
// Adam Najmy Bin Mohd Azhan (083418) — CSA30203 Individual E-Portfolio JS
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  // 1. Reading progress bar & active navbar scrollspy
  const progressBar = document.getElementById('progressBar');
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  const onScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) {
      progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    }

    let currentId = '';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 120;
      if (scrollTop >= top) {
        currentId = sec.getAttribute('id');
      }
    });

    navAnchors.forEach((a) => {
      const href = a.getAttribute('href');
      if (href === `#${currentId}`) {
        a.classList.add('active');
      } else {
        a.classList.remove('active');
      }
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 2. Mobile Navbar Toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    navAnchors.forEach((a) => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });
  }

  // 3. Career Exploration Pathway Filter (Section b)
  const filterBtns = document.querySelectorAll('.filter-btn');
  const careerCards = document.querySelectorAll('.career-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      careerCards.forEach((card) => {
        if (target === 'all' || card.getAttribute('data-career') === target) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 4. Print / Export PDF Button (ensures all 3 career cards are visible first)
  const printBtn = document.getElementById('printPortfolioBtn');
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      careerCards.forEach((card) => {
        card.style.display = 'block';
      });
      filterBtns.forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-filter') === 'all');
      });
      window.print();
    });
  }
});

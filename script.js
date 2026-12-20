// ==========================================================================
// Adam Najmy Bin Mohd Azhan (083418) — CSA30203 Individual E-Portfolio
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  // 1. Top reading hairline & active section scrollspy
  const readingRule = document.getElementById('readingRule');
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.masthead-nav a');

  const onScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (readingRule) {
      readingRule.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    }

    let currentId = '';
    sections.forEach((sec) => {
      if (scrollTop >= sec.offsetTop - 110) {
        currentId = sec.getAttribute('id');
      }
    });

    navAnchors.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === `#${currentId}`);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 2. Mobile navigation menu
  const navToggle = document.getElementById('navToggle');
  const navList = document.getElementById('navList');
  if (navToggle && navList) {
    navToggle.addEventListener('click', () => {
      navList.classList.toggle('open');
    });
    navAnchors.forEach((a) => {
      a.addEventListener('click', () => navList.classList.remove('open'));
    });
  }

  // 3. Career Exploration pathway tabs (Section b)
  const filterTabs = document.querySelectorAll('.filter-tab');
  const dossiers = document.querySelectorAll('.career-dossier');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.getAttribute('data-filter');
      filterTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      dossiers.forEach((card) => {
        if (filter === 'all' || card.getAttribute('data-career') === filter) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 4. Print / Export PDF (expands all 3 career cards first)
  const printBtn = document.getElementById('printPortfolioBtn');
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      dossiers.forEach((card) => {
        card.style.display = 'block';
      });
      filterTabs.forEach((t) => {
        t.classList.toggle('active', t.getAttribute('data-filter') === 'all');
      });
      window.print();
    });
  }

  // 5. Minimal Lightbox for Certificates & Project Figures
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxClose = document.getElementById('lightboxClose');
  const plates = document.querySelectorAll('.plate-media[data-full]');

  const closeLightbox = () => {
    if (lightbox) lightbox.classList.remove('open');
  };

  plates.forEach((el) => {
    el.addEventListener('click', () => {
      if (!lightbox || !lightboxImg || !lightboxTitle) return;
      lightboxImg.src = el.getAttribute('data-full');
      lightboxImg.alt = el.getAttribute('data-title') || 'Evidence preview';
      lightboxTitle.textContent = el.getAttribute('data-title') || 'Evidence Preview';
      lightbox.classList.add('open');
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
});

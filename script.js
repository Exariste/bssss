/* বংশীতলা শহীদ স্মৃতি মাধ্যমিক বিদ্যালয় — Site Script */
document.addEventListener('DOMContentLoaded', () => {

  /* ---- Page loader ---- */
  const loader = document.getElementById('pageLoader');
  window.addEventListener('load', () => {
    setTimeout(() => loader && loader.classList.add('hide'), 350);
  });

  /* ---- Footer year ---- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Mobile nav drawer ---- */
  const hamburger = document.getElementById('hamburgerBtn');
  const mobileNav = document.getElementById('mobileNav');
  const navBackdrop = document.getElementById('navBackdrop');
  const closeMobileNav = document.getElementById('closeMobileNav');

  function openNav(){
    mobileNav.classList.add('open');
    navBackdrop.classList.add('open');
    hamburger.setAttribute('aria-expanded','true');
  }
  function closeNav(){
    mobileNav.classList.remove('open');
    navBackdrop.classList.remove('open');
    hamburger.setAttribute('aria-expanded','false');
  }
  hamburger && hamburger.addEventListener('click', openNav);
  closeMobileNav && closeMobileNav.addEventListener('click', closeNav);
  navBackdrop && navBackdrop.addEventListener('click', closeNav);
  document.addEventListener('keydown', e => { if(e.key === 'Escape') closeNav(); });

  /* ---- Search overlay ---- */
  const searchTrigger = document.getElementById('searchTrigger');
  const searchOverlay = document.getElementById('searchOverlay');
  const searchInput = document.getElementById('searchInput');
  const searchGo = document.getElementById('searchGo');

  function openSearch(){
    searchOverlay.classList.add('open');
    setTimeout(() => searchInput && searchInput.focus(), 100);
  }
  function closeSearch(){ searchOverlay.classList.remove('open'); }

  searchTrigger && searchTrigger.addEventListener('click', openSearch);
  searchOverlay && searchOverlay.addEventListener('click', (e) => {
    if (e.target === searchOverlay) closeSearch();
  });
  document.addEventListener('keydown', e => { if(e.key === 'Escape') closeSearch(); });

  function runSearch(){
    const q = (searchInput.value || '').trim();
    if(!q) return;
    // Simple client-side search across visible text; real implementation
    // should be replaced with a proper site search / index when the site
    // has real content across all sub-pages.
    const match = Array.from(document.querySelectorAll('h2, h3, .brand-text')).find(el =>
      el.textContent.toLowerCase().includes(q.toLowerCase())
    );
    if (match) {
      closeSearch();
      match.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      alert('কোনো ফলাফল পাওয়া যায়নি। বানান পরীক্ষা করুন অথবা মেনু থেকে খুঁজুন।');
    }
  }
  searchGo && searchGo.addEventListener('click', runSearch);
  searchInput && searchInput.addEventListener('keydown', e => { if(e.key === 'Enter') runSearch(); });

  /* ---- Back to top ---- */
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 480) backToTop.classList.add('show');
    else backToTop.classList.remove('show');
  });
  backToTop && backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---- Reveal-on-scroll ---- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  /* ---- Animated statistics counters ---- */
  const counters = document.querySelectorAll('.stat-item .num');
  const countUp = (el) => {
    const target = parseInt(el.getAttribute('data-count'), 10) || 0;
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1400;
    const start = performance.now();
    function tick(now){
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  };
  if ('IntersectionObserver' in window && counters.length) {
    const statIo = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          countUp(entry.target);
          statIo.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(el => statIo.observe(el));
  } else {
    counters.forEach(countUp);
  }

  /* ---- Gallery lightbox (placeholder tiles) ---- */
  const lightbox = document.getElementById('lightbox');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('[data-lightbox]').forEach(tile => {
    tile.addEventListener('click', () => {
      lightboxTitle.textContent = tile.getAttribute('data-lightbox');
      lightbox.classList.add('open');
    });
  });
  lightboxClose && lightboxClose.addEventListener('click', () => lightbox.classList.remove('open'));
  lightbox && lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('open');
  });

});

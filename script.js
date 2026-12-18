// Agency Configuration
const AGENCY_CONFIG = {
  whatsappNumber: "2349015272873",
  agencyName: "ELARRY DZYNS"
};

// Portfolio Data for Lightbox & Details
const portfolioData = {
  "zuri-teaser": {
    title: "Zuri Naturals: Clear Skin, Naturally",
    category: "Campaigns",
    image: "portfolio/zuri-teaser.jpeg",
    description: "Skincare benefit post for Zuri Naturals: a close-up portrait with a leaf accent, a soft cream background and an elegant serif headline."
  },
  "nigeria-66": {
    title: "Nigeria @ 66: Independence Day",
    category: "Social Media",
    image: "portfolio/nigeria-66.jpeg",
    description: "Independence Day post that uses the number 66 as a window into a city skyline."
  },
  "zuri-countdown": {
    title: "Zuri Naturals: 7-Day Countdown",
    category: "Campaigns",
    image: "portfolio/zuri-countdown.jpeg",
    description: "Countdown post with a portrait cut into the numeral 7, building anticipation ahead of launch day."
  },
  "suzion-birthday": {
    title: "Happy Birthday Suzion",
    category: "Social Media",
    image: "portfolio/suzion-birthday.jpeg",
    description: "Birthday feature with glowing script typography and a layered purple background."
  },
  "zuri-shea-butter": {
    title: "Zuri Naturals: Shea Butter Product Ad",
    category: "Campaigns",
    image: "portfolio/zuri-shea-butter.jpeg",
    description: "Product ad with a floating jar, a warm gold glow, and price and benefits laid out so they're easy to scan."
  },
  "kingdom-training": {
    title: "Kingdom Content Creation Training",
    category: "Events & Flyers",
    image: "portfolio/kingdom-training.jpeg",
    description: "Event flyer with the speaker lineup, price, start date and course outline organized in a clear hierarchy."
  },
  "zuri-brand-identity": {
    title: "Zuri Naturals: Brand Identity",
    category: "Brand Identity",
    image: "portfolio/zuri-brand-identity.jpeg",
    description: "Logo and jar packaging for Zuri Naturals, applied across its whole launch campaign."
  }
};

// Initialize When DOM is Ready
document.addEventListener('DOMContentLoaded', () => {
  initPortfolioFilters();
  initPortfolioLightbox();
  initWhatsAppDynamicLinks();
  initNavShadow();
  initNavToggle();
  initChatBubble();
  initReveal();
  initCountUp();
  initProjectForm();
});

/**
 * PORTFOLIO: Category Filtering
 */
function initPortfolioFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      portfolioCards.forEach(card => {
        const show = filterValue === 'all' || card.getAttribute('data-category') === filterValue;
        card.classList.toggle('is-hidden', !show);
        if (show) {
          card.classList.remove('card-in');
          void card.offsetWidth; // restart the animation
          card.classList.add('card-in');
        }
      });
    });
  });

  portfolioCards.forEach(card => card.addEventListener('animationend', e => {
    if (e.target === card) card.classList.remove('card-in');
  }));
}

/**
 * PORTFOLIO: Lightbox Modal
 */
function initPortfolioLightbox() {
  const modal = document.getElementById('portfolioModal');
  if (!modal) return;

  const modalClose = modal.querySelector('.modal-close-btn');
  const modalTitle = document.getElementById('modalTitle');
  const modalCategory = document.getElementById('modalCategory');
  const modalDesc = document.getElementById('modalDesc');
  const modalMedia = document.getElementById('modalMedia');
  const modalWhatsAppBtn = document.getElementById('modalWhatsAppBtn');

  // Open modal on card click (or Enter / Space when focused)
  document.querySelectorAll('.portfolio-card').forEach(card => {
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.click(); }
    });
    card.addEventListener('click', () => {
      const projectId = card.getAttribute('data-project');
      const data = portfolioData[projectId];
      if (!data) return;

      modalTitle.textContent = data.title;
      modalCategory.textContent = data.category;
      modalDesc.textContent = data.description;

      // Show full uncropped image
      modalMedia.innerHTML = `<img src="${data.image}" alt="${data.title}">`;

      // WhatsApp link customized to this specific project
      const customMsg = encodeURIComponent(`Hello ${AGENCY_CONFIG.agencyName}, I saw your ${data.title} work and I'd like a similar design.`);
      modalWhatsAppBtn.href = `https://wa.me/${AGENCY_CONFIG.whatsappNumber}?text=${customMsg}`;

      // Show modal
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  // Close handlers
  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });
}

/**
 * Pre-filled WhatsApp URLs for Packages
 */
function initWhatsAppDynamicLinks() {
  const packageButtons = document.querySelectorAll('[data-package-name]');
  packageButtons.forEach(btn => {
    const pkgName = btn.getAttribute('data-package-name');
    const msg = encodeURIComponent(`Hello ${AGENCY_CONFIG.agencyName}, I would like to get started with the "${pkgName}" package.`);
    btn.href = `https://wa.me/${AGENCY_CONFIG.whatsappNumber}?text=${msg}`;
  });
}


/** Nav gets a soft shadow once the page scrolls */
function initNavShadow() {
  const h = document.querySelector('.site-header');
  if (!h) return;
  const f = () => h.classList.toggle('is-scrolled', window.scrollY > 10);
  f();
  window.addEventListener('scroll', f, { passive: true });
}

/** Phone menu: hamburger opens and closes the nav links */
function initNavToggle() {
  const header = document.querySelector('.site-header');
  const btn = document.getElementById('navToggle');
  if (!header || !btn) return;
  const setOpen = open => {
    header.classList.toggle('nav-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  btn.addEventListener('click', () => setOpen(!header.classList.contains('nav-open')));
  header.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('click', e => { if (!header.contains(e.target)) setOpen(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
  matchMedia('(min-width: 840px)').addEventListener('change', e => { if (e.matches) setOpen(false); });
}

/** The floating chat bubble hides while the order form is on screen, so it never covers the form */
function initChatBubble() {
  const bubble = document.querySelector('.floating-whatsapp');
  const form = document.getElementById('start');
  if (!bubble || !form || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(es => es.forEach(e => bubble.classList.toggle('is-away', e.isIntersecting)), { threshold: 0.05 }).observe(form);
}

/** Things fade up one after another as they scroll into view */
function initReveal() {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const t = e.target;
    t.classList.add('in');
    io.unobserve(t);
    // clean up after the animation so hover effects work normally
    setTimeout(() => { t.classList.remove('reveal', 'in'); t.style.removeProperty('--rd'); }, 1700);
  }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

  // [selector, items per row, delay between items in seconds]
  [
    ['.section-head', 1, 0],
    ['.portfolio-card', 3, 0.09],
    ['.pricing-card', 3, 0.12],
    ['.process-step', 3, 0.12],
    ['.faq-list details', 4, 0.06],
    ['#projectForm', 1, 0],
    ['.cta-banner', 1, 0]
  ].forEach(([sel, cols, step]) => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.classList.add('reveal');
      el.style.setProperty('--rd', ((i % cols) * step).toFixed(2) + 's');
      io.observe(el);
    });
  });
}

/** Hero stats count up when they appear */
function initCountUp() {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    const m = e.target.textContent.trim().match(/^(\d+)(.*)$/);
    if (!m) return;
    const end = +m[1], suf = m[2], t0 = performance.now(), dur = 1200;
    const step = t => {
      const p = Math.min((t - t0) / dur, 1);
      e.target.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }), { threshold: 0.6 });
  document.querySelectorAll('.metric-value').forEach(el => io.observe(el));
}


/** Start-a-project form: builds the WhatsApp message */
function initProjectForm() {
  const form = document.getElementById('projectForm');
  if (!form) return;
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  $('needed').min = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  // "Order <package>" buttons in the pricing section pre-select that package
  document.querySelectorAll('[data-pick]').forEach(btn => btn.addEventListener('click', () => {
    const radio = [...form.querySelectorAll('input[name="package"]')].find(r => r.value === btn.dataset.pick);
    if (radio) radio.checked = true;
  }));

  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form);
    const needed = d.get('needed')
      ? new Date(d.get('needed') + 'T00:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
      : 'Flexible';
    const rows = [
      ['Name', d.get('name').trim()],
      ['Brand', d.get('brand').trim()],
      ['Industry', d.get('industry').trim()],
      ...(d.get('social').trim() ? [['Instagram', d.get('social').trim()]] : []),
      ['Has a logo', d.get('logo')],
      ['Package', d.get('package')],
      ['Needed by', needed],
      ['Project details', d.get('details').trim()]
    ];
    $('summary').innerHTML = rows.map(r => `<div><span>${r[0]}</span><strong>${esc(r[1])}</strong></div>`).join('');
    const msg = `Hello ${AGENCY_CONFIG.agencyName}, I’d like to start a project:\n\n` + rows.map(r => `${r[0]}: ${r[1]}`).join('\n');
    $('waBtn').href = `https://wa.me/${AGENCY_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    $('formView').hidden = true;
    $('thanksView').hidden = false;
    $('start').scrollIntoView();
  });

  $('editLink').addEventListener('click', e => {
    e.preventDefault();
    $('thanksView').hidden = true;
    $('formView').hidden = false;
    $('start').scrollIntoView();
  });
}

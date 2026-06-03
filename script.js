/* ============ Vasudha Textiles — Site JS ============ */

/* Mobile menu */
const hamburger = document.querySelector('.hamburger');
const menu = document.querySelector('.menu');
if (hamburger && menu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    menu.classList.toggle('open');
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    menu.classList.remove('open');
  }));
}

/* Header shadow on scroll */
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
  if (!header) return;
  header.classList.toggle('scrolled', window.scrollY > 10);
});

/* Counter animation */
const counters = document.querySelectorAll('.counter-item .num');
const animateCounter = (el) => {
  const target = +el.dataset.target;
  const suffix = el.dataset.suffix || '';
  const duration = 1800;
  const start = performance.now();
  const step = (now) => {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.floor(eased * target).toLocaleString() + suffix;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};
if (counters.length) {
  const cObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { animateCounter(e.target); cObs.unobserve(e.target); }
    });
  }, { threshold: 0.4 });
  counters.forEach(c => cObs.observe(c));
}

/* Scroll reveal */
const revealEls = document.querySelectorAll('.reveal');
if (revealEls.length) {
  const rObs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); rObs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  revealEls.forEach(el => rObs.observe(el));
}

/* Product filter */
const filterBtns = document.querySelectorAll('[data-filter-group="products"] .filter-btn');
const productCards = document.querySelectorAll('.product-card');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    productCards.forEach(card => {
      const cat = card.dataset.category;
      const show = f === 'all' || cat === f;
      card.style.display = show ? '' : 'none';
    });
  });
});

/* Gallery filter + lightbox */
const galleryFilters = document.querySelectorAll('[data-filter-group="gallery"] .filter-btn');
const galleryItems = document.querySelectorAll('.g-item');
galleryFilters.forEach(btn => {
  btn.addEventListener('click', () => {
    galleryFilters.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    galleryItems.forEach(item => {
      const cat = item.dataset.category;
      item.style.display = f === 'all' || cat === f ? '' : 'none';
    });
  });
});

const lightbox = document.querySelector('.lightbox');
if (lightbox) {
  const lbImg = lightbox.querySelector('img');
  const closeBtn = lightbox.querySelector('.close');
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const src = item.querySelector('img').src.replace('w=600', 'w=1600');
      lbImg.src = src;
      lightbox.classList.add('active');
    });
  });
  closeBtn.addEventListener('click', () => lightbox.classList.remove('active'));
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.classList.remove('active'); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') lightbox.classList.remove('active'); });
}

/* Contact form */
const form = document.querySelector('#contactForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const status = form.querySelector('.form-status');
    status.classList.add('success');
    status.textContent = '✓ Thank you! Our team will reach out within 24 hours.';
    form.reset();
    setTimeout(() => status.classList.remove('success'), 6000);
  });
}

/* English ↔ Marathi translator */
const translations = {
  mr: {
    "nav.home":"मुख्यपृष्ठ","nav.about":"आमच्याबद्दल","nav.products":"उत्पादने",
    "nav.sustain":"शाश्वतता","nav.gallery":"गॅलरी","nav.contact":"संपर्क",
    "hero.title":"गुणवत्ता, नाविन्य आणि शाश्वत वस्त्र उद्योग",
    "hero.sub":"६० हून अधिक देशांना यार्न, फॅब्रिक आणि गारमेंट्सचा भरवशाचा पुरवठा. प्रीमियम भारतीय कापड निर्माण.",
    "hero.cta1":"उत्पादने पहा","hero.cta2":"संपर्क साधा",
    "counter.exp":"वर्षांचा अनुभव","counter.countries":"देश सेवा","counter.cap":"दैनिक उत्पादन (मीटर)","counter.clients":"समाधानी ग्राहक",
    "section.cats":"आमच्या उत्पादन श्रेणी","section.cats.sub":"फायबरपासून तयार कपड्यापर्यंत — एकाच छताखाली.",
    "section.sust":"पृथ्वीसाठी विणकाम","section.sust.sub":"सेंद्रिय कापूस, सौर ऊर्जा आणि शून्य द्रव विसर्जन — आमचा वसा.",
    "section.certs":"प्रमाणपत्रे आणि भागीदारी",
    "cta.partner":"मोठ्या ऑर्डरसाठी आमच्यासोबत भागीदारी करा",
    "cta.partner.sub":"३० दिवसांत नमुने, OEM/ODM, खाजगी लेबल — आम्ही पूर्ण मदत करतो.",
    "page.about":"आमच्याबद्दल","page.products":"आमची उत्पादने","page.sustain":"शाश्वतता आणि ESG",
    "page.gallery":"गॅलरी","page.contact":"संपर्क",
    "about.intro.title":"१९८२ पासून भारतीय वस्त्र वारसा",
    "about.intro.p":"वसुधा टेक्सटाइल्स हे एक एकीकृत वस्त्र उत्पादक आहे जे यार्न, विणलेले कापड, होम टेक्सटाइल आणि तयार कपडे बनवते. आमचे कारखाने महाराष्ट्र, गुजरात आणि तामिळनाडूत आहेत.",
    "footer.tag":"प्रीमियम भारतीय वस्त्र निर्माण.",
  }
};
let currentLang = localStorage.getItem('lang') || 'en';
const applyLang = (lang) => {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (lang === 'mr' && translations.mr[key]) {
      if (!el.dataset.en) el.dataset.en = el.textContent;
      el.textContent = translations.mr[key];
    } else if (el.dataset.en) {
      el.textContent = el.dataset.en;
    }
  });
  const btn = document.querySelector('.lang-toggle');
  if (btn) btn.textContent = lang === 'mr' ? 'EN' : 'मराठी';
  document.documentElement.lang = lang;
  localStorage.setItem('lang', lang);
  currentLang = lang;
};
const langBtn = document.querySelector('.lang-toggle');
if (langBtn) {
  langBtn.addEventListener('click', () => applyLang(currentLang === 'en' ? 'mr' : 'en'));
  applyLang(currentLang);
}

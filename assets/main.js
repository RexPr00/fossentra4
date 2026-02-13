const $ = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => [...p.querySelectorAll(s)];

const langWrap = $('.lang-switcher');
const langTrigger = $('.lang-trigger');
const langMenu = $('.lang-menu');
if (langWrap && langTrigger && langMenu) {
  langTrigger.addEventListener('click', (e) => {
    e.stopPropagation();
    langMenu.classList.toggle('open');
  });
  document.addEventListener('click', (e) => {
    if (!langWrap.contains(e.target)) langMenu.classList.remove('open');
  });
}

const burger = $('.burger');
const drawer = $('.drawer');
const backdrop = $('.drawer-backdrop');
const closeDrawer = () => { drawer?.classList.remove('open'); backdrop?.classList.remove('open'); };
if (burger) {
  burger.addEventListener('click', () => { drawer.classList.add('open'); backdrop.classList.add('open'); });
  backdrop.addEventListener('click', closeDrawer);
  $$('.drawer a').forEach(a => a.addEventListener('click', closeDrawer));
}

const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
}, { threshold: .15 });
$$('.reveal').forEach(el => revealObs.observe(el));

const counters = $$('.count');
if (counters.length) {
  const countObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.target || 0);
      const suffix = el.dataset.suffix || '';
      let cur = 0;
      const step = Math.max(1, Math.ceil(target / 60));
      const tick = () => {
        cur += step;
        if (cur >= target) cur = target;
        el.textContent = cur.toLocaleString() + suffix;
        if (cur < target) requestAnimationFrame(tick);
      };
      tick();
      countObs.unobserve(el);
    });
  }, { threshold: .5 });
  counters.forEach(c => countObs.observe(c));
}

const bars = $$('.bar-fill');
if (bars.length) {
  const barObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.width || '0%';
        barObs.unobserve(entry.target);
      }
    });
  }, { threshold: .45 });
  bars.forEach(b => barObs.observe(b));
}

$$('.tabs').forEach(tabs => {
  const btns = $$('.tab-btn', tabs);
  const panels = $$('.tab-panel', tabs.parentElement);
  btns.forEach(btn => btn.addEventListener('click', () => {
    btns.forEach(b => b.classList.remove('active'));
    panels.forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    $(`#${btn.dataset.tab}`, tabs.parentElement)?.classList.add('active');
  }));
});

const modal = $('#privacyModal');
const openModal = $('#openPrivacy');
const closeBtn = $('.modal-close');
const closeX = $('.modal-close-x');
const closeModal = () => modal?.classList.remove('open');
openModal?.addEventListener('click', (e) => { e.preventDefault(); modal.classList.add('open'); });
closeBtn?.addEventListener('click', closeModal);
closeX?.addEventListener('click', closeModal);
modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

$$('form.needs-validation').forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = $('.form-msg', form);
    const required = $$('input[required]', form);
    const valid = required.every(i => i.value.trim().length > 1 && (!i.type.includes('email') || /\S+@\S+\.\S+/.test(i.value.trim())));
    if (!valid) {
      msg.textContent = form.dataset.error || 'Please complete all required fields.';
      msg.style.color = '#c62828';
      return;
    }
    msg.textContent = form.dataset.success || 'Thank you. Our team will contact you shortly.';
    msg.style.color = '#1f8f4a';
    form.reset();
  });
});

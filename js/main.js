/* ── MATRIX RAIN ── */
(function() {
  const canvas = document.getElementById('matrix-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, cols, drops;

  const chars = 'ダニエルレパティ01アイオウエ10DANIELLEPATI0110FULLSTACK'.split('');

  function init() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    cols = Math.floor(W / 20);
    drops = Array(cols).fill(1);
  }

  function draw() {
    ctx.fillStyle = 'rgba(14,10,7,0.05)';
    ctx.fillRect(0, 0, W, H);

    drops.forEach((y, i) => {
      const char = chars[Math.floor(Math.random() * chars.length)];
      const bright = Math.random() > 0.92;
      ctx.fillStyle = bright ? '#e8a020' : '#7a4e10';
      ctx.font = `${bright ? '14px' : '13px'} JetBrains Mono, monospace`;
      ctx.fillText(char, i * 20, y * 20);
      if (y * 20 > H && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    });
  }

  init();
  window.addEventListener('resize', init);
  setInterval(draw, 55);
})();

/* ── CURSOR ── */
const dot = document.querySelector('.cur-dot');
const ring = document.querySelector('.cur-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  dot.style.left = mx + 'px'; dot.style.top = my + 'px';
});
(function loop() {
  rx += (mx - rx) * 0.13; ry += (my - ry) * 0.13;
  ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
  requestAnimationFrame(loop);
})();

document.querySelectorAll('a,button,.p-card,.startup-card,.sk-col').forEach(el => {
  el.addEventListener('mouseenter', () => ring.classList.add('on'));
  el.addEventListener('mouseleave', () => ring.classList.remove('on'));
});

/* ── NAV ── */
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => nav.classList.toggle('stuck', scrollY > 60));

/* ── HAMBURGER ── */
const ham = document.querySelector('.hamburger');
const mob = document.querySelector('.mob-menu');
ham?.addEventListener('click', () => {
  ham.classList.toggle('open');
  mob.classList.toggle('open');
  document.body.style.overflow = mob.classList.contains('open') ? 'hidden' : '';
});
document.querySelectorAll('.mob-menu a').forEach(a => {
  a.addEventListener('click', () => {
    ham.classList.remove('open'); mob.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ── REVEAL ── */
const obs = new IntersectionObserver(es => {
  es.forEach(e => { if (e.isIntersecting) e.target.classList.add('vis'); });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

/* ── COUNTERS ── */
function count(el) {
  const end = parseInt(el.dataset.n), suf = el.dataset.s || '';
  let start = null;
  const step = ts => {
    if (!start) start = ts;
    const p = Math.min((ts - start) / 1600, 1);
    el.textContent = Math.floor(p * end) + suf;
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = end + suf;
  };
  requestAnimationFrame(step);
}
const cObs = new IntersectionObserver(es => {
  es.forEach(e => { if (e.isIntersecting) { count(e.target); cObs.unobserve(e.target); } });
}, { threshold: .5 });
document.querySelectorAll('[data-n]').forEach(el => cObs.observe(el));

/* ── 3D TILT ── */
document.querySelectorAll('.p-card,.startup-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    card.style.transform = `perspective(700px) rotateY(${x*5}deg) rotateX(${-y*5}deg) translateZ(3px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform .5s cubic-bezier(.16,1,.3,1)';
    setTimeout(() => card.style.transition = '', 500);
  });
});

/* ── MAGNETIC BUTTONS ── */
document.querySelectorAll('.btn-gold,.btn-ghost,.nav-hire').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const r = btn.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    btn.style.transform = `translate(${x * .18}px,${y * .18}px)`;
  });
  btn.addEventListener('mouseleave', () => btn.style.transform = '');
});

/* ── SMOOTH SCROLL ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
  });
});

/* ── FORM ── */
document.querySelectorAll('form').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type=submit]');
    const orig = btn.textContent;
    btn.textContent = 'Sending…';
    setTimeout(() => {
      btn.textContent = 'Sent ✓';
      btn.style.background = '#4caf50';
      form.reset();
      setTimeout(() => { btn.textContent = orig; btn.style.background = ''; }, 3000);
    }, 1100);
  });
});

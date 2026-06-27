/* МАРШАЛ v5 — Animations */

// ── SMOOTH CURSOR ──
const cur = document.querySelector('.cur');
const ball = cur?.querySelector('.cur-ball');
let mx = window.innerWidth/2, my = window.innerHeight/2;
let cx = mx, cy = my;

document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

if (ball) {
  const loop = () => {
    cx += (mx - cx) * 0.14;
    cy += (my - cy) * 0.14;
    cur.style.left = cx + 'px';
    cur.style.top  = cy + 'px';
    requestAnimationFrame(loop);
  };
  loop();
  document.querySelectorAll('a,button,.dir-entry,.pfol-item,.clip-card,.client-cell,.rev-mini').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cur-link'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cur-link'));
  });
  document.querySelectorAll('.cta-submit,.btn-dark,.btn-light,.nav-cta').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cur-grow'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cur-grow'));
  });
  document.querySelectorAll('p,li,.chapter-body,.rev-quote,.rev-mini-quote').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cur-text'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cur-text'));
  });
}

// ── MAGNETIC BUTTONS ──
document.querySelectorAll('.btn-dark,.btn-ghost,.nav-cta,.cta-submit').forEach(el => {
  el.addEventListener('mousemove', e => {
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left - r.width/2;
    const y = e.clientY - r.top - r.height/2;
    el.style.transform = `translate(${x * 0.22}px, ${y * 0.22}px)`;
  });
  el.addEventListener('mouseleave', () => { el.style.transform = ''; });
});

// ── NAV SCROLL ──
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  nav?.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// ── BURGER ──
const burger = document.querySelector('.burger');
const mob = document.querySelector('.mob');
burger?.addEventListener('click', () => {
  burger.classList.toggle('open');
  mob?.classList.toggle('open');
  document.body.style.overflow = mob?.classList.contains('open') ? 'hidden' : '';
});
mob?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    burger?.classList.remove('open');
    mob.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ── SPLIT TEXT HERO CHARS ──
function splitAndReveal(selector) {
  const els = document.querySelectorAll(selector);
  els.forEach(el => {
    const lines = el.querySelectorAll('.split-line');
    lines.forEach((line, li) => {
      const text = line.textContent;
      line.innerHTML = '';
      [...text].forEach((ch, ci) => {
        const span = document.createElement('span');
        span.className = 'split-char';
        span.textContent = ch === ' ' ? ' ' : ch;
        span.style.transitionDelay = `${(li * 6 + ci) * 28}ms`;
        span.style.transition = 'transform 1s cubic-bezier(0.16,1,0.3,1)';
        line.appendChild(span);
      });
    });
    // Trigger after paint
    requestAnimationFrame(() => requestAnimationFrame(() => {
      el.querySelectorAll('.split-char').forEach(s => s.style.transform = 'translateY(0)');
    }));
  });
}
splitAndReveal('.hero-title-left, .hero-title-right');

// ── SCROLL REVEAL ──
const ro = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('on'); ro.unobserve(e.target); }
  });
}, { threshold: 0.07, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('[data-r]').forEach(el => ro.observe(el));

// ── COUNTERS ──
document.querySelectorAll('[data-count]').forEach(el => {
  const obs = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    obs.disconnect();
    const target = +el.dataset.count;
    const suffix = el.dataset.suffix || '';
    const dur = 2400;
    const start = performance.now();
    const tick = now => {
      const t = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - t, 4);
      el.textContent = Math.floor(ease * target).toLocaleString('ru') + suffix;
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, { threshold: 0.5 });
  obs.observe(el);
});

// ── MARQUEE CLONE ──
document.querySelectorAll('.marquee-inner').forEach(mi => {
  mi.parentNode.appendChild(mi.cloneNode(true));
});

// ── HORIZONTAL SCROLL PORTFOLIO ──
document.querySelectorAll('.pfol-track').forEach(track => {
  let down = false, sx, sl;
  track.addEventListener('mousedown', e => { down = true; sx = e.pageX; sl = track.scrollLeft; track.style.userSelect = 'none'; });
  window.addEventListener('mouseup', () => { down = false; track.style.userSelect = ''; });
  track.addEventListener('mousemove', e => {
    if (!down) return;
    track.scrollLeft = sl - (e.pageX - sx) * 1.6;
  });
});

// ── PARALLAX on scroll ──
const parallaxEls = document.querySelectorAll('[data-parallax]');
if (parallaxEls.length) {
  window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    parallaxEls.forEach(el => {
      const speed = parseFloat(el.dataset.parallax) || 0.15;
      const rect = el.getBoundingClientRect();
      const offset = (rect.top + sy - window.innerHeight * 0.5) * speed;
      el.style.transform = `translateY(${offset}px)`;
    });
  }, { passive: true });
}

// ── STICKY ABOUT — highlight chapter in view ──
const chapters = document.querySelectorAll('.about-chapter');
if (chapters.length) {
  const co = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const idx = [...chapters].indexOf(e.target);
        const img = document.querySelector('.about-pin-img');
        if (img) img.style.backgroundPosition = `center ${idx * 30}%`;
      }
    });
  }, { threshold: 0.5 });
  chapters.forEach(c => co.observe(c));
}

// ── FAQ ──
document.querySelectorAll('.faq-q').forEach(q => {
  q.addEventListener('click', () => {
    const item = q.parentElement;
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

// ── PORTFOLIO FILTER ──
document.querySelectorAll('[data-filter]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.filter;
    document.querySelectorAll('[data-cat]').forEach(item => {
      const show = cat === 'all' || item.dataset.cat === cat;
      item.style.opacity = show ? '1' : '0.15';
      item.style.pointerEvents = show ? '' : 'none';
    });
  });
});

// ── CALCULATOR ──
let calcStep = 0;
const calcSteps = document.querySelectorAll('.calc-step');
const calcDots  = document.querySelectorAll('.calc-dot');
const selections = {};

function renderCalc() {
  calcSteps.forEach((s,i) => s.classList.toggle('active', i === calcStep));
  calcDots.forEach((d,i) => {
    d.classList.toggle('active', i === calcStep);
    d.classList.toggle('done', i < calcStep);
  });
  if (calcStep === calcSteps.length - 1) {
    const priceMap = { corp:150, city:800, forum:280, wedding:220, priv:90, other:80 };
    const sizeMap  = { xs:0.7, sm:1, md:2.5, lg:6, xl:15 };
    const base = (priceMap[selections.type] || 150) * (sizeMap[selections.size] || 1);
    const el = document.querySelector('.calc-result-val');
    if (el) el.textContent = 'от ' + Math.round(base) + ' 000 ₽';
  }
}

document.querySelectorAll('.calc-opt').forEach(opt => {
  opt.addEventListener('click', () => {
    const grp = opt.closest('.calc-step').dataset.group;
    opt.closest('.calc-opts').querySelectorAll('.calc-opt').forEach(o => o.classList.remove('sel'));
    opt.classList.add('sel'); selections[grp] = opt.dataset.val;
  });
});
document.querySelectorAll('.calc-next-btn').forEach(b => b.addEventListener('click', () => { if (calcStep < calcSteps.length-1){calcStep++;renderCalc();} }));
document.querySelectorAll('.calc-prev-btn').forEach(b => b.addEventListener('click', () => { if (calcStep > 0){calcStep--;renderCalc();} }));

// ── CLIP AUTOPLAY on intersect ──
document.querySelectorAll('.clip-card iframe').forEach(iframe => {
  // Remove autoplay initially, add when visible
  const src = iframe.src;
  iframe.src = src.replace('&autoplay=1','').replace('autoplay=1&','').replace('autoplay=1','');
  const io2 = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) {
      iframe.src = src; // restore original src with autoplay
      io2.disconnect();
    }
  }, { threshold: 0.3 });
  io2.observe(iframe);
});

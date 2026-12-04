(() => {
  document.documentElement.classList.add('js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hero reel
  const track = document.querySelector('.reel-track');
  if (track) {
    // Frames are the five screens twice; show 2..6, then jump back by five without animating (same picture).
    let i = 2;
    setInterval(() => {
      if (document.hidden) return;
      i += 1; track.style.setProperty('--i', i);
      if (i === 7) setTimeout(() => { track.classList.add('instant'); i = 2; track.style.setProperty('--i', i); track.offsetHeight; track.classList.remove('instant'); }, 1000);
    }, reduce ? 6000 : 3200);
  }

  // Point the hero button at this visitor's platform
  const ua = navigator.userAgent, os = /Windows/.test(ua) ? 'windows' : /Mac/.test(ua) && !/iPhone|iPad/.test(ua) ? 'mac' : /Linux/.test(ua) && !/Android/.test(ua) ? 'linux' : '';
  const heroDl = document.getElementById('hero-dl');
  if (os && heroDl) {
    heroDl.textContent = os === 'mac' ? 'Download for macOS' : os === 'windows' ? 'Get it from the Microsoft Store' : 'Download for Linux';
    if (os !== 'mac') { const a = document.querySelector(`.dl[data-os="${os}"]`); a.classList.add('mine'); heroDl.href = a.href; }
    else document.querySelectorAll('.dl[data-os="mac"]').forEach(a => a.classList.add('mine'));
  }

  // Showcase index
  const img = document.querySelector('.stage-img');
  const names = [...document.querySelectorAll('.show-name')];
  const show = (btn) => {
    names.forEach(b => b.setAttribute('aria-selected', b === btn));
    img.classList.add('swap');
    setTimeout(() => { img.src = img.dataset.base + btn.dataset.shot + '.webp'; img.alt = btn.dataset.alt; img.onload = () => img.classList.remove('swap'); }, 200);
  };
  names.forEach((b, k) => {
    b.addEventListener('click', () => show(b));
    b.addEventListener('keydown', e => {
      const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); const nb = names[(k + d + names.length) % names.length]; nb.focus(); show(nb); }
    });
  });

  // Quick open
  const input = document.getElementById('qo-input');
  const items = [...document.querySelectorAll('.qo-item')];
  const status = document.getElementById('qo-status');
  let sel = 0;
  const visible = () => items.filter(li => !li.hidden);
  const mark = () => { const v = visible(); v.forEach((li, k) => li.setAttribute('aria-selected', k === sel)); items.filter(li => li.hidden).forEach(li => li.setAttribute('aria-selected', false)); };
  const filter = () => {
    const q = input.value.trim().toLowerCase();
    items.forEach(li => { li.hidden = q && !li.textContent.toLowerCase().includes(q); });
    sel = 0; mark();
    const c = visible().length;
    status.textContent = c ? c + (c === 1 ? ' resource' : ' resources') + ' on LocalStack, us-east-1' : 'Nothing matches "' + input.value + '"';
  };
  const open = (li) => {
    if (!li) return;
    const name = li.querySelector('.qo-name').lastChild.textContent.trim(), kind = li.querySelector('.qo-kind').textContent.toLowerCase();
    status.textContent = 'Opened ' + kind + ' ' + name + '.';
    const target = li.dataset.shot && names.find(b => b.dataset.shot === li.dataset.shot);
    if (target) { show(target); status.textContent += ' See it under Screens.'; }
  };
  if (input) {
    input.addEventListener('input', filter);
    input.addEventListener('keydown', e => {
      const v = visible();
      if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(sel + 1, v.length - 1); mark(); v[sel]?.scrollIntoView({ block: 'nearest' }); }
      if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(sel - 1, 0); mark(); v[sel]?.scrollIntoView({ block: 'nearest' }); }
      if (e.key === 'Enter') { e.preventDefault(); open(v[sel]); }
    });
    items.forEach(li => li.addEventListener('click', () => { sel = visible().indexOf(li); mark(); open(li); }));
    addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); input.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' }); input.focus({ preventScroll: true }); }
    });
  }

  // Entrances
  const groups = [['.hero', '.reel, .lead, .actions'], ['.showcase', '.show-name, .stage'], ['.jump', 'h2, .jump-text p, .qo'],
    ['.services', 'h2, .svc-intro p, .svc-group'], ['.download', 'h2, .dl, .dl-note'], ['.faq', 'h2, details'], ['.board', '.tile']];
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.querySelectorAll('[data-rise]').forEach(el => el.classList.add('in')); io.unobserve(e.target); } }), { threshold: 0.12 });
  groups.forEach(([sec, sel]) => { const s = document.querySelector(sec); if (!s) return; s.querySelectorAll(sel).forEach((el, k) => { el.dataset.rise = ''; el.style.setProperty('--d', Math.min(k, 8)); }); io.observe(s); });
})();

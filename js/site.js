{
  const root = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)');
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const T = root.lang.startsWith('pt')
    ? {all: 'Todos', copied: 'Copiado', fail: 'Selecione para copiar'}
    : {all: 'All', copied: 'Copied', fail: 'Select to copy'};

  // Filters for the presentations
  const items = $$('.pres li'), chips = $('.chips');
  const tags = [[T.all, /./], ['Hume', /Hume/], ['Smith', /Smith/], ['Foucault', /Foucault/], ['Homo oeconomicus', /Homo O?e?conomicus/i]];
  chips.innerHTML = tags.map(([t], i) => `<button class="chip" type="button" aria-pressed="${!i}">${t}</button>`).join('');
  [...chips.children].forEach((chip, i) => chip.onclick = () => {
    [...chips.children].forEach(c => c.setAttribute('aria-pressed', c === chip));
    items.forEach(li => li.classList.toggle('out', !tags[i][1].test(li.textContent)));
  });

  // Copy the email address
  const copy = $('.copy'), label = copy.textContent;
  copy.onclick = async () => {
    try { await navigator.clipboard.writeText($('.em').textContent); copy.textContent = T.copied; }
    catch { copy.textContent = T.fail; }
    setTimeout(() => copy.textContent = label, 1800);
  };

  // Movement follows the reader, down and back up; it is off when the device asks for less motion
  const secs = $$('.margin-sec'), shy = $$('.note, .pen, .card'), hero = $('.hero'), sheet = $('.sheet');
  let due = false;
  const step = () => {
    due = false;
    const h = innerHeight;
    // Margin lines grow with the reading position
    for (const s of secs) {
      const b = s.getBoundingClientRect();
      s.style.setProperty('--drawn', Math.min(1, Math.max(0, (h * .8 - b.top) / b.height)).toFixed(4));
    }
    // Notes, underlines and cards appear as they rise into view and withdraw as they sink out of it
    let n = 0;
    for (const [el, on] of shy.map(el => [el, el.getBoundingClientRect().top < h * .86])) {
      if (on === el.classList.contains('on')) continue;
      if (el.matches('.card')) el.style.setProperty('--wait', on ? n++ * .1 + 's' : '0s');
      el.classList.toggle('on', on);
    }
    // The dark sheet straightens as it covers the opening
    hero.style.setProperty('--stick', Math.min(0, h - hero.offsetHeight) + 'px');
    const t = Math.min(1, Math.max(0, (sheet.getBoundingClientRect().top - h * .25) / (h * .75)));
    sheet.style.setProperty('--tilt', (t * Math.min(64, innerWidth * .07)).toFixed(1) + 'px');
  };
  const ask = () => { if (!due) { due = true; requestAnimationFrame(step); } };
  for (const ev of ['scroll', 'resize', 'load']) addEventListener(ev, ask, {passive: true});
  const setMotion = () => root.classList.toggle('moving', !still.matches);
  still.addEventListener('change', setMotion);
  addEventListener('beforeprint', () => root.classList.remove('moving'));
  addEventListener('afterprint', setMotion);
  setMotion();
  step();
}

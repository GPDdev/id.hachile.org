(() => {
  const root = document.documentElement;
  const deck = document.querySelector('.deck');
  const cards = [...document.querySelectorAll('.pass')];
  const picks = [...document.querySelectorAll('.choice')];
  const dots = [...document.querySelectorAll('.dots i')];
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const narrow = matchMedia('(max-width: 860px)');
  const notice = document.querySelector('.notice');
  let current = -1, toastTimer, drag;

  function show(index, direction) {
    index = (index + cards.length) % cards.length;
    if (index === current) return;
    const animate = current !== -1 && motion.matches;
    const sign = direction || (index > current ? 1 : -1);
    current = index;
    cards.forEach((item,i) => {
      item.hidden = i !== current;
      if (i === current) picks[i].setAttribute('aria-current', 'true');
      else picks[i].removeAttribute('aria-current');
      dots[i].classList.toggle('active', i === current);
    });
    document.querySelector('.count b').textContent = String(index+1).padStart(2,'0');
    const card = cards[current];
    const scene = card.querySelector('canvas');
    if (!scene.dataset.drawn && scene.getContext('2d')) {
      landscape(scene,current);
      scene.dataset.drawn = '1';
    }
    if (animate) card.animate([
      { transform: 'translate(' + (sign * 20) + 'px,-12px) rotate(' + sign * 4 + 'deg)', opacity:.74 },
      { transform: 'none', opacity:1 }
    ], { duration:300, easing:'cubic-bezier(.16,.8,.18,1)' });
    document.title = card.querySelector('h2').textContent + ' | Hachile ID';
  }

  function select(index, direction) {
    show(index,direction);
    history.replaceState(null, '', '#' + cards[current].id);
  }
  function readHash() {
    const index = cards.findIndex(card => '#' + card.id === location.hash);
    show(Math.max(0,index));
  }
  readHash();
  root.classList.add('ready');
  window.addEventListener('hashchange',readHash);
  picks.forEach((el,i) => {
    el.addEventListener('click',e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      select(i);
      if (narrow.matches && deck.getBoundingClientRect().top < 0) {
        window.scrollTo({top:0,behavior:motion.matches?'smooth':'instant'});
      }
    });
  });
  document.querySelectorAll('[data-step]').forEach(button => {
    const dir = Number(button.dataset.step);
    button.addEventListener('click', () => select(current+dir,dir));
  });
  document.addEventListener('keydown',e => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.target.closest('select,input,textarea')) return;
    const dir = {ArrowLeft:-1,ArrowRight:1}[e.key];
    if (!dir) return;
    e.preventDefault();
    const inList = e.target.closest('.choice');
    select(current+dir,dir);
    if (inList) picks[current].focus({preventScroll:true});
  });
  deck.addEventListener('pointerdown', e => {
    if (e.isPrimary && e.pointerType !== 'mouse' && !e.target.closest('a,button')) {
      drag = {x:e.clientX, y:e.clientY};
    }
  });
  deck.addEventListener('pointercancel',()=>{drag=null;});
  deck.addEventListener('pointerup', e => {
    if (!drag) return;
    const dx=e.clientX-drag.x, dy=e.clientY-drag.y;
    drag=null;
    if (Math.abs(dx)>50 && Math.abs(dx)>Math.abs(dy)*1.6) {
      const dir=dx<0 ? 1 : -1;
      select(current+dir,dir);
    }
  });
  const theme = document.querySelector('.theme');
  theme.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('id-theme',root.dataset.theme); } catch {}
  });
  document.querySelector('select').addEventListener('change', e => {
    location.assign(e.target.value + '#' + cards[current].id);
  });

  async function copy(text, message) {
    try {
      await navigator.clipboard.writeText(text);
      clearTimeout(toastTimer);
      notice.textContent=message;
      notice.classList.add('show');
      toastTimer=setTimeout(()=>notice.classList.remove('show'),1800);
    } catch {
      window.prompt(notice.dataset.fallback,text);
    }
  }
  document.querySelectorAll('[data-copy]').forEach(button => {
    button.addEventListener('click',()=>copy(button.dataset.copy,notice.dataset.qq));
  });
  document.querySelector('.share').addEventListener('click',()=>{
    copy(cards[current].querySelector('.code').href,notice.dataset.link);
  });
})();

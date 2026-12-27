// Featured projects slider: arrows, mouse drag, touch and keyboard.
export function slider() {
  const el = document.querySelector('.projects.slide');
  if (!el) return;
  const bar = el.parentNode.querySelector('.slidebar'),
    btn = [...bar.querySelectorAll('button')],
    th = bar.querySelector('.track i');
  const upd = () => {
    const m = el.scrollWidth - el.clientWidth,
      w = (el.clientWidth / el.scrollWidth) * 100;
    th.style.width = w + '%';
    th.style.marginLeft = (m ? el.scrollLeft / m : 0) * (100 - w) + '%';
    btn[0].disabled = el.scrollLeft < 4;
    btn[1].disabled = el.scrollLeft > m - 4;
  };
  const go = (d) =>
    el.scrollBy({
      left: d * (el.firstElementChild.offsetWidth + 18),
      behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth',
    });
  btn.forEach((b) => (b.onclick = () => go(+b.dataset.dir)));
  el.onkeydown = (e) => {
    const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (d && e.target === el) {
      e.preventDefault();
      go(d);
    }
  };
  el.onscroll = upd;
  new ResizeObserver(upd).observe(el);
  upd();
  let x = null,
    from,
    moved;
  el.ondragstart = (e) => e.preventDefault();
  el.onpointerdown = (e) => {
    if (e.pointerType !== 'mouse' || e.button) return;
    x = e.clientX;
    from = el.scrollLeft;
    moved = false;
    const mv = (e) => {
      if (Math.abs(e.clientX - x) > 5) {
        moved = true;
        el.classList.add('drag');
      }
      if (moved) el.scrollLeft = from - (e.clientX - x);
    };
    const up = () => {
      removeEventListener('pointermove', mv);
      removeEventListener('pointerup', up);
      removeEventListener('pointercancel', up);
      if (!moved) return;
      const w = el.firstElementChild.offsetWidth + 18,
        d = el.scrollLeft - from,
        to = Math.round(from / w) + (Math.abs(d) < 40 ? 0 : Math.sign(d) * Math.max(1, Math.round(Math.abs(d) / w)));
      el.scrollTo({ left: to * w, behavior: 'smooth' });
      setTimeout(() => {
        el.classList.remove('drag');
        moved = false;
      }, 420);
    };
    addEventListener('pointermove', mv);
    addEventListener('pointerup', up);
    addEventListener('pointercancel', up);
  };
  el.addEventListener(
    'click',
    (e) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    true,
  );
}

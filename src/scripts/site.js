import { slider } from './slider.js';

const app = document.getElementById('app');
let shown = location.pathname;
const wide = matchMedia('(min-width:821px)');

// Hover, click or keyboard focus opens an item. On phones it is an accordion: tapping the open one closes it.
function tabs() {
  app.querySelectorAll('.xp').forEach((x) => {
    const all = (q) => [...x.querySelectorAll(q)];
    const buttons = all('button');
    const panels = all('.xpanel');
    const folds = all('.xfold');
    const mark = x.querySelector('.xmark');
    let timer;
    const place = (i) => {
      if (!mark || !buttons[i]) return;
      mark.style.height = buttons[i].offsetHeight + 'px';
      mark.style.transform = `translateY(${buttons[i].offsetTop}px)`;
    };
    const open = (i) => {
      clearTimeout(timer);
      const before = !wide.matches && buttons[i]?.getBoundingClientRect().top;
      folds.forEach((e) => (e.style.transition = typeof before === 'number' ? 'none' : ''));
      [buttons, panels, folds].forEach((list) => list.forEach((e, n) => e.classList.toggle('on', n === i)));
      buttons.forEach((b, n) => b.setAttribute('aria-expanded', n === i));
      // Keep the tapped item where the finger is when a longer one above it closes.
      if (typeof before === 'number') {
        const moved = buttons[i].getBoundingClientRect().top - before;
        if (moved) scrollBy({ top: moved, behavior: 'instant' });
      }
      place(i);
    };
    const current = buttons.findIndex((b) => b.classList.contains('on'));
    if (mark) {
      open(Math.max(0, current));
      // The list changes height when the web font arrives.
      document.fonts?.ready.then(() => place(buttons.findIndex((b) => b.classList.contains('on'))));
    }
    buttons.forEach((b, i) => {
      b.onclick = () => open(!wide.matches && b.classList.contains('on') ? -1 : i);
      b.onmouseenter = wide.matches
        ? () => {
            clearTimeout(timer);
            if (!b.classList.contains('on')) timer = setTimeout(open, 70, i);
          }
        : null;
      b.onmouseleave = () => clearTimeout(timer);
      b.onfocus = wide.matches ? () => open(i) : null;
    });
  });
}

function closeProfiles() {
  const who = document.getElementById('who');
  if (!who) return;
  document.getElementById('wholist').hidden = true;
  who.setAttribute('aria-expanded', false);
}

function navigation() {
  const nav = app.querySelector('nav');
  const menu = document.getElementById('menu');
  const who = document.getElementById('who');
  const list = document.getElementById('wholist');
  const setMenu = (open) => {
    nav.dataset.open = open;
    menu?.setAttribute('aria-expanded', open);
  };
  if (menu) menu.onclick = () => setMenu(nav.dataset.open !== 'true');
  if (who) {
    who.onclick = () => {
      const open = list.hidden;
      list.hidden = !open;
      who.setAttribute('aria-expanded', open);
      setMenu(false);
    };
  }
  const lang = document.getElementById('lang');
  lang.onclick = () => {
    document.cookie = `pf-lang=${lang.hreflang}; path=/; max-age=31536000; samesite=lax`;
  };
  app.querySelectorAll('[data-go]').forEach((a) => {
    a.onclick = (e) => {
      e.preventDefault();
      setMenu(false);
      document.getElementById('s-' + a.dataset.go).scrollIntoView();
    };
  });
  // "About me" is the top of the profile page.
  const about = document.getElementById('s-about');
  const link = app.querySelector('.navlinks a');
  if (about && link) {
    link.onclick = (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      setMenu(false);
      about.scrollIntoView();
    };
  }
}

// Leaves the selector without a page load, so the dots can fly over the page that comes in.
async function open(href, delay) {
  const wait = new Promise((done) => setTimeout(done, delay));
  try {
    const res = await fetch(href);
    if (!res.ok) throw new Error(res.status);
    const page = new DOMParser().parseFromString(await res.text(), 'text/html');
    await wait;
    history.pushState(null, '', res.url);
    shown = location.pathname;
    document.title = page.title;
    app.innerHTML = page.getElementById('app').innerHTML;
    window.arrangeTabs(app);
    scrollTo({ top: 0, behavior: 'instant' });
    start();
    app.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: 'ease-out' });
  } catch {
    location.href = href;
  }
}

function start() {
  navigation();
  tabs();
  slider();
  if (app.querySelector('.stage')) import('./selector.js').then((m) => m.selector(app, open));
}

start();
wide.addEventListener('change', () => {
  window.arrangeTabs(app);
  tabs();
});
addEventListener('popstate', () => {
  if (location.pathname !== shown) location.reload();
});
addEventListener('click', (e) => {
  if (!e.target.closest('.brandrow')) closeProfiles();
});
addEventListener('keydown', (e) => {
  const who = document.getElementById('who');
  if (e.key === 'Escape' && who?.getAttribute('aria-expanded') === 'true') {
    closeProfiles();
    who.focus();
  }
});

/* Shared page behaviour: navigation. */
(() => {
  'use strict';
  const nav = document.getElementById('nav');
  const anchorOffset = 64;
  const chapters = [...nav.querySelectorAll('.nav-links a')].map(link => ({
    link,
    section: document.getElementById(link.hash.slice(1)),
  }));
  let current, scrollFrame;

  function updateNav() {
    scrollFrame = undefined;
    nav.classList.toggle('solid', window.scrollY > 40);
    const remainingScroll = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
    const atBottom = window.scrollY > 0 && remainingScroll <= 1;
    const next = atBottom ? chapters.at(-1)
      : chapters.findLast(({ section }) => section.getBoundingClientRect().top <= anchorOffset + 1);
    if (next !== current) {
      current?.link.removeAttribute('aria-current');
      next?.link.setAttribute('aria-current', 'location');
      current = next;
    }
    if (!current) return;
    const { top, height } = current.section.getBoundingClientRect();
    const position = anchorOffset - top;
    const span = Math.max(1, Math.min(height, position + remainingScroll));
    const progress = atBottom ? 1 : Math.max(0, Math.min(position / span, 1));
    current.link.style.setProperty('--section-progress', progress);
  }

  function scheduleNav() {
    scrollFrame ??= requestAnimationFrame(updateNav);
  }

  updateNav();
  window.addEventListener('scroll', scheduleNav, { passive: true });
  window.addEventListener('resize', scheduleNav);
  if ('ResizeObserver' in window) {
    new ResizeObserver(scheduleNav).observe(document.querySelector('main'));
  }

  // Smooth in-page navigation with sticky-header offset.
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      const y = el.getBoundingClientRect().top + window.scrollY - anchorOffset;
      window.scrollTo({ top: y });
    });
  });
})();

/* Shared controls use elapsed media time in both players. */
window.AuraMedia = {
  playIcon: '<svg width="13" height="14" viewBox="0 0 13 14" aria-hidden="true"><path d="M1.5 1l10 6-10 6z" fill="currentColor"/></svg>',
  pauseIcon: '<svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true"><rect x="1" y="1" width="3.4" height="12" rx="1" fill="currentColor"/><rect x="7.6" y="1" width="3.4" height="12" rx="1" fill="currentColor"/></svg>',
  clock(seconds) {
    const whole = Math.max(0, Math.floor(seconds || 0));
    return Math.floor(whole / 60) + ':' + String(whole % 60).padStart(2, '0');
  },
  follow(video, time, playing) {
    if (video.readyState < 1) return;
    const target = Math.min(time, video.duration);
    if (!video.seeking && Math.abs(video.currentTime - target) > .15) video.currentTime = target;
    if (!playing || target >= video.duration) {
      if (!video.paused) video.pause();
    } else if (video.paused) {
      video.play().catch(() => {});
    }
  }
};

// Use the same scores for the wide table and the stacked panels on narrow screens.
for (const table of document.querySelectorAll('.table-layout > .score-table')) {
  const panels = document.createElement('div');
  panels.className = 'score-panels';
  const headers = [...table.tHead.rows[0].cells].slice(1);
  headers.forEach((header, judge) => {
    const panel = document.createElement('table');
    panel.className = 'score-table score-panel';
    const group = panel.createCaption();
    group.className = header.className;
    group.textContent = header.textContent;
    const first = judge * 5;
    const metrics = panel.createTHead().insertRow();
    const method = table.rows[0].cells[0].cloneNode(true);
    method.removeAttribute('rowspan');
    metrics.append(method, ...[...table.tHead.rows[1].cells]
      .slice(first, first + 5).map(cell => cell.cloneNode(true)));
    const body = panel.createTBody();
    for (const row of table.tBodies[0].rows) {
      const copy = body.insertRow();
      copy.className = row.className;
      copy.append(row.cells[0].cloneNode(true), ...[...row.cells]
        .slice(first + 1, first + 6).map(cell => cell.cloneNode(true)));
    }
    panels.append(panel);
  });
  table.after(panels);
  table.parentElement.classList.add('has-score-panels');
}

(() => {
  const film = document.getElementById('film');
  film.addEventListener('play', () => {
    document.dispatchEvent(new Event('pause-comparison'));
    document.dispatchEvent(new Event('pause-video-baselines'));
  });
  document.addEventListener('pause-demo', () => film.pause());
})();

(() => {
  const tabs = [...document.querySelectorAll('.experiments [role=tab]')];
  function select(active) {
    for (const tab of tabs) {
      const selected = tab === active;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !selected;
    }
    document.dispatchEvent(new Event(active === tabs[0] ? 'pause-video-baselines' : 'pause-comparison'));
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', event => {
      const key = event.key;
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(key)) return;
      event.preventDefault();
      const next = tabs[key === 'Home' ? 0 : key === 'End' ? 1 : 1 - index];
      select(next);
      next.focus();
    });
  });
})();

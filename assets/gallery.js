/* Use the AuraWorld video as the shared clock for each comparison. */
(() => {
  'use strict';
  const gallery = document.getElementById('gallery-cases');
  const hint = document.getElementById('gallery-hint');
  const playback = document.getElementById('gallery-play');
  const { follow } = window.AuraMedia;
  let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cards = [];

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const card = cards.find(card => card.element === entry.target);
      if (card) card.setVisible(entry.isIntersecting && entry.intersectionRatio >= .12);
    }
  }, { threshold: .12 });

  function createCard(entry) {
    const element = document.createElement('figure');
    element.className = 'gallery-card';
    const preview = document.createElement('div');
    preview.className = 'gallery-preview';

    const media = 'media/gallery/' + entry.id + '/';
    const generated = document.createElement('video');
    const proxy = document.createElement('video');
    for (const [video, name] of [[generated, 'ours'], [proxy, 'proxy']]) {
      video.muted = video.defaultMuted = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = 'none';
      video.setAttribute('aria-hidden', 'true');
      video.poster = media + (name === 'ours' ? 'poster.webp' : 'proxy-poster.webp');
    }
    const proxyLayer = document.createElement('div');
    proxyLayer.className = 'gallery-proxy';
    proxyLayer.append(proxy);
    // Both kitchen clips have 114 px of pillarboxing on each side of a 1536 px frame.
    if (entry.id === 'overhead-view-of-bowl-and-chopsticks') {
      preview.style.setProperty('--media-scale', '1.18');
    }
    const proxyLabel = document.createElement('span');
    proxyLabel.className = 'gallery-source proxy-label';
    proxyLabel.textContent = 'Proxy';
    const outputLabel = document.createElement('span');
    outputLabel.className = 'gallery-source output-label';
    outputLabel.textContent = 'AuraWorld';
    const divider = document.createElement('span');
    divider.className = 'gallery-divider';
    divider.setAttribute('aria-hidden', 'true');
    const handle = document.createElement('span');
    handle.className = 'gallery-handle';
    divider.append(handle);
    const slider = document.createElement('input');
    slider.className = 'gallery-slider';
    slider.type = 'range';
    slider.min = '0';
    slider.max = '100';
    slider.value = '50';
    slider.setAttribute('aria-label', 'Proxy and AuraWorld split for ' + entry.title);
    slider.setAttribute('aria-describedby', hint.id);
    slider.setAttribute('aria-valuetext', '50% proxy, 50% AuraWorld');
    slider.addEventListener('input', () => {
      const amount = slider.valueAsNumber;
      preview.style.setProperty('--split', amount + '%');
      proxyLabel.hidden = amount < 20;
      outputLabel.hidden = amount > 73;
      slider.setAttribute('aria-valuetext', amount + '% proxy, ' + (100 - amount) + '% AuraWorld');
    });
    preview.append(generated, proxyLayer, proxyLabel, outputLabel, divider, slider);

    const caption = document.createElement('figcaption');
    caption.className = 'gallery-caption';
    const title = document.createElement('h4');
    title.textContent = entry.title;
    caption.append(title);
    element.append(preview, caption);

    let visible = false;
    let frame;

    function syncProxy() {
      const ready = !generated.paused && !generated.seeking && generated.readyState >= 3;
      if (!proxy.error) follow(proxy, generated.currentTime, ready);
      frame = requestAnimationFrame(syncProxy);
    }

    function updatePlayback() {
      cancelAnimationFrame(frame);
      if (visible && playing) {
        if (!generated.hasAttribute('src')) generated.src = media + 'ours.mp4';
        if (!proxy.hasAttribute('src')) {
          proxy.preload = 'auto';
          proxy.src = media + 'proxy.mp4';
        }
        generated.play().catch(() => {});
        frame = requestAnimationFrame(syncProxy);
      } else {
        generated.pause();
        proxy.pause();
      }
    }

    function setVisible(inView) {
      visible = inView;
      updatePlayback();
    }

    proxy.addEventListener('error', () => { proxyLabel.textContent = 'Proxy unavailable'; });
    generated.addEventListener('error', () => { outputLabel.textContent = 'Video unavailable'; });

    return { element, updatePlayback, setVisible };
  }

  function labelPlayback() {
    playback.textContent = playing ? 'Pause videos' : 'Play videos';
  }

  playback.addEventListener('click', () => {
    playing = !playing;
    labelPlayback();
    cards.forEach(card => card.updatePlayback());
  });

  for (const category of window.AURA.gallery) {
    const section = document.createElement('section');
    section.className = 'gallery-group';
    const heading = document.createElement('h3');
    heading.id = 'gallery-' + category.id;
    heading.textContent = category.title;
    section.setAttribute('aria-labelledby', heading.id);
    const grid = document.createElement('div');
    grid.className = 'gallery-grid';
    for (const entry of category.cases) {
      const card = createCard(entry);
      cards.push(card);
      grid.append(card.element);
    }
    section.append(heading, grid);
    gallery.append(section);
  }

  labelPlayback();
  cards.forEach(card => observer.observe(card.element));
})();

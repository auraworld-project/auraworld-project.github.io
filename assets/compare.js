/* Comparison clips play at matched elapsed time with their source durations. */
(() => {
  'use strict';
  const scenes = window.AURA.compare;
  const $ = id => document.getElementById(id);
  const sceneNav = $('compareScenes'), caseNav = $('caseNav'), grid = $('cmpGrid');
  const range = $('cmpRange'), timeLabel = $('cmpTime'), loop = $('cmpLoop');
  const playButton = $('cmpPlay'), restart = $('cmpRestart'), status = $('cmpStatus');
  const { clock, follow, playIcon, pauseIcon } = window.AuraMedia;
  const labels = {
    proxy: 'Proxy', ours: 'AuraWorld (ours)', cwm: 'Code World Model',
    cvm: 'Code Video Model', eden: 'EdenLive', helix: 'HelixWorld', ling: 'LingBot-World 2.0'
  };
  let videos = [], leader = null, playing = false, frame = 0, selection = 0, attempt = 0;

  function paint(time) {
    const duration = leader?.duration ?? 0;
    range.value = time;
    range.setAttribute('aria-valuetext', clock(time) + ' of ' + clock(duration));
    timeLabel.textContent = clock(time) + ' / ' + clock(duration);
  }

  function updatePlayUI() {
    $('cmpGlyph').innerHTML = playing ? pauseIcon : playIcon;
    playButton.setAttribute('aria-label', playing ? 'Pause all videos' : 'Play all videos');
  }

  function pause() {
    playing = false;
    attempt++;
    cancelAnimationFrame(frame);
    videos.forEach(video => video.pause());
    updatePlayUI();
  }

  function seek(time) {
    if (!leader) return;
    videos.forEach(video => { video.currentTime = Math.min(time, video.duration); });
    paint(time);
  }

  function tick() {
    if (!playing) return;
    const time = leader.currentTime;
    const ready = leader.readyState >= 3 && !leader.seeking && !leader.paused;
    for (const video of videos) {
      if (video !== leader) follow(video, time, ready);
    }
    paint(time);
    frame = requestAnimationFrame(tick);
  }

  async function play() {
    if (!leader || playing) return;
    const currentAttempt = ++attempt;
    document.dispatchEvent(new Event('pause-demo'));
    document.dispatchEvent(new Event('pause-video-baselines'));
    if (leader.ended || leader.currentTime >= leader.duration - .02) seek(0);
    playing = true;
    status.hidden = true;
    updatePlayUI();
    try {
      await leader.play();
      if (currentAttempt === attempt) frame = requestAnimationFrame(tick);
    } catch {
      if (currentAttempt !== attempt) return;
      pause();
      status.textContent = 'Playback could not start. Select Play to try again.';
      status.hidden = false;
    }
  }

  function createTile(key, media) {
    const tile = document.createElement('figure');
    tile.className = 'cmp-tile ' + (key === 'proxy' || key === 'ours' ? key : '');
    tile.dataset.model = key;
    const image = document.createElement('div');
    image.className = 'vid';
    const video = document.createElement('video');
    video.muted = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.poster = media + '-' + key + '.webp';
    video.setAttribute('aria-label', labels[key]);
    image.append(video);
    const caption = document.createElement('figcaption');
    caption.className = 'name';
    caption.textContent = labels[key];
    if (key === 'proxy') {
      const role = document.createElement('span');
      role.className = 'tile-role';
      role.textContent = 'Control input';
      caption.append(role);
    }
    tile.append(image, caption);
    grid.append(tile);
    return video;
  }

  function activate(nav, index) {
    Array.from(nav.children).forEach((button, i) => {
      button.classList.toggle('active', i === index);
      button.setAttribute('aria-pressed', String(i === index));
    });
  }

  function renderCase(scene, index) {
    pause();
    const token = ++selection;
    leader = null;
    range.max = '0';
    playButton.disabled = restart.disabled = range.disabled = true;
    status.hidden = true;
    paint(0);
    activate(caseNav, index);

    const chosen = scene.cases[index];

    grid.replaceChildren();
    grid.style.setProperty('--columns', chosen.models.length);
    $('cmpScroll').scrollLeft = 0;
    const loads = [];
    videos = chosen.models.map(key => {
      const video = createTile(key, chosen.media);
      loads.push(new Promise((resolve, reject) => {
        video.addEventListener('loadedmetadata', resolve, { once: true });
        video.addEventListener('error', () => reject(new Error(labels[key])), { once: true });
      }));
      video.src = chosen.media + '-' + key + '.mp4';
      return video;
    });

    Promise.all(loads).then(() => {
      if (token !== selection) return;
      leader = videos.reduce((a, b) => a.duration >= b.duration ? a : b);
      leader.addEventListener('ended', () => {
        if (token !== selection) return;
        const repeat = playing && loop.checked;
        pause();
        seek(repeat ? 0 : leader.duration);
        if (repeat) play();
      });
      range.max = leader.duration;
      playButton.disabled = restart.disabled = range.disabled = false;
      paint(0);
    }).catch(error => {
      if (token !== selection) return;
      status.textContent = error.message + ' could not be loaded.';
      status.hidden = false;
    });
  }

  function renderScene(index) {
    const scene = scenes[index];
    activate(sceneNav, index);
    $('inputImage').src = scene.input;
    $('inputImage').parentElement.href = scene.input;
    $('inputImage').alt = 'Original scene reference for ' + scene.scene;
    caseNav.replaceChildren(...scene.cases.map((entry, i) => {
      const button = document.createElement('button');
      button.className = 'case-chip';
      const title = document.createElement('span');
      title.className = 'cname';
      title.textContent = entry.title;
      button.append(title);
      button.addEventListener('click', () => renderCase(scene, i));
      return button;
    }));
    renderCase(scene, 0);
  }

  scenes.forEach((scene, i) => {
    const button = document.createElement('button');
    button.className = 'case-chip scene-chip';
    button.textContent = scene.scene;
    button.addEventListener('click', () => renderScene(i));
    sceneNav.append(button);
  });
  playButton.addEventListener('click', () => playing ? pause() : play());
  restart.addEventListener('click', () => seek(0));
  range.addEventListener('input', () => seek(Number(range.value)));
  document.addEventListener('pause-comparison', pause);

  renderScene(0);
})();

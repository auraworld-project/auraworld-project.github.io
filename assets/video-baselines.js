/* Annotation coordinates are measured on 288 × 162 previews of the 16:9 source clips. */
(() => {
  'use strict';
  const holdMilliseconds = 2500;
  const lastFrame = 191 / 24;
  const cases = [
    {
      id: 'LR03', title: 'Move the pot to the sink',
      cues: [
        { time: .5, label: 'Opening view and sink layout',
          issues: {
            h3: [['Side-on camera', 2, 20, 129, 116]],
            seedance: [['Misplaced lid and faucet', 49, 69, 61, 84], ['Missing near-side planter', 106, 108, 40, 53]],
          } },
        { time: 4.1, label: 'Three background doors',
          issues: { seedance: [['Solid doors become glazed', 117, 0, 97, 35]] } },
        { time: 6.5, label: 'One-handed pot placement',
          match: 'Matches the proxy’s one-handed pot placement',
          issues: {
            h3: [['Shallower lean in side-on view', 51, 34, 95, 128]],
            seedance: [['Two-handed placement', 83, 61, 76, 96], ['Misplaced lid and faucet', 49, 81, 42, 55]],
          } },
      ],
    },
    {
      id: 'LR09', title: 'Turn off the faucet',
      cues: [
        { time: .5, label: 'Incorrect cooktop state',
          issues: {
            h3: [['Extra pot and gas burners', 166, 99, 122, 63]],
            seedance: [['Missing lid beside cooktop', 155, 120, 75, 42]],
          } },
        { time: 2.5, label: 'Sink viewpoint and counter details',
          issues: {
            h3: [['Side-on view', 1, 9, 138, 119], ['Faucet shifted to sink corner', 146, 45, 43, 58]],
            seedance: [['Mug missing behind planter', 160, 77, 40, 36]],
          } },
      ],
    },
    {
      id: 'LR08', title: 'Revisit the running sink',
      cues: [
        { time: .5, label: 'Extra pot on the cooktop',
          issues: {
            h3: [['Extra pot', 246, 83, 42, 29]],
            seedance: [['Extra pot', 240, 83, 48, 29]],
          } },
        { time: 4.4, label: 'Misplaced planter',
          issues: { seedance: [['Planter added on the right', 225, 90, 63, 71]] } },
        { time: 6.5, label: 'Changes around the sink',
          issues: {
            h3: [['Lid moved beside sink', 164, 99, 51, 44]],
            seedance: [['Faucet and planter shifted', 67, 37, 113, 93]],
          } },
      ],
    },
    {
      id: 'LR10', title: 'Drop and break the mug',
      cues: [
        { time: .5, label: 'Missing book and extra cookware',
          issues: {
            h3: [['Extra pot on cooktop', 58, 28, 46, 41]],
            seedance: [['Extra pot on cooktop', 72, 25, 42, 41], ['Missing book on table', 213, 31, 49, 33]],
          } },
        { time: 2.5, label: 'Proxy blue in the pot',
          issues: {
            h3: [['Proxy blue carried over', 67, 116, 40, 43]],
            seedance: [['Proxy blue carried over', 67, 112, 42, 43]],
          } },
        { time: 6.5, label: 'Mug after impact',
          issues: { h3: [['Mug-shaped piece remains', 132, 91, 50, 30]] } },
      ],
    },
    {
      id: 'LR01', title: 'Approach the stove',
      cues: [
        { time: .75, label: 'Unrendered figure',
          issues: { seedance: [['Blue proxy figure remains', 109, 18, 61, 144]] } },
        { time: 5.75, label: 'Early reach and misplaced mug',
          issues: {
            h3: [['Mug on dining table', 14, 95, 31, 25], ['Visitor reaches too early', 125, 42, 76, 110]],
            seedance: [['Mug exposed beside cooktop', 151, 70, 28, 27]],
          } },
      ],
    },
    {
      id: 'LR11', title: 'Orbit the mug fragments',
      cues: [
        { time: .5, label: 'Sink layout changes',
          issues: { seedance: [['Tilted pot and missing planter', 61, 104, 76, 58]] } },
        { time: 5.75, label: 'Fragment continuity',
          issues: {
            h3: [['Extra step obscures the fragments', 91, 20, 127, 137]],
            seedance: [['Extra shard outside cluster', 186, 70, 28, 28]],
          } },
      ],
    },
    {
      id: 'EX01', title: 'Sofa to dining table',
      cues: [
        { time: 2.5, label: 'Camera turns early',
          issues: { h3: [['Door wall comes into view early', 0, 20, 151, 94]] } },
        { time: 4.1, label: 'Extra doorway near the sofa',
          issues: { seedance: [['Extra glazed doorway', 92, 17, 46, 83]] } },
        { time: lastFrame, label: 'Tabletop and cooktop',
          issues: {
            h3: [['Extra book on dining table', 127, 120, 54, 35]],
            seedance: [['Extra mug on dining table', 97, 113, 40, 31], ['Missing items left of pot', 5, 69, 48, 36]],
          } },
      ],
    },
    {
      id: 'EX02', title: 'Dining table to kitchen',
      cues: [
        { time: .5, label: 'Mug on the dining table',
          issues: {
            h3: [['Extra mug on dining table', 106, 117, 69, 24]],
            seedance: [['Extra mug on dining table', 122, 113, 69, 29]],
          } },
        { time: 1.25, label: 'Extra doorway',
          issues: { seedance: [['Dark doorway added', 223, 22, 29, 92]] } },
        { time: 6, label: 'Delayed return to the TV',
          issues: { h3: [['Still framing the fridge and sink', 146, 7, 142, 147]] } },
        { time: lastFrame, label: 'Camera sweep ends early',
          issues: { h3: [['Windows still out of frame', 0, 21, 64, 117]] } },
      ],
    },
  ];

  const root = document.getElementById('video-baselines');
  const $ = id => document.getElementById('baseline-' + id);
  const tracks = root.querySelector('.baseline-tracks');
  const caseButtons = root.querySelector('.baseline-cases');
  const cueButtons = root.querySelector('.baseline-cues');
  const playButton = $('play');
  const range = $('range');
  const boxesToggle = $('boxes');
  const { clock, follow, playIcon, pauseIcon } = window.AuraMedia;
  const models = [
    { key: 'proxy', name: 'Proxy' },
    { key: 'ours', name: 'AuraWorld (ours)' },
    { key: 'h3', name: 'MiniMax-H3' },
    { key: 'seedance', name: 'Seedance 2.5' },
  ];
  let tiles = [], selected, duration = 0, playing = false, frame, revision = 0;
  let shownCue, holding, nextCue = 0;

  function pause() {
    playing = false;
    holding = null;
    revision++;
    cancelAnimationFrame(frame);
    tiles.forEach(({ video }) => video.pause());
    playButton.innerHTML = playIcon;
    playButton.setAttribute('aria-label', 'Play all four videos');
  }

  function paint(time) {
    range.value = time;
    $('time').textContent = clock(time) + ' / ' + clock(duration);
    const cue = boxesToggle.checked
      ? holding?.cue ?? (playing ? undefined : selected.cues.find(cue => Math.abs(time - cue.time) <= .055))
      : undefined;
    if (shownCue !== cue) {
      shownCue = cue;
      [...cueButtons.children].forEach((button, index) => {
        button.setAttribute('aria-pressed', String(selected.cues[index] === cue));
      });
    }
    for (const tile of tiles) {
      const { key, badge, screen, video } = tile;
      const issues = cue?.issues[key];
      const match = key === 'ours' ? cue?.match : undefined;
      const atFrame = !video.seeking && Math.abs(video.currentTime - time) <= .055;
      const annotation = atFrame ? issues ?? match : undefined;
      if (tile.annotation === annotation) continue;
      tile.annotation = annotation;
      badge.replaceChildren();
      badge.hidden = !annotation;
      screen.querySelectorAll('.baseline-box').forEach(box => box.remove());
      if (!annotation) continue;
      if (match) {
        badge.textContent = match;
        continue;
      }
      issues.forEach(([label, x, y, width, height], i) => {
        const box = document.createElement('span');
        box.className = 'baseline-box';
        box.setAttribute('aria-hidden', 'true');
        const row = document.createElement('span');
        if (issues.length > 1) {
          box.dataset.number = String(i + 1);
          label = `${i + 1}. ${label}`;
        }
        row.textContent = label;
        badge.append(row);
        Object.assign(box.style, {
          left: `${x / 288 * 100}%`, top: `${y / 162 * 100}%`,
          width: `${width / 288 * 100}%`, height: `${height / 162 * 100}%`,
        });
        screen.append(box);
      });
    }
  }

  function showFrame(time) {
    if (!duration) return;
    for (const { video } of tiles) video.currentTime = Math.min(time, duration);
    paint(time);
  }

  function seek(time) {
    nextCue = selected.cues.findIndex(cue => cue.time >= time - .02);
    showFrame(time);
  }

  function tick(now) {
    if (!playing) return;
    if (holding) {
      if (!boxesToggle.checked || now >= holding.until) {
        holding = null;
        startProxy();
      } else {
        paint(holding.cue.time);
        frame = requestAnimationFrame(tick);
      }
      return;
    }
    const proxy = tiles[0].video;
    const time = Math.min(duration, proxy.currentTime);
    const cue = selected.cues[nextCue];
    if (boxesToggle.checked && cue && time >= cue.time) {
      nextCue++;
      holding = { cue, until: now + holdMilliseconds };
      tiles.forEach(({ video }) => video.pause());
      showFrame(cue.time);
      frame = requestAnimationFrame(tick);
      return;
    }
    if (time >= duration - .02 || proxy.ended) {
      pause();
      if ($('loop').checked) { seek(0); play(); }
      else seek(duration);
      return;
    }
    const ready = !proxy.seeking && !proxy.paused && proxy.readyState >= 3;
    tiles.slice(1).forEach(({ video }) => follow(video, time, ready));
    paint(time);
    frame = requestAnimationFrame(tick);
  }

  function play(jumpCue) {
    if (!duration || playing) return;
    document.dispatchEvent(new Event('pause-demo'));
    document.dispatchEvent(new Event('pause-comparison'));
    const proxy = tiles[0].video;
    if (!jumpCue && proxy.currentTime >= duration - .03) seek(0);
    playing = true;
    $('status').hidden = true;
    playButton.innerHTML = pauseIcon;
    playButton.setAttribute('aria-label', 'Pause all four videos');
    if (jumpCue && boxesToggle.checked) {
      nextCue = selected.cues.indexOf(jumpCue) + 1;
      holding = { cue: jumpCue, until: performance.now() + holdMilliseconds };
      showFrame(jumpCue.time);
      frame = requestAnimationFrame(tick);
    } else {
      if (jumpCue) seek(jumpCue.time);
      startProxy();
    }
  }

  async function startProxy() {
    const attempt = ++revision;
    try {
      await tiles[0].video.play();
      if (revision === attempt) frame = requestAnimationFrame(tick);
    } catch {
      if (revision !== attempt) return;
      pause();
      $('status').textContent = 'Playback could not start. Select Play to try again.';
      $('status').hidden = false;
    }
  }

  function createTile(model, id) {
    const tile = document.createElement('figure');
    tile.className = 'cmp-tile baseline-track ' + model.key;
    const screen = document.createElement('div');
    screen.className = 'vid';
    const video = document.createElement('video');
    video.muted = video.defaultMuted = true;
    video.playsInline = true;
    video.preload = 'auto';
    video.setAttribute('aria-label', model.name + ' video');
    screen.append(video);
    const caption = document.createElement('figcaption');
    caption.className = 'name';
    caption.textContent = model.name;
    if (model.key === 'proxy') {
      const role = document.createElement('span');
      role.className = 'tile-role';
      role.textContent = 'Control input';
      caption.append(role);
    }
    const remark = document.createElement('div');
    remark.className = 'baseline-remark';
    const badge = document.createElement('div');
    badge.className = 'baseline-issue';
    badge.hidden = true;
    remark.append(badge);
    tile.append(screen, caption, remark);
    tracks.append(tile);
    const loaded = new Promise((resolve, reject) => {
      video.addEventListener('loadedmetadata', resolve, { once: true });
      video.addEventListener('error', () => reject(new Error(model.name)), { once: true });
    });
    video.addEventListener('seeked', () => {
      if (selected.id === id && tracks.contains(tile)) paint(Number(range.value));
    });
    video.src = 'media/video-baselines/' + id + '/' + model.key + '.mp4';
    return { key: model.key, video, badge, screen, loaded };
  }

  async function select(entry) {
    pause();
    tiles.forEach(({ video }) => {
      video.removeAttribute('src');
      video.load();
    });
    selected = entry;
    duration = 0;
    shownCue = null;
    range.max = '0';
    playButton.disabled = $('restart').disabled = range.disabled = true;
    $('status').hidden = true;
    tracks.setAttribute('aria-label', entry.title + ' · four synchronized views');
    [...caseButtons.children].forEach((button, index) => {
      button.setAttribute('aria-pressed', String(cases[index] === entry));
    });
    cueButtons.replaceChildren(...entry.cues.map(cue => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = `${cue.time.toFixed(2)} s · ${cue.label}`;
      button.setAttribute('aria-pressed', 'false');
      button.disabled = true;
      button.addEventListener('click', () => {
        pause();
        play(cue);
      });
      return button;
    }));
    tracks.replaceChildren();
    const current = models.map(model => createTile(model, entry.id));
    tiles = current;
    paint(0);
    try {
      await Promise.all(current.map(({ loaded }) => loaded));
      if (tiles !== current) return;
      duration = Math.min(...current.map(({ video }) => video.duration));
      range.max = duration;
      playButton.disabled = $('restart').disabled = range.disabled = false;
      [...cueButtons.children].forEach(button => { button.disabled = false; });
      seek(0);
    } catch (error) {
      if (tiles !== current) return;
      $('status').textContent = error.message + ' could not be loaded.';
      $('status').hidden = false;
    }
  }

  for (const entry of cases) {
    const button = document.createElement('button');
    button.className = 'case-chip';
    button.type = 'button';
    const title = document.createElement('span');
    title.className = 'cname';
    title.textContent = entry.title;
    button.append(title);
    button.addEventListener('click', () => {
      if (selected !== entry || !duration) select(entry);
    });
    caseButtons.append(button);
  }

  playButton.addEventListener('click', () => playing ? pause() : play());
  $('restart').addEventListener('click', () => {
    holding = null;
    seek(0);
    if (playing && tiles[0].video.paused) { pause(); play(); }
  });
  range.addEventListener('input', () => {
    pause();
    seek(Number(range.value));
  });
  boxesToggle.addEventListener('change', () => {
    const time = Number(range.value);
    if (boxesToggle.checked) nextCue = selected.cues.findIndex(cue => cue.time >= time);
    paint(time);
  });
  document.addEventListener('pause-video-baselines', pause);

  select(cases[0]);
})();

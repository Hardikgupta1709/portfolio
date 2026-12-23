const clamp = (n, min = 0, max = 1) => Math.max(min, Math.min(max, n));
const mix = (a, b, p) => a + (b - a) * p;
const smooth = p => p * p * (3 - 2 * p);

// One animation loop coordinates the cursor and scroll scenes.
// Native scrolling remains in control; there is no synthetic wheel handler.
export function initMotion({ isPaused, selectChapter }) {
  const root = document.documentElement;
  const cursor = document.querySelector('.cursor-follower');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const compact = matchMedia('(max-width: 760px)');
  const cinema = document.querySelector('.cinema-track');
  const panel = document.querySelector('.cinema-panel');
  const seed = document.querySelector('.idea-seed');
  const cards = [...document.querySelectorAll('.thought-card')];
  const manifesto = document.querySelector('.manifesto');
  const reader = document.querySelector('.read-through');
  const principleCards = [...document.querySelectorAll('.principle-card')];
  const connections = document.querySelector('.connections');
  const work = document.querySelector('.work');
  const journey = document.querySelector('.journey');
  const portrait = document.querySelector('.about-art');
  const footer = document.querySelector('.contact');
  const titleLines = ['First, the question.', 'Then, the architecture.', 'Finally, the proof.'];
  const subLines = ['Measure before you claim.', 'Separate control from data.', 'Ablate. Benchmark. Ship.'];
  let dirty = true;
  let sceneIndex = -1;
  let activeChapter = -1;
  let manualChapter = null;
  let targetX = -40, targetY = -40, cursorX = -40, cursorY = -40;
  let pointerVisible = false;
  let frame = 0;
  let lastTime = 0;
  // Preserve one readable accessible heading while individual words fill on scroll.
  reader.setAttribute('aria-label', reader.innerText.replace(/\s+/g, ' ').trim());
  const walk = document.createTreeWalker(reader, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walk.nextNode()) textNodes.push(walk.currentNode);
  textNodes.forEach(node => {
    const fragment = document.createDocumentFragment();
    node.textContent.split(/(\s+)/).forEach(word => {
      if (!word.trim()) fragment.append(word);
      else { const span = document.createElement('span'); span.className = 'read-word'; span.textContent = word; span.setAttribute('aria-hidden', 'true'); fragment.append(span); }
    });
    node.replaceWith(fragment);
  });
  const words = [...reader.querySelectorAll('.read-word')];

  document.querySelectorAll('.reveal').forEach((element, i) => {
    element.style.setProperty('--reveal-delay', `${Math.min(i % 3, 2) * 70}ms`);
    if (element.tagName === 'H2') element.classList.add('heading-reveal');
  });
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); }
    });
  }, { threshold: .02, rootMargin: '0px 0px 40px 0px' });
  document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

  function updateScroll() {
    const vh = innerHeight;
    const disabled = isPaused();
    const y = scrollY;
    const max = root.scrollHeight - vh;
    document.querySelector('.reading-progress').style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    document.querySelector('.header').classList.toggle('scrolled', y > 30);

    const c = cinema.getBoundingClientRect();
    const progress = compact.matches ? clamp((vh * .8 - c.top) / (vh * .9)) : clamp((100 - c.top) / Math.max(1, c.height - vh + 100));
    const p = disabled ? .76 : progress;
    const stageScale = compact.matches ? Math.min((panel.clientWidth - 5) / 870, .66) : Math.min(panel.clientWidth * .66 / 1000, panel.clientHeight * .88 / 650);
    panel.style.setProperty('--stage-scale', stageScale);
    const assemble = smooth(clamp((p - .06) / .55));
    const spread = smooth(clamp((p - .5) / .45));
    panel.style.setProperty('--cinema-progress', p);
    panel.style.setProperty('--panel-scale', disabled ? 1 : mix(.95, 1, clamp((vh - c.top) / (vh * .8))));
    panel.style.setProperty('--seed-scale', mix(1.5, .48, assemble));
    panel.style.setProperty('--seed-rotate', `${p * 150}deg`);
    panel.style.setProperty('--halo-scale', mix(.6, 1.28, assemble));
    panel.style.setProperty('--wire-opacity', clamp((p - .22) * 3));
    panel.style.setProperty('--wire-offset', 1000 * (1 - assemble));
    seed.style.borderRadius = `${mix(50, 26, assemble)}%`;
    const positions = [[-280,-155,-13],[265,-165,10],[-280,170,-8],[270,165,12]];
    cards.forEach((card, i) => {
      const local = smooth(clamp((p - .08 - i * .045) / .42));
      const [x, y, rotation] = positions[i];
      card.style.opacity = local;
      card.style.transform = `translate(-50%, -50%) translate(${x * local * mix(.82, 1, spread)}px, ${y * local}px) rotate(${rotation * local * (1 - spread * .7)}deg) scale(${mix(.18, 1, local)})`;
    });
    const currentScene = Math.min(2, Math.floor(p * 3));
    if (currentScene !== sceneIndex) {
      sceneIndex = currentScene;
      document.querySelector('.cinema-line').textContent = titleLines[sceneIndex];
      document.querySelector('.cinema-subline').textContent = subLines[sceneIndex];
      document.querySelector('.cinema-counter').textContent = `0${sceneIndex + 1} / 03`;
      document.querySelectorAll('.cinema-steps span').forEach((step, i) => step.classList.toggle('active', i === sceneIndex));
      panel.dataset.stage = sceneIndex;
    }

    const m = manifesto.getBoundingClientRect();
    const readProgress = disabled ? 1 : clamp((vh * .82 - m.top) / (vh * .65));
    words.forEach((word, i) => word.style.setProperty('--word-fill', clamp(readProgress * (words.length + 2) - i)));
    principleCards.forEach((card, i) => {
      const cp = disabled ? 1 : smooth(clamp((vh * .85 - m.top - m.height * .31 - i * 70) / (vh * .55)));
      card.style.transform = `translateY(${(1 - cp) * [150, 245, 185][i]}px) rotate(${(1 - cp) * [-5, 3, 5][i]}deg)`;
      card.style.opacity = mix(.2, 1, cp);
    });

    const w = work.getBoundingClientRect();
    const expansion = disabled ? 1 : smooth(clamp((vh * .95 - w.top) / (vh * .8)));
    work.style.setProperty('--work-radius', `${mix(4, 145, expansion)}%`);
    work.classList.toggle('expanded', expansion > .42);

    const j = journey.getBoundingClientRect();
    const jp = clamp((105 - j.top) / Math.max(1, j.height - vh + 105));
    const index = compact.matches || disabled ? (manualChapter ?? Math.max(0, activeChapter)) : Math.min(2, Math.floor(jp * 3));
    if (j.top < vh && j.bottom > 0 && index !== activeChapter) { activeChapter = index; selectChapter(index); }
    const routeProgress = disabled || compact.matches ? (Math.max(0, activeChapter) + .5) / 3 : jp;
    journey.style.setProperty('--journey-progress', routeProgress);
    const route = document.querySelector('.route-base');
    const location = route.getPointAtLength(route.getTotalLength() * routeProgress);
    const routeDot = document.querySelector('.route-dot');
    routeDot.setAttribute('cx', location.x);
    routeDot.setAttribute('cy', location.y);
    document.querySelector('.journey-page').textContent = `0${Math.max(0, activeChapter) + 1} — 03`;

    const a = portrait.getBoundingClientRect();
    const ap = disabled ? 1 : smooth(clamp((vh * .85 - a.top) / (vh * .65)));
    portrait.style.setProperty('--portrait-progress', ap);
    const f = footer.getBoundingClientRect();
    footer.style.setProperty('--contact-turn', `${disabled ? 0 : clamp((vh - f.top) / (vh + f.height)) * 90}deg`);
  }

  function tick(time) {
    const delta = Math.min(time - lastTime, 50);lastTime = time;
    if (dirty) { updateScroll(); dirty = false; }
    if (pointerVisible && finePointer.matches && !isPaused()) {
      const ease = 1 - Math.exp(-delta / 65);
      cursorX += (targetX - cursorX) * ease;cursorY += (targetY - cursorY) * ease;
      cursor.style.transform = `translate3d(${cursorX}px,${cursorY}px,0)`;
    }
    frame = requestAnimationFrame(tick);
  }

  addEventListener('scroll', () => { dirty = true; }, { passive: true });
  addEventListener('resize', () => { dirty = true; }, { passive: true });
  addEventListener('motionchange', () => { dirty = true; cursor.classList.toggle('is-visible', pointerVisible && !isPaused()); });
  document.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || !finePointer.matches || isPaused()) return;
    targetX = event.clientX;targetY = event.clientY;
    if (!pointerVisible) { cursorX = targetX;cursorY = targetY;pointerVisible = true; }
    cursor.classList.add('is-visible');
    cursor.classList.toggle('on-control', Boolean(event.target.closest('a,button,input,textarea')));
  }, { passive: true });
  document.addEventListener('pointerleave', () => { pointerVisible = false;cursor.classList.remove('is-visible'); });
  document.addEventListener('keydown', event => { if (event.key === 'Tab') { pointerVisible = false;cursor.classList.remove('is-visible'); } });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(frame);
    else { lastTime = performance.now();dirty = true;frame = requestAnimationFrame(tick); }
  });
  const systems = [
    {
      tag: 'TAT SAHAYAK / 01',
      labels: ['01 / INTERFACE', '02 / API & AI', '03 / GEO STORE'],
      titles: ['Citizens', 'FastAPI', 'PostGIS'],
      details: ['React 19 + Leaflet map', 'DistilBERT + Nova Pro', 'Red zones + relocation'],
      file: 'verify.py',
      code: 'score = await engine.verify_report(payload)',
      result: '98.96% · 6 classes',
      legend: 'INGEST → VERIFY → ALERT',
      description: 'Geotagged citizen reports pass through FastAPI, DistilBERT classification, and multi-signal corroboration into PostGIS red zones.',
    },
    {
      tag: 'MACMPI / 02',
      labels: ['01 / APP RANK', '02 / CONTROL MESH', '03 / SHM ARENA'],
      titles: ['MPI API', 'kqueue', 'POSIX SHM'],
      details: ['Async Isend / Irecv', '64-byte Unix headers', '64 MiB per-rank slabs'],
      file: 'engine.c',
      code: 'MPI_Isend(buf, count, MPI_DOUBLE, dst, tag, &req);',
      result: '102.99 GB/s · p2p',
      legend: 'POST → MATCH → ZERO-OVERHEAD COPY',
      description: 'Control headers travel across a full mesh of Unix-domain sockets while large payloads stay in POSIX shared-memory slabs.',
    },
    {
      tag: 'FUZZY FOREST / 03',
      labels: ['01 / BLOCKING', '02 / FEATURES', '03 / CALIBRATION'],
      titles: ['6-Stage', 'LightGBM', 'Threshold'],
      details: ['Inverted idx + FAISS', '27 features + e5-small', 'F0.5 · 7.6M pairs'],
      file: 'pipeline.py',
      code: 'matches = model.predict(features) >= best_threshold',
      result: 'F0.5 · 0.9986',
      legend: '25M+ RECORDS → 99.99% PRUNED → MATCHED',
      description: 'Six-stage blocking cuts comparisons by 99.99% at 99.74% recall before LightGBM scores 27 fuzzy and embedding features.',
    },
  ];
  document.querySelectorAll('button[data-interest]').forEach(button => button.addEventListener('click', () => {
    const topic = Number(button.dataset.interest);
    const system = systems[topic];
    document.querySelectorAll('button[data-interest]').forEach(b => { b.classList.toggle('active', b === button); b.setAttribute('aria-pressed', String(b === button)); });
    document.querySelector('.system-tag').textContent = system.tag;
    document.querySelectorAll('.node-label').forEach((node,i)=>node.textContent=system.labels[i]);
    document.querySelectorAll('.node-title').forEach((node,i)=>node.textContent=system.titles[i]);
    document.querySelectorAll('.node-detail').forEach((node,i)=>node.textContent=system.details[i]);
    document.querySelector('.terminal-path').textContent=system.file;
    document.querySelector('.system-code').textContent=system.code;
    document.querySelector('.system-result').textContent=system.result;
    document.querySelector('.system-legend-right').textContent=system.legend;
    document.querySelector('.interest-description').textContent=system.description;
    connections.dataset.interest=topic;
  }));

  // Navigation and scrolling use the same chapter state.
  function goToChapter(index) {
    manualChapter = index;activeChapter = index;selectChapter(index);dirty = true;
    if (!compact.matches && !isPaused()) {
      const top = journey.getBoundingClientRect().top + scrollY;
      const distance = journey.offsetHeight - innerHeight + 105;
      window.scrollTo({ top: top - 105 + distance * ((index + .12) / 3), behavior: 'smooth' });
    }
  }
  lastTime = performance.now();
  frame = requestAnimationFrame(tick);
  return { goToChapter, refresh: () => { dirty = true; } };
}

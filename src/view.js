import { arrow, star, art, cinema } from './visuals.js';

export function renderPage(profile, projects, chapters, achievements, certifications) {
  const count = String(projects.length).padStart(2, '0');
  const categories = ['All projects', 'Full-stack & AI', 'ML & Research', 'Systems'];
  return `
  <div class="cursor-follower" aria-hidden="true"></div>
  <div class="reading-progress" aria-hidden="true"></div>
  <div class="page-frame">
    <header class="header">
      <a class="wordmark" href="#home" aria-label="${profile.name}, home">${star}<span>${profile.wordmark}<span class="wordmark-dot">.</span></span></a>
      <nav class="desktop-nav" aria-label="Main navigation"><a href="#work">The work <span>${count}</span></a><a href="#journey">The journey</a><a href="#about">About</a></nav>
      <a class="button button-small header-contact" href="#contact">Say hello <i class="dot"></i></a>
      <button class="menu-toggle" aria-label="Open navigation" aria-expanded="false" aria-controls="mobile-nav"><span></span><span></span></button>
    </header>
    <nav id="mobile-nav" class="mobile-nav" aria-label="Mobile navigation" hidden><a href="#work">The work</a><a href="#journey">The journey</a><a href="#about">About</a><a href="#contact">Say hello ↗</a></nav>
    <main id="main">
      <section class="hero" id="home">
        <div class="hero-eyebrow"><i class="dot"></i> HARDIK GUPTA · CS, ML &amp; SYSTEMS · JAIPUR, IN</div>
        <h1><span class="hero-line"><span class="serif">Systems that ship.</span></span><span class="hero-line"><span class="heavy">AI that explains<span class="orange">.</span></span></span></h1>
        <p class="hero-description">${profile.introduction}</p>
        <div class="hero-actions"><a class="button button-dark" href="#work">Explore the projects ${arrow}</a><a class="button button-light" href="#journey">Follow the journey <span>↓</span></a></div>
        <div class="hero-domains" aria-label="Portfolio focus"><span><b>01</b> Explainable ML &amp; AI</span><span><b>02</b> Low-level systems</span><span><b>03</b> Full-stack platforms</span></div>
        <div class="hero-foot"><span>MANIPAL UNIVERSITY JAIPUR · CGPA 9.11 · OPEN TO INTERNSHIPS</span><a href="#playground">SCROLL TO EXPLORE <span>↓</span></a></div>
      </section>
      ${cinema}
      <section class="manifesto section-padding" id="curiosity">
        <p class="eyebrow reveal">HOW I ENGINEER</p>
        <h2 class="read-through">Understand the constraint.<br>Build from first principles.<br>Then prove it in <em>numbers.</em></h2>
        <div class="principle-cards">
          <article class="principle-card"><span class="principle-top"><b>01</b><i>✳</i></span><h3>Start with first principles.</h3><p>Find the real bottleneck.<br>Build without black-box guesses.</p><span class="card-rule"></span></article>
          <article class="principle-card"><span class="principle-top"><b>02</b><i>↗</i></span><h3>Bridge ML and systems.</h3><p>Hybrid neural models and<br>zero-copy C11 runtimes.</p><span class="card-rule"></span></article>
          <article class="principle-card"><span class="principle-top"><b>∞</b><i>↻</i></span><h3>Benchmark. Ablate. Ship.</h3><p>Statistical tests, ablations,<br>and real latency numbers.</p><span class="card-rule"></span></article>
        </div>
      </section>
      <div class="ticker" aria-hidden="true"><div class="ticker-track">${Array(2).fill(`<span>AMAZON ML SUMMER SCHOOL ’26</span>${star}<span>ICPC AMRITAPURI ’27</span>${star}<span>AMAZON HACKON TOP 75</span>${star}<span>TWO MANUSCRIPTS UNDER REVIEW</span>${star}`).join('')}</div></div>
      <section class="connections section-padding" id="connections" data-interest="0">
        <div class="connection-heading"><p class="eyebrow reveal">BEHIND THE BUILDS</p><h2 class="reveal"><span class="serif">Every layer.</span><br>One working system<span class="orange">.</span></h2><p class="reveal">Switch between three real architectures—<br>from coastal hazard verification to bare-metal IPC.</p></div>
        <div class="system-board" aria-label="Interactive architecture explorer">
          <div class="system-bar"><span><i></i> ARCHITECTURE EXPLORER</span><span class="system-tag">TAT SAHAYAK / 01</span></div>
          <div class="system-flow"><div class="system-node"><span class="node-icon">&lt;/&gt;</span><small class="node-label">01 / INTERFACE</small><h3 class="node-title">Citizens</h3><p class="node-detail">React 19 + Leaflet map</p></div><span class="flow-link" aria-hidden="true"><i></i>→</span><div class="system-node"><span class="node-icon">{ }</span><small class="node-label">02 / API &amp; AI</small><h3 class="node-title">FastAPI</h3><p class="node-detail">DistilBERT + Nova Pro</p></div><span class="flow-link" aria-hidden="true"><i></i>→</span><div class="system-node"><span class="node-icon">[≡]</span><small class="node-label">03 / GEO STORE</small><h3 class="node-title">PostGIS</h3><p class="node-detail">Red zones + relocation</p></div></div>
          <div class="system-terminal"><span class="terminal-path">verify.py</span><code class="system-code">score = await engine.verify_report(payload)</code><span class="system-result">98.96% · 6 classes</span></div>
          <div class="system-legend"><span><i></i> FOLLOW THE DATA PATH</span><span class="system-legend-right">INGEST → VERIFY → ALERT</span></div>
        </div>
        <div class="interest-controls" role="group" aria-label="Explore real project architectures"><button class="active" data-interest="0" aria-pressed="true">Tat Sahayak</button><button data-interest="1" aria-pressed="false">macMPI</button><button data-interest="2" aria-pressed="false">Fuzzy Forest</button></div><p class="interest-description" aria-live="polite">Geotagged citizen reports pass through FastAPI, DistilBERT classification, and multi-signal corroboration into PostGIS red zones.</p>
      </section>
      <section class="work section-padding" id="work">
        <div class="work-expansion" aria-hidden="true"></div>
        <div class="section-heading reveal"><div><p class="eyebrow">01 / THE WORK</p><h2><span class="serif">Selected builds</span><br>&amp; research<span class="heading-dot">.</span></h2></div><p>The constraint. The architecture.<br>The numbers behind the code.</p></div>
        <div class="work-toolbar reveal"><div class="filters" role="group" aria-label="Filter projects">${categories.map((f,i)=>`<button class="filter ${i===0?'active':''}" data-filter="${f}" aria-pressed="${i===0}">${f}${i===0?`<span>${count}</span>`:''}</button>`).join('')}</div><span class="sample-note">SHIPPED, BENCHMARKED &amp; OPEN-SOURCE</span></div>
        <div class="project-grid">${projects.map((p,i)=>`<button class="project-card reveal ${i===0?'project-featured':''}" data-project="${p.id}" data-category="${p.category}" aria-label="Read ${p.title} case study"><div class="project-art ${p.art}">${art(p.art)}<span class="project-open">${arrow}</span><span class="project-sample">${p.sampleLabel}</span></div><div class="project-meta"><div><span class="project-chapter">0${i+1} / ${p.year}</span><h3>${p.displayTitle||p.title}</h3><p>${p.subtitle}</p><div class="project-stack">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div></div><span>${p.category} <span>↗</span></span></div></button>`).join('')}</div>
        <p class="filter-status sr-only" role="status" aria-live="polite">Showing all ${projects.length} projects</p>
      </section>
      <section class="journey" id="journey"><div class="journey-pin">
        <div class="section-heading reveal"><div><p class="eyebrow">02 / THE JOURNEY</p><h2><span class="serif">From ECG signals</span><br>to bare-metal IPC<span class="orange">.</span></h2></div><p>Research. Systems. Competitions.<br>Scroll through the chapters.</p></div>
        <div class="journey-route" aria-hidden="true"><svg viewBox="0 0 1200 80" preserveAspectRatio="none"><path class="route-base" d="M15 40C160 40 170 75 290 40S450 5 600 40S810 75 900 40S1050 5 1185 40"/><path class="route-trace" pathLength="1" d="M15 40C160 40 170 75 290 40S450 5 600 40S810 75 900 40S1050 5 1185 40"/><circle class="route-dot" cx="15" cy="40" r="5"/></svg></div>
        <div class="chapter-layout"><div class="chapter-tabs" role="tablist" aria-label="Journey chapters" aria-orientation="vertical">${chapters.map((c,i)=>`<button role="tab" id="chapter-tab-${i}" aria-controls="chapter-panel" aria-selected="${i===0}" tabindex="${i===0?0:-1}" data-chapter="${i}"><span>${c.number}</span><span>${c.label}</span><span class="chapter-arrow">↗</span></button>`).join('')}<span class="chapter-scroll-hint">SCROLL TO THE NEXT CHAPTER ↓</span></div><div class="chapter-content" id="chapter-panel" role="tabpanel" aria-labelledby="chapter-tab-0" tabindex="0"></div><div class="journey-art" aria-hidden="true"></div></div>
        <div class="journey-footer"><span>MANIPAL UNIVERSITY JAIPUR · 2024 — 2028</span><span class="journey-page">01 — 03</span></div>
      </div></section>
      <section class="about section-padding" id="about">
        <div class="about-art" aria-label="Abstract portrait representing Hardik Gupta"><div class="portrait-guides"></div><span class="art-mini">JAIPUR, IN · MUJ ’28</span><div class="portrait-head"></div><div class="portrait-body"></div><div class="portrait-spark">${star}</div><span class="portrait-caption">hardik<br><em>gupta.</em></span><span class="portrait-sticker">CGPA<br>9.11 ↗</span></div>
        <div class="about-copy">
          <p class="eyebrow reveal">03 / ABOUT ME</p>
          <h2 class="reveal"><span class="serif">Curious by nature.</span><br>Rigorous by practice<span class="orange">.</span></h2>
          <p class="reveal">I’m a Computer Science undergraduate at Manipal University Jaipur (2024–2028, CGPA 9.11/10, 3× Dean’s Excellence Award) drawn to the intersection of explainable machine learning, large-scale retrieval, and low-level systems engineering.</p>
          <p class="reveal">Previously an ML Research Intern at MIIC Lab, MNIT Jaipur, with two manuscripts under peer review and selection for Amazon ML Summer School ’26. Whether writing a C11 MPI runtime or fine-tuning models for coastal hazard response, I care about systems you can inspect and benchmarks you can reproduce.</p>
          <div class="about-tags reveal"><span>Explainable ML</span><span>Systems &amp; C11</span><span>Full-stack AI</span><span>Retrieval at scale</span></div>
          <div class="profile-links reveal">${profile.links.map(l=>`<a href="${l.href}"${l.href.startsWith('http')?' target="_blank" rel="noopener noreferrer"':''}>${l.label} <span>↗</span></a>`).join('')}</div>
        </div>
        <div class="credentials reveal">
          <div class="cred-block">
            <p class="eyebrow">RECOGNITION &amp; MILESTONES</p>
            <div class="ach-grid">${achievements.map(a=>`<article class="ach-item"><b>${a.metric}</b><h3>${a.title}</h3><p>${a.detail}</p></article>`).join('')}</div>
          </div>
          <div class="cred-block">
            <p class="eyebrow">CERTIFICATIONS</p>
            <ul class="cert-list">${certifications.map(c=>`<li><strong>${c.name}</strong><span>${c.issuer}</span></li>`).join('')}</ul>
          </div>
        </div>
      </section>
      <section class="contact section-padding" id="contact">
        <div class="contact-grid" aria-hidden="true"></div>
        <p class="eyebrow reveal">OPEN TO SWE &amp; ML INTERNSHIPS</p>
        <h2 class="reveal"><span class="serif">Have a hard problem?</span><br>Let’s build something<span class="orange">.</span></h2>
        <p class="reveal">Internships, research collaborations, or an interesting systems question.<br>Reach me at <a class="inline-email" href="mailto:${profile.email}">${profile.email}</a> or drop a note below.</p>
        <button class="button button-dark contact-open reveal">Start a conversation ${arrow}</button>
        <div class="contact-links reveal">${profile.links.filter(l=>l.href.startsWith('http')).map(l=>`<a href="${l.href}" target="_blank" rel="noopener noreferrer">${l.label} ↗</a>`).join('')}</div>
        <div class="contact-doodle" aria-hidden="true">${star}</div>
      </section>
    </main>
    <footer><a class="wordmark" href="#home">${star}<span>${profile.wordmark}.</span></a><span>${profile.domain.toUpperCase()} · ${profile.location.toUpperCase()}</span><a class="back-top" href="#home">Back to top ↑</a><small>© ${new Date().getFullYear()} ${profile.name} · Built with curiosity and benchmarks</small><button class="footer-motion">Pause motion</button></footer>
  </div>
  <dialog class="project-dialog" aria-labelledby="project-dialog-title"><button class="dialog-close" aria-label="Close project">×</button><div class="dialog-body"></div></dialog>
  <dialog class="contact-dialog" aria-labelledby="contact-title"><button class="dialog-close" aria-label="Close contact">×</button><p class="eyebrow">SAY HELLO</p><h2 id="contact-title"><span class="serif">Every good build</span><br>starts with a note.</h2><p class="contact-explainer"></p><form id="contact-form"><label>Your name<input name="name" autocomplete="name" required placeholder="How should I call you?" maxlength="100" /></label><label>Your email<input name="email" type="email" autocomplete="email" required placeholder="you@example.com" maxlength="200" /></label><label>What’s on your mind?<textarea name="message" rows="4" required placeholder="Internship, collaboration, or a question about a project…" maxlength="5000"></textarea></label><button class="button button-dark" type="submit"></button><p class="contact-status" role="status" aria-live="polite"></p></form></dialog>`;
}

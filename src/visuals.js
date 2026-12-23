export const arrow = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" stroke="currentColor" stroke-width="1.6"/></svg>';
export const star = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M45 0h10v32L78 9l7 7-23 24h33v10H62l23 24-7 7-23-23v32H45V58L22 81l-7-7 23-24H5V40h33L15 16l7-7 23 23z" fill="currentColor"/></svg>';

const chrome = label => `<div class="tech-chrome"><span><i></i><i></i><i></i></span><small>${label}</small><b>↗</b></div>`;

function projectWindow(kind) {
  if (kind === 'tatsahayak') {
    return `${chrome('tatsahayk.in / coastal hazard dashboard')}
    <div class="tat-app">
      <div class="tat-stats">
        <div><span>DistilBERT Acc.</span><b>98.96%</b></div>
        <div><span>Hazard Classes</span><b>06</b></div>
        <div><span>Feed Harvest</span><b>15 min</b></div>
      </div>
      <div class="tat-body">
        <div class="tat-map">
          <div class="map-grid"></div>
          <span class="map-zone zone-a"></span>
          <span class="map-zone zone-b"></span>
          <span class="map-pin pin-1" title="Cyclone report"></span>
          <span class="map-pin pin-2" title="Storm surge"></span>
          <span class="map-pin pin-3" title="High waves"></span>
          <small>POSTGIS · RED ZONES</small>
        </div>
        <div class="tat-feed">
          <div class="feed-item"><b>Storm Surge</b><span class="badge-ok">VERIFIED</span><small>Nova Pro + Weather</small></div>
          <div class="feed-item"><b>High Waves</b><span class="badge-ok">VERIFIED</span><small>Rekognition + News</small></div>
          <div class="feed-item"><b>Relocation Plan</b><span class="badge-info">SDMA PDF</span><small>APScheduler job</small></div>
        </div>
      </div>
    </div>`;
  }
  if (kind === 'macmpi') {
    return `${chrome('macMpi / apple silicon benchmark')}
    <div class="mpi-app">
      <div class="mpi-head"><span>MPIRUN -N 2 ./BENCHMARK_SHM</span><b class="mpi-tag">C11 · XNU</b></div>
      <div class="mpi-hero-metric">
        <div><small>SHM P2P BANDWIDTH</small><strong>102.99 <em>GB/s</em></strong></div>
        <div class="mpi-meta-col"><span>64 MiB POSIX slab</span><span>64-byte Unix header</span><span>kqueue async engine</span></div>
      </div>
      <div class="mpi-compare">
        <small>17.1 GFLOP DISTRIBUTED MATMUL</small>
        <div class="mpi-bar-row"><code>macMPI</code><span class="mpi-track"><i style="width:99.7%"></i></span><b>17.21 s</b></div>
        <div class="mpi-bar-row"><code>OpenMPI</code><span class="mpi-track alt"><i style="width:100%"></i></span><b>17.25 s</b></div>
      </div>
      <div class="mpi-cmd"><span>$</span> ./build/mpirun -n 4 ./build/test_engine <i></i></div>
    </div>`;
  }
  if (kind === 'fuzzy') {
    return `${chrome('FuzzyForest / entity resolution pipeline')}
    <div class="ff-app">
      <div class="ff-stats">
        <div><span>Records</span><b>25M+</b></div>
        <div><span>Pruned</span><b>99.99%</b></div>
        <div><span>Recall</span><b>99.74%</b></div>
        <div class="ff-accent"><span>F0.5 Score</span><b>0.9986</b></div>
      </div>
      <div class="ff-stages">
        <div><span>01</span><code>Normalize &amp; transliterate</code><b>8+ Indic scripts</b></div>
        <div><span>02</span><code>6-stage blocking</code><b>TF-IDF + FAISS IVFFlat</b></div>
        <div><span>03</span><code>LightGBM scorer</code><b>27 features · e5-small</b></div>
        <div><span>04</span><code>Threshold sweep</code><b>7.6M labeled pairs</b></div>
      </div>
      <div class="ff-foot"><span>AWS S3 · SAGEMAKER · EC2</span><b>5:1 HARD-NEGATIVE MINING</b></div>
    </div>`;
  }
  if (kind === 'nbeats') {
    return `${chrome('NBeatsXTransformer / aep load forecasting')}
    <div class="nb-app">
      <div class="nb-head">
        <div><small>121K HOURLY AEP · 5 SEEDS</small><strong>0.608% <em>MAPE</em></strong></div>
        <span class="nb-pill">p &lt; 0.001</span>
      </div>
      <div class="nb-bars">
        <div><code>NBeatsXTransformer</code><span class="nb-track win"><i style="width:66.8%"></i></span><b>0.608%</b></div>
        <div><code>Standalone LSTM</code><span class="nb-track"><i style="width:70.5%"></i></span><b>0.642%</b></div>
        <div><code>TFT Baseline</code><span class="nb-track"><i style="width:83.5%"></i></span><b>0.760%</b></div>
        <div><code>w/o N-BEATS</code><span class="nb-track abl"><i style="width:100%"></i></span><b>0.910%</b></div>
      </div>
      <div class="nb-foot"><span>1.05M PARAMS · N-BEATS → TRANSFORMER → LSTM</span><span>SHAP + ATTENTION</span></div>
    </div>`;
  }
  return `${chrome('Aegis / whatsapp zero-ui risk operator')}
  <div class="ae-app">
    <div class="ae-chat">
      <small>WHATSAPP CONTROL PLANE</small>
      <div class="ae-bubble user">Pause COD above ₹4,000 if address is fuzzy</div>
      <div class="ae-bubble bot"><b>Gemini → Pydantic rule active</b><code>if cod &amp;&amp; amount &gt; 4000 → REQUIRE_PREPAY</code></div>
    </div>
    <div class="ae-metrics">
      <div><span>XGBoost Classes</span><b>Safe · Fraud · RTO</b></div>
      <div><span>Block Threshold</span><b>0.71 (profit curve)</b></div>
      <div class="ae-lift"><span>COD Validation Profit</span><b>₹6.49L → ₹6.72L</b></div>
    </div>
  </div>`;
}

const artLabels = {
  tatsahayak: 'REACT · FASTAPI · POSTGIS · DISTILBERT',
  macmpi: 'C11 · KQUEUE · POSIX SHM · COLLECTIVES',
  fuzzy: 'FAISS · MULTILINGUAL-E5 · LIGHTGBM',
  nbeats: 'PYTORCH · N-BEATS · TRANSFORMER · SHAP',
  aegis: 'FASTAPI · GEMINI · TWILIO · XGBOOST',
};

export const art = kind => `<div class="tech-art tech-${kind}"><div class="tech-window">${projectWindow(kind)}</div><span class="tech-art-label">${artLabels[kind] || ''}</span></div>`;

export function chapterArtwork(kind) {
  const stage = kind === 'spark' ? 0 : kind === 'loop' ? 1 : 2;
  const labels = ['lvh_ensemble.py', 'macmpi / engine.c', 'paperdesk / pipeline.py'];
  const lines = [
    ['ensemble = [RF, XGB, LogReg]', 'acc=96.01%  spec=99.84%', '// PTB-XL · 21,837 ECGs'],
    ['./mpirun -n 2 ./benchmark_shm', 'p2p_bw = 102.99 GB/s', '// 64 MiB POSIX SHM slabs'],
    ['extract_metadata(paper.pdf)', 'grobid + tesseract_ocr()', '// 2 manuscripts under review'],
  ];
  const tags = ['MNIT JAIPUR · 2025', 'SYSTEMS & SCALE · 2026', 'RESEARCH · NOW'];
  return `<div class="chapter-editor"><div class="editor-chrome"><i></i><i></i><i></i><span>${labels[stage]}</span></div><div class="editor-lines">${lines[stage].map((line,i)=>`<div><span>0${i+1}</span><code>${line}</code></div>`).join('')}</div><div class="editor-bottom"><span>CHAPTER 0${stage+1}</span><b>${tags[stage]}</b></div></div>`;
}

export const cinema = `
  <section class="cinema-track" id="playground" aria-label="From hypothesis to deployed system: a scroll story">
    <div class="cinema-pin">
      <div class="cinema-panel">
        <div class="cinema-grid"></div><div class="cinema-grain"></div>
        <div class="cinema-top"><span><i></i> FROM HYPOTHESIS TO DEPLOYED SYSTEM</span><span class="cinema-counter">01 / 03</span></div>
        <div class="cinema-title"><span class="cinema-kicker">THE BUILD PROCESS</span><h2><span class="cinema-line">First, the question.</span><em class="cinema-subline">Measure before you claim.</em></h2></div>
        <div class="cinema-stage" aria-hidden="true">
          <svg class="cinema-wires" viewBox="0 0 1000 650" fill="none"><path d="M190 160C400 160 340 325 500 325S650 140 820 140M180 490C370 490 330 325 500 325S650 500 820 500"/><path class="wire-flow" d="M190 160C400 160 340 325 500 325S650 140 820 140M180 490C370 490 330 325 500 325S650 500 820 500"/></svg>
          <div class="idea-seed"><span class="code-seed">&lt;/&gt;</span></div>
          <div class="thought-card thought-a"><small>01 / CONSTRAINT</small><b>Where is the<br><em>bottleneck?</em></b><span class="thought-dot"></span></div>
          <div class="thought-card thought-b"><span class="note-label">02 / BENCHMARK</span><div class="thought-scribble"><svg viewBox="0 0 180 80"><path d="M10 55Q45-10 65 40T120 35T165 25M23 65Q80 35 158 62"/></svg></div><small>ABLATE, TEST, COMPARE.</small></div>
          <div class="thought-card thought-c"><div class="mini-stack"><b>DATA</b><i>↓</i><b>MODEL</b><i>↓</i><b>SYS</b></div><span>03 / ARCHITECTURE</span></div>
          <div class="thought-card thought-d"><span>04 / VALIDATION</span><b>Build. Ablate.<br>Ship.<span>↗</span></b><div class="thought-meter"><i></i></div></div>
          <div class="floating-token token-code">&lt;/&gt;</div><div class="floating-token token-star">✳</div><div class="floating-token token-dot"></div>
        </div>
        <div class="cinema-bottom"><div class="cinema-steps"><span class="active">01 / QUESTION</span><span>02 / ARCHITECT</span><span>03 / PROVE</span></div><div class="cinema-controls"><span>SCROLL TO UNFOLD ↓</span><button class="motion-toggle" aria-label="Pause animations" aria-pressed="false"><span class="pause-icon">Ⅱ</span></button></div></div>
        <div class="cinema-progress"><i></i></div>
      </div>
    </div>
  </section>`;

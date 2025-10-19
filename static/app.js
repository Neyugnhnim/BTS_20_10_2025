// Randomize slight drift for sparkles
(function initSparkles(){
  document.querySelectorAll('.spark').forEach((el) => {
    const dx = (Math.random() * 80 - 40).toFixed(1); // -40..40 px
    const dy = (Math.random() * -80 - 10).toFixed(1); // -10..-90 px
    el.style.setProperty('--dx', `${dx}px`);
    el.style.setProperty('--dy', `${dy}px`);
  });
})();

// Auto audio: attempt autoplay; if blocked, start on first interaction anywhere
(function initAudio(){
  const audio = document.getElementById('bgm');
  const btn = document.getElementById('audioToggle');
  if (!audio) return;
  const tryPlay = async () => {
    try { await audio.play(); cleanup(); } catch (_) { /* wait for gesture */ }
  };
  const onInteract = async () => {
    try { await audio.play(); cleanup(); } catch (_) { /* ignore */ }
  };
  function cleanup(){
    window.removeEventListener('click', onInteract);
    window.removeEventListener('touchstart', onInteract, { passive: true });
    if (btn) btn.style.display = 'none';
  }
  window.addEventListener('click', onInteract);
  window.addEventListener('touchstart', onInteract, { passive: true });
  tryPlay();
})();

(function bootstrap(){
  const messages = (window.__WISHES__ || []).slice();
  const ringsWrap = document.getElementById('rings');
  const lanesWrap = document.getElementById('lanes');
  if (ringsWrap && messages.length){
    initRings(messages, ringsWrap);
    return;
  }
  if (lanesWrap && messages.length){
    initTicker(messages, lanesWrap);
  }
})();

// Place greetings around 3 circular rings and animate rotation (unified, no side split)
function initRings(messages, ringsWrap){
  const rings = Array.from(ringsWrap.querySelectorAll('.ring'));
  if (!rings.length) return;

  // Duplicate messages so each ring is filled generously
  const perRing = Math.max(10, Math.ceil(messages.length / rings.length));

  rings.forEach((ringEl, rIdx) => {
    const radius = parseFloat(ringEl.getAttribute('data-radius') || '140');
    const speedDeg = parseFloat(ringEl.getAttribute('data-speed') || '12'); // deg per second

    const pool = [];
    for (let i = 0; i < perRing; i++){
      const m = messages[(rIdx*perRing + i) % messages.length];
      pool.push(m);
    }

    const words = pool.map((text) => {
      const el = document.createElement('span');
      el.className = 'word';
      el.textContent = text;
      ringEl.appendChild(el);
      return el;
    });

    function layout(now){
      const t = now/1000;
      const rect = ringEl.getBoundingClientRect();
      const cx = rect.width/2;
      const cy = rect.height/2;
      const baseGapPx = 160; // extra space between sentences
      const rot = (t * (speedDeg * Math.PI/180)) * (rIdx % 2 === 0 ? 1 : -1);

      let theta = rot;
      for (let i = 0; i < words.length; i++){
        const el = words[i];
        const wpx = el.getBoundingClientRect().width;
        const arcLength = wpx + baseGapPx;
        const dTheta = arcLength / radius; // radians
        const ang = theta;
        const x = cx + Math.cos(ang) * radius;
        const y = cy + Math.sin(ang) * radius * 0.55; // oval squash
        el.style.left = x + 'px';
        el.style.top = y + 'px';
        el.style.transform = 'translate(-50%, -50%)';
        theta += dTheta;
        if (theta > rot + Math.PI * 2) theta = rot + (theta - (rot + Math.PI * 2));
      }
      requestAnimationFrame(layout);
    }
    requestAnimationFrame(layout);
  });
}

// Fallback: 3-row ticker (unused if rings exist)
function initTicker(messages, lanesWrap){
  const lanes = Array.from(lanesWrap.querySelectorAll('.lane'));
  if (lanes.length !== 3) return;
  const shuffled = messages.slice().sort(() => Math.random() - 0.5);
  const laneMsgs = [[], [], []];
  shuffled.forEach((m, i) => laneMsgs[i % 3].push(m));

  lanes.forEach((laneEl, idx) => {
    const msgs = laneMsgs[idx];
    const speed = 60 + Math.random()*30; // px/s
    const amp = 6 + Math.random()*6;
    const period = 3.5 + Math.random()*2;
    const items = msgs.concat(msgs.slice(0, Math.max(0, 6 - msgs.length)));
    const bubbles = [];
    items.forEach((t) => {
      const span = document.createElement('span');
      span.className = 'bubble';
      span.textContent = t;
      laneEl.appendChild(span);
      bubbles.push(span);
    });
    let x = laneEl.clientWidth + 20;
    bubbles.forEach((b) => {
      const w = b.getBoundingClientRect().width + 48;
      b.style.left = x + 'px';
      x += w;
    });
    let last = performance.now();
    function step(now){
      const dt = (now - last)/1000; last = now;
      const t = now/1000;
      for (const b of bubbles){
        const bx = (parseFloat(b.style.left)||0) - speed*dt;
        const yOffset = Math.sin((bx/100) + t*(2*Math.PI/period)) * amp;
        b.style.left = bx + 'px';
        b.style.transform = `translateY(calc(-50% + ${yOffset}px))`;
        const bw = b.getBoundingClientRect().width + 48;
        if (bx + bw < -20){
          const maxRight = Math.max(...bubbles.map(el => (parseFloat(el.style.left)||0) + el.getBoundingClientRect().width + 48));
          b.style.left = (maxRight + 24) + 'px';
        }
      }
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

// Hero clouds: each pass crosses the sky at a fresh random speed, so they drift
// apart and overtake each other instead of moving in lockstep.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const sky = document.querySelector('.sky');
  if (!sky || !sky.animate) return;

  const MIN_SPEED = 6, MAX_SPEED = 45; // px per second
  const GAP = 5;                       // keep every cloud at least this much faster/slower than the rest
  const speeds = new Map();

  function pickSpeed(el) {
    let s, tries = 0;
    do {
      s = MIN_SPEED + Math.random() * (MAX_SPEED - MIN_SPEED);
    } while (++tries < 30 && [...speeds].some(([o, v]) => o !== el && Math.abs(v - s) < GAP));
    speeds.set(el, s);
    return s;
  }

  function pass(el, startFrac) {
    const from = -el.offsetWidth - 20, to = sky.clientWidth + 20;
    const speed = pickSpeed(el);
    const duration = (to - from) / speed * 1000;
    const anim = el.animate(
      [{ transform: `translateX(${from}px)` }, { transform: `translateX(${to}px)` }],
      { duration, easing: 'linear', fill: 'forwards' });
    anim.currentTime = startFrac * duration;
    anim.onfinish = () => { pass(el, 0); anim.cancel(); };
  }

  // first pass starts part way across so the sky isn't empty on load
  sky.querySelectorAll('.px-cloud, .px-cloud2').forEach(el => pass(el, Math.random()));
})();

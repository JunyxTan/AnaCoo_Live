(() => {
  const track = document.querySelector('#jb-stories .jb-track');
  if (!track || track.children.length < 2) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  let stopped = false;
  let timer;

  function advance() {
    const stride = track.children[1].offsetLeft - track.children[0].offsetLeft;
    const next = (Math.round(track.scrollLeft / stride) + 1) * stride;
    const limit = track.scrollWidth - track.clientWidth;
    track.scrollTo({left: next > limit + 1 ? 0 : next, behavior: 'smooth'});
  }

  function schedule() {
    clearInterval(timer);
    if (visible && !stopped && !reduced.matches && !document.hidden &&
        !track.matches(':hover, :focus-within')) {
      timer = setInterval(advance, 9500);
    }
  }

  // Leave the reader in control after a swipe, keyboard focus or manual scroll.
  function stop() {
    stopped = true;
    schedule();
  }
  for (const event of ['pointerdown', 'focusin', 'wheel']) {
    track.addEventListener(event, stop, {passive:true});
  }
  track.addEventListener('mouseenter', () => clearInterval(timer));
  track.addEventListener('mouseleave', schedule);
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', schedule);
  new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= 0.4;
    schedule();
  }, {threshold:0.4}).observe(track);
})();

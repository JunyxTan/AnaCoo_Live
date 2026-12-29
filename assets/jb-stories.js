(() => {
  const section = document.getElementById('jb-stories');
  const track = section.querySelector('.jb-track');
  const controls = section.querySelector('.jb-actions div');
  const [previous, pause, next] = controls.children;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduced.matches;
  let visible = false;
  let timer;

  function move(direction) {
    const limit = track.scrollWidth - track.clientWidth;
    const stride = track.children[1].offsetLeft - track.children[0].offsetLeft;
    let left = (Math.round(track.scrollLeft / stride) + direction) * stride;
    if (left > limit + 1) left = 0;
    if (left < 0) left = limit;
    track.scrollTo({left, behavior: reduced.matches ? 'instant' : 'smooth'});
  }

  function schedule() {
    clearInterval(timer);
    pause.setAttribute('aria-pressed', String(paused));
    if (visible && !paused && !document.hidden && !track.matches(':hover, :focus-within')) {
      timer = setInterval(() => move(1), 9500);
    }
  }

  function stop() {
    paused = true;
    schedule();
  }
  previous.onclick = () => { stop(); move(-1); };
  next.onclick = () => { stop(); move(1); };
  pause.onclick = () => { paused = !paused; schedule(); };
  for (const event of ['pointerdown', 'focusin', 'wheel']) {
    track.addEventListener(event, stop, {passive:true});
  }
  track.addEventListener('mouseenter', () => clearInterval(timer));
  track.addEventListener('mouseleave', schedule);
  track.addEventListener('focusout', () => requestAnimationFrame(schedule));
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', stop);
  controls.hidden = false;
  schedule();
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  }, {threshold:0.4}).observe(track);
})();

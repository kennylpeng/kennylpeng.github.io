(() => {
  const canvas = document.getElementById('concept-sphere');
  const concepts = window.uceSiteData.hero.concepts;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const radius = 463; // Design coordinates on a 1000 × 1000 canvas
  const angularSpeed = .14124; // Radians per second.
  const clampSpeed = speed => Math.max(-4, Math.min(4, speed));
  const screenRadius = () => canvas.clientWidth * radius / 1000;
  let draw = makeSphereRenderer(canvas, concepts);
  let yaw = 0, pitch = .36, vx = 0, vy = 0;
  let drag = null, frame = 0, last = null;
  let visible = true, paused = motion.matches;

  function requestDraw() {
    if (visible && !frame) frame = requestAnimationFrame(animate);
  }

  function animate(now) {
    frame = 0;
    if (!visible) return;
    const dt = last === null ? 0 : (now - last) / 1000;
    last = now;
    if (!drag) {
      if (!paused) yaw += angularSpeed * dt * Math.sign(Math.cos(pitch));
      const decay = Math.exp(-dt * 3);
      yaw += vx * (1 - decay) / 3;
      pitch += vy * (1 - decay) / 3;
      vx *= decay;
      vy *= decay;
    }
    draw(radius, pitch, yaw);
    if (!drag && (!paused || Math.hypot(vx, vy) > .001)) requestDraw();
    else last = null;
  }

  function onSphere(event) {
    const rect = canvas.getBoundingClientRect();
    return Math.hypot(event.clientX - rect.left - rect.width / 2,
                      event.clientY - rect.top - rect.height / 2) <= screenRadius();
  }

  canvas.addEventListener('pointerdown', event => {
    if (drag || event.button !== 0 || !onSphere(event)) return;
    canvas.setPointerCapture(event.pointerId);
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, time: event.timeStamp };
    vx = vy = 0;
  });
  canvas.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) return;
    // Reserve vertical swipes for page scrolling on touch screens.
    if (event.pointerType === 'touch' && !drag.horizontal) {
      const dx = Math.abs(event.clientX - drag.x);
      if (dx < 8 || dx <= Math.abs(event.clientY - drag.y)) return;
      drag.horizontal = true;
    }
    const dx = (event.clientX - drag.x) * Math.sign(Math.cos(pitch)) / screenRadius();
    const dy = (drag.y - event.clientY) / screenRadius();
    yaw += dx;
    pitch += dy;
    const dt = Math.max(.008, (event.timeStamp - drag.time) / 1000);
    vx = clampSpeed(dx / dt);
    vy = clampSpeed(dy / dt);
    drag.x = event.clientX;
    drag.y = event.clientY;
    drag.time = event.timeStamp;
    requestDraw();
  });
  function release(event) {
    if (event.pointerId !== drag?.id) return;
    if (motion.matches || event.type !== 'pointerup' || event.timeStamp - drag.time > 90) vx = vy = 0;
    drag = null;
    last = null;
    requestDraw();
  }
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) canvas.addEventListener(type, release);
  canvas.addEventListener('keydown', event => {
    switch (event.key) {
      case 'ArrowUp': pitch += .13; break;
      case 'ArrowDown': pitch -= .13; break;
      case 'ArrowRight': yaw += .13 * Math.sign(Math.cos(pitch)); break;
      case 'ArrowLeft': yaw -= .13 * Math.sign(Math.cos(pitch)); break;
      case ' ': paused = !paused; break;
      default: return;
    }
    event.preventDefault();
    vx = vy = 0;
    requestDraw();
  });
  motion.addEventListener('change', () => {
    paused = motion.matches;
    vx = vy = 0;
    requestDraw();
  });
  canvas.addEventListener('webglcontextlost', event => event.preventDefault());
  canvas.addEventListener('webglcontextrestored', () => {
    draw = makeSphereRenderer(canvas, concepts);
    requestDraw();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    last = null;
    requestDraw();
  }).observe(canvas);
  new ResizeObserver(() => {
    const limit = canvas.dataset.renderer === 'canvas' ? 800 : 1600;
    const size = Math.min(limit, Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2)));
    if (canvas.width !== size || canvas.height !== size) canvas.width = canvas.height = size;
    requestDraw();
  }).observe(canvas);
  requestDraw();
})();

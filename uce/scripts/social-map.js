function initializeSocialMap(data) {
  const stage = document.getElementById('social-map');
  const world = stage.querySelector('.social-map-world');
  const detail = document.getElementById('social-map-detail');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const width = 1100, height = 760;
  const roots = data.concepts.map(concept => Math.sqrt(concept.prevalence_percent));
  const minRoot = Math.min(...roots), rootRange = Math.max(...roots) - minRoot;
  const xs = data.concepts.map(concept => concept.x), ys = data.concepts.map(concept => concept.y);
  const xMin = Math.min(...xs), xRange = Math.max(...xs) - xMin;
  const yMin = Math.min(...ys), yRange = Math.max(...ys) - yMin;
  const items = [];
  let view = { x: 0, y: 0, scale: 1 };
  let camera = { ...view };
  let target = { ...view };
  let currentIndex = 0;
  let pointer = null;
  let pointerFrame = null;
  let animation = null;
  let previousTime = null;
  const percent = value => `${Number(value.toFixed(2))}%`;

  function select(item) {
    currentIndex = item.index;
    for (const other of items) {
      other.tag.tabIndex = other === item ? 0 : -1;
      other.tag.setAttribute('aria-pressed', String(other === item));
    }
    const c = item.concept;
    detail.textContent = `${c.post_versions.toLocaleString('en-US')} posts (${percent(c.prevalence_percent)})`;
  }

  data.concepts.forEach((concept, index) => {
    const weight = (roots[index] - minRoot) / rootRange;
    const tag = document.createElement('button');
    tag.type = 'button';
    tag.className = 'concept-box social-map-tag';
    tag.textContent = concept.display_label || concept.label;
    tag.dataset.conceptId = concept.concept_id;
    tag.style.fontSize = `${12 + weight * 16}px`;
    tag.tabIndex = index === 0 ? 0 : -1;
    tag.setAttribute('aria-pressed', 'false');
    tag.setAttribute('aria-label', `${concept.label}: ${percent(concept.prevalence_percent)} of post versions. UCE Concept ${concept.concept_id}, uce-gemma.`);
    const x = 140 + (concept.x - xMin) / xRange * (width - 280);
    const y = 50 + (1 - (concept.y - yMin) / yRange) * (height - 100);
    const item = { concept, index, tag, weight, x, y };
    tag.style.left = `${x}px`;
    tag.style.top = `${y}px`;
    tag.style.zIndex = Math.round(weight * 10);
    tag.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'touch') select(item);
    });
    tag.addEventListener('click', () => {
      select(item);
      if (!pointer) magnify(view.x + item.x * view.scale, view.y + item.y * view.scale);
    });
    tag.addEventListener('focus', () => {
      select(item);
      if (tag.matches(':focus-visible')) magnify(view.x + item.x * view.scale, view.y + item.y * view.scale);
    });
    items.push(item);
    world.append(tag);
  });
  for (const item of items) {
    item.width = item.tag.offsetWidth;
    item.height = item.tag.offsetHeight;
  }
  const contentBounds = {
    left: Math.min(...items.map(item => item.x - item.width / 2)),
    right: Math.max(...items.map(item => item.x + item.width / 2)),
    top: Math.min(...items.map(item => item.y - item.height / 2)),
    bottom: Math.max(...items.map(item => item.y + item.height / 2)),
  };

  function renderCamera() {
    world.style.transform = `translate(${camera.x}px, ${camera.y}px) scale(${camera.scale})`;
    world.style.setProperty('--social-tag-scale', view.scale / camera.scale);
  }

  function scheduleAnimation() {
    if (animation === null) animation = requestAnimationFrame(animate);
  }

  function animate(time) {
    const elapsed = previousTime === null ? 16 : Math.min(time - previousTime, 32);
    previousTime = time;
    const blend = reducedMotion.matches ? 1 : 1 - Math.exp(-elapsed / 110);
    let moving = false;
    for (const key of ['x', 'y', 'scale']) {
      camera[key] += (target[key] - camera[key]) * blend;
      if (Math.abs(target[key] - camera[key]) < .0001) camera[key] = target[key];
      else moving = true;
    }
    renderCamera();
    if (moving) animation = requestAnimationFrame(animate);
    else { animation = previousTime = null; }
  }

  function clearFocus(instant = false) {
    pointer = null;
    target = { ...view };
    if (instant) {
      if (animation !== null) cancelAnimationFrame(animation);
      animation = previousTime = null;
      camera = { ...view };
      renderCamera();
    } else scheduleAnimation();
  }

  function magnify(px, py) {
    pointer = { x: px, y: py };
    // Zoom positions around the pointer; renderCamera counter-scales each tag
    // so its screen size stays fixed while distances increase.
    const zoom = 2.5;
    target = { scale: view.scale * zoom,
      x: px - (px - view.x) * zoom,
      y: py - (py - view.y) * zoom };
    scheduleAnimation();
  }

  stage.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch') return;
    const bounds = stage.getBoundingClientRect();
    pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    if (pointerFrame === null) pointerFrame = requestAnimationFrame(() => {
      pointerFrame = null;
      if (pointer) magnify(pointer.x, pointer.y);
    });
  });
  stage.addEventListener('pointerleave', event => { if (event.pointerType !== 'touch') clearFocus(); });
  stage.addEventListener('click', event => {
    if (event.target.closest('button')) return;
    const rect = stage.getBoundingClientRect();
    magnify(event.clientX - rect.left, event.clientY - rect.top);
  });
  stage.addEventListener('keydown', event => {
    if (event.key === 'Escape') { clearFocus(); stage.focus({ preventScroll: true }); return; }
    let next;
    if (event.key === 'Home') next = items[0];
    if (event.key === 'End') next = items.at(-1);
    if (event.key.startsWith('Arrow')) {
      const from = items[currentIndex];
      const horizontal = event.key === 'ArrowLeft' || event.key === 'ArrowRight';
      const direction = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : -1;
      next = items.filter(item => (horizontal ? item.x - from.x : item.y - from.y) * direction > 0)
        .sort((a, b) => {
          const cost = item => Math.hypot(item.x - from.x, item.y - from.y) +
            Math.abs(horizontal ? item.y - from.y : item.x - from.x);
          return cost(a) - cost(b);
        })[0];
    }
    if (next) {
      event.preventDefault();
      for (const item of items) item.tag.tabIndex = item === next ? 0 : -1;
      next.tag.focus({ preventScroll: true });
    }
    if ((event.key === 'Enter' || event.key === ' ') && event.target === stage) {
      event.preventDefault(); items[currentIndex].tag.click();
    }
  });
  stage.addEventListener('focusout', event => { if (!stage.contains(event.relatedTarget)) clearFocus(); });
  document.addEventListener('pointerdown', event => { if (!stage.contains(event.target)) clearFocus(); });
  function fitView() {
    clearFocus(true);
    const contentWidth = contentBounds.right - contentBounds.left;
    const contentHeight = contentBounds.bottom - contentBounds.top;
    const scale = (stage.clientWidth - 8) / contentWidth;
    stage.style.minHeight = `${Math.ceil(contentHeight * scale + 8)}px`;
    view = { scale, x: 4 - contentBounds.left * scale,
      y: (stage.clientHeight - contentHeight * scale) / 2 - contentBounds.top * scale };
    camera = target = { ...view };
    renderCamera();
  }
  // fitView can change the map's minimum height. Apply it outside the observer callback.
  new ResizeObserver(() => requestAnimationFrame(fitView)).observe(stage);
  fitView();
  select(items[0]);
}

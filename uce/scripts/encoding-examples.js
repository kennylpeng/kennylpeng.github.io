(() => {
  const { concepts, dimensions, examples } = window.uceSiteData.encoding;
  const figure = document.querySelector('.encoding-example');
  const carousel = figure.querySelector('.encoding-input');
  const dots = carousel.querySelector('.encoding-dots');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const content = figure.querySelector('.encoding-content');
  const vector = figure.querySelector('.encoding-vector');
  const count = figure.querySelector('.encoding-count');

  // Keep the same coordinates in view when the input changes.
  const rows = concepts.map(({ id, label }) => {
    const row = document.createElement('li');
    const bit = document.createElement('span');
    bit.className = 'cell';
    bit.setAttribute('role', 'img');
    const tag = document.createElement('span');
    tag.className = 'concept-box';
    tag.textContent = label;
    row.append(bit, tag);
    vector.append(row);
    return { id, row, bit };
  });

  // The slides share a grid cell, so switching to the painting never moves the controls.
  const slides = examples.map((example, i) => {
    const slide = document.createElement('div');
    slide.className = 'encoding-slide';
    slide.setAttribute('role', 'group');
    slide.setAttribute('aria-label', `${example.name}, ${i + 1} of ${examples.length}`);
    const input = document.createElement(example.image ? 'img' : 'q');
    if (example.image) {
      input.src = example.image;
      input.alt = example.alt;
      input.draggable = false;
    } else {
      input.textContent = example.text;
      if (example.format === 'verse') input.className = 'verse';
      if (example.format === 'math') {
        renderMathInElement(input, { delimiters: [{ left: '$', right: '$', display: false }] });
      }
    }
    slide.append(input);
    content.append(slide);

    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', `Show ${example.name.toLowerCase()} input`);
    dot.title = example.name;
    dot.addEventListener('click', () => navigate(i - current));
    dots.append(dot);
    return slide;
  });

  let current = 0;
  let visible = false;
  let timer;

  function show(offset) {
    const previous = current;
    current = (current + offset + examples.length) % examples.length;
    const example = examples[current];
    slides.forEach((slide, i) => {
      slide.getAnimations().forEach(animation => animation.cancel());
      slide.setAttribute('aria-hidden', String(i !== current));
      if (i === current) dots.children[i].setAttribute('aria-current', 'true');
      else dots.children[i].removeAttribute('aria-current');
    });
    if (previous !== current && !motion.matches) {
      const shift = Math.sign(offset) * 32;
      const timing = { duration: 420, easing: 'ease-in-out' };
      slides[previous].animate({
        visibility: ['visible', 'visible'], opacity: [1, 0, 0],
        transform: ['none', `translateX(${-shift}px)`]
      }, timing);
      slides[current].animate({
        opacity: [0, 0, 1], transform: [`translateX(${shift}px)`, 'none']
      }, timing);
    }
    for (const { id, row, bit } of rows) {
      const active = example.active.includes(id);
      bit.setAttribute('aria-label', active ? 'Active (1)' : 'Inactive (0)');
      row.classList.toggle('inactive', !active);
    }
    count.textContent = `(${example.active.length}/${dimensions.toLocaleString('en-US')} active)`;
  }

  function schedule() {
    clearTimeout(timer);
    content.setAttribute('aria-live', motion.matches ? 'polite' : 'off');
    if (!motion.matches && visible && !document.hidden) {
      timer = setTimeout(() => navigate(1), 3000);
    }
  }

  function navigate(offset) {
    show(offset);
    schedule();
  }

  carousel.querySelector('.encoding-prev').addEventListener('click', () => navigate(-1));
  carousel.querySelector('.encoding-next').addEventListener('click', () => navigate(1));
  carousel.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    navigate(event.key === 'ArrowRight' ? 1 : -1);
    if (dots.contains(event.target)) dots.children[current].focus({ preventScroll: true });
  });

  let startX;
  content.addEventListener('pointerdown', event => {
    if (event.isPrimary && event.pointerType !== 'mouse') startX = event.clientX;
  });
  content.addEventListener('pointercancel', () => { startX = undefined; });
  content.addEventListener('pointerup', event => {
    if (!event.isPrimary || startX === undefined) return;
    const distance = startX - event.clientX;
    startX = undefined;
    if (Math.abs(distance) > 36) navigate(Math.sign(distance));
  });

  show(0);
  motion.addEventListener('change', schedule);
  document.addEventListener('visibilitychange', schedule);
  new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= .5;
    schedule();
  }, { threshold: .5 }).observe(carousel);
})();

function initializeSite() {
  const { hero: heroData, interviews: interviewData, artwork: artworkData, tweets: tweetData, math: mathData, headlineRegression: headlineResults, headlineExamples, social: socialData, shakespeare: shakespeareData } = window.uceSiteData;

  const artwork = artworkData.concepts;
  initializeSocialMap(socialData);
  initializeShakespeare(shakespeareData);

{
  const interviews = Object.fromEntries(interviewData.concepts.map(concept =>
    [concept.label, concept.examples.map(example => example.response)]));
  const buttons = document.getElementById('interview-concepts');
  const examples = document.getElementById('interview-examples');

  Object.entries(interviews).forEach(([concept, responses]) => {
    const label = concept.replace(/\([^)]*\)/g, '').replace(/, especially\b.*/i, '').trim();
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'concept-box';
    button.textContent = label;
    button.setAttribute('aria-pressed', 'false');
    button.addEventListener('click', () => {
      for (const other of buttons.children) {
        other.setAttribute('aria-pressed', String(other === button));
        if (other === button) other.setAttribute('aria-current', 'true');
        else other.removeAttribute('aria-current');
      }
      examples.replaceChildren(...responses.map((response, index) => {
        const box = document.createElement('div');
        box.textContent = response;
        box.tabIndex = 0;
        box.setAttribute('aria-label', `${label} — example ${index + 1}`);
        return box;
      }));
      examples.setAttribute('aria-label', `${label} interview examples`);
      examples.scrollLeft = 0;
    });
    buttons.append(button);
  });
  buttons.firstElementChild.click();
}


  const conceptButtons = document.getElementById('artwork-concepts');
  const artworkExamples = document.getElementById('artwork-examples');

  artwork.forEach(({folder, files, label: fullLabel}) => {
    const label = fullLabel.replace(/\([^)]*\)/g, '').replace(/, especially\b.*/i, '').trim();
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'concept-box';
    button.textContent = label;
    button.setAttribute('aria-pressed', 'false');
    button.addEventListener('click', () => {
      for (const other of conceptButtons.children) {
        other.setAttribute('aria-pressed', String(other === button));
        if (other === button) other.setAttribute('aria-current', 'true');
        else other.removeAttribute('aria-current');
      }
      artworkExamples.replaceChildren(...files.map((file, index) => {
        const image = document.createElement('img');
        image.src = `selected-artwork-images/${encodeURIComponent(folder)}/${encodeURIComponent(file)}`;
        image.alt = `${label} — example ${index + 1}`;
        return image;
      }));
      artworkExamples.setAttribute('aria-label', `${label} artwork examples`);
      artworkExamples.scrollLeft = 0;
    });
    conceptButtons.append(button);
  });
  conceptButtons.firstElementChild.click();


  if (document.getElementById('tweet-scatter')) initializeTweetScatter(tweetData);


{
  const concepts = document.getElementById('math-concepts');
  const examples = document.getElementById('math-examples');

  // KaTeX can wrap at operators, but some fractions and sets are indivisible.
  function fitEquations() {
    const equations = examples.querySelectorAll('.katex-display');
    for (const equation of equations) equation.style.fontSize = '';
    for (const equation of equations) {
      const width = equation.clientWidth;
      if (width && equation.scrollWidth > width) {
        equation.style.fontSize = `${(width - 1) / equation.scrollWidth}em`;
      }
    }
  }
  new ResizeObserver(fitEquations).observe(examples);

  mathData.concepts.forEach(concept => {
    const label = concept.label.replace(/\([^)]*\)/g, '').replace(/, especially\b.*/i, '').trim();
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'concept-box';
    button.textContent = label;
    button.setAttribute('aria-pressed', 'false');
    button.addEventListener('click', () => {
      for (const other of concepts.children) {
        other.setAttribute('aria-pressed', String(other === button));
        if (other === button) other.setAttribute('aria-current', 'true');
        else other.removeAttribute('aria-current');
      }
      examples.replaceChildren(...concept.examples.map((example, index) => {
        const box = document.createElement('div');
        box.tabIndex = 0;
        box.setAttribute('aria-label', `${label} — example ${index + 1}`);
        const content = document.createElement('div');
        content.className = 'math-text';
        content.dataset.sourceKind = 'problem';
        content.textContent = example.problem_text.replace(/^Problem:\s*/i, '');
        box.append(content);
        renderMathInElement(box, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '\\[', right: '\\]', display: true },
            { left: '$', right: '$', display: false },
            { left: '\\(', right: '\\)', display: false },
          ],
          throwOnError: false,
          strict: 'ignore',
        });
        return box;
      }));
      examples.setAttribute('aria-label', `${label} olympiad math examples`);
      examples.scrollLeft = 0;
      document.fonts.ready.then(fitEquations);
    });
    concepts.append(button);
  });
  concepts.firstElementChild.click();
}

  initializeHeadlineTable(headlineResults, headlineExamples.encoder);

  const conceptSources = {
    'shakespeare-concepts': shakespeareData.concepts.map(concept => ({
      id: concept.concept_id, model: shakespeareData.model.split('/').at(-1) })),
    'math-concepts': mathData.concepts.map(concept => ({
      id: concept.id, model: mathData.model.split('/').at(-1) })),
    'interview-concepts': interviewData.concepts.map(concept => ({
      id: concept.concept_id, model: interviewData.model })),
    'artwork-concepts': artwork.map(concept => ({
      id: concept.concept_id, model: concept.model })),

  };

  document.querySelectorAll('.passive-concepts').forEach(concepts => {
    const buttons = [...concepts.querySelectorAll('button')];
    const dropdown = document.createElement('div');
    dropdown.className = 'concept-dropdown';
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'concept-select';
    trigger.id = `${concepts.id}-choice`;
    trigger.setAttribute('role', 'combobox');
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-controls', `${concepts.id}-options`);
    const menu = document.createElement('div');
    menu.className = 'concept-menu';
    menu.id = `${concepts.id}-options`;
    menu.setAttribute('role', 'listbox');
    const name = concepts.getAttribute('aria-label') || 'Concepts';
    menu.setAttribute('aria-label', name);
    menu.hidden = true;
    const options = [];
    const groups = new Map();
    let selected = 0;

    function contents(index) {
      const label = document.createElement('span');
      label.textContent = buttons[index].textContent;
      const metadata = document.createElement('small');
      metadata.className = 'concept-meta';
      const source = conceptSources[concepts.id][index];
      metadata.textContent = `UCE Concept ${source.id} · ${source.model}`;
      if (source.party) {
        const factor = document.createElement('small');
        factor.className = 'concept-factor';
        factor.textContent = source.factor;
        factor.title = source.comparison;
        return [label, factor, metadata];
      }
      return [label, metadata];
    }
    function render(index) {
      selected = index;
      const source = conceptSources[concepts.id][index];
      if (source.party) trigger.dataset.party = source.party;
      trigger.replaceChildren(...contents(index));
      trigger.setAttribute('aria-label', `${name}: ${[...trigger.children].map(child => child.textContent).join(', ')}`);
      options.forEach((option, i) => option.setAttribute('aria-selected', String(i === index)));
    }
    function close(restoreFocus = false) {
      menu.hidden = true;
      trigger.setAttribute('aria-expanded', 'false');
      if (restoreFocus) trigger.focus({ preventScroll: true });
    }
    function open(index = selected) {
      menu.hidden = false;
      trigger.setAttribute('aria-expanded', 'true');
      options[index].focus({ preventScroll: true });
      options[index].scrollIntoView({ block: 'nearest' });
    }

    buttons.forEach((button, index) => {
      const option = document.createElement('button');
      option.type = 'button';
      option.className = 'concept-option';
      const source = conceptSources[concepts.id][index];
      if (source.party) option.dataset.party = source.party;
      option.setAttribute('role', 'option');
      option.tabIndex = -1;
      option.append(...contents(index));
      option.addEventListener('click', () => { button.click(); close(true); });
      const group = button.closest('[role="group"]');
      let parent = menu;
      if (group && group !== concepts) {
        if (!groups.has(group)) {
          const section = document.createElement('div');
          section.setAttribute('role', 'group');
          section.setAttribute('aria-label', group.getAttribute('aria-label'));
          const heading = document.createElement('div');
          heading.className = 'concept-group-label';
          heading.textContent = group.getAttribute('aria-label');
          section.append(heading);
          groups.set(group, section);
          menu.append(section);
        }
        parent = groups.get(group);
      }
      options.push(option);
      parent.append(option);
      if (button.hasAttribute('aria-current')) selected = index;
      button.addEventListener('click', () => { render(index); });
    });
    render(selected);
    trigger.addEventListener('click', () => { if (menu.hidden) open(); else close(); });
    trigger.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        if (menu.hidden) open(); else close();
      }
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        open(selected);
      }
    });
    menu.addEventListener('keydown', event => {
      const index = options.indexOf(document.activeElement);
      if ((event.key === 'Enter' || event.key === ' ') && index >= 0) {
        event.preventDefault();
        options[index].click();
      }
      let next;
      if (event.key === 'ArrowDown') next = (index + 1) % options.length;
      if (event.key === 'ArrowUp') next = (index - 1 + options.length) % options.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = options.length - 1;
      if (next !== undefined) { event.preventDefault(); options[next].focus(); }
      if (event.key === 'Escape') { event.preventDefault(); close(true); }
    });
    dropdown.addEventListener('focusout', event => {
      if (!dropdown.contains(event.relatedTarget)) close();
    });
    document.addEventListener('pointerdown', event => {
      if (!dropdown.contains(event.target)) close();
    });
    dropdown.append(trigger, menu);
    concepts.replaceWith(dropdown);
  });


  const preview = document.getElementById('concept-preview');
  if (preview) initializeOval(preview, heroData);
}

function initializeOval(preview, heroData) {
  const heroRows = Array.from({ length: heroData.rows }, () => {
    const row = document.createElement('div');
    row.className = 'concept-preview-row';
    return row;
  });
  heroData.concepts.forEach((concept, index) => {
    const tag = document.createElement('span');
    tag.className = 'concept-box';
    tag.dataset.conceptId = concept.concept_id;
    tag.textContent = concept.label;
    heroRows[index % heroRows.length].append(tag);
  });
  preview.replaceChildren(...heroRows);

  const loopRows = [...preview.children].map(row => ({ row, originals: [...row.children] }));
  let tags = [];

  function buildLoops() {
    for (const { row, originals } of loopRows) {
      const segment = document.createElement('div');
      segment.className = 'concept-preview-segment';
      segment.append(...originals);
      row.replaceChildren(segment);
      // Repeat short rows enough to cover even a wide viewport at the loop seam.
      while (segment.getBoundingClientRect().width < preview.clientWidth) {
        for (const tag of originals) {
          const copy = tag.cloneNode(true);
          copy.removeAttribute('data-concept-id');
          copy.setAttribute('aria-hidden', 'true');
          segment.append(copy);
        }
      }
      const distance = segment.getBoundingClientRect().width + 4;
      const duplicate = segment.cloneNode(true);
      duplicate.setAttribute('aria-hidden', 'true');
      for (const tag of duplicate.children) tag.removeAttribute('data-concept-id');
      row.append(duplicate);
      row.style.setProperty('--loop-distance', `${distance}px`);
      row.style.setProperty('--loop-duration', `${distance / 12}s`);
    }
    tags = [...preview.querySelectorAll('.concept-box')];
  }
  buildLoops();
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const current = new Map();
  let geometry = null;
  let rowOrigins = new Map();
  let pointer = null;
  let targets = new Map();
  let frame = null;
  let previousTime = null;

  function captureGeometry() {
    const bounds = preview.getBoundingClientRect();
    rowOrigins = new Map(loopRows.map(({ row }) => [row,
      new DOMMatrixReadOnly(getComputedStyle(row).transform).m41]));
    geometry = tags.map(tag => {
      const rect = tag.getBoundingClientRect();
      return { tag, row: tag.closest('.concept-preview-row'), left: rect.left - bounds.left + preview.scrollLeft,
        top: rect.top - bounds.top, width: rect.width, height: rect.height };
    });
  }

  function calculateTargets() {
    targets = new Map();
    if (pointer && !reducedMotion.matches) {
      if (!geometry) captureGeometry();
      const bounds = preview.getBoundingClientRect();
      const x = pointer.x - bounds.left + preview.scrollLeft;
      const y = pointer.y - bounds.top;
      const shifts = new Map(loopRows.map(({ row }) => [row,
        new DOMMatrixReadOnly(getComputedStyle(row).transform).m41 - rowOrigins.get(row)]));
      for (const { tag, row, left, top, width, height } of geometry) {
        const movingLeft = left + shifts.get(row);
        const dx = Math.max(movingLeft - x, 0, x - movingLeft - width);
        const dy = Math.max(top - y, 0, y - top - height);
        const distance = Math.hypot(dx, dy) / 120;
        if (distance >= 1) continue;
        // A smooth falloff avoids a sharp edge around the enlarged area.
        const influence = 1 - distance * distance * (3 - 2 * distance);
        targets.set(tag, influence);
      }
    }
  }

  function updateTargets() {
    if (frame === null) frame = requestAnimationFrame(animate);
  }

  function animate(time) {
    calculateTargets();
    const elapsed = previousTime === null ? 16 : Math.min(time - previousTime, 32);
    previousTime = time;
    const blend = 1 - Math.exp(-elapsed / 100);
    let moving = false;
    for (const tag of new Set([...current.keys(), ...targets.keys()])) {
      const target = targets.get(tag) || 0;
      const value = (current.get(tag) || 0) + (target - (current.get(tag) || 0)) * blend;
      if (Math.abs(target - value) < .001) {
        if (target === 0) {
          current.delete(tag);
          tag.style.removeProperty('--proximity');
        } else {
          current.set(tag, target);
          tag.style.setProperty('--proximity', target.toFixed(4));
        }
      } else {
        moving = true;
        current.set(tag, value);
        tag.style.setProperty('--proximity', value.toFixed(4));
      }
    }
    if (moving || (pointer && !reducedMotion.matches)) {
      frame = requestAnimationFrame(animate);
    } else {
      frame = null;
      previousTime = null;
      if (!pointer) {
        geometry = null;
      }
    }
  }

  function reset() {
    if (frame !== null) cancelAnimationFrame(frame);
    for (const tag of current.keys()) tag.style.removeProperty('--proximity');
    current.clear();
    targets.clear();
    geometry = pointer = frame = previousTime = null;
  }

  preview.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' || reducedMotion.matches) return;
    pointer = { x: event.clientX, y: event.clientY };
    updateTargets();
  });
  preview.addEventListener('pointerleave', () => { pointer = null; updateTargets(); });
  preview.addEventListener('scroll', updateTargets, { passive: true });
  window.addEventListener('resize', () => { reset(); buildLoops(); });
  reducedMotion.addEventListener('change', reset);
}

try {
  initializeSite();
} catch (error) {
  console.error('Site initialization failed:', error);
  const message = document.getElementById('demo-load-error');
  message.textContent = 'The interactive examples could not load. Please reload the page.';
  message.hidden = false;
}

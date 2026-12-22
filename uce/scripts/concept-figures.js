function initializeTweetScatter(tweetData) {
  const concepts = document.getElementById('tweet-concepts');
  const svg = document.getElementById('tweet-scatter');
  const selection = document.getElementById('tweet-selection');
  const plot = { left: 74, top: 24, width: 600, height: 410 };
  const xDomain = { min: .0004, max: .1 };
  const yDomain = { min: .0025, max: .15 };
  const logPosition = (value, domain) =>
    (Math.log10(value) - Math.log10(domain.min)) / (Math.log10(domain.max) - Math.log10(domain.min));
  const x = value => plot.left + logPosition(value, xDomain) * plot.width;
  const y = value => plot.top + plot.height - logPosition(value, yDomain) * plot.height;
  const percent = value => `${Number((value * 100).toFixed(2))}%`;
  const points = [];
  const annotations = [];

  function draw(tag, attributes, text, parent = svg) {
    const element = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
    if (text !== undefined) element.textContent = text;
    parent.append(element);
    return element;
  }
  draw('title', { id: 'tweet-scatter-title' }, 'Concept prevalence in Democrat and Republican tweets');
  draw('desc', { id: 'tweet-scatter-description' }, 'Logarithmic x-axis: Democrat prevalence. Logarithmic y-axis: Republican prevalence. Blue points are Democrat-enriched; red points are Republican-enriched. Dashed diagonal: equal prevalence. Select a point with the mouse or keyboard to inspect its prevalence ratio.');
  draw('rect', { x: plot.left, y: plot.top, width: plot.width, height: plot.height, fill: 'none', stroke: '#d5e0ed' });
  for (const value of [.0004, .001, .002, .005, .01, .02, .05, .1]) {
    draw('line', { x1: x(value), y1: plot.top, x2: x(value), y2: plot.top + plot.height, stroke: '#e5e7eb' });
    draw('text', { x: x(value), y: plot.top + plot.height + 22, 'text-anchor': 'middle', fill: '#6b7280', 'font-size': 12 }, percent(value));
  }
  for (const value of [.0025, .005, .01, .02, .05, .1, .15]) {
    draw('line', { x1: plot.left, y1: y(value), x2: plot.left + plot.width, y2: y(value), stroke: '#e5e7eb' });
    draw('text', { x: plot.left - 12, y: y(value) + 4, 'text-anchor': 'end', fill: '#6b7280', 'font-size': 12 }, percent(value));
  }
  const equalMin = Math.max(xDomain.min, yDomain.min);
  const equalMax = Math.min(xDomain.max, yDomain.max);
  draw('line', { x1: x(equalMin), y1: y(equalMin), x2: x(equalMax), y2: y(equalMax), stroke: '#94a3b8', 'stroke-dasharray': '5 5' });
  draw('text', { x: plot.left + plot.width / 2, y: 486, 'text-anchor': 'middle', fill: '#17202c', 'font-size': 14 }, 'Prevalence in Democrat tweets (log scale)');
  draw('text', { transform: `translate(18 ${plot.top + plot.height / 2}) rotate(-90)`, 'text-anchor': 'middle', fill: '#17202c', 'font-size': 14 }, 'Prevalence in Republican tweets (log scale)');

  const regionLabels = [
    draw('text', { class: 'tweet-region-label', x: plot.left + 14, y: plot.top + 22,
      fill: '#b91c1c', 'font-size': 12 }, 'More prevalent in Republican tweets'),
    draw('text', { class: 'tweet-region-label', x: plot.left + plot.width - 14,
      y: plot.top + plot.height - 16, 'text-anchor': 'end', fill: '#1d4ed8', 'font-size': 12 },
      'More prevalent in Democrat tweets'),
  ];

  const leaders = draw('g', { 'aria-hidden': 'true', 'pointer-events': 'none' });

  tweetData.concepts.forEach((concept, index) => {
    const label = concept.label.replace(/\([^)]*\)/g, '').replace(/, especially\b.*/i, '').trim();
    const otherParty = concept.party === 'Democrat' ? 'Republican' : 'Democrat';
    const ratio = concept.prevalence[concept.party] / concept.prevalence[otherParty];
    const ratioText = Number.isFinite(ratio) ? `${Number(ratio.toFixed(1))}× more ${concept.party}` : `N/A · ${concept.party}`;
    const px = x(concept.prevalence.Democrat), py = y(concept.prevalence.Republican);
    const description = `${label}. Democrat: ${percent(concept.prevalence.Democrat)}. Republican: ${percent(concept.prevalence.Republican)}. ${ratioText}. Concept ${concept.uce_gemma_concept_id}, ${tweetData.display_model}.`;
    const point = draw('g', { class: 'tweet-point', transform: `translate(${px} ${py})`, role: 'button', tabindex: 0, 'aria-pressed': 'false', 'aria-label': description, 'data-party': concept.party, 'data-concept-id': concept.uce_gemma_concept_id });
    draw('title', {}, description, point);
    draw('circle', { r: 11, fill: 'transparent' }, undefined, point);
    draw('circle', { class: 'dot', r: 6 }, undefined, point);
    const tag = draw('g', { class: 'tweet-tag' }, undefined, point);
    const tagText = draw('text', { x: 6, y: 15 }, label, tag);
    const width = Math.ceil(tagText.getComputedTextLength()) + 12;
    const background = draw('rect', { width, height: 22, rx: 3 }, undefined, tag);
    tag.prepend(background);
    annotations.push({ point, tag, px, py, width, height: 22, party: concept.party });
    points.push(point);

    function select() {
      for (const other of points) other.setAttribute('aria-pressed', String(other === point));
      selection.dataset.party = concept.party;
      const name = document.createElement('span');
      name.textContent = label;
      const metadata = document.createElement('small');
      metadata.textContent = `Concept ${concept.uce_gemma_concept_id} · ${tweetData.display_model}`;
      const factor = document.createElement('span');
      factor.className = 'tweet-ratio';
      factor.textContent = ratioText;
      selection.replaceChildren(name, metadata, factor);

    }
    point.addEventListener('click', select);
    point.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); select(); }
      let next;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % points.length;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + points.length) % points.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = points.length - 1;
      if (next !== undefined) { event.preventDefault(); points[next].focus(); points[next].dispatchEvent(new Event('click')); }
    });
  });
  // Place full labels in free space while keeping every prevalence point exact.
  const placed = regionLabels.map(label => label.getBBox());
  const overlaps = (a, b, gap = 4) => a.x < b.x + b.width + gap &&
    a.x + a.width + gap > b.x && a.y < b.y + b.height + gap && a.y + a.height + gap > b.y;
  for (const item of [...annotations].sort((a, b) => b.width - a.width)) {
    let best = null;
    for (let top = plot.top + 6; top <= plot.top + plot.height - item.height - 6; top += 26) {
      for (let left = plot.left + 6; left <= plot.left + plot.width - item.width - 6; left += 8) {
        const box = { x: left, y: top, width: item.width, height: item.height };
        if (placed.some(other => overlaps(box, other))) continue;
        if (annotations.some(other => overlaps(box, { x: other.px - 9, y: other.py - 9, width: 18, height: 18 }, 1))) continue;
        const nearX = Math.max(left, Math.min(item.px, left + item.width));
        const nearY = Math.max(top, Math.min(item.py, top + item.height));
        const score = (nearX - item.px) ** 2 + (nearY - item.py) ** 2 +
          .05 * ((left + item.width / 2 - item.px) ** 2 + (top + item.height / 2 - item.py) ** 2);
        if (!best || score < best.score) best = { ...box, nearX, nearY, score };
      }
    }
    if (best) {
      placed.push(best);
      item.tag.setAttribute('transform', `translate(${best.x - item.px} ${best.y - item.py})`);
      draw('line', { x1: item.px, y1: item.py, x2: best.nearX, y2: best.nearY,
        stroke: item.party === 'Democrat' ? '#1d4ed8' : '#b91c1c', 'stroke-opacity': .45 }, undefined, leaders);
    }
  }
  points[0].dispatchEvent(new Event('click'));
}

function initializeHeadlineTable(headlineResults, encoder) {
  const table = document.getElementById('headline-coefficients');
  [...headlineResults.records].sort((a, b) => b.coefficient_raw - a.coefficient_raw).forEach(record => {
    const row = document.createElement('tr');
    const conceptCell = document.createElement('td');
    const tag = document.createElement('span');
    tag.className = `concept-box ${record.coefficient_raw >= 0 ? 'positive' : 'negative'}`;
    tag.textContent = record.label.replace(/\([^)]*\)/g, '').replace(/, especially\b.*/i, '').trim();
    tag.dataset.conceptId = record.concept_id;
    tag.title = `UCE Concept ${record.concept_id} · ${encoder.split('/').at(-1)}`;
    const coefficient = document.createElement('td');
    coefficient.className = record.coefficient_raw >= 0 ? 'positive' : 'negative';
    coefficient.textContent = `${record.coefficient_raw >= 0 ? '+' : '−'}${Math.abs(record.coefficient_raw).toFixed(3)}`;
    conceptCell.append(tag);
    row.append(conceptCell, coefficient);
    table.append(row);
  });
}

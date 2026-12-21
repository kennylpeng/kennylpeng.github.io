function initializeShakespeare(data) {
  const buttons = document.getElementById('shakespeare-concepts');
  const heatmap = document.getElementById('shakespeare-heatmap');
  const detail = document.getElementById('shakespeare-act-detail');
  const percent = value => `${(value * 100).toFixed(1)}%`;

  function render(concept) {
    for (const other of buttons.children) {
      const selected = Number(other.dataset.conceptId) === concept.concept_id;
      other.setAttribute('aria-pressed', String(selected));
      other.toggleAttribute('aria-current', selected);
    }
    const baseline = concept.active_count / data.eligible_count;
    const ranked = data.plays.map((play, playIndex) => ({
      play, playIndex,
      prevalence: concept.counts[playIndex].reduce((sum, count) => sum + count, 0)
        / play.acts.reduce((sum, act) => sum + act.total, 0),
    })).sort((a, b) => b.prevalence - a.prevalence || a.playIndex - b.playIndex);
    const selectedPlays = [...ranked.slice(0, 5), ...ranked.slice(-5).reverse()];
    detail.textContent = `Corpus average: ${percent(baseline)} of passages.`;
    heatmap.replaceChildren();
    heatmap.setAttribute('aria-label', `${concept.label}: relative prevalence by play and act`);
    const chart = document.createElement('div');
    chart.className = 'shakespeare-chart-inner';
    const table = document.createElement('table');
    const caption = table.createCaption();
    caption.className = 'shakespeare-sr-only';
    caption.textContent = `${concept.label}: acts I–V for the five most prevalent and five least prevalent plays, ranked by whole-play prevalence`;
    const columns = document.createElement('colgroup');
    for (let index = 0; index <= selectedPlays.length; index++) columns.append(document.createElement('col'));
    table.append(columns);
    const head = table.createTHead();
    const header = head.insertRow();
    const actHeading = document.createElement('th');
    actHeading.scope = 'col';
    actHeading.textContent = 'Act';
    header.append(actHeading);
    for (const [index, { play, prevalence }] of selectedPlays.entries()) {
      const cell = document.createElement('th');
      cell.scope = 'col';
      cell.className = 'shakespeare-play-heading';
      cell.dataset.playId = play.id;
      if (index === 5) cell.classList.add('shakespeare-group-start');
      cell.title = `${play.title}: ${percent(prevalence)} across all five acts`;
      const name = document.createElement('span');
      name.textContent = play.title;
      cell.append(name);
      header.append(cell);
    }
    const body = table.createTBody();
    for (let actIndex = 0; actIndex < 5; actIndex++) {
      const row = body.insertRow();
      const name = document.createElement('th');
      name.scope = 'row';
      name.textContent = data.plays[0].acts[actIndex].act;
      row.append(name);
      selectedPlays.forEach(({ play, playIndex }, index) => {
        const act = play.acts[actIndex];
        const count = concept.counts[playIndex][actIndex];
        const rate = count / act.total;
        const ratio = rate / baseline;
        const cell = row.insertCell();
        if (index === 5) cell.classList.add('shakespeare-group-start');
        const tile = document.createElement('button');
        tile.type = 'button';
        tile.className = 'shakespeare-tile';
        tile.textContent = ratio === 0 ? '0×' : `${ratio.toFixed(1)}×`;
        tile.style.backgroundColor = `hsl(225 85% ${98 - 44 * Math.min(ratio / 3, 1)}%)`;
        tile.style.color = ratio >= 2 ? '#fff' : '#17202c';
        const description = `${play.title} · Act ${act.act}: ${percent(rate)} (${count}/${act.total} passages), ${ratio.toFixed(2)}× corpus average.`;
        tile.title = description;
        tile.setAttribute('aria-label', description);
        tile.addEventListener('pointerenter', () => { detail.textContent = description; });
        tile.addEventListener('focus', () => { detail.textContent = description; });
        tile.addEventListener('click', () => { detail.textContent = description; });
        cell.append(tile);
      });
    }
    const groups = table.createTFoot().insertRow();
    groups.className = 'shakespeare-groups';
    groups.append(document.createElement('td'));
    for (const label of ['Most prevalent', 'Least prevalent']) {
      const group = document.createElement('td');
      group.colSpan = 5;
      group.textContent = label;
      groups.append(group);
    }
    chart.append(table);
    heatmap.append(chart);
    heatmap.scrollLeft = 0;
  }
  for (const concept of data.concepts) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'concept-box';
    button.dataset.conceptId = concept.concept_id;
    button.textContent = concept.label;
    button.addEventListener('click', () => render(concept));
    buttons.append(button);
  }
  buttons.firstElementChild.click();
}

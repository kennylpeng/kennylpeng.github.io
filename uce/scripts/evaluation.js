(() => {
  const data = window.uceSiteData.evaluation;
  const table = document.querySelector('.performance-summary table');
  table.style.setProperty('--model-count', data.models.length);
  const headings = document.getElementById('model-headings');
  for (const model of data.models) {
    const heading = document.createElement('th');
    heading.scope = 'col';
    const name = document.createElement('span');
    name.className = 'model-name';
    name.textContent = model;
    heading.append(name);
    headings.append(heading);
  }
  const datasets = [...new Set(data.rows.map(row => row.dataset))];
  // Lead with the aggregate, then preserve the source order for individual datasets.
  datasets.sort((a, b) => (b === 'Overall') - (a === 'Overall'));
  for (const dataset of datasets) {
    const group = document.createElement('tbody');
    group.dataset.dataset = dataset;
    group.classList.toggle('overall', dataset === 'Overall');
    const rows = data.rows.filter(row => row.dataset === dataset);
    rows.forEach((row, index) => {
      const tr = document.createElement('tr');
      if (index === 0) {
        const label = document.createElement('th');
        label.scope = 'rowgroup';
        label.rowSpan = rows.length;
        label.className = 'dataset-name';
        label.textContent = dataset;
        tr.append(label);
      }
      const lower = row.metric.startsWith('Significant incorrect');
      const metric = document.createElement('th');
      metric.scope = 'row';
      metric.className = 'metric-name';
      metric.textContent = row.metric.replace(' (%)', '');
      const direction = document.createElement('span');
      direction.className = 'direction';
      direction.textContent = lower ? '↓' : '↑';
      direction.setAttribute('aria-label', lower ? 'lower is better' : 'higher is better');
      metric.append(direction);
      tr.append(metric);
      const values = row.values.filter(value => value !== null);
      const best = lower ? Math.min(...values) : Math.max(...values);
      const worst = lower ? Math.max(...values) : Math.min(...values);
      row.values.forEach((value, column) => {
        const cell = document.createElement('td');
        const percentage = row.metric.endsWith('(%)');
        cell.textContent = value === null ? '—' : value.toFixed(percentage ? 2 : 3) + (percentage ? '%' : '');
        if (value !== null) {
          const performance = best === worst ? 1 : (value - worst) / (best - worst);
          const light = [248, 250, 255];
          const dark = [115, 158, 237];
          const color = light.map((channel, index) => Math.round(channel + performance * (dark[index] - channel)));
          cell.style.backgroundColor = `rgb(${color.join(', ')})`;
        }
        cell.classList.toggle('best', value !== null && Math.abs(value - best) < 1e-12);
        cell.title = `${data.models[column]} · ${dataset} · ${row.metric}: ${value ?? 'unavailable'}`;
        if (cell.classList.contains('best')) {
          const marker = document.createElement('span');
          marker.className = 'sr-only';
          marker.textContent = ' (best in row)';
          cell.append(marker);
        }
        tr.append(cell);
      });
      group.append(tr);
    });
    table.append(group);
  }
})();

(() => {
  const data = window.uceSiteData.evaluationHypotheses;
  const host = document.getElementById('hypothesis-tables');
  const choice = document.getElementById('hypothesis-dataset');
  const groups = [...document.querySelectorAll('.performance-summary .model-groups th')];
  const groupLabels = groups.flatMap(group => Array(group.colSpan).fill(group.textContent));
  const outcomes = { supported: 'Supported hypothesis', reversed: 'Reversed hypothesis', 'not-significant': 'Unsupported hypothesis' };
  for (const [index, dataset] of data.datasets.entries()) {
    choice.add(new Option(dataset, dataset));
    const disclosure = document.createElement('div');
    disclosure.className = 'hypothesis-dataset';
    disclosure.dataset.dataset = dataset;
    disclosure.hidden = index !== 0;
    const table = document.createElement('table');
    table.className = 'hypothesis-table';
    const caption = document.createElement('caption');
    caption.className = 'sr-only';
    caption.textContent = `Tested hypotheses for ${dataset} by category and model`;
    table.append(caption);
    for (const group of groups) {
      const columns = document.createElement('colgroup');
      columns.span = group.colSpan;
      table.append(columns);
    }
    const thead = table.createTHead();
    const groupRow = thead.insertRow();
    groupRow.className = 'model-groups';
    groupRow.append(...groups.map(group => group.cloneNode(true)));
    const head = thead.insertRow();
    for (const model of data.models) {
      const th = document.createElement('th');
      th.scope = 'col';
      th.textContent = model;
      head.append(th);
    }
    const records = data.hypotheses.filter(row => row.dataset === dataset);
    for (const category of new Set(records.map(row => row.category))) {
      const body = table.createTBody();
      const categoryRow = body.insertRow();
      categoryRow.className = 'hypothesis-category';
      const categoryHeading = document.createElement('th');
      categoryHeading.scope = 'rowgroup';
      categoryHeading.colSpan = data.models.length;
      categoryHeading.textContent = category.replaceAll('_', ' ');
      categoryRow.append(categoryHeading);
      const row = body.insertRow();
      for (const [column, model] of data.models.entries()) {
        const cell = row.insertCell();
        const mobileGroup = document.createElement('div');
        mobileGroup.className = 'hypothesis-group';
        mobileGroup.textContent = groupLabels[column];
        cell.append(mobileGroup);
        const mobileLabel = document.createElement('div');
        mobileLabel.className = 'hypothesis-model';
        mobileLabel.textContent = model;
        cell.append(mobileLabel);
        const list = document.createElement('ol');
        for (const hypothesis of records.filter(item => item.category === category && item.model === model)) {
          const item = document.createElement('li');
          const tag = document.createElement('span');
          tag.className = `concept-box hypothesis-tag ${hypothesis.status}`;
          tag.textContent = hypothesis.concept_label;
          tag.dataset.conceptId = hypothesis.concept_id;
          tag.dataset.status = hypothesis.status;
          const status = document.createElement('span');
          status.className = 'sr-only';
          status.textContent = ` (${outcomes[hypothesis.status]})`;
          tag.append(status);
          tag.title = `${model} · Concept ${hypothesis.concept_id}\n${outcomes[hypothesis.status]}\n${category}: ${(hypothesis.category_prevalence * 100).toFixed(2)}% · Other categories: ${(hypothesis.reference_prevalence * 100).toFixed(2)}%\nDifference: ${(hypothesis.effect * 100).toFixed(2)} percentage points\nAdjusted p: ${hypothesis.adjusted_p_value.toPrecision(3)}`;
          item.append(tag);
          list.append(item);
        }
        cell.append(list);
      }
    }
    disclosure.append(table);
    host.append(disclosure);
  }
  choice.addEventListener('change', () => {
    for (const panel of host.children) {
      panel.hidden = panel.dataset.dataset !== choice.value;
    }
  });
})();

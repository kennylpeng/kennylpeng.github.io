(() => {
  const desktop = window.matchMedia('(min-width: 1100px)');
  const entries = [];
  let active = null;
  const popup = document.createElement('div');
  popup.className = 'footnote-popup';
  popup.id = 'footnote-popup';
  popup.hidden = true;
  popup.setAttribute('role', 'dialog');
  popup.setAttribute('aria-label', 'Footnote');
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'footnote-close';
  close.textContent = 'Close ×';
  const content = document.createElement('div');
  popup.append(close, content);
  document.body.append(popup);

  function dismiss(restoreFocus = false) {
    if (!active) return;
    const reference = active;
    active = null;
    reference.setAttribute('aria-expanded', 'false');
    popup.hidden = true;
    if (restoreFocus) reference.focus({ preventScroll: true });
  }

  for (const [index, reference] of [...document.querySelectorAll('a[data-footnote]')].entries()) {
    const note = document.getElementById(reference.hash.slice(1));
    const original = note?.querySelector('.footnote-content');
    if (!original) continue;
    const number = index + 1;
    reference.setAttribute('aria-haspopup', 'dialog');
    reference.setAttribute('aria-expanded', 'false');
    reference.setAttribute('aria-controls', popup.id);
    const side = document.createElement('aside');
    side.className = 'footnote-sidenote';
    side.setAttribute('aria-label', `Footnote ${number}`);
    side.tabIndex = -1;
    const label = document.createElement('span');
    label.className = 'footnote-number';
    label.textContent = `${number}. `;
    side.append(label, original.cloneNode(true));
    document.body.append(side);
    entries.push({ reference, side });
    reference.addEventListener('click', event => {
      event.preventDefault();
      if (desktop.matches) {
        dismiss();
        side.focus({ preventScroll: true });
        return;
      }
      if (active === reference) { dismiss(true); return; }
      dismiss();
      active = reference;
      content.replaceChildren(original.cloneNode(true));
      popup.setAttribute('aria-label', `Footnote ${number}`);
      popup.hidden = false;
      reference.setAttribute('aria-expanded', 'true');
      close.focus({ preventScroll: true });
    });
  }
  function placeSidenotes() {
    if (!desktop.matches) return;
    let bottom = 0;
    const bodyTop = document.body.getBoundingClientRect().top;
    for (const { reference, side } of entries) {
      const top = Math.max(reference.getBoundingClientRect().top - bodyTop, bottom);
      side.style.top = `${top}px`;
      bottom = top + side.offsetHeight + 20;
    }
  }
  close.addEventListener('click', () => dismiss(true));
  document.addEventListener('pointerdown', event => {
    if (active && !popup.contains(event.target) && !active.contains(event.target)) dismiss();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') dismiss(true);
  });
  window.addEventListener('resize', placeSidenotes);
  desktop.addEventListener('change', () => { dismiss(true); placeSidenotes(); });
  new ResizeObserver(placeSidenotes).observe(document.body);
  document.fonts.ready.then(placeSidenotes);
  placeSidenotes();
})();

(() => {
  const dialog = document.querySelector('#guide');
  document.querySelector('.guide-open').addEventListener('click', () => dialog.showModal());
  dialog.querySelector('.dismiss').addEventListener('click', () => dialog.close());
  dialog.querySelector('.see-games').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => {
    if (e.target === dialog) dialog.close();
  });
})();

(() => {
  const shelf = document.querySelector('#games');
  const filters = shelf.querySelector('.lineup-filters');
  const buttons = filters.querySelectorAll('button[data-genre]');
  const select = filters.querySelector('select');
  const cards = shelf.querySelectorAll('[data-genres]');
  const status = shelf.querySelector('.lineup-status');

  function show(genre) {
    let count = 0;
    for (const card of cards) {
      card.hidden = genre !== 'all' && !card.dataset.genres.split(' ').includes(genre);
      if (!card.hidden) count++;
    }
    select.value = genre;
    shelf.querySelector('.count').textContent = count;
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.genre === genre));
    }
    const label = select.selectedOptions[0].text;
    status.textContent = document.documentElement.lang === 'en'
      ? label + ', ' + count + (count === 1 ? ' game' : ' games')
      : label + '、' + count + '作品を表示';
  }

  for (const button of buttons) {
    button.addEventListener('click', () => show(button.dataset.genre));
  }
  select.addEventListener('change', () => show(select.value));
  if (select.value !== 'all') show(select.value);
  filters.hidden = false;
})();

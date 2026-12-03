const filters = document.querySelector('.filters');
const procedures = [...document.querySelectorAll('[data-category]')];
const filterStatus = document.querySelector('#filter-status');

filters.hidden = false;
filters.addEventListener('click', (event) => {
  const selected = event.target.closest('[data-filter]');
  if (!selected) return;

  for (const button of filters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', button === selected);
  }
  for (const procedure of procedures) {
    procedure.hidden = selected.dataset.filter !== 'todos' &&
      selected.dataset.filter !== procedure.dataset.category;
  }
  const visibleCount = procedures.filter((procedure) => !procedure.hidden).length;
  filterStatus.textContent = `${visibleCount} procedimentos em ${selected.textContent}.`;
});

const copyButton = document.querySelector('.copy');
const copyStatus = document.querySelector('.copy-status');
const streetAddress = 'Rua Gustavo Sampaio, 701, Parquelândia, Fortaleza – CE';

if (navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(streetAddress);
      copyStatus.textContent = 'Endereço copiado.';
    } catch {
      copyStatus.textContent = 'Selecione o endereço acima para copiá-lo.';
    }
  });
}

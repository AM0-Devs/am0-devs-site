const filters = document.querySelector('.project-filters');
const projects = document.querySelectorAll('[data-project-type]');

filters.hidden = false;
filters.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-filter]');
  if (!button) return;

  const selected = button.dataset.filter;
  for (const filter of filters.querySelectorAll('button')) {
    filter.setAttribute('aria-pressed', String(filter === button));
  }

  for (const project of projects) {
    project.hidden = selected !== 'all' && project.dataset.projectType !== selected;
  }
});

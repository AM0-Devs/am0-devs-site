const filters = document.querySelector('.project-filters');
const sections = document.querySelectorAll('.project-section');

filters.hidden = false;
filters.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-filter]');
  if (!button) return;

  const selected = button.dataset.filter;
  for (const filter of filters.querySelectorAll('button')) {
    filter.setAttribute('aria-pressed', String(filter === button));
  }

  for (const section of sections) {
    let visible = 0;
    for (const project of section.querySelectorAll('[data-project-type]')) {
      project.hidden = selected !== 'all' && project.dataset.projectType !== selected;
      if (!project.hidden) visible += 1;
    }
    section.hidden = visible === 0;
  }
});

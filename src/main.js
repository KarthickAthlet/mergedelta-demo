import './style.css';

// Mark today's opening hours on the Visit page.
const today = new Date().getDay();
document.querySelectorAll('[data-day]').forEach((row) => {
  if (Number(row.dataset.day) === today) row.setAttribute('aria-current', 'date');
});

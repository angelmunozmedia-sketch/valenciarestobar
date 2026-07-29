
const header = document.querySelector('.topbar');
const progress = document.querySelector('.progress');

function updateScrollUI() {
  const y = window.scrollY;
  header.classList.toggle('scrolled', y > 36);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;
}
window.addEventListener('scroll', updateScrollUI, { passive: true });
updateScrollUI();

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

document.querySelectorAll('.accordion-trigger').forEach((button) => {
  button.addEventListener('click', () => {
    const item = button.closest('.accordion-item');
    const open = item.classList.contains('open');

    document.querySelectorAll('.accordion-item').forEach((current) => {
      current.classList.remove('open');
      current.querySelector('.accordion-trigger').setAttribute('aria-expanded', 'false');
      current.querySelector('.acc-toggle').textContent = '+';
    });

    if (!open) {
      item.classList.add('open');
      button.setAttribute('aria-expanded', 'true');
      item.querySelector('.acc-toggle').textContent = '−';
    }
  });
});

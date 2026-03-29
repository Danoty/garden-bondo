const toggle = document.querySelector('.mobile-toggle');
const panel = document.querySelector('.mobile-panel');
if (toggle && panel) {
  toggle.addEventListener('click', () => panel.classList.toggle('open'));
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('in');
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

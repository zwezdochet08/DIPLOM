// Анимация цвета заголовков (как было)
const titles = document.querySelectorAll('.page-title');
const colors = ['#ffffff', '#ffd700'];
let index = 0;

setInterval(() => {
  titles.forEach(title => {
    title.style.color = colors[index];
  });
  index = (index + 1) % colors.length;
}, 3000);

// Слайдер фона для страницы "Наши услуги"
document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.hero-slider .hero-slide');
  if (slides.length === 0) return;

   let current = 0;
  slides[current].classList.add('active'); // активируем первый

  setInterval(() => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }, 3000);
});
document.addEventListener('DOMContentLoaded', () => {
  // Переключение темы
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark-theme');
    });
  }

  // Гамбургер-меню
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('header nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      nav.classList.toggle('active');
    });
  }
});
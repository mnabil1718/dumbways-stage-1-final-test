// import Swiper from 'swiper';
// import 'swiper/css';
// import 'swiper/css/autoplay';

const overlay = document.getElementById('overlay');
const mobileNav = document.getElementById('mobile-nav');
const navbarToggle = document.getElementById('navbar-toggle');
const mobileToggle = document.getElementById('mobile-toggle');
const technologies = document.getElementById("technologies");


navbarToggle.addEventListener('click', (_) => {
  document.body.style.overflow = 'hidden';
  overlay.classList.remove('opacity-0', 'pointer-events-none');
  mobileNav.classList.remove('translate-x-full');
});

mobileToggle.addEventListener('click', (_) => {
  document.body.style.overflow = 'auto';
  mobileNav.classList.add('translate-x-full');
  overlay.classList.add('opacity-0', 'pointer-events-none');
});


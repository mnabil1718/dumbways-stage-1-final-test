const overlay = document.getElementById('overlay');
const mobileNav = document.getElementById('mobile-nav');
const navbarToggle = document.getElementById('navbar-toggle');
const mobileToggle = document.getElementById('mobile-toggle');


navbarToggle.addEventListener('click', (event) => {
  overlay.classList.remove('opacity-0', 'pointer-events-none');
  mobileNav.classList.remove('translate-x-full');
});

mobileToggle.addEventListener('click', (event) => {
  mobileNav.classList.add('translate-x-full');
  overlay.classList.add('opacity-0', 'pointer-events-none');
})


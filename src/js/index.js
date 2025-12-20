const overlay = document.getElementById('overlay');
const mobileNav = document.getElementById('mobile-nav');
const navbarToggle = document.getElementById('navbar-toggle');
const mobileToggle = document.getElementById('mobile-toggle');
const technologies = document.getElementById("technologies");

function openMobileNav() {
  document.body.style.overflow = 'hidden';
  overlay.classList.remove('opacity-0', 'pointer-events-none');
  mobileNav.classList.remove('translate-x-full');
}

function closeMobileNav() {
  document.body.style.overflow = 'auto';
  overlay.classList.add('opacity-0', 'pointer-events-none');
  mobileNav.classList.add('translate-x-full');
}


navbarToggle.addEventListener('click', openMobileNav);
mobileToggle.addEventListener('click', closeMobileNav);

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = anchor.getAttribute('href');

    if (!mobileNav.classList.contains("translate-x-full")) {
      closeMobileNav();
    };

    if (targetId === '#') return;
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      const headerOffset = 100;
      const elementTop = targetElement.getBoundingClientRect().top;
      const scrollOffset = elementTop + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: scrollOffset,
        behavior: 'smooth'
      });
    }

  });
})


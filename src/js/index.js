const overlay = document.getElementById('overlay');
const mobileNav = document.getElementById('mobile-nav');
const navbarToggle = document.getElementById('navbar-toggle');
const mobileToggle = document.getElementById('mobile-toggle');
const technologies = document.getElementById("technologies");
const themeToggle = document.getElementById("theme-toggle");

function openMobileNav() {
  document.documentElement.style.overflow = 'hidden';
  overlay.classList.remove('opacity-0', 'pointer-events-none');
  mobileNav.classList.remove('translate-x-full');
}

function closeMobileNav() {
  document.documentElement.style.overflow = '';
  overlay.classList.add('opacity-0', 'pointer-events-none');
  mobileNav.classList.add('translate-x-full');
}

function themeToggleHandler() {
  const isDark = document.documentElement.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
}


navbarToggle.addEventListener('click', openMobileNav);
mobileToggle.addEventListener('click', closeMobileNav);
themeToggle.addEventListener("click", themeToggleHandler);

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


import Swiper from 'https://cdn.jsdelivr.net/npm/swiper@12/swiper-bundle.min.mjs';

const headline = "Muhammad Nabil";
const headlineContainer = document.getElementById("headline-container");
const headlineCaret = document.getElementById("headline-caret");

const subtitle = "Fullstack Web Developer";
const subtitleContainer = document.getElementById("subtitle-container");
const subtitleCaret = document.getElementById("subtitle-caret");


const overlay = document.getElementById('overlay');
const mobileNav = document.getElementById('mobile-nav');
const themeToggle = document.getElementById("theme-toggle");
const mobileToggle = document.getElementById('mobile-toggle');
const navbarToggle = document.getElementById('navbar-toggle');
const reveals = document.querySelectorAll(".reveal");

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

function type(text, container, caret, speed = 120) {

  if (caret.classList.contains('invisible')) {
    caret.classList.remove('invisible');
  }

  let index = 0;

  function tick() {
    // stop blinking while typing
    caret.classList.remove("animate-caret");

    if (index < text.length) {
      container.textContent += text[index];
      index++;
      setTimeout(tick, speed);
    } else {
      caret.style.display = "none";
    }
  }

  tick();
}



setTimeout(() => type(headline, headlineContainer, headlineCaret, 50), 1000);
setTimeout(() => type(subtitle, subtitleContainer, subtitleCaret, 40), 1900);
setTimeout(() => {
  document.querySelectorAll('.reveal-hero').forEach(el => el.classList.remove('reveal-hero', 'opacity-0'));
}, 2900);


// .reveal observer
const observer = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("reveal-show");

      if (entry.target.dataset.type) {
        const el = entry.target;
        const headline = el.dataset.text;
        const container = el.querySelector("#type-container");
        const caret = el.querySelector("#caret");
        setTimeout(() => type(headline, container, caret, 80), 1000);
      }

      obs.unobserve(entry.target); // reveal once
    });
  },
  {
    threshold: 0.7,
    rootMargin: "0px 0px -50px 0px",
  }
);
reveals.forEach(el => observer.observe(el));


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
});



document.addEventListener("DOMContentLoaded", function () {
  const swiper = new Swiper(".tech-swiper", {
    slidesPerView: "auto",
    loop: true,
    allowTouchMove: true,
    speed: 5000,
    autoplay: {
      delay: 0,
      disableOnInteraction: false,
      pauseOnMouseEnter: false,
      reverseDirection: true,
    },
    spaceBetween: 30,
    breakpoints: {
      320: {
        spaceBetween: 20,
      },
      480: {
        spaceBetween: 30,
      },
      640: {
        spaceBetween: 40,
      },
    },
    on: {
      beforeInit: function () {
        // Duplicate slides for smoother infinite loop
        const slides = this.el.querySelectorAll(".swiper-slide");
        slides.forEach((slide) => {
          this.el
            .querySelector(".swiper-wrapper")
            .appendChild(slide.cloneNode(true));
        });
      },
    },
  });

  // Force start autoplay
  swiper.autoplay.start();
});



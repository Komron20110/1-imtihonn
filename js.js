 button = document.getElementById("magicButton");
let icon = document.getElementById("btnIcon");

if (button && icon) {
  let state = 0;

  button.addEventListener("click", () => {
    state++;

    if (state === 1) {
      button.style.justifyContent = "center";
      button.style.backgroundColor = "#ddd";
      icon.style.transform = "rotate(90deg)";
    } else if (state === 2) {
      icon.style.opacity = 0;
      setTimeout(() => {
        icon.src = "assets/img/user.png";
        icon.style.transform = "rotate(0deg)";
        icon.style.opacity = 1;
      }, 300);
      button.style.backgroundColor = "yellowgreen";
    } else {
      button.style.justifyContent = "flex-start";
      button.style.backgroundColor = "yellowgreen";
      icon.style.opacity = 0;
      setTimeout(() => {
        icon.src = "assets/img/minus.png";
        icon.style.opacity = 1;
      }, 300);
      state = 0;
    }
  });
}

window.addEventListener("load", () => {
  let left = document.querySelector(".hero-left");
  let right = document.querySelector(".hero-right");

  if (left && right) {
    left.classList.add("animate-in");
    right.classList.add("animate-in");
  }
});

let observerOptions = {
  threshold: 0.2,
  rootMargin: "0px 0px -100px 0px",
};

let observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, observerOptions);

document.querySelectorAll(".theme-card").forEach((card) => {
  observer.observe(card);
});
let topSection = document.querySelector(".top-themes-section");
if (topSection) observer.observe(topSection);

let scrollBtn = document.getElementById("scrollToShowcase");
if (scrollBtn) {
  scrollBtn.addEventListener("click", () => {
    const section = document.querySelector(".showcase-section");
    const headerHeight = document.querySelector(".header").offsetHeight;
    const targetY = section.offsetTop - headerHeight;

    window.scrollTo({
      top: targetY,
      behavior: "smooth",
    });
  });
}

const slider = document.getElementById("slider");
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
let index = 0;

function showSlide(i) {
  slider.style.transform = `translateX(-${i * 100}%)`;
  slides.forEach((s) => s.classList.remove("active"));
  slides[i].classList.add("active");
  dots.forEach((d) => d.classList.remove("active"));
  dots[i].classList.add("active");
}

function autoSlide() {
  setTimeout(() => {
    index = (index + 1) % slides.length;
    showSlide(index);
    autoSlide();
  }, 4000);
}

dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    index = i;
    showSlide(index);
  });
});

autoSlide();

document.querySelectorAll(".faq-item").forEach((item) => {
  item.addEventListener("click", () => {
    item.classList.toggle("active");
  });
});

const cards = document.querySelectorAll(".floating-card");
const observe = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.2 }
);

cards.forEach((card) => observe.observe(card)); 
const preloader = document.getElementsByClassName("preloader")[0];
const header = document.getElementsByClassName("header")[0];

const heroH1 = document.querySelector(".hero__content h1");
const heroP = document.querySelector(".hero__content p");
const heroBtn = document.querySelector(".hero__content .btn");
const heroImg = document.querySelector(".hero__image");

window.onload = function () {
  setTimeout(function () {
    preloader.style.transition = "opacity 300ms";
    preloader.style.opacity = 0;
    setTimeout(function () {
      preloader.style.display = "none";

      heroH1.style.animation = "fadeInLeft 0.5s ease forwards";
      heroP.style.animation = "fadeInLeft 0.5s ease 0.3s forwards";
      heroBtn.style.animation = "fadeInLeft 0.5s ease 0.6s forwards";
      heroImg.style.animation = "fadeInRight 0.5s ease forwards";
    }, 400);
  }, 1000);
};

window.onscroll = function () {
  if (scrollY > 440) {
    header.classList.add("fixed-bar");
  } else {
    header.classList.remove("fixed-bar");
  }
};

// offers animation
const offersContainer = document.getElementsByClassName("offers")[0];
const offers = document.getElementsByClassName("offers__item");
const offersObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      offers[0].style.animation = "fadeInUp 1.5s ease forwards";
      offers[1].style.animation = "fadeInUp 1.5s ease .4s forwards";
      offers[2].style.animation = "fadeInUp 1.5s ease .8s forwards";
    }
  });
});
offersObserver.observe(offersContainer);

// services animation
const servicesContainer = document.getElementsByClassName("services")[0];
const services = document.getElementsByClassName("services__item");
const servicesObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      services[0].style.animation = "fadeInUp 1.2s ease forwards";
      services[1].style.animation = "fadeInUp 1.2s ease .2s forwards";
      services[2].style.animation = "fadeInUp 1.2s ease .4s forwards";
      services[3].style.animation = "fadeInUp 1.2s ease .6s forwards";
    }
  });
});
servicesObserver.observe(servicesContainer);

// testimonials animation and slider
const track = document.querySelector(".testimonials__container div");
const slides = document.querySelectorAll(".testimonials__card");
const nextBtn = document.querySelector(".btn__right");
const prevBtn = document.querySelector(".btn__left");

const slideWidth = slides[0].clientWidth;

const firstClone = slides[0].cloneNode(true);
const lastClone = slides[slides.length - 1].cloneNode(true);

track.appendChild(firstClone);
track.insertBefore(lastClone, slides[0]);

let index = 1;
track.style.transform = `translateX(${-slideWidth * index}px)`;

const numbers = document.querySelectorAll(".slider-number");

function updateActiveNumber() {
  numbers.forEach((num) => num.classList.remove("active"));

  let realIndex = index - 1;

  if (realIndex < 0) realIndex = slides.length - 1;
  if (realIndex >= slides.length) realIndex = 0;

  numbers[realIndex].classList.add("active");
}

nextBtn.addEventListener("click", () => {
  if (index >= slides.length + 1) return;
  index++;
  track.style.transition = "transform 0.5s ease";
  track.style.transform = `translateX(${-slideWidth * index}px)`;
  updateActiveNumber();
});

prevBtn.addEventListener("click", () => {
  if (index <= 0) return;
  index--;
  track.style.transition = "transform 0.5s ease";
  track.style.transform = `translateX(${-slideWidth * index}px)`;
  updateActiveNumber();
});

track.addEventListener("transitionend", () => {
  const allSlides = document.querySelectorAll(".slide");

  if (allSlides[index] == firstClone) {
    track.style.transition = "none";
    index = 1;
    track.style.transform = `translateX(${-slideWidth * index}px)`;
  }

  if (allSlides[index].isEqualNode(lastClone)) {
    track.style.transition = "none";
    index = slides.length;
    track.style.transform = `translateX(${-slideWidth * index}px)`;
  }

  updateActiveNumber();
});

setInterval(() => {
  nextBtn.click();
}, 3000);

// top button
const topBtn = document.getElementById("top-btn");
topBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "smooth",
  });
});

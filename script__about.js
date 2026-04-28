/*Modal__window*/
const modalWindow = document.getElementById("authModal");
const accountBtn = document.querySelector(".auth__link");
const backgroundModal = document.querySelector(".modal");

accountBtn.addEventListener("click", () => {
  modalWindow.classList.add("modal--visible");
});

const modalClose = document.getElementById("modal__close");
modalClose.addEventListener("click", () => {
  modalWindow.classList.remove("modal--visible");
});

backgroundModal.addEventListener("click", (event) => {
  if (event.target === backgroundModal) {
    modalWindow.classList.remove("modal--visible");
  }
});

/*Scroll-up*/
const scrollBtn = document.querySelector(".scroll-up");

window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    scrollBtn.classList.add("visible");
  } else {
    scrollBtn.classList.remove("visible");
  }
});

scrollBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0 });
});

/*Scroll-visible*/
const fadeElements = document.querySelectorAll(
  ".get-started, .about-mission, .footer",
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 },
);

fadeElements.forEach((el) => observer.observe(el));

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

/* Modal__window-text -- one-section */
const contentOne = document.getElementById("additional__content-One");
const linkDetailsLink = document.querySelector(".get-started__link");
const title = document.querySelector(".get-started__title");
const text = document.querySelector(".get-started__text");

function openDetails() {
  contentOne.style.display = "flex";
  setTimeout(() => {
    contentOne.classList.add("get-started__detalis--visibility");
  }, 300);
  title.classList.add("modal--hidder");
  text.classList.add("modal--hidder");
  linkDetailsLink.classList.add("modal--hidder");
  title.style.display = "none";
  text.style.display = "none";
}

function closeDetails() {
  contentOne.classList.remove("get-started__detalis--visibility");
  setTimeout(() => {
    contentOne.style.display = "none";
  }, 300);
  title.classList.remove("modal--hidder");
  text.classList.remove("modal--hidder");
  linkDetailsLink.classList.remove("modal--hidder");
  title.style.display = "flex";
  text.style.display = "flex";
}

linkDetailsLink.addEventListener("click", (e) => {
  e.preventDefault();
  openDetails();
});

const backLink = document.querySelector(".get-started__link-back");
backLink.addEventListener("click", (e) => {
  e.preventDefault();
  closeDetails();
});

/*Modal__window-text--two-section*/
const contentTwo = document.getElementById("additional__content-Two");
const linkDetailsLinkTwo = document.querySelector(".hiking__link");
const titleTwo = document.querySelector(".hiking__title");
const textTwo = document.querySelector(".hiking__text");

function openDetailsTwoSection() {
  contentTwo.style.display = "flex";
  setTimeout(() => {
    contentTwo.classList.add("hiking__detalis--visibility");
  }, 300);
  titleTwo.classList.add("modal--hidder");
  textTwo.classList.add("modal--hidder");
  linkDetailsLinkTwo.classList.add("modal--hidder");
  titleTwo.style.display = "none";
  textTwo.style.display = "none";
}

function closeDetailsTwoSection() {
  contentTwo.classList.remove("hiking__detalis--visibility");
  setTimeout(() => {
    contentTwo.style.display = "none";
  }, 300);
  titleTwo.classList.remove("modal--hidder");
  textTwo.classList.remove("modal--hidder");
  linkDetailsLinkTwo.classList.remove("modal--hidder");
  titleTwo.style.display = "flex";
  textTwo.style.display = "flex";
}

linkDetailsLinkTwo.addEventListener("click", (e) => {
  e.preventDefault();
  openDetailsTwoSection();
});

const backLinkTwo = document.querySelector(".hiking__link-back");
backLinkTwo.addEventListener("click", (e) => {
  e.preventDefault();
  closeDetailsTwoSection();
});

/*Modal__window-text--Three-section*/
const contentThree = document.getElementById("additional__content-Three");
const linkDetailsLinkThree = document.querySelector(".destinations__link");
const titleThree = document.querySelector(".destinations__title");
const textThree = document.querySelector(".destinations__text");

function openDetailsThreeSection() {
  contentThree.style.display = "flex";
  setTimeout(() => {
    contentThree.classList.add("destinations__detalis--visibility");
  }, 300);
  titleThree.classList.add("modal--hidder");
  textThree.classList.add("modal--hidder");
  linkDetailsLinkThree.classList.add("modal--hidder");
  titleThree.style.display = "none";
  textThree.style.display = "none";
}

linkDetailsLinkThree.addEventListener("click", (e) => {
  e.preventDefault();
  openDetailsThreeSection();
});

function closeDetailsThreeSection() {
  contentThree.classList.remove("destinations__detalis--visibility");
  setTimeout(() => {
    contentThree.style.display = "none";
  }, 300);
  titleThree.classList.remove("modal--hidder");
  textThree.classList.remove("modal--hidder");
  linkDetailsLinkThree.classList.remove("modal--hidder");
  titleThree.style.display = "flex";
  textThree.style.display = "flex";
}

const backLinkThree = document.querySelector(".destinations__link-back");
backLinkThree.addEventListener("click", (e) => {
  e.preventDefault();
  closeDetailsThreeSection();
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
  ".get-started, .hiking, .destinations, .footer",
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

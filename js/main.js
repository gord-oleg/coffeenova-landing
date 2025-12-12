const burger = document.querySelector(".burger");
const nav = document.querySelector("[data-nav]");

burger?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  burger.setAttribute("aria-expanded", String(isOpen));
});

// Close mobile menu after click on a link
nav?.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    nav.classList.remove("is-open");
    burger?.setAttribute("aria-expanded", "false");
  }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      const offsetTop = target.offsetTop - 70;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth"
      });
    }
  });
});

// Set current year in footer
const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Form submission
const form = document.querySelector(".form");
form?.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Дякуємо! Ми скоро з вами зв'яжемося 🙂");
  form.reset();
});

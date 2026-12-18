// Bahaaj Designs and Creative — navigation, portfolio filters and contact details.

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    mainNav.classList.toggle("open", !isOpen);
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Filter portfolio cards by service category.
const filterButtons = document.querySelectorAll(".filter-btn");
const workCards = document.querySelectorAll(".work-card");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");

    workCards.forEach(card => {
      const matches = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !matches);
    });
  });
});

// Set current year automatically.
const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

// IMPORTANT: Replace these sample details with the client's real contact details.
const whatsappNumber = "2340000000000"; // Format: country code + number, no + or spaces.
const phoneDisplay = "Add phone number";
const instagramHandle = "Add Instagram handle";
const instagramUrl = "#";

const whatsappUrl = `https://wa.me/${whatsappNumber}`;
const whatsappLink = document.querySelector("#whatsapp-link");
const phoneLink = document.querySelector("#phone-display");
const instagramLink = document.querySelector("#instagram-link");

if (whatsappLink) whatsappLink.href = whatsappUrl;
if (phoneLink) {
  phoneLink.href = whatsappUrl;
  phoneLink.textContent = phoneDisplay;
}
if (instagramLink) {
  instagramLink.href = instagramUrl;
  instagramLink.textContent = instagramHandle;
}

const toggle = document.querySelector(".navbar-toggle");
const navbar = document.querySelector(".navbar");

toggle.addEventListener("click", () => {
    navbar.classList.toggle("active");

    const isExpanded = navbar.classList.contains("active");
    toggle.setAttribute("aria-expanded", isExpanded);
});
const toggle = document.querySelector(".navbar-toggle");
const navbar = document.querySelector(".navbar");

toggle.addEventListener("click", () => {
    navbar.classList.toggle("active");

    const isExpanded = navbar.classList.contains("active");
    toggle.setAttribute("aria-expanded", isExpanded);
});

const images = document.querySelectorAll(".personal-grid img");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

const close = document.getElementById("close");
const next = document.getElementById("next");
const prev = document.getElementById("prev");

let currentIndex = 0;

// Open image
images.forEach((img, index) => {
    img.addEventListener("click", () => {
        currentIndex = index;
        showImage();
        lightbox.style.display = "flex";
        document.body.style.overflow = "hidden";
    });
});

// Show selected image
function showImage() {
    lightboxImg.src = images[currentIndex].dataset.full || images[currentIndex].src;
}

// Next image
next.addEventListener("click", (e) => {
    e.stopPropagation();
    currentIndex = (currentIndex + 1) % images.length;
    showImage();
});

// Previous image
prev.addEventListener("click", (e) => {
    e.stopPropagation();
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showImage();
});

// Close
function closeLightbox() {
    lightbox.style.display = "none";
    document.body.style.overflow = "";
}

close.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Keyboard controls
document.addEventListener("keydown", (e) => {
    if (lightbox.style.display !== "flex") return;

    if (e.key === "Escape") closeLightbox();

    if (e.key === "ArrowRight") {
        currentIndex = (currentIndex + 1) % images.length;
        showImage();
    }

    if (e.key === "ArrowLeft") {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        showImage();
    }
});
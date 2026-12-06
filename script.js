
/* =================================
   1. MENU NAVIGASI HP
================================= */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function () {

        navMenu.classList.toggle("active");

        if (navMenu.classList.contains("active")) {
            menuToggle.textContent = "✕";
            menuToggle.setAttribute("aria-label", "Tutup menu");
        } else {
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-label", "Buka menu");
        }

    });

    // Tutup menu setelah link dipilih
    const navLinks = navMenu.querySelectorAll("a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navMenu.classList.remove("active");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-label", "Buka menu");

        });

    });

}

/* =================================
   2. TAHUN OTOMATIS DI FOOTER
================================= */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

/* =================================
   3. FOTO PROFIL
================================= */

const profilePhoto = document.getElementById("profilePhoto");
const photoFallback = document.getElementById("photoFallback");

if (profilePhoto && photoFallback) {

    profilePhoto.addEventListener("error", function () {

        profilePhoto.style.display = "none";
        photoFallback.style.display = "flex";

        console.warn(
            "Foto profil tidak ditemukan. Periksa nama dan lokasi file foto."
        );

    });

    profilePhoto.addEventListener("load", function () {

        profilePhoto.style.display = "block";
        photoFallback.style.display = "none";

    });

}

/* =================================
   4. ANIMASI SAAT SCROLL
================================= */

const animatedElements = document.querySelectorAll(
    ".about, .skills, .journey, .contact, .skill-card, .journey-box"
);

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.15
        }
    );

    animatedElements.forEach(function (element) {
        observer.observe(element);
    });

} else {

    animatedElements.forEach(function (element) {
        element.classList.add("visible");
    });

}

/* =================================
   5. TOMBOL KENALI SAYA
================================= */

const kenaliSayaButton = document.querySelector(".btn");

if (kenaliSayaButton) {

    kenaliSayaButton.addEventListener("click", function () {

        console.log("Selamat datang di website Nadia!");

    });

}

/* =================================
   6. PESAN DI CONSOLE
================================= */

console.log("Website Personal Branding Nadia berhasil dimuat!");
console.log("Learn, Grow, Inspire.");

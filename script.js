
// SAPAAN SAAT WEBSITE DIBUKA
window.addEventListener("load", function () {
    console.log("Welcome to Nadia Lika Saputri's Website!");

    alert("Halo! Selamat datang di website personal branding Nadia Lika Saputri 🌷");
});


// ANIMASI SAAT HALAMAN DIGULIR
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

sections.forEach(function (section) {
    observer.observe(section);
});


// EFEK KLIK TOMBOL
const buttons = document.querySelectorAll(".btn");

buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        console.log("Terima kasih sudah mengunjungi website Nadia!");
    });
});


// TAHUN OTOMATIS PADA FOOTER
const footer = document.querySelector("footer");

if (footer) {
    footer.innerHTML = `
        <p>© ${new Date().getFullYear()} Nadia Lika Saputri. All Rights Reserved.</p>
        <p>Learn • Grow • Inspire</p>
    `;
}

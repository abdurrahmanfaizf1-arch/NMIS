
const slideshowImages = [
    "./assets/images/slideshow/slide01.png",
    "./assets/images/slideshow/slide02.png",
    "./assets/images/slideshow/slide03.png",
    "./assets/images/slideshow/slide04.png"
];

const slideshowElement = document.getElementById("slideshow-image");

let currentImage = 0;

function changeSlide() {

    const nextImage = (currentImage + 1) % slideshowImages.length;

    const nextSrc = slideshowImages[nextImage];

    const preload = new Image();

    preload.onload = () => {

        // Geser gambar lama ke kiri
        slideshowElement.classList.add("slide-out");

        setTimeout(() => {

            // Pasang gambar baru di sebelah kanan
            slideshowElement.style.transition = "none";
            slideshowElement.classList.remove("slide-out");
            slideshowElement.style.transform = "translateY(100%)";

            slideshowElement.src = nextSrc;

            // Paksa browser menerapkan posisi awal
            slideshowElement.offsetHeight;

            // Aktifkan animasi masuk
            slideshowElement.style.transition = "transform 0.8s ease-in-out";
            slideshowElement.style.transform = "translateY(0)";

            currentImage = nextImage;

        }, 800);
    };

    preload.src = nextSrc;
}

// Ganti setiap 5 detik
setInterval(changeSlide, 5000);

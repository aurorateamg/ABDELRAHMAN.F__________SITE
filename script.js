// =========================
// Loader
// =========================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";

        loader.style.visibility = "hidden";

    }, 1800);

});

// =========================
// Navbar Blur
// =========================

window.addEventListener("scroll", () => {

    const nav = document.querySelector("nav");

    if (window.scrollY > 80) {

        nav.style.background = "rgba(5,8,22,.85)";

    } else {

        nav.style.background = "rgba(255,255,255,.05)";

    }

});

// =========================
// Hero Image Effect
// =========================

const heroImage = document.querySelector(".hero-image img");

document.addEventListener("mousemove", (e) => {

    const x = (window.innerWidth / 2 - e.clientX) / 35;

    const y = (window.innerHeight / 2 - e.clientY) / 35;

    heroImage.style.transform =
        `rotateY(${x}deg) rotateX(${-y}deg) scale(1.03)`;

});

// =========================
// Scroll Animation
// =========================

const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0)";

        }

    });

});

cards.forEach(card => {

    card.style.opacity = "0";

    card.style.transform = "translateY(60px)";

    card.style.transition = ".7s";

    observer.observe(card);

});

// =========================
// Language Button
// =========================

const langBtn = document.getElementById("langBtn");

let english = false;

langBtn.onclick = () => {

    english = !english;

    if (english) {

        document.documentElement.lang = "en";

        document.documentElement.dir = "ltr";

        langBtn.innerHTML = "🇪🇬 Arabic";

    } else {

        document.documentElement.lang = "ar";

        document.documentElement.dir = "rtl";

        langBtn.innerHTML = "🌐 عربي";

    }

};

// =========================
// QR Code
// =========================

const qr = document.getElementById("qr");

qr.src =
"https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=https://YOUR-GITHUB-LINK";

// =========================
// Quote Animation
// =========================

const quote = document.querySelector(".quote h2");

window.addEventListener("scroll", () => {

    const top = quote.getBoundingClientRect().top;

    if (top < window.innerHeight - 120) {

        quote.style.opacity = "1";

        quote.style.transform = "translateY(0)";

    }

});

quote.style.opacity = "0";

quote.style.transform = "translateY(80px)";

quote.style.transition = ".8s";
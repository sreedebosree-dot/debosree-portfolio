/* ==========================================
   PRELOADER
========================================== */

window.addEventListener("load", () => {
    const preloader = document.querySelector(".preloader");

    if (preloader) {
        setTimeout(() => {
            preloader.classList.add("hide");
        }, 500);
    }
});

/* ==========================================
   STICKY HEADER
========================================== */

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {
        header.classList.add("sticky");
    } else {
        header.classList.remove("sticky");
    }

});

/* ==========================================
   MOBILE MENU
========================================== */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});

/* ==========================================
   SMOOTH SCROLL
========================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (!target) return;

        e.preventDefault();

        target.scrollIntoView({

            behavior: "smooth"

        });

    });

});

/* ==========================================
   BACK TO TOP
========================================== */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

/* ==========================================
   PORTFOLIO FILTER
========================================== */

const filterButtons = document.querySelectorAll(".filter-btn");
const portfolioItems = document.querySelectorAll(".portfolio-item");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        const filter = button.dataset.filter;

        portfolioItems.forEach(item => {

            if (
                filter === "all" ||
                item.classList.contains(filter)
            ) {

                item.classList.remove("hide");
                item.classList.add("show");

            } else {

                item.classList.remove("show");
                item.classList.add("hide");

            }

        });

    });

});

/* ==========================================
   TESTIMONIAL SLIDER
========================================== */

const track = document.querySelector(".testimonial-track");

const slides = document.querySelectorAll(".testimonial-card");

let currentSlide = 0;

function showSlide(index) {

    if (!track) return;

    track.style.transform =
        `translateX(-${index * 100}%)`;

}

setInterval(() => {

    currentSlide++;

    if (currentSlide >= slides.length) {

        currentSlide = 0;

    }

    showSlide(currentSlide);

}, 4000);

/* ==========================================
   ACTIVE NAVIGATION
========================================== */

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        const sectionHeight = section.clientHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active-link");

        if (
            link.getAttribute("href") === "#" + current
        ) {

            link.classList.add("active-link");

        }

    });

});

/* ==========================================
   SIMPLE FADE-IN ON SCROLL
========================================== */

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

}, {

    threshold: 0.15

});

document.querySelectorAll(
    ".service-card, .portfolio-item, .skill-card, .testimonial-card"
).forEach(item => {

    item.style.opacity = "0";
    item.style.transform = "translateY(30px)";
    item.style.transition = "0.6s ease";

    observer.observe(item);

});
// WhatsApp Popup

const whatsappBtn = document.getElementById("whatsappBtn");
const popup = document.getElementById("whatsappPopup");
const closePopup = document.querySelector(".close-popup");
const continueBtn = document.getElementById("continueWhatsapp");

whatsappBtn.addEventListener("click", function (e) {
    e.preventDefault();
    popup.style.display = "block";
});

closePopup.addEventListener("click", function () {
    popup.style.display = "none";
});

window.addEventListener("click", function (e) {
    if (e.target === popup) {
        popup.style.display = "none";
    }
});

continueBtn.addEventListener("click", function () {

    const name = document.getElementById("userName").value.trim();
    const phone = document.getElementById("userPhone").value.trim();
    const message = document.getElementById("userMessage").value.trim();

    if (name === "" || phone === "") {
        alert("Please enter your Name and Phone Number.");
        return;
    }

    const text =
`Hi Debosree,

Name: ${name}
Phone: ${phone}

Requirement:
${message}`;

    window.open(
        "https://wa.me/919678841494?text=" + encodeURIComponent(text),
        "_blank"
    );

    popup.style.display = "none";
});
// HubSpot + Web3Forms Contact Form
document.getElementById("contactForm")?.addEventListener("submit", async function (e) {
    e.preventDefault();

    const form = this;
    const result = document.getElementById("result");
    const btn = form.querySelector('button[type="submit"]');

    btn.disabled = true;
    btn.textContent = "Sending...";

    const data = Object.fromEntries(new FormData(form).entries());

    try {
        // Send contact to HubSpot
        const hubspot = await fetch("/.netlify/functions/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        // Send email through Web3Forms
        const email = await fetch(form.action, {
            method: "POST",
            body: new FormData(form)
        });

        if (email.ok) {
            result.textContent = "Message sent successfully!";
            window.location.href = form.querySelector('[name="redirect"]').value;
        } else {
            result.textContent = "Email sending failed. Please try again.";
            btn.disabled = false;
            btn.textContent = "Send Message";
        }

    } catch (error) {
        result.textContent = "Something went wrong. Please try again.";
        btn.disabled = false;
        btn.textContent = "Send Message";
    }
});
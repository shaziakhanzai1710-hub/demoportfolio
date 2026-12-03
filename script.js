
/* =========================
   CUSTOM CURSOR
========================= */

const cursor = document.querySelector(".cursor");
const follower = document.querySelector(".cursor-follower");

const desktop = window.matchMedia("(pointer: fine)").matches;

if (desktop) {
    let mouseX = 0;
    let mouseY = 0;

    let followerX = 0;
    let followerY = 0;

    window.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        cursor.style.left = mouseX + "px";
        cursor.style.top = mouseY + "px";
    });

    function animateCursor() {
        followerX += (mouseX - followerX) * 0.12;
        followerY += (mouseY - followerY) * 0.12;

        follower.style.left = followerX + "px";
        follower.style.top = followerY + "px";

        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    document.querySelectorAll("a, button").forEach(element => {
        element.addEventListener("mouseenter", () => {
            follower.style.width = "55px";
            follower.style.height = "55px";
        });

        element.addEventListener("mouseleave", () => {
            follower.style.width = "35px";
            follower.style.height = "35px";
        });
    });
}


/* =========================
   SCROLL REVEAL
========================= */

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

document.querySelectorAll(".reveal").forEach(element => {
    observer.observe(element);
});


/* =========================
   PROJECT FILTERS
========================= */

const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project-card");

filters.forEach(filter => {

    filter.addEventListener("click", () => {

        filters.forEach(btn => btn.classList.remove("active"));

        filter.classList.add("active");

        const category = filter.dataset.filter;

        projects.forEach(project => {

            const matches =
                category === "all" ||
                project.dataset.category === category;

            project.classList.toggle("hidden", !matches);

        });

    });

});


/* =========================
   DARK / LIGHT MODE
========================= */

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light");

    const isLight = document.body.classList.contains("light");

    themeToggle.textContent = isLight ? "☾" : "☼";

});


/* =========================
   MOBILE NAVIGATION
========================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("open");

    menuToggle.textContent =
        navLinks.classList.contains("open") ? "✕" : "☰";

});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");
        menuToggle.textContent = "☰";

    });

});


/* =========================
   MAGNETIC BUTTONS
========================= */

if (desktop) {

    document.querySelectorAll(".magnetic").forEach(button => {

        button.addEventListener("mousemove", (e) => {

            const rect = button.getBoundingClientRect();

            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            button.style.transform =
                `translate(${x * 0.2}px, ${y * 0.2}px)`;

        });

        button.addEventListener("mouseleave", () => {

            button.style.transform = "translate(0, 0)";

        });

    });

}


/* =========================
   PROJECT HOVER FEEDBACK
========================= */

projects.forEach(project => {

    project.addEventListener("mouseenter", () => {
        project.style.transform = "translateY(-5px)";
    });

    project.addEventListener("mouseleave", () => {
        project.style.transform = "translateY(0)";
    });

});


/* =========================
   FOOTER YEAR
========================= */

const footerYear = document.querySelector("footer > span");

footerYear.textContent = `© ${new Date().getFullYear()} AAYAN`;

// ===== SCROLL ANIMATION =====
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll("section").forEach(sec => observer.observe(sec));

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

// ===== COUNTER ANIMATION =====
const counters = document.querySelectorAll(".stat-num");
const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.dataset.target);
            const duration = 1800;
            const step = target / (duration / 16);
            let current = 0;

            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                el.textContent = Math.floor(current) + (target >= 100 ? "+" : "");
            }, 16);

            countObserver.unobserve(el);
        }
    });
}, { threshold: 0.5 });

counters.forEach(counter => countObserver.observe(counter));

// ===== PARTICLES =====
const container = document.getElementById("particles");
if (container) {
    const count = 35;
    for (let i = 0; i < count; i++) {
        const p = document.createElement("div");
        p.className = "particle";
        p.style.left = Math.random() * 100 + "vw";
        p.style.animationDuration = (8 + Math.random() * 14) + "s";
        p.style.animationDelay = (Math.random() * 12) + "s";
        p.style.width = (1 + Math.random() * 2.5) + "px";
        p.style.height = p.style.width;
        p.style.opacity = (0.3 + Math.random() * 0.5).toString();
        container.appendChild(p);
    }
}

// ===== CUSTOM CURSOR =====
const cursor = document.getElementById("cursor");
if (cursor) {
    let mouseX = 0, mouseY = 0;
    let curX = 0, curY = 0;

    document.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateCursor() {
        curX += (mouseX - curX) * 0.15;
        curY += (mouseY - curY) * 0.15;
        cursor.style.left = curX + "px";
        cursor.style.top = curY + "px";
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Scale on hover
    document.querySelectorAll("a, button, .card, .info-card").forEach(el => {
        el.addEventListener("mouseenter", () => cursor.style.transform = "translate(-50%,-50%) scale(1.5)");
        el.addEventListener("mouseleave", () => cursor.style.transform = "translate(-50%,-50%) scale(1)");
    });
}

// ===== VIDEO (keeping original logic) =====
let video = document.getElementById("introVideo");
if (video) {
    let playCount = 0;
    video.addEventListener("ended", () => {
        playCount++;
        if (playCount < 2) {
            video.play();
        } else {
            video.style.display = "none";
        }
    });
}

// ===== CV DOWNLOAD =====
function downloadCV() {
    window.open("cv.pdf");
}

// ===== TASKS =====
function addTask() {
    let input = document.getElementById("taskInput");
    if (!input || !input.value.trim()) return;

    let li = document.createElement("li");
    li.textContent = input.value;
    li.onclick = () => {
        li.style.textDecoration = "line-through";
        li.style.opacity = "0.5";
    };
    document.getElementById("taskList").appendChild(li);
    input.value = "";
}

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});
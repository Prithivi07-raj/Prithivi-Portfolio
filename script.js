
/* =========================================
   PRITHIVI RAJ — INTERACTION ENGINE
   CYBERPUNK PORTFOLIO | ENHANCED EDITION
========================================= */

"use strict";

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

const hasFinePointer = window.matchMedia(
  "(pointer: fine)"
).matches;


/* =========================================
   1. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function closeMobileMenu() {
  if (!menuToggle || !navLinks) return;

  navLinks.classList.remove("active");
  menuToggle.classList.remove("active");
  menuToggle.setAttribute("aria-expanded", "false");
}

if (menuToggle && navLinks) {
  menuToggle.setAttribute("aria-controls", "navLinks");
  menuToggle.setAttribute("aria-expanded", "false");

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMobileMenu);
  });

  document.addEventListener("click", event => {
    const clickedInsideMenu =
      navLinks.contains(event.target) ||
      menuToggle.contains(event.target);

    if (!clickedInsideMenu) {
      closeMobileMenu();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMobileMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) {
      closeMobileMenu();
    }
  });
}


/* =========================================
   2. SCROLL REVEAL ANIMATIONS
========================================= */

const revealElements = document.querySelectorAll(".reveal");

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  revealElements.forEach(element => {
    element.classList.add("visible");
  });
} else {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });
}
/* =========================================
   4. CERTIFICATE VIEWER
========================================= */

const certificates = [
  {
    name: "Cyber Security Internship — InternPe",
    image: "assets/internpe-certificate.jpeg"
  },
  {
    name: "Internet of Things — Pantech Solutions",
    image: "assets/pantech-certificate.jpeg"
  }
];

const certModal = document.getElementById("certModal");

const modalCertImage =
  document.getElementById("modalCertImage");

const modalCertLabel =
  document.getElementById("modalCertLabel");

const modalCertName =
  document.getElementById("modalCertName");

const modalCertCounter =
  document.getElementById("modalCertCounter");

const closeModal =
  document.getElementById("closeModal");

const prevCert =
  document.getElementById("prevCert");

const nextCert =
  document.getElementById("nextCert");

const certViewButtons =
  document.querySelectorAll(".cert-view");

let currentCertificate = 0;
let previouslyFocusedElement = null;

function showCertificate(index) {
  currentCertificate =
    (index + certificates.length) % certificates.length;

  const cert = certificates[currentCertificate];

  if (modalCertImage) {
    modalCertImage.src = cert.image;
    modalCertImage.alt = cert.name;
  }

  if (modalCertName) {
    modalCertName.textContent = cert.name;
  }

  if (modalCertLabel) {
    modalCertLabel.textContent =
      `DOCUMENT / ${String(currentCertificate + 1).padStart(3, "0")}`;
  }

  if (modalCertCounter) {
    modalCertCounter.textContent =
      `${String(currentCertificate + 1).padStart(2, "0")} / ${String(certificates.length).padStart(2, "0")}`;
  }
}

function openCertificate(index) {
  if (!certModal) return;

  previouslyFocusedElement = document.activeElement;

  showCertificate(index);

  certModal.classList.add("active");
  certModal.setAttribute("aria-hidden", "false");

  document.body.classList.add("modal-open");

  if (closeModal) {
    closeModal.focus();
  }
}

function hideCertificate() {
  if (!certModal) return;

  certModal.classList.remove("active");
  certModal.setAttribute("aria-hidden", "true");

  document.body.classList.remove("modal-open");

  if (
    previouslyFocusedElement &&
    typeof previouslyFocusedElement.focus === "function"
  ) {
    previouslyFocusedElement.focus();
  }
}

certViewButtons.forEach(button => {
  button.addEventListener("click", () => {
    openCertificate(Number(button.dataset.cert));
  });
});

if (closeModal) {
  closeModal.addEventListener("click", hideCertificate);
}

if (prevCert) {
  prevCert.addEventListener("click", () => {
    showCertificate(currentCertificate - 1);
  });
}

if (nextCert) {
  nextCert.addEventListener("click", () => {
    showCertificate(currentCertificate + 1);
  });
}

if (certModal) {
  certModal.addEventListener("click", event => {
    if (event.target === certModal) {
      hideCertificate();
    }
  });
}

document.addEventListener("keydown", event => {
  if (!certModal || !certModal.classList.contains("active")) {
    return;
  }

  if (event.key === "Escape") {
    hideCertificate();
  }

  if (event.key === "ArrowLeft") {
    showCertificate(currentCertificate - 1);
  }

  if (event.key === "ArrowRight") {
    showCertificate(currentCertificate + 1);
  }
});


/* =========================================
   5. CUSTOM CURSOR
========================================= */

const cursorGlow = document.querySelector(".cursor-glow");

let cursorDot = null;
let cursorRing = null;

if (hasFinePointer && !prefersReducedMotion) {
  cursorDot = document.createElement("div");
  cursorDot.className = "cursor-dot";
  cursorDot.setAttribute("aria-hidden", "true");

  cursorRing = document.createElement("div");
  cursorRing.className = "cursor-ring";
  cursorRing.setAttribute("aria-hidden", "true");

  document.body.append(cursorDot, cursorRing);

  document.body.classList.add("has-custom-cursor");

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;

  let ringX = mouseX;
  let ringY = mouseY;

  let cursorFrame = null;

  document.addEventListener("pointermove", event => {
    mouseX = event.clientX;
    mouseY = event.clientY;

    if (cursorDot) {
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    }

    if (cursorGlow) {
      cursorGlow.style.left = `${mouseX}px`;
      cursorGlow.style.top = `${mouseY}px`;
    }

    if (!cursorFrame) {
      cursorFrame = requestAnimationFrame(updateCursor);
    }
  });

  function updateCursor() {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;

    if (cursorRing) {
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
    }

    if (
      Math.abs(mouseX - ringX) > 0.2 ||
      Math.abs(mouseY - ringY) > 0.2
    ) {
      cursorFrame = requestAnimationFrame(updateCursor);
    } else {
      cursorFrame = null;
    }
  }

  const interactiveElements = document.querySelectorAll(
    "a, button, input, textarea, select, .project-selector"
  );

  interactiveElements.forEach(element => {
    element.addEventListener("pointerenter", () => {
      document.body.classList.add("cursor-hover");
    });

    element.addEventListener("pointerleave", () => {
      document.body.classList.remove("cursor-hover");
    });
  });

  document.addEventListener("pointerdown", () => {
    document.body.classList.add("cursor-click");
  });

  document.addEventListener("pointerup", () => {
    document.body.classList.remove("cursor-click");
  });
} else if (cursorGlow) {
  cursorGlow.style.display = "none";
}


/* =========================================
   6. MAGNETIC HOVER EFFECT
========================================= */

if (hasFinePointer && !prefersReducedMotion) {
  const magneticElements = document.querySelectorAll(
    ".btn-primary, .btn-secondary, .contact-email"
  );

  magneticElements.forEach(element => {
    element.classList.add("magnetic-target");

    element.addEventListener("pointermove", event => {
      const rect = element.getBoundingClientRect();

      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const moveX = (event.clientX - centerX) * 0.12;
      const moveY = (event.clientY - centerY) * 0.12;

      element.style.setProperty("--mag-x", `${moveX}px`);
      element.style.setProperty("--mag-y", `${moveY}px`);
    });

    element.addEventListener("pointerleave", () => {
      element.style.setProperty("--mag-x", "0px");
      element.style.setProperty("--mag-y", "0px");
    });
  });
}


/* =========================================
   7. SMOOTH SECTION NAVIGATION
========================================= */

const navHeight = () => {
  const nav = document.querySelector(".nav");
  return nav ? nav.getBoundingClientRect().height : 0;
};

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", event => {
    const targetId = link.getAttribute("href");

    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);

    if (!target) return;

    event.preventDefault();

    closeMobileMenu();

    const targetPosition =
      target.getBoundingClientRect().top +
      window.scrollY -
      navHeight() -
      18;

    window.scrollTo({
      top: Math.max(0, targetPosition),
      behavior: prefersReducedMotion ? "auto" : "smooth"
    });

    if (history.replaceState) {
      history.replaceState(null, "", targetId);
    }
  });
});


/* =========================================
   8. SCROLL PROGRESS BAR
========================================= */

const scrollProgress = document.createElement("div");
scrollProgress.className = "scroll-progress";
scrollProgress.setAttribute("aria-hidden", "true");

const scrollProgressBar = document.createElement("div");
scrollProgressBar.className = "scroll-progress-bar";

scrollProgress.appendChild(scrollProgressBar);
document.body.appendChild(scrollProgress);

let scrollUpdatePending = false;

function updateScrollProgress() {
  const scrollableHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  const progress = scrollableHeight > 0
    ? window.scrollY / scrollableHeight
    : 0;

  scrollProgressBar.style.transform =
    `scaleX(${Math.min(1, Math.max(0, progress))})`;

  scrollUpdatePending = false;
}

function requestScrollUpdate() {
  if (!scrollUpdatePending) {
    scrollUpdatePending = true;
    requestAnimationFrame(updateScrollProgress);
  }
}

window.addEventListener("scroll", requestScrollUpdate, {
  passive: true
});

window.addEventListener("resize", requestScrollUpdate);

updateScrollProgress();


/* =========================================
   9. BACK TO TOP BUTTON
========================================= */

const backToTop = document.createElement("button");

backToTop.id = "backToTop";
backToTop.className = "back-to-top";
backToTop.type = "button";
backToTop.setAttribute("aria-label", "Back to top");
backToTop.textContent = "↑";

document.body.appendChild(backToTop);

function updateBackToTop() {
  backToTop.classList.toggle(
    "visible",
    window.scrollY > 450
  );
}

window.addEventListener("scroll", updateBackToTop, {
  passive: true
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion ? "auto" : "smooth"
  });
});

updateBackToTop();


/* =========================================
   10. ACTIVE NAVIGATION
========================================= */

const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-links a[href^='#']");

function updateActiveNavigation() {
  if (!sections.length || !navItems.length) return;

  const scrollPosition =
    window.scrollY + navHeight() + 120;

  let currentSection = sections[0];

  sections.forEach(section => {
    if (section.offsetTop <= scrollPosition) {
      currentSection = section;
    }
  });

  if (
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 5
  ) {
    currentSection = sections[sections.length - 1];
  }

  navItems.forEach(link => {
    const isActive =
      link.getAttribute("href") === `#${currentSection.id}`;

    link.classList.toggle("active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

let navUpdatePending = false;

function requestNavigationUpdate() {
  if (!navUpdatePending) {
    navUpdatePending = true;

    requestAnimationFrame(() => {
      updateActiveNavigation();
      navUpdatePending = false;
    });
  }
}

window.addEventListener("scroll", requestNavigationUpdate, {
  passive: true
});

window.addEventListener("resize", requestNavigationUpdate);

updateActiveNavigation();


/* =========================================
   11. CURRENT YEAR
========================================= */

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


/* =========================================
   12. CINEMATIC BINARY INTRO
========================================= */

const intro = document.getElementById("introScreen");
const binaryCanvas = document.getElementById("binaryCanvas");
const introStatus = document.getElementById("introStatus");

if (intro && binaryCanvas) {
  document.body.classList.add("intro-loading");

  const ctx = binaryCanvas.getContext("2d");

  let columns = [];
  let animationFrame = null;
  let lastFrame = 0;
  let resizeTimer = null;
  let introFinished = false;

  function resizeBinaryCanvas() {
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    binaryCanvas.width = window.innerWidth * dpr;
    binaryCanvas.height = window.innerHeight * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.ceil(window.innerWidth / 18);

    columns = Array.from({ length: count }, () => ({
      y: Math.random() * -100,
      speed: 1 + Math.random() * 2
    }));
  }

  function drawBinary(time) {
    if (!ctx || introFinished) return;

    if (time - lastFrame > 45) {
      lastFrame = time;

      ctx.fillStyle = "rgba(3, 8, 5, 0.12)";
      ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);

      ctx.font = "12px monospace";

      columns.forEach((column, i) => {
        ctx.fillStyle = "#087A35";

        ctx.fillText(
          Math.random() > 0.5 ? "1" : "0",
          i * 18,
          column.y
        );

        column.y += column.speed * 7;

        if (column.y > window.innerHeight) {
          column.y = Math.random() * -100;
        }
      });
    }

    animationFrame = requestAnimationFrame(drawBinary);
  }

  function handleBinaryResize() {
    clearTimeout(resizeTimer);

    resizeTimer = window.setTimeout(() => {
      resizeBinaryCanvas();
    }, 150);
  }

  resizeBinaryCanvas();

  window.addEventListener("resize", handleBinaryResize);

  if (!prefersReducedMotion && ctx) {
    animationFrame = requestAnimationFrame(drawBinary);
  }

  function revealPortfolio() {
    if (introFinished) return;

    introFinished = true;
    intro.classList.add("exit");

    window.setTimeout(() => {
      intro.style.display = "none";

      document.body.classList.remove("intro-loading");
      document.body.classList.add("portfolio-ready");

      if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
      }

      clearTimeout(resizeTimer);
      window.removeEventListener("resize", handleBinaryResize);

    }, prefersReducedMotion ? 20 : 1000);
  }

  const statusTimer = window.setTimeout(() => {
    intro.classList.add("granted");

    if (introStatus) {
      introStatus.textContent = "ACCESS GRANTED";
    }
  }, prefersReducedMotion ? 100 : 3000);

  const introTimer = window.setTimeout(
    revealPortfolio,
    prefersReducedMotion ? 500 : 4600
  );

  // Safety fallback: never leave the portfolio hidden.
  window.setTimeout(() => {
    if (!introFinished) {
      clearTimeout(statusTimer);
      clearTimeout(introTimer);
      revealPortfolio();
    }
  }, 6500);
}


/* =========================================
   INTERACTION ENGINE INITIALIZED
========================================= */

console.log(
  "%c PRITHIVI RAJ — PORTFOLIO ONLINE ",
  "background:#39FF14;color:#050807;padding:8px;font-weight:bold;"
);


/* =========================================
   HERO — PREMIUM INTERACTIONS
========================================= */

const heroSection = document.querySelector(".hero");
const portraitFrame = document.querySelector(".portrait-frame");

if (heroSection) {
  requestAnimationFrame(() => {
    heroSection.classList.add("hero-enhanced");
  });
}

// Subtle 3D portrait movement
if (
  portraitFrame &&
  window.matchMedia("(pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  portraitFrame.addEventListener("pointermove", event => {
    const rect = portraitFrame.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    const tiltX = (x - 0.5) * 7;
    const tiltY = (0.5 - y) * 7;

    portraitFrame.style.setProperty("--tilt-x", `${tiltX}deg`);
    portraitFrame.style.setProperty("--tilt-y", `${tiltY}deg`);
  });

  portraitFrame.addEventListener("pointerleave", () => {
    portraitFrame.style.setProperty("--tilt-x", "0deg");
    portraitFrame.style.setProperty("--tilt-y", "0deg");
  });
}


/* =========================================
   HERO NAME — LETTER BY LETTER POP
========================================= */

const heroTitle = document.querySelector(".hero-title");

if (heroTitle) {
  const firstName = "PRITHIVI";
  const lastName = "RAJ";

  const createLetters = (word, className) => {
    const line = document.createElement("span");
    line.className = className;

    [...word].forEach((letter, index) => {
      const character = document.createElement("span");

      character.className = "hero-pop-letter";
      character.textContent = letter;
      character.style.setProperty(
        "--letter-delay",
        `${index * 65}ms`
      );

      line.appendChild(character);
    });

    return line;
  };

  const firstLine = createLetters(
    firstName,
    "hero-name-first"
  );

  const secondLine = createLetters(
    lastName,
    "hero-name-second"
  );

  const dot = document.createElement("span");
  dot.className = "red-dot";
  dot.textContent = ".";

  secondLine.appendChild(dot);

  heroTitle.replaceChildren(firstLine, secondLine);
  heroTitle.setAttribute("aria-label", "PRITHIVI RAJ");
  heroTitle.setAttribute("tabindex", "0");

  function playNameAnimation() {
    heroTitle.classList.remove("letter-pop-active");

    // Restart the animation
    void heroTitle.offsetWidth;

    heroTitle.classList.add("letter-pop-active");
  }

  // Mouse hover
  heroTitle.addEventListener("pointerenter", playNameAnimation);

  // Touch interaction
  heroTitle.addEventListener("pointerdown", playNameAnimation);

  // Keyboard accessibility
  heroTitle.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      playNameAnimation();
    }
  });
}

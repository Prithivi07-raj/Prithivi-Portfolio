
/* =========================================
   PRITHIVI RAJ — INTERACTION ENGINE
   ========================================= */

// ---------- MOBILE NAVIGATION ----------

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("active");
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("active");
    navLinks.classList.remove("open");
  });
});

// ---------- REVEAL ANIMATION ----------

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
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
} else {
  revealElements.forEach(element => {
    element.classList.add("visible");
  });
}

// ---------- PROJECT ARCHIVE ----------

const projects = [
  {
    name: "CloudVault",
    image: "assets/cloudvault.png",
    alt: "CloudVault project preview",
    category: "PROJECT / 01",
    label: "CLOUDVAULT",
    description:
      "A project designed around cloud storage and digital file management.",
    tags: ["STORAGE", "APPLICATION", "DEVELOPMENT"],
    link: "https://github.com/Prithivi07-raj/CloudVault"
  },
  {
    name: "Logistics Dashboard",
    image: "assets/logistics-dashboard.png",
    alt: "Logistics Dashboard project preview",
    category: "PROJECT / 02",
    label: "LOGISTICS DASHBOARD",
    description:
      "A dashboard project focused on presenting logistics-related information through a visual interface.",
    tags: ["DASHBOARD", "DATA", "INTERFACE"],
    link: "https://github.com/Prithivi07-raj/logistics-dashboard"
  },
  {
    name: "FindIt",
    image: "assets/findit.png",
    alt: "FindIt project preview",
    category: "PROJECT / 03",
    label: "FINDIT",
    description:
      "A utility-focused application built as part of my project development journey.",
    tags: ["APPLICATION", "UTILITY", "DEVELOPMENT"],
    link: "https://github.com/Prithivi07-raj/FindIt"
  },
  {
    name: "LinkSentinel",
    image: "assets/linksentinel.png",
    alt: "LinkSentinel project preview",
    category: "PROJECT / 04",
    label: "LINKSENTINEL",
    description:
      "A hackathon project exploring a cybersecurity-focused approach to examining links.",
    tags: ["CYBER SECURITY", "HACKATHON", "PROJECT"],
    link: "https://github.com/Prithivi07-raj/LinkSentinel"
  }
];

const projectSelectors = document.querySelectorAll(".project-selector");

const projectImage = document.getElementById("projectImage");
const projectCategory = document.getElementById("projectCategory");
const previewWatermark = document.getElementById("previewWatermark");
const projectLabel = document.getElementById("projectLabel");

const projectNumber = document.getElementById("projectNumber");
const projectTitle = document.getElementById("projectTitle");
const projectDescription = document.getElementById("projectDescription");
const projectTags = document.getElementById("projectTags");
const projectLink = document.getElementById("projectLink");
const projectCounter = document.getElementById("projectCounter");

function selectProject(index) {
  const project = projects[index];

  projectSelectors.forEach((selector, i) => {
    selector.classList.toggle("active", i === index);
    selector.setAttribute("aria-selected", i === index ? "true" : "false");
  });

  // Change preview image
  projectImage.style.opacity = "0";

  window.setTimeout(() => {
    projectImage.src = project.image;
    projectImage.alt = project.alt;
    projectImage.style.opacity = "1";
  }, 150);

  // Change project information
  projectCategory.textContent = project.category;
  projectLabel.textContent = project.label;
  previewWatermark.textContent = String(index + 1).padStart(2, "0");

  projectNumber.textContent =
    `ARCHIVE ENTRY — ${String(index + 1).padStart(2, "0")}`;

  projectTitle.textContent = project.name;
  projectDescription.textContent = project.description;
  projectCounter.textContent =
    `${String(index + 1).padStart(2, "0")} / 04`;

  projectLink.href = project.link;

  // Rebuild tags safely
  projectTags.replaceChildren();

  project.tags.forEach(tag => {
    const element = document.createElement("span");
    element.textContent = tag;
    projectTags.appendChild(element);
  });
}

projectSelectors.forEach(selector => {
  selector.addEventListener("click", () => {
    selectProject(Number(selector.dataset.project));
  });
});

// ---------- CERTIFICATE VIEWER ----------

const certificates = [
  {
    name: "Cyber Security Internship — InternPe",
    image: "assets/internpe-certificate.png"
  },
  {
    name: "Internet of Things — Pantech Solutions",
    image: "assets/pantech-iot-certificate.png"
  }
];

const certModal = document.getElementById("certModal");
const modalCertImage = document.getElementById("modalCertImage");
const modalCertLabel = document.getElementById("modalCertLabel");
const modalCertName = document.getElementById("modalCertName");
const modalCertCounter = document.getElementById("modalCertCounter");

const closeModal = document.getElementById("closeModal");
const prevCert = document.getElementById("prevCert");
const nextCert = document.getElementById("nextCert");

const certViewButtons = document.querySelectorAll(".cert-view");

let currentCertificate = 0;

function showCertificate(index) {
  currentCertificate =
    (index + certificates.length) % certificates.length;

  const cert = certificates[currentCertificate];

  modalCertImage.src = cert.image;
  modalCertImage.alt = cert.name;

  modalCertName.textContent = cert.name;
  modalCertLabel.textContent =
    `DOCUMENT / ${String(currentCertificate + 1).padStart(3, "0")}`;

  modalCertCounter.textContent =
    `${String(currentCertificate + 1).padStart(2, "0")} / ${String(certificates.length).padStart(2, "0")}`;
}

function openCertificate(index) {
  showCertificate(index);
  certModal.classList.add("open");
  certModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  closeModal.focus();
}

function hideCertificate() {
  certModal.classList.remove("open");
  certModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

certViewButtons.forEach(button => {
  button.addEventListener("click", () => {
    openCertificate(Number(button.dataset.cert));
  });
});

closeModal.addEventListener("click", hideCertificate);

prevCert.addEventListener("click", () => {
  showCertificate(currentCertificate - 1);
});

nextCert.addEventListener("click", () => {
  showCertificate(currentCertificate + 1);
});

certModal.addEventListener("click", event => {
  if (event.target === certModal) {
    hideCertificate();
  }
});

document.addEventListener("keydown", event => {
  if (!certModal.classList.contains("open")) return;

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

// ---------- CURSOR LIGHT ----------

const cursorGlow = document.querySelector(".cursor-glow");

if (window.matchMedia("(pointer: fine)").matches) {
  document.addEventListener("mousemove", event => {
    cursorGlow.style.left = event.clientX + "px";
    cursorGlow.style.top = event.clientY + "px";
  });
} else {
  cursorGlow.style.display = "none";
}

// ---------- CURRENT YEAR ----------

document.getElementById("year").textContent =
  new Date().getFullYear();

// ---------- ACTIVE NAVIGATION ----------

const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-links a");

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navItems.forEach(link => {
          link.classList.toggle(
            "active-nav",
            link.getAttribute("href") === "#" + entry.target.id
          );
        });
      }
    });
  }, {
    rootMargin: "-35% 0px -55% 0px"
  });

  sections.forEach(section => {
    sectionObserver.observe(section);
  });
}

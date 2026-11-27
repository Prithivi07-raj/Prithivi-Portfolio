
/* ==========================================
   PRITHIVI RAJ — DIGITAL FRONTIER
   INTERACTIONS + THREE.JS
========================================== */

document.body.classList.add("js-enabled");


/* ==========================================
   01. LOADING SCREEN
========================================== */

const loader = document.getElementById("loader");

function hideLoader() {
  if (!loader) return;

  loader.classList.add("hidden");

  window.setTimeout(() => {
    loader.remove();
  }, 700);
}

window.addEventListener("load", () => {
  window.setTimeout(hideLoader, 450);
});

// Fallback in case an external resource takes too long.
window.setTimeout(hideLoader, 3500);


/* ==========================================
   02. MOBILE NAVIGATION
========================================== */

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

function closeMenu() {
  if (!menuToggle || !navigation) return;

  menuToggle.classList.remove("active");
  navigation.classList.remove("open");
  document.body.classList.remove("menu-open");

  menuToggle.setAttribute("aria-expanded", "false");
}

if (menuToggle && navigation) {
  menuToggle.setAttribute("aria-expanded", "false");

  menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);
    document.body.classList.toggle("menu-open", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 680) closeMenu();
  });
}


/* ==========================================
   03. SCROLL REVEAL
========================================== */

const revealElements = document.querySelectorAll(
  ".section-top, .about-heading, .about-text, " +
  ".skill-card, .project-card, .timeline-item, " +
  ".contact-content"
);

revealElements.forEach((element) => {
  element.classList.add("reveal");
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px"
    }
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => {
    element.classList.add("visible");
  });
}


/* ==========================================
   04. ACTIVE NAVIGATION
========================================== */

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll("#navigation a[href^='#']");

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const currentId = entry.target.id;

        navLinks.forEach((link) => {
          const isActive = link.getAttribute("href") === `#${currentId}`;

          link.classList.toggle("active", isActive);
        });
      });
    },
    {
      rootMargin: "-35% 0px -55% 0px"
    }
  );

  sections.forEach((section) => {
    sectionObserver.observe(section);
  });
}


/* ==========================================
   05. FOOTER YEAR
========================================== */

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


/* ==========================================
   06. PROJECT IMAGE FALLBACK
========================================== */

document.querySelectorAll(".project-image").forEach((image) => {
  image.addEventListener("error", () => {
    image.style.display = "none";

    const wrapper = image.closest(".project-image-wrap");

    if (wrapper) {
      wrapper.style.background =
        "radial-gradient(circle at center, #254322, #101a13)";
    }
  });
});


/* ==========================================
   07. THREE.JS 3D OBJECT
========================================== */

async function createThreeScene() {
  const canvas = document.getElementById("scene");

  if (!canvas) return;

  try {
    const THREE = await import(
      "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js"
    );

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      42,
      1,
      0.1,
      100
    );

    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true
    });

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, 1.6)
    );

    renderer.setSize(500, 500, false);

    /* Main geometric object */

    const coreGeometry = new THREE.IcosahedronGeometry(
      1.45,
      2
    );

    const coreMaterial = new THREE.MeshStandardMaterial({
      color: 0x9dff45,
      wireframe: true,
      transparent: true,
      opacity: 0.85,
      roughness: 0.35,
      metalness: 0.5
    });

    const core = new THREE.Mesh(
      coreGeometry,
      coreMaterial
    );

    scene.add(core);

    /* Inner glowing object */

    const innerGeometry = new THREE.IcosahedronGeometry(
      0.92,
      1
    );

    const innerMaterial = new THREE.MeshBasicMaterial({
      color: 0x315b28,
      wireframe: true,
      transparent: true,
      opacity: 0.3
    });

    const innerCore = new THREE.Mesh(
      innerGeometry,
      innerMaterial
    );

    scene.add(innerCore);

    /* Orbital rings */

    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0xb7ff45,
      transparent: true,
      opacity: 0.35,
      wireframe: true
    });

    const ringOne = new THREE.Mesh(
      new THREE.TorusGeometry(2, 0.008, 8, 160),
      ringMaterial
    );

    ringOne.rotation.x = Math.PI / 2.6;
    ringOne.rotation.y = Math.PI / 5;

    scene.add(ringOne);

    const ringTwo = new THREE.Mesh(
      new THREE.TorusGeometry(1.8, 0.006, 8, 160),
      ringMaterial.clone()
    );

    ringTwo.rotation.x = -Math.PI / 2.8;
    ringTwo.rotation.y = Math.PI / 3;

    scene.add(ringTwo);

    /* Lighting */

    const ambientLight = new THREE.AmbientLight(
      0xffffff,
      1.5
    );

    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(
      0xb7ff45,
      12,
      15
    );

    pointLight.position.set(2, 2, 4);
    scene.add(pointLight);

    /* Floating particles */

    const particleCount = 220;
    const particlePositions = new Float32Array(
      particleCount * 3
    );

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;

      particlePositions[i3] = (Math.random() - 0.5) * 8;
      particlePositions[i3 + 1] = (Math.random() - 0.5) * 8;
      particlePositions[i3 + 2] = (Math.random() - 0.5) * 5;
    }

    const particleGeometry = new THREE.BufferGeometry();

    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(particlePositions, 3)
    );

    const particleMaterial = new THREE.PointsMaterial({
      color: 0xb7ff45,
      size: 0.018,
      transparent: true,
      opacity: 0.65
    });

    const particles = new THREE.Points(
      particleGeometry,
      particleMaterial
    );

    scene.add(particles);

    /* Mouse movement */

    let targetRotationX = 0;
    let targetRotationY = 0;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const heroVisual = canvas.closest(".hero-visual");

    if (heroVisual && !reducedMotion) {
      heroVisual.addEventListener("pointermove", (event) => {
        const bounds = heroVisual.getBoundingClientRect();

        const x =
          (event.clientX - bounds.left) / bounds.width;

        const y =
          (event.clientY - bounds.top) / bounds.height;

        targetRotationY = (x - 0.5) * 0.55;
        targetRotationX = (y - 0.5) * 0.4;
      });

      heroVisual.addEventListener("pointerleave", () => {
        targetRotationX = 0;
        targetRotationY = 0;
      });
    }

    /* Responsive canvas */

    function resizeScene() {
      const bounds = canvas.getBoundingClientRect();

      const width = Math.max(1, bounds.width);
      const height = Math.max(1, bounds.height);

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height, false);
    }

    if ("ResizeObserver" in window) {
      const resizeObserver = new ResizeObserver(resizeScene);
      resizeObserver.observe(canvas);
    } else {
      window.addEventListener("resize", resizeScene);
    }

    resizeScene();

    /* Animation loop */

    const clock = new THREE.Clock();

    function animate() {
      requestAnimationFrame(animate);

      const elapsed = clock.getElapsedTime();

      if (!reducedMotion) {
        core.rotation.y += 0.0025;
        core.rotation.x += 0.0012;

        innerCore.rotation.y -= 0.0018;
        innerCore.rotation.x += 0.001;

        ringOne.rotation.z += 0.0018;
        ringTwo.rotation.z -= 0.0012;

        particles.rotation.y += 0.0003;

        core.rotation.x +=
          (targetRotationX - core.rotation.x) * 0.025;

        core.rotation.y +=
          (targetRotationY - core.rotation.y) * 0.025;
      }

      core.scale.setScalar(
        1 + Math.sin(elapsed * 1.2) * 0.018
      );

      renderer.render(scene, camera);
    }

    animate();

  } catch (error) {
    console.warn(
      "The 3D visual could not load. The rest of the portfolio will still work.",
      error
    );

    canvas.style.display = "none";
  }
}

createThreeScene();


/* ==========================================
   08. CONSOLE SIGNATURE
========================================== */

console.log(
  "%c PRITHIVI RAJ | DIGITAL FRONTIER ",
  "background:#b7ff45;color:#080d0b;padding:10px;font-weight:bold;"
);

console.log(
  "%c Cybersecurity • Development • Innovation ",
  "color:#b7ff45;font-size:12px;"
);

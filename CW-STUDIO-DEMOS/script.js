document.documentElement.classList.add("js");

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const menuScrim = document.querySelector(".menu-scrim");

function closeMenu(returnFocus = false) {
  if (!menuToggle || !mainNav || !menuScrim) return;
  mainNav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menú");
  menuScrim.hidden = true;
  document.body.classList.remove("nav-open");
  if (returnFocus) menuToggle.focus();
}

if (menuToggle && mainNav && menuScrim) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";
    if (!isOpen) {
      closeMenu();
      return;
    }

    mainNav.classList.add("is-open");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Cerrar menú");
    menuScrim.hidden = false;
    document.body.classList.add("nav-open");
    mainNav.querySelector("a")?.focus();
  });

  menuScrim.addEventListener("click", () => closeMenu(true));
  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => closeMenu(true));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      closeMenu(true);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 980) closeMenu();
  });
}

const heroVisual = document.querySelector(".hero-visual");
const heroImage = document.querySelector("#heroImage");
const heroCounter = document.querySelector("#heroCounter");
const heroSlideNumber = document.querySelector("#heroSlideNumber");
const heroSlideTitle = document.querySelector("#heroSlideTitle");
const heroSlideDetail = document.querySelector("#heroSlideDetail");
const heroControls = document.querySelectorAll(".hero-control");
let heroChangeTimer;

heroControls.forEach((button) => {
  button.addEventListener("click", () => {
    if (!heroVisual || !heroImage || !heroCounter || !heroSlideNumber || !heroSlideTitle || !heroSlideDetail) return;
    const updateSlide = () => {
      heroImage.src = button.dataset.heroSrc;
      heroImage.alt = button.dataset.heroAlt;
      heroImage.style.objectPosition = button.dataset.heroPosition;
      heroCounter.textContent = `${button.dataset.heroIndex} / 03`;
      heroSlideNumber.textContent = `${button.dataset.heroIndex} /`;
      heroSlideTitle.textContent = button.dataset.heroTitle;
      heroSlideDetail.textContent = button.dataset.heroDetail;
      heroControls.forEach((control) => {
        const isActive = control === button;
        control.classList.toggle("is-active", isActive);
        control.setAttribute("aria-pressed", String(isActive));
      });
      heroVisual.classList.remove("is-changing");
    };

    window.clearTimeout(heroChangeTimer);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      updateSlide();
      return;
    }

    heroVisual.classList.add("is-changing");
    heroChangeTimer = window.setTimeout(updateSlide, 140);
  });
});

document.querySelectorAll("[data-product]").forEach((item) => {
  item.addEventListener("click", () => {
    const select = document.querySelector("#service");
    const product = item.dataset.product;
    if (select && product) {
      const option = [...select.options].find((entry) => entry.text === product);
      if (option) select.value = option.value;
    }
  });
});

const gallery = document.querySelector(".gallery-grid");
const filterButtons = document.querySelectorAll(".gallery-filter");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    const items = [...document.querySelectorAll(".gallery-item")];
    let visibleItems = 0;

    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });

    items.forEach((item) => {
      const isVisible = filter === "all" || item.dataset.category === filter;
      item.hidden = !isVisible;
      if (isVisible) visibleItems += 1;
    });

    if (gallery) {
      gallery.classList.toggle("is-filtered", filter !== "all");
      gallery.classList.toggle("is-single-filter", filter !== "all" && visibleItems === 1);
    }
  });
});

const imageViewer = document.querySelector("#imageViewer");
const viewerImage = document.querySelector(".viewer-image");
const viewerCaption = document.querySelector(".viewer-caption");
const viewerClose = document.querySelector(".viewer-close");

if (imageViewer && viewerImage && viewerCaption && viewerClose) {
  document.querySelectorAll(".gallery-open").forEach((button) => {
    button.addEventListener("click", () => {
      const image = button.closest(".gallery-item")?.querySelector("img");
      if (!image) return;

      viewerImage.src = image.currentSrc || image.src;
      viewerImage.alt = image.alt;
      viewerCaption.querySelector("span").textContent = button.dataset.categoryLabel || "";
      viewerCaption.querySelector("strong").textContent = button.dataset.title || image.alt;
      imageViewer.showModal();
    });
  });

  viewerClose.addEventListener("click", () => imageViewer.close());
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && imageViewer.open) imageViewer.close();
  });
  imageViewer.addEventListener("click", (event) => {
    if (event.target === imageViewer) imageViewer.close();
  });
}

const quoteForm = document.querySelector("#quoteForm");
const formFeedback = document.querySelector("#formFeedback");

if (quoteForm && formFeedback) {
  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formFeedback.textContent = "Interacción de demostración: no se envió ni se guardó ninguna información.";
    formFeedback.hidden = false;
  });
}

const header = document.querySelector(".site-header");
const backToTop = document.querySelector(".back-to-top");
const progress = document.querySelector("#scrollProgress");
const navLinks = [...document.querySelectorAll(".main-nav a[href^='#']")];
const navSections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

let scrollTicking = false;

function updateScrollUI() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progressValue = maxScroll > 0 ? window.scrollY / maxScroll : 0;
  const headerOffset = header?.offsetHeight || 0;

  if (progress) progress.style.transform = `scaleX(${progressValue})`;
  header?.classList.toggle("is-scrolled", window.scrollY > 24);
  backToTop?.classList.toggle("is-visible", window.scrollY > window.innerHeight * 0.6);

  let activeSection = null;
  let activeSectionTop = -Infinity;
  navSections.forEach((section) => {
    const sectionTop = section.getBoundingClientRect().top;
    if (sectionTop <= headerOffset + 70 && sectionTop > activeSectionTop) {
      activeSection = section;
      activeSectionTop = sectionTop;
    }
  });
  navLinks.forEach((link) => {
    if (activeSection && link.getAttribute("href") === `#${activeSection.id}`) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
  scrollTicking = false;
}

window.addEventListener("scroll", () => {
  if (scrollTicking) return;
  scrollTicking = true;
  window.requestAnimationFrame(updateScrollUI);
}, { passive: true });

window.addEventListener("resize", updateScrollUI);
updateScrollUI();

const revealTargets = document.querySelectorAll(
  ".intro, .intro-visual, .catalog .section-heading, .catalog-card, .catalog-footer, .spaces-heading, .space-card, .feature-image, .feature-copy, .gallery-heading, .gallery-toolbar, .gallery-item, .gallery-note, .approach-intro, .approach-item, .process .section-heading, .process-step, .contact-copy, .quote-form, .footer-main"
);
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  revealTargets.forEach((target) => target.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  revealTargets.forEach((target, index) => {
    target.classList.add("reveal");
    if (index % 3 === 1) target.classList.add("reveal-delay-1");
    if (index % 3 === 2) target.classList.add("reveal-delay-2");
    revealObserver.observe(target);
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

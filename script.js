
/* =====================================================
   KNIGHT RIDERS SAFETY SOLUTIONS (KRSS)
   COMPLETE SCRIPT.JS
   Navbar + Icons + Gallery + Training + Contact
   + Working 9 Logo Automatic Slider
===================================================== */


/* =====================================================
   01. STICKY HEADER
===================================================== */

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
  header?.classList.toggle(
    "scrolled",
    window.scrollY > 15
  );
}, { passive: true });


/* =====================================================
   02. MOBILE NAVIGATION
===================================================== */

const toggle = document.querySelector(".menu-toggle");
const links = document.querySelector(".navlinks");

function closeMobileMenu() {
  if (!toggle || !links) return;

  links.classList.remove("open");

  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "Open navigation");

  toggle.textContent = "☰";
}

toggle?.addEventListener("click", () => {
  if (!links) return;

  const opened = links.classList.toggle("open");

  toggle.setAttribute("aria-expanded", String(opened));

  toggle.setAttribute(
    "aria-label",
    opened ? "Close navigation" : "Open navigation"
  );

  toggle.textContent = opened ? "✕" : "☰";
});

document.querySelectorAll(".navlinks a").forEach(link => {
  link.addEventListener("click", closeMobileMenu);
});

let lastMenuScrollY = window.scrollY;

window.addEventListener("scroll", () => {
  if (
    links?.classList.contains("open") &&
    Math.abs(window.scrollY - lastMenuScrollY) > 2
  ) {
    closeMobileMenu();
  }

  lastMenuScrollY = window.scrollY;
}, { passive: true });

let menuTouchY = null;

links?.addEventListener("touchstart", event => {
  menuTouchY = event.touches[0]?.clientY ?? null;
}, { passive: true });

links?.addEventListener("touchmove", event => {
  if (menuTouchY === null) return;

  const currentY = event.touches[0]?.clientY;

  if (currentY === undefined) return;

  if (Math.abs(currentY - menuTouchY) > 12) {
    closeMobileMenu();
    menuTouchY = null;
  }
}, { passive: true });

document.addEventListener("click", event => {
  if (
    links &&
    toggle &&
    !links.contains(event.target) &&
    !toggle.contains(event.target)
  ) {
    closeMobileMenu();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMobileMenu();
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 800) closeMobileMenu();
});


/* =====================================================
   03. SCROLL REVEAL
===================================================== */

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.07 });

  document.querySelectorAll(".reveal").forEach(el => {
    observer.observe(el);
  });

} else {
  document.querySelectorAll(".reveal").forEach(el => {
    el.classList.add("visible");
  });
}


/* =====================================================
   04. SVG ICONS
===================================================== */

const iconPaths = {
  "shield-check":
    '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',

  "users":
    '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 1 1 0 7.75"/>',

  "siren":
    '<path d="M7 18v-6a5 5 0 0 1 10 0v6M5 18h14v3H5zM12 2v2M4.93 5.93 6.34 7.34M19.07 5.93l-1.41 1.41M2 12h2M20 12h2"/>',

  "building-2":
    '<rect x="4" y="2" width="16" height="20" rx="1"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',

  "user-round-check":
    '<circle cx="10" cy="8" r="4"/><path d="M16 21v-2a6 6 0 0 0-12 0v2m12-8 2 2 4-4"/>',

  "clipboard-check":
    '<rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 4.5h6M9 13l2 2 4-4"/>',

  "shield-alert":
    '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="M12 8v5M12 17h.01"/>',

  "layers-3":
    '<path d="m12 2 9 5-9 5-9-5 9-5Zm-9 10 9 5 9-5m-18 5 9 5 9-5"/>',

  "badge-check":
    '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/>',

  "flag":
    '<path d="M4 22V4M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1"/>',

  "moon":
    '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',

  "target":
    '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',

  "flame":
    '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5Z"/>',

  "factory":
    '<path d="M2 20V8l6 4V8l6 4V4h8v16Z"/><path d="M17 16h1M12 16h1M7 16h1"/>',

  "extinguisher":
    '<path d="M15 6.5V3a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3.5M9 18h8M18 3h-3M11 3a6 6 0 0 0-6 6v11M5 13h4"/><path d="M17 10a4 4 0 0 0-8 0v10a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2Z"/>',

  "droplets":
    '<path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4.05 4.05Z"/><path d="M12.56 6.6A11 11 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/>',

  "cog":
    '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/>',

  "bug":
    '<path d="m8 2 1.88 1.88M14.12 3.88 16 2M9 7.13v-1a3 3 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6ZM12 20v-9M6.53 9C4.6 8.8 3 7.1 3 5M6 13H2M3 21c0-2.1 1.7-3.9 3.8-4M20.97 5c0 2.1-1.6 3.8-3.5 4M22 13h-4M17.2 17c2.1.1 3.8 1.9 3.8 4"/>'
};

document.querySelectorAll("[data-icon]").forEach(el => {
  const path = iconPaths[el.dataset.icon];

  if (path) {
    el.innerHTML =
      '<svg viewBox="0 0 24 24" aria-hidden="true">' +
      path +
      "</svg>";
  }
});


/* =====================================================
   05. TRAINING CAROUSEL
===================================================== */

const carousel = document.querySelector(".training-carousel");

if (carousel) {
  const track = carousel.querySelector(".training-track");
  const slides = [
    ...carousel.querySelectorAll(".training-slide")
  ];

  const max = slides.length;

  let index = 0;
  let timer;
  let touchStart = null;

  if (track && max > 0) {
    const update = () => {
      track.style.transform = `translateX(-${index * 100}%)`;

      const current = carousel.querySelector(
        ".training-current"
      );

      const progress = carousel.querySelector(
        ".progress-fill"
      );

      if (current) {
        current.textContent = String(index + 1).padStart(2, "0");
      }

      if (progress) {
        progress.style.width =
          (100 * (index + 1) / max) + "%";
      }

      slides.forEach((slide, i) => {
        slide.setAttribute(
          "aria-hidden",
          String(i !== index)
        );
      });
    };

    const go = n => {
      index = (n + max) % max;
      update();
    };

    const restart = () => {
      clearInterval(timer);

      if (
        !document.hidden &&
        carousel.dataset.inview === "true" &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        timer = setInterval(
          () => go(index + 1),
          5500
        );
      }
    };

    carousel.querySelector(".training-prev")
      ?.addEventListener("click", () => {
        go(index - 1);
        restart();
      });

    carousel.querySelector(".training-next")
      ?.addEventListener("click", () => {
        go(index + 1);
        restart();
      });

    carousel.addEventListener("keydown", e => {
      if (
        e.key === "ArrowLeft" ||
        e.key === "ArrowRight"
      ) {
        e.preventDefault();

        go(
          index + (e.key === "ArrowRight" ? 1 : -1)
        );

        restart();
      }
    });

    carousel.addEventListener("touchstart", e => {
      touchStart = e.changedTouches[0].clientX;
    }, { passive: true });

    carousel.addEventListener("touchend", e => {
      if (touchStart === null) return;

      const dx =
        e.changedTouches[0].clientX - touchStart;

      if (Math.abs(dx) > 45) {
        go(index + (dx < 0 ? 1 : -1));
        restart();
      }

      touchStart = null;
    }, { passive: true });

    carousel.addEventListener(
      "mouseenter",
      () => clearInterval(timer)
    );

    carousel.addEventListener("mouseleave", restart);

    carousel.addEventListener(
      "focusin",
      () => clearInterval(timer)
    );

    carousel.addEventListener("focusout", restart);

    document.addEventListener(
      "visibilitychange",
      restart
    );

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(entries => {
        carousel.dataset.inview =
          String(entries[0].isIntersecting);

        restart();
      }, { threshold: 0.15 }).observe(carousel);

    } else {
      carousel.dataset.inview = "true";
      restart();
    }

    update();
  }
}


/* =====================================================
   06. GALLERY FILTER + LIGHTBOX
===================================================== */

const tiles = [
  ...document.querySelectorAll(".gallery-tile")
];

const filterBtns = [
  ...document.querySelectorAll(".filter-pill")
];

const modal = document.querySelector(".lightbox");

let activeTiles = tiles;
let modalIndex = 0;
let previousFocus = null;

function filterGallery(category) {
  activeTiles = tiles.filter(tile =>
    category === "all" ||
    tile.dataset.category === category
  );

  tiles.forEach(tile => {
    tile.hidden = !activeTiles.includes(tile);
  });

  filterBtns.forEach(button => {
    const active = button.dataset.filter === category;

    button.classList.toggle("active", active);

    button.setAttribute(
      "aria-pressed",
      String(active)
    );
  });

  const count = document.querySelector(".gallery-count");

  if (count) {
    count.textContent =
      activeTiles.length + " photographs";
  }
}

filterBtns.forEach(button => {
  button.addEventListener("click", () => {
    filterGallery(button.dataset.filter);
  });
});

function setModalPhoto() {
  if (!modal) return;

  const item = activeTiles[modalIndex];

  if (!item) return;

  const image = item.querySelector("img");

  const modalImage = modal.querySelector(
    ".modal-image-wrap img"
  );

  if (image && modalImage) {
    modalImage.src = image.src;
    modalImage.alt = image.alt;
  }

  const caption = modal.querySelector(".modal-caption");
  const count = modal.querySelector(".modal-count");

  if (caption) {
    caption.textContent =
      item.querySelector("strong")?.textContent || "";
  }

  if (count) {
    count.textContent =
      String(modalIndex + 1).padStart(2, "0") +
      " / " +
      String(activeTiles.length).padStart(2, "0");
  }
}

function openModal(item) {
  if (!modal) return;

  previousFocus = document.activeElement;
  modalIndex = activeTiles.indexOf(item);

  if (modalIndex < 0) return;

  setModalPhoto();

  modal.classList.add("open");
  document.body.style.overflow = "hidden";

  modal.querySelector(".modal-close")?.focus();
}

function closeModal() {
  if (!modal) return;

  modal.classList.remove("open");
  document.body.style.overflow = "";

  previousFocus?.focus();
}

function moveModal(n) {
  if (!activeTiles.length) return;

  modalIndex =
    (modalIndex + n + activeTiles.length) %
    activeTiles.length;

  setModalPhoto();
}

tiles.forEach(item => {
  item.addEventListener(
    "click",
    () => openModal(item)
  );
});

modal?.querySelector(".modal-close")
  ?.addEventListener("click", closeModal);

modal?.querySelector(".modal-prev")
  ?.addEventListener("click", () => moveModal(-1));

modal?.querySelector(".modal-next")
  ?.addEventListener("click", () => moveModal(1));

modal?.addEventListener("click", e => {
  if (e.target === modal) closeModal();
});

document.addEventListener("keydown", e => {
  if (!modal?.classList.contains("open")) return;

  if (e.key === "Escape") closeModal();

  if (e.key === "ArrowLeft") moveModal(-1);

  if (e.key === "ArrowRight") moveModal(1);

  if (e.key === "Tab") {
    const buttons = [
      ...modal.querySelectorAll("button")
    ];

    if (!buttons.length) return;

    const first = buttons[0];
    const last = buttons[buttons.length - 1];

    if (
      e.shiftKey &&
      document.activeElement === first
    ) {
      e.preventDefault();
      last.focus();

    } else if (
      !e.shiftKey &&
      document.activeElement === last
    ) {
      e.preventDefault();
      first.focus();
    }
  }
});

if (tiles.length) {
  filterGallery("all");
}


/* =====================================================
   07. GOOGLE SHEETS CONTACT FORM
===================================================== */

(() => {
  const form = document.getElementById("enquiry-form");

  if (!form) return;

  const submitButton = form.querySelector(
    'button[type="submit"]'
  );

  const originalText =
    submitButton?.textContent?.trim() ||
    "Send Enquiry ↗";

  let submitting = false;
  let popupTimer = null;

  const popup = document.createElement("div");

  popup.className = "krss-form-toast";
  popup.setAttribute("role", "status");
  popup.setAttribute("aria-live", "polite");

  popup.innerHTML = `
    <span class="krss-toast-icon" aria-hidden="true">✓</span>

    <div class="krss-toast-copy">
      <strong class="krss-toast-title">Thank You!</strong>
      <p class="krss-toast-description">
        Your enquiry has been sent for processing.
      </p>
    </div>

    <button
      type="button"
      class="krss-toast-close"
      aria-label="Close notification"
    >×</button>
  `;

  document.body.appendChild(popup);

  function closePopup() {
    popup.classList.remove("show");
  }

  popup.querySelector(".krss-toast-close")
    .addEventListener("click", () => {
      clearTimeout(popupTimer);
      closePopup();
    });

  function showPopup(title, message, isError = false) {
    clearTimeout(popupTimer);

    popup.classList.toggle("error", isError);

    popup.querySelector(
      ".krss-toast-icon"
    ).textContent = isError ? "!" : "✓";

    popup.querySelector(
      ".krss-toast-title"
    ).textContent = title;

    popup.querySelector(
      ".krss-toast-description"
    ).textContent = message;

    popup.classList.add("show");

    popupTimer = setTimeout(
      closePopup,
      3000
    );
  }

  form.addEventListener("submit", async event => {
    event.preventDefault();

    if (
      submitting ||
      !form.reportValidity()
    ) return;

    const scriptURL = form.action;

    if (
      !scriptURL.startsWith(
        "https://script.google.com/macros/s/"
      )
    ) {
      showPopup(
        "Setup Required",
        "Google Apps Script URL is missing.",
        true
      );

      return;
    }

    submitting = true;

    if (submitButton) {
      submitButton.disabled = true;

      submitButton.textContent =
        "Submitting Enquiry...";

      submitButton.setAttribute(
        "aria-busy",
        "true"
      );
    }

    try {
      const formData = new FormData(form);

      await fetch(scriptURL, {
        method: "POST",
        mode: "no-cors",
        body: formData,
        redirect: "follow"
      });

      /*
        no-cors returns an opaque response.

        Browser cannot verify whether the
        Google Sheet saved the row or whether
        confirmation emails were delivered.
      */

      showPopup(
        "Thank You!",
        "Your enquiry has been sent for processing."
      );

      form.reset();

    } catch (error) {
      console.error(
        "KRSS Form Submission Error:",
        error
      );

      showPopup(
        "Unable to Send",
        "Please try again or contact us by phone.",
        true
      );

    } finally {
      submitting = false;

      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = originalText;

        submitButton.removeAttribute(
          "aria-busy"
        );
      }
    }
  });
})();


/* =====================================================
   08. VERIFIED 9-LOGO AUTO SLIDER
   ONE ROW / FULL WIDTH / NO SCROLLBAR
   AUTOMATIC MOVEMENT / 2 SECONDS PER CARD
===================================================== */

(function initKRSSNineSlider() {
  const viewport = document.querySelector(
    ".krss-nine-viewport"
  );

  const track = document.getElementById(
    "krss-nine-track"
  );

  const group = document.getElementById(
    "krss-nine-original"
  );

  if (
    !viewport ||
    !track ||
    !group ||
    track.dataset.krssRunning === "1"
  ) {
    return;
  }

  // Prevent duplicate initialization
  track.dataset.krssRunning = "1";

  // Keep original 9 logo cards
  const sourceCards = Array.from(group.children)
    .slice(0, 9)
    .map(el => el.cloneNode(true));

  if (!sourceCards.length) return;

  let width = 1;
  let step = 196;
  let offset = 0;
  let last = null;

  let pointerDown = false;
  let startPointer = 0;
  let startOffset = 0;
  let resizeTimeout;

  function build() {
    // Disable CSS-based animation
    track.style.setProperty(
      "animation",
      "none",
      "important"
    );

    track.style.setProperty(
      "transition",
      "none",
      "important"
    );

    // Restore the 9 original logos
    group.replaceChildren(
      ...sourceCards.map(el => el.cloneNode(true))
    );

    // Remove previously generated groups
    for (const old of Array.from(track.children)) {
      if (old !== group) {
        old.remove();
      }
    }

    // Make sure one cycle fills the viewport
    let loops = 0;

    while (
      group.getBoundingClientRect().width <
        viewport.clientWidth + 120 &&
      loops < 20
    ) {
      sourceCards.forEach(el => {
        const copy = el.cloneNode(true);

        copy.setAttribute(
          "aria-hidden",
          "true"
        );

        const img = copy.querySelector("img");

        if (img) {
          img.alt = "";
        }

        group.append(copy);
      });

      loops++;
    }

    // Duplicate group for seamless looping
    const duplicate = group.cloneNode(true);

    duplicate.removeAttribute("id");

    duplicate.setAttribute(
      "aria-hidden",
      "true"
    );

    duplicate.querySelectorAll("img").forEach(img => {
      img.alt = "";
    });

    track.appendChild(duplicate);

    // Calculate actual cycle width
    width = group.getBoundingClientRect().width;

    const first = group.children[0];
    const second = group.children[1];

    step = first && second
      ? second.offsetLeft - first.offsetLeft
      : 196;

    if (step <= 0) {
      step = 196;
    }

    offset = (
      (offset % width) + width
    ) % width;

    draw();
  }

  function draw() {
    track.style.setProperty(
      "transform",
      `translate3d(${-offset}px,0,0)`,
      "important"
    );
  }

  function tick(time) {
    if (last === null) {
      last = time;
    }

    const dt = Math.min(
      (time - last) / 1000,
      0.1
    );

    last = time;

    if (
      !pointerDown &&
      !document.hidden &&
      width > 0
    ) {
      // Automatically move right to left
      // One logo distance approximately 2 sec
      offset = (
        offset + (step * dt / 2)
      ) % width;

      draw();
    }

    requestAnimationFrame(tick);
  }

  // Manual mouse/touch dragging
  viewport.addEventListener(
    "pointerdown",
    e => {
      if (
        e.pointerType === "mouse" &&
        e.button !== 0
      ) {
        return;
      }

      pointerDown = true;
      startPointer = e.clientX;
      startOffset = offset;

      if (e.pointerType === "mouse") {
        viewport.setPointerCapture(e.pointerId);
      }
    }
  );

  viewport.addEventListener(
    "pointermove",
    e => {
      if (
        !pointerDown ||
        width <= 0
      ) {
        return;
      }

      offset = (
        (
          startOffset -
          (e.clientX - startPointer)
        ) % width + width
      ) % width;

      draw();
    }
  );

  function endDragging() {
    pointerDown = false;
  }

  viewport.addEventListener(
    "pointerup",
    endDragging
  );

  viewport.addEventListener(
    "pointercancel",
    endDragging
  );

  viewport.addEventListener(
    "lostpointercapture",
    endDragging
  );

  // Initialize
  build();

  // Recalculate layout on resize
  window.addEventListener(
    "resize",
    () => {
      clearTimeout(resizeTimeout);

      resizeTimeout = setTimeout(
        build,
        160
      );
    },
    { passive: true }
  );

  // Start animation
  requestAnimationFrame(tick);
})();


/* =====================================================
   09. DYNAMIC COPYRIGHT YEAR
===================================================== */

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent =
    new Date().getFullYear();
}


/* =====================================================
   END OF KRSS SCRIPT.JS
===================================================== */




/* =====================================================
   KRSS CINEMATIC SECURITY VIDEO
   Autoplay on visibility / Pause off-screen
   Full video popup with sound
===================================================== */

(() => {
  "use strict";

  const section = document.getElementById(
    "security-in-action"
  );

  const video = document.getElementById(
    "krss-cinematic-video"
  );

  const toggle = document.getElementById(
    "krss-cinematic-toggle"
  );

  const toggleIcon = toggle?.querySelector(
    ".krss-cinematic-play-icon"
  );

  const watchButton = document.getElementById(
    "krss-cinematic-watch"
  );

  const modal = document.getElementById(
    "krss-cinematic-modal"
  );

  const closeButton = document.getElementById(
    "krss-cinematic-close"
  );

  const fullVideo = document.getElementById(
    "krss-cinematic-full-video"
  );

  if (
    !section ||
    !video ||
    !toggle ||
    !modal ||
    !fullVideo
  ) {
    return;
  }

  if (section.dataset.initialized === "true") {
    return;
  }

  section.dataset.initialized = "true";

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  let isVisible = false;
  let manuallyPaused = false;
  let returnFocus = null;

  video.muted = true;
  video.playsInline = true;
  video.loop = true;

  function updateButton() {
    const playing = !video.paused;

    toggle.classList.toggle("is-playing", playing);

    toggle.setAttribute(
      "aria-label",
      playing ? "Pause security video" : "Play security video"
    );

    toggle.setAttribute(
      "aria-pressed",
      String(playing)
    );

    if (toggleIcon) {
      toggleIcon.textContent = playing ? "Ⅱ" : "▶";
    }
  }

  async function startBackground() {
    if (
      !isVisible ||
      document.hidden ||
      manuallyPaused ||
      reducedMotion.matches ||
      modal.classList.contains("is-open")
    ) {
      return;
    }

    try {
      video.muted = true;
      await video.play();
    } catch (error) {
      // Browser may block autoplay.
      // The visitor can use the play button.
    }

    updateButton();
  }

  function stopBackground() {
    video.pause();
    updateButton();
  }

  // Pause / play the embedded video
  toggle.addEventListener("click", async () => {
    if (!video.paused) {
      manuallyPaused = true;
      stopBackground();
    } else {
      manuallyPaused = false;

      try {
        video.muted = true;
        await video.play();
      } catch (error) {
        // Playback unavailable.
      }

      updateButton();
    }
  });

  video.addEventListener("play", updateButton);
  video.addEventListener("pause", updateButton);

  // Open full-screen video player
  function openFullVideo() {
    returnFocus = document.activeElement;

    stopBackground();

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    fullVideo.currentTime = 0;
    fullVideo.muted = false;
    fullVideo.controls = true;

    closeButton?.focus();

    fullVideo.play().catch(() => {
      // User can press Play using native controls.
    });
  }

  function closeFullVideo() {
    fullVideo.pause();

    try {
      fullVideo.currentTime = 0;
    } catch (error) {
      // Ignore seek error before metadata loads.
    }

    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    returnFocus?.focus();

    startBackground();
  }

  watchButton?.addEventListener(
    "click",
    openFullVideo
  );

  closeButton?.addEventListener(
    "click",
    closeFullVideo
  );

  modal.addEventListener("click", event => {
    if (event.target === modal) {
      closeFullVideo();
    }
  });

  document.addEventListener("keydown", event => {
    if (!modal.classList.contains("is-open")) {
      return;
    }

    if (event.key === "Escape") {
      closeFullVideo();
    }

    if (event.key === "Tab") {
      // Keep keyboard focus inside video popup.
      const first = closeButton;
      const last = fullVideo;

      if (
        event.shiftKey &&
        document.activeElement === first
      ) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        document.activeElement === last
      ) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  // Autoplay only when section is visible
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      entries => {
        isVisible = entries[0].isIntersecting;

        if (isVisible) {
          startBackground();
        } else {
          stopBackground();
        }
      },
      {
        threshold: 0.35
      }
    );

    observer.observe(section);

  } else {
    isVisible = true;
    startBackground();
  }

  // Pause when switching tabs
  document.addEventListener(
    "visibilitychange",
    () => {
      if (document.hidden) {
        stopBackground();
        fullVideo.pause();
      } else if (!modal.classList.contains("is-open")) {
        startBackground();
      }
    }
  );

  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) {
      stopBackground();
    } else {
      startBackground();
    }
  });

  updateButton();
})();


/* ==========================================
   KRSS - AUTOMATIC CLIENT LOGO ROTATION
========================================== */

function initClientLogoRotation() {
    const marquee = document.querySelector(".krss-logo-marquee");

    if (!marquee || marquee.dataset.initialized) return;

    marquee.dataset.initialized = "true";

    const rows = marquee.querySelectorAll(".krss-logo-row");

    rows.forEach((row, index) => {
        const track = row.querySelector(".krss-logo-track");
        const group = track?.querySelector(".krss-logo-group");

        if (!track || !group) return;

        // Disable old CSS animations
        track.style.setProperty("animation", "none", "important");

        // Remove old duplicate groups
        Array.from(track.children).forEach(child => {
            if (child !== group) child.remove();
        });

        // Automatically duplicate logos for infinite scrolling
        const clone = group.cloneNode(true);

        clone.setAttribute("aria-hidden", "true");
        clone.setAttribute("inert", "");

        track.appendChild(clone);

        let position = 0;
        let lastTime = 0;
        let groupWidth = group.getBoundingClientRect().width;

        // Second row moves in opposite direction
        const direction = index % 2 === 0 ? -1 : 1;

        // Adjust speed for mobile and desktop
        function getSpeed() {
            return window.innerWidth <= 650 ? 40 : 55;
        }

        function updateWidth() {
            groupWidth = group.getBoundingClientRect().width;
        }

        const observer = new ResizeObserver(updateWidth);
        observer.observe(group);

        function animate(time) {
            if (!lastTime) lastTime = time;

            const delta = Math.min((time - lastTime) / 1000, 0.05);
            lastTime = time;

            const reducedMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

            if (!reducedMotion &&
                !marquee.classList.contains("is-paused") &&
                groupWidth > 0) {

                position += direction * getSpeed() * delta;

                // Seamless infinite loop
                position = ((position % groupWidth)
                    + groupWidth) % groupWidth;

                track.style.setProperty(
                    "transform",
                    `translate3d(${position - groupWidth}px, 0, 0)`,
                    "important"
                );

            } else if (reducedMotion) {
                track.style.setProperty(
                    "transform", "none", "important"
                );
            }

            requestAnimationFrame(animate);
        }

        requestAnimationFrame(animate);
    });
}

/* Automatically start when website loads */

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        initClientLogoRotation
    );
} else {
    initClientLogoRotation();
}

document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".krss-static-card, .client-brand, .krss-logo-card");

  cards.forEach((card) => {
    const img = card.querySelector("img");
    if (!img) return;

    const altText = (img.alt || "").toLowerCase();
    const srcText = (img.src || "").toLowerCase();
    const text = `${altText} ${srcText}`;

    if (text.includes("aditya") || text.includes("birla")) {
      card.classList.add("logo-aditya-birla");
    }

    if (text.includes("larsen") || text.includes("toubro") || text.includes("l&t")) {
      card.classList.add("logo-lt");
    }

    if (text.includes("lodha")) {
      card.classList.add("logo-lodha");
    }
  });
});

/* KRSS - Automatic Individual Logo Rotation */

(function () {

    function rotateClientLogos() {

        const logos = document.querySelectorAll("img");

        logos.forEach((img) => {

            const name = (
                img.alt + " " +
                img.src + " " +
                (img.parentElement?.textContent || "")
            ).toLowerCase();

            let direction = 1;
            let delay = 0;

            if (/aditya|birla/.test(name)) {
                direction = 1;
                delay = 0;
            } 
            else if (/larsen|toubro|l&t/.test(name)) {
                direction = -1;
                delay = 1000;
            } 
            else if (/lodha/.test(name)) {
                direction = 1;
                delay = 2000;
            } 
            else {
                return;
            }

            if (img.dataset.rotationActive) return;

            img.dataset.rotationActive = "true";

            img.style.setProperty(
                "animation", "none", "important"
            );

            img.style.setProperty(
                "transition", "none", "important"
            );

            img.style.setProperty(
                "transform-origin", "center", "important"
            );

            let start = performance.now() + delay;

            function animate(time) {

                if (time >= start) {

                    const progress =
                        ((time - start) % 5000) / 5000;

                    const angle =
                        Math.sin(progress * Math.PI)
                        * 80 * direction;

                    img.style.setProperty(
                        "transform",
                        `rotate(${angle}deg)`,
                        "important"
                    );
                }

                requestAnimationFrame(animate);
            }

            if (!window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches) {
                requestAnimationFrame(animate);
            }
        });
    }

    function init() {
        rotateClientLogos();

        const observer = new MutationObserver(
            rotateClientLogos
        );

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }

})();



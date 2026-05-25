/* ═══════════════════════════════════════════════
   BRIGHTBYTE DENTAL — main.js
   Loader | Navbar | Scroll Reveal | Counters
   Testimonials Slider | Skeleton Images | Parallax
═══════════════════════════════════════════════ */

(function () {
  "use strict";

  /* ── 1. LOADER ─────────────────────────────── */
  const loader = document.getElementById("loader");

  window.addEventListener("load", () => {
    setTimeout(() => {
      loader.classList.add("hidden");
      document.body.style.overflow = "";

      // Kick the hero image parallax scale
      const heroImg = document.querySelector(".hero-img");
      if (heroImg) heroImg.style.transform = "scale(1)";

      // Start hero reveal chain
      triggerHeroReveal();
    }, 2000);
  });

  // Prevent scroll while loading
  document.body.style.overflow = "hidden";

  /* ── 2. NAVBAR ──────────────────────────────── */
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileClose = document.getElementById("mobileClose");
  const mobLinks = document.querySelectorAll(".mob-link");

  let lastScrollY = 0;
  let tickingNav = false;

  function onNavScroll() {
    const scrollY = window.scrollY;
    if (scrollY > 60) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    if (scrollY > lastScrollY && scrollY > 200) {
      navbar.style.transform = "translateY(-100%)";
    } else {
      navbar.style.transform = "translateY(0)";
    }
    lastScrollY = scrollY;
    tickingNav = false;
  }

  window.addEventListener("scroll", () => {
    if (!tickingNav) {
      window.requestAnimationFrame(onNavScroll);
      tickingNav = true;
    }
  }, { passive: true });

  // Hamburger open
  hamburger.addEventListener("click", () => {
    mobileMenu.classList.add("open");
    hamburger.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  });

  // Close mobile menu
  function closeMobileMenu() {
    mobileMenu.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  mobileClose.addEventListener("click", closeMobileMenu);

  mobLinks.forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  /* ── 3. SMOOTH ACTIVE LINK HIGHLIGHT ────────── */
  const sections = document.querySelectorAll("section[id]");
  const navAnchors = document.querySelectorAll(".nav-links a");

  function setActiveLink() {
    const scrollMid = window.scrollY + window.innerHeight / 2;

    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const bottom = top + sec.offsetHeight;

      if (scrollMid >= top && scrollMid < bottom) {
        navAnchors.forEach((a) => a.classList.remove("active"));
        const match = document.querySelector(
          `.nav-links a[href="#${sec.id}"]`
        );
        if (match) match.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", setActiveLink, { passive: true });

  /* ── 4. SCROLL REVEAL ───────────────────────── */
  const revealEls = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");

          // Stagger children if parent has data-stagger
          const parent = entry.target.closest("[data-stagger]");
          if (parent) {
            const siblings = parent.querySelectorAll(".reveal");
            siblings.forEach((el, i) => {
              el.style.transitionDelay = `${i * 0.12}s`;
              el.classList.add("visible");
            });
          }

          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );

  revealEls.forEach((el, i) => {
    // Natural stagger for sibling reveals
    const parent = el.parentElement;
    const siblings = parent
      ? Array.from(parent.querySelectorAll(":scope > .reveal"))
      : [];
    const idx = siblings.indexOf(el);
    if (idx > 0) {
      el.style.transitionDelay = `${idx * 0.1}s`;
    }
    revealObserver.observe(el);
  });

  /* ── 5. HERO REVEAL ─────────────────────────── */
  function triggerHeroReveal() {
    const heroReveals = document.querySelectorAll("#hero .reveal");
    heroReveals.forEach((el, i) => {
      setTimeout(() => {
        el.classList.add("visible");
      }, i * 150 + 100);
    });
  }

  /* ── 6. COUNTER ANIMATION ───────────────────── */
  function animateCounter(el) {
    const target = parseInt(el.dataset.count, 10);
    const duration = 2000;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(ease * target);

      // Format with commas if large
      el.textContent =
        target >= 1000 ? current.toLocaleString() : current;

      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  document.querySelectorAll("[data-count]").forEach((el) => {
    counterObserver.observe(el);
  });

  /* ── 7. TESTIMONIALS SLIDER ─────────────────── */
  const track = document.getElementById("testiTrack");
  const dotsWrap = document.getElementById("testiDots");
  const prevBtn = document.getElementById("testiPrev");
  const nextBtn = document.getElementById("testiNext");

  if (track) {
    const cards = Array.from(track.querySelectorAll(".testi-card"));
    let current = 0;
    let autoTimer;

    // Determine visible count based on viewport
    function getVisible() {
      if (window.innerWidth < 700) return 1;
      if (window.innerWidth < 1000) return 2;
      return 3;
    }

    // Build dots
    function buildDots() {
      dotsWrap.innerHTML = "";
      const vis = getVisible();
      const total = Math.ceil(cards.length / vis);

      for (let i = 0; i < total; i++) {
        const dot = document.createElement("button");
        dot.className = "testi-dot" + (i === 0 ? " active" : "");
        dot.setAttribute("aria-label", `Slide ${i + 1}`);
        dot.addEventListener("click", () => goTo(i * vis));
        dotsWrap.appendChild(dot);
      }
    }

    function updateDots() {
      const vis = getVisible();
      const idx = Math.floor(current / vis);
      document
        .querySelectorAll(".testi-dot")
        .forEach((d, i) => d.classList.toggle("active", i === idx));
    }

    function goTo(index) {
      const vis = getVisible();
      const max = cards.length - vis;
      current = Math.max(0, Math.min(index, max));

      const cardWidth = cards[0].offsetWidth + 24; // gap
      track.style.transform = `translateX(-${current * cardWidth}px)`;
      updateDots();
    }

    prevBtn.addEventListener("click", () => {
      const vis = getVisible();
      goTo(current - vis);
      resetAuto();
    });

    nextBtn.addEventListener("click", () => {
      const vis = getVisible();
      goTo(current + vis);
      resetAuto();
    });

    function autoPlay() {
      const vis = getVisible();
      const max = cards.length - vis;
      goTo(current + vis > max ? 0 : current + vis);
    }

    function startAuto() {
      autoTimer = setInterval(autoPlay, 5000);
    }
    function resetAuto() {
      clearInterval(autoTimer);
      startAuto();
    }

    // Touch / swipe support
    let touchStartX = 0;
    track.addEventListener("touchstart", (e) => {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });
    track.addEventListener("touchend", (e) => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      const vis = getVisible();
      if (Math.abs(diff) > 50) {
        diff > 0 ? goTo(current + vis) : goTo(current - vis);
      }
    }, { passive: true });

    buildDots();
    startAuto();

    window.addEventListener("resize", () => {
      buildDots();
      goTo(0);
    });
  }

  /* ── 8. SKELETON IMAGE LOADING ──────────────── */
  document.querySelectorAll(".skeleton img").forEach((img) => {
    function markLoaded() {
      img.closest(".skeleton")?.classList.add("loaded");
    }
    if (img.complete && img.naturalWidth > 0) {
      markLoaded();
    } else {
      img.addEventListener("load", markLoaded);
      img.addEventListener("error", markLoaded); // remove shimmer even on 404
    }
  });

  /* ── 9. PARALLAX HERO ───────────────────────── */
  const heroImg = document.querySelector(".hero-img");
  let tickingParallax = false;

  if (heroImg && window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    function heroParallax() {
      const scrollY = window.scrollY;
      if (scrollY < window.innerHeight) {
        heroImg.style.transform = `scale(1.06) translateY(${scrollY * 0.22}px)`;
      }
      tickingParallax = false;
    }
    window.addEventListener("scroll", () => {
      if (!tickingParallax) {
        window.requestAnimationFrame(heroParallax);
        tickingParallax = true;
      }
    }, { passive: true });
  }

  /* ── 10. SMOOTH SECTION SCROLL OFFSET ──────── */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        const offset = navbar.offsetHeight + 16;
        const top =
          target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    });
  });

  /* ── 11. SERVICE CARD TILT EFFECT ───────────── */
  if (window.matchMedia("(hover: hover)").matches) {
    document.querySelectorAll(".srv-card, .team-card, .ba-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `
          translateY(-6px)
          rotateX(${-y * 4}deg)
          rotateY(${x * 4}deg)
        `;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
        card.style.transition = "transform 0.5s cubic-bezier(0.16,1,0.3,1), box-shadow 0.35s";
        setTimeout(() => {
          card.style.transition = "";
        }, 500);
      });
    });
  }

  /* ── 12. ACTIVE NAV STYLE ───────────────────── */
  const style = document.createElement("style");
  style.textContent = `
    .nav-links a.active {
      color: var(--burg);
    }
    .nav-links a.active::after {
      transform: scaleX(1);
    }
  `;
  document.head.appendChild(style);

  /* ── 13. BEFORE / AFTER SLIDER ──────────────── */
  document.querySelectorAll(".ba-slider").forEach(slider => {
    const handle = slider.querySelector(".ba-handle");
    const afterImg = slider.querySelector(".ba-img-after");
    let isDragging = false;

    function setPosition(x) {
      const rect = slider.getBoundingClientRect();
      let pos = (x - rect.left) / rect.width;
      pos = Math.max(0, Math.min(1, pos));
      
      const percentage = (pos * 100).toFixed(2);
      handle.style.left = `${percentage}%`;
      afterImg.style.width = `${percentage}%`;
      slider.setAttribute("data-position", percentage);
      handle.setAttribute("aria-valuenow", percentage);
    }

    slider.addEventListener("mousedown", (e) => {
      isDragging = true;
      slider.style.cursor = "ew-resize";
      setPosition(e.clientX);
    });

    window.addEventListener("mousemove", (e) => {
      if (!isDragging) return;
      setPosition(e.clientX);
    });

    window.addEventListener("mouseup", () => {
      isDragging = false;
      slider.style.cursor = "ew-resize";
    });

    // Touch support
    slider.addEventListener("touchstart", (e) => {
      isDragging = true;
      setPosition(e.touches[0].clientX);
    }, { passive: true });

    window.addEventListener("touchmove", (e) => {
      if (!isDragging) return;
      setPosition(e.touches[0].clientX);
    }, { passive: true });

    window.addEventListener("touchend", () => {
      isDragging = false;
    });

    // Keyboard support
    handle.addEventListener("keydown", (e) => {
      let currentPos = parseFloat(slider.getAttribute("data-position") || 50);
      const step = 2; // 2% jump
      if (e.key === "ArrowLeft") {
        currentPos = Math.max(0, currentPos - step);
        setPositionByPercent(currentPos);
      } else if (e.key === "ArrowRight") {
        currentPos = Math.min(100, currentPos + step);
        setPositionByPercent(currentPos);
      }
    });

    function setPositionByPercent(percent) {
      handle.style.left = `${percent}%`;
      afterImg.style.width = `${percent}%`;
      slider.setAttribute("data-position", percent);
      handle.setAttribute("aria-valuenow", percent);
    }
  });

})();

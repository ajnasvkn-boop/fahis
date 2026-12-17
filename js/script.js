/**
 * ============================================================================
 * FAHIS VALLIKKUNNU — MAIN APPLICATION SCRIPT
 * ============================================================================
 */

(function () {
  "use strict";

  const CONFIG = window.SITE_CONFIG || {};
  const BOOKS = Array.isArray(window.BOOKS_CATALOGUE) ? window.BOOKS_CATALOGUE : [];
  const PREFERS_REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* --------------------------------------------------------------------------
     SHARED UTILITIES (exposed as window.SITE_UTILS for js/giveaway.js)
     -------------------------------------------------------------------------- */
  function escapeHtml(value) {
    if (value === null || value === undefined) return "";
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    const region = document.getElementById("toastRegion");
    if (!region || !message) return;

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    region.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 3400);
  }

  function getWhatsappDigits() {
    const wa = CONFIG.whatsapp || {};
    const raw = (wa.phoneNumber || "").replace(/\D/g, "");
    const cc = (wa.countryCode || "91").replace(/\D/g, "") || "91";
    if (!raw || raw.length < 10) return null;
    if (raw.length > 10 && raw.startsWith(cc)) {
      return raw;
    }
    return `${cc}${raw}`;
  }

  function isWhatsappConfigured() {
    return Boolean(getWhatsappDigits());
  }

  function formatBookPriceText(book) {
    if (book && typeof book.price === "number" && !Number.isNaN(book.price)) {
      return `₹${book.price}`;
    }
    return "Price TBA";
  }

  function buildBookWhatsappUrl(book) {
    const fullNumber = getWhatsappDigits();
    if (!fullNumber || !book) return null;

    const priceLine =
      typeof book.price === "number" && !Number.isNaN(book.price)
        ? `Price: ₹${book.price}`
        : "Price: Please confirm price";

    const displayTitle = book.malayalamTitle
      ? `${book.title} (${book.malayalamTitle})`
      : book.title;

    const message = book.inStock
      ? [
          "Hi Fahis,",
          "",
          "I'm interested in ordering your book.",
          "",
          `Book Name: ${displayTitle}`,
          priceLine,
          "Quantity: 1",
          "",
          "Please share the payment and delivery details. Thank you!"
        ].join("\n")
      : [
          "Hi Fahis,",
          "",
          "I'd like to enquire about the availability of your book.",
          "",
          `Book Name: ${displayTitle}`,
          priceLine,
          "",
          "Please let me know when it will be available. Thank you!"
        ].join("\n");

    return `https://wa.me/${fullNumber}?text=${encodeURIComponent(message)}`;
  }

  function buildGeneralWhatsappUrl(customMessage) {
    const fullNumber = getWhatsappDigits();
    if (!fullNumber) return null;
    return `https://wa.me/${fullNumber}?text=${encodeURIComponent(customMessage)}`;
  }

  window.SITE_UTILS = {
    escapeHtml,
    showToast,
    isWhatsappConfigured,
    buildGeneralWhatsappUrl,
    buildBookWhatsappUrl
  };

  function renderWhatsappActionButton(book, extraClass = "") {
    const configured = isWhatsappConfigured();
    const label = book.inStock ? "Order via WhatsApp" : "Enquire Availability";
    const waUrl = buildBookWhatsappUrl(book);
    const unavailableHint = book.inStock
      ? CONFIG.whatsapp?.unavailableMessage ||
        "WhatsApp ordering is disabled until the official number is configured."
      : CONFIG.whatsapp?.enquiryUnavailableMessage ||
        "WhatsApp enquiry is disabled until the official number is configured.";

    if (configured && waUrl) {
      return `
        <a
          href="${escapeHtml(waUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn--whatsapp ${extraClass}"
        >
          <svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>
          <span>${escapeHtml(label)}</span>
        </a>
      `;
    }

    return `
      <button
        type="button"
        class="btn btn--whatsapp ${extraClass}"
        disabled
        aria-disabled="true"
        title="${escapeHtml(unavailableHint)}"
      >
        <svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
        <span>${escapeHtml(label)}</span>
      </button>
    `;
  }

  function socialIconSvg(platformKey) {
    if (platformKey === "instagram") {
      return `
        <svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      `;
    }
    if (platformKey === "linkedin") {
      return `
        <svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      `;
    }
    return `
      <svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
      </svg>
    `;
  }

  /* --------------------------------------------------------------------------
     PAGE LOADER & SCROLL PROGRESS
     -------------------------------------------------------------------------- */
  function initPageLoader() {
    const loader = document.getElementById("pageLoader");
    const dismiss = () => {
      document.body.classList.remove("is-loading");
      if (loader) loader.classList.add("is-done");
    };

    if (PREFERS_REDUCED_MOTION) {
      dismiss();
      return;
    }

    if (document.readyState === "complete") {
      setTimeout(dismiss, 260);
    } else {
      window.addEventListener("load", () => setTimeout(dismiss, 300), { once: true });
      setTimeout(dismiss, 1100);
    }
  }

  function initScrollProgressAndHeader() {
    const progressBar = document.getElementById("scrollProgressBar");
    const header = document.getElementById("siteHeader");

    function updateOnScroll() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;

      if (progressBar) {
        progressBar.style.transform = `scaleX(${progress})`;
      }
      if (header) {
        header.classList.toggle("is-scrolled", scrollTop > 28);
      }
    }

    window.addEventListener("scroll", updateOnScroll, { passive: true });
    updateOnScroll();
  }

  /* --------------------------------------------------------------------------
     NAVIGATION & MOBILE DRAWER
     -------------------------------------------------------------------------- */
  function initNavigation() {
    const header = document.getElementById("siteHeader");
    const toggleBtn = document.getElementById("menuToggle");
    const closeBtn = document.getElementById("mobileMenuClose");
    const mobileMenu = document.getElementById("mobileMenu");
    const navLinks = document.querySelectorAll(".primary-nav__link");
    const sections = document.querySelectorAll("main section[id]");

    let lastFocused = null;

    function openMenu() {
      if (!mobileMenu || !toggleBtn) return;
      lastFocused = document.activeElement;
      mobileMenu.classList.add("is-open");
      mobileMenu.setAttribute("aria-hidden", "false");
      toggleBtn.setAttribute("aria-expanded", "true");
      document.body.classList.add("modal-open");
      if (closeBtn) closeBtn.focus();
    }

    function closeMenu(options = {}) {
      const { restoreFocus = true } = options;
      if (!mobileMenu || !toggleBtn) return;
      mobileMenu.classList.remove("is-open");
      mobileMenu.setAttribute("aria-hidden", "true");
      toggleBtn.setAttribute("aria-expanded", "false");
      document.body.classList.remove("modal-open");
      if (restoreFocus && lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
      lastFocused = null;
    }

    function setActiveNav(id) {
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
      });
    }

    function scrollToSection(hash) {
      if (!hash || hash === "#") return;
      const targetId = hash.slice(1);
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      // Close mobile drawer without restoring focus to top button so scroll isn't cancelled
      if (mobileMenu && mobileMenu.classList.contains("is-open")) {
        closeMenu({ restoreFocus: false });
        // Ensure body overflow unlock is committed before starting smooth scroll
        void document.body.offsetHeight;
      }

      const headerOffset = header ? header.offsetHeight : 76;
      const targetTop =
        targetId === "home"
          ? 0
          : Math.max(0, targetEl.getBoundingClientRect().top + window.scrollY - headerOffset + 2);

      setActiveNav(targetId);

      window.scrollTo({
        top: targetTop,
        behavior: PREFERS_REDUCED_MOTION ? "auto" : "smooth"
      });

      if (window.history && typeof window.history.replaceState === "function") {
        window.history.replaceState(null, "", hash);
      }
    }

    if (toggleBtn) toggleBtn.addEventListener("click", openMenu);
    if (closeBtn) closeBtn.addEventListener("click", () => closeMenu({ restoreFocus: true }));
    if (mobileMenu) {
      mobileMenu.querySelectorAll("[data-close-menu]").forEach((el) => {
        el.addEventListener("click", () => closeMenu({ restoreFocus: true }));
      });
    }

    // Handle all in-page anchor navigation cleanly on the very first click
    document.addEventListener("click", (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const targetEl = document.getElementById(href.slice(1));
      if (!targetEl) return;

      e.preventDefault();
      scrollToSection(href);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobileMenu && mobileMenu.classList.contains("is-open")) {
        closeMenu({ restoreFocus: true });
      }
    });

    if ("IntersectionObserver" in window && sections.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveNav(entry.target.getAttribute("id"));
            }
          });
        },
        { rootMargin: "-42% 0px -48% 0px" }
      );
      sections.forEach((section) => observer.observe(section));
    }
  }

  /* --------------------------------------------------------------------------
     5. ABOUT VERIFIED STATS & ACHIEVEMENTS
     -------------------------------------------------------------------------- */
  function renderVerifiedAbout() {
    const mount = document.getElementById("aboutVerifiedContainer");
    if (!mount) return;

    const stats = (CONFIG.aboutStats || []).filter((s) => s && s.verified && s.value);
    const achievements = (CONFIG.verifiedAchievements || []).filter(
      (a) => a && a.verified && a.title
    );

    if (!stats.length && !achievements.length) {
      mount.innerHTML = `
        <div class="verified-empty-box">
          <p class="verified-empty-box__title">Verified Achievements &amp; Milestones</p>
          <p class="verified-empty-box__desc">
            Optional area reserved for verified published counts, awards, and social reach.
            Add confirmed figures inside <code>js/config.js</code> to display them here.
          </p>
        </div>
      `;
      return;
    }

    let html = "";
    if (stats.length) {
      html += `<div class="verified-stats-grid">`;
      stats.forEach((stat) => {
        html += `
          <div class="verified-stat-card">
            <span class="verified-stat-card__value">${escapeHtml(stat.value)}</span>
            <span class="verified-stat-card__label">${escapeHtml(stat.label)}</span>
          </div>
        `;
      });
      html += `</div>`;
    }

    if (achievements.length) {
      html += `<div class="verified-empty-box" style="margin-top:0.9rem;"><p class="verified-empty-box__title">Verified Milestones</p>`;
      achievements.forEach((item) => {
        html += `<p class="verified-empty-box__desc"><strong>${escapeHtml(
          item.year
        )}</strong> — ${escapeHtml(item.title)} (${escapeHtml(item.detail)})</p>`;
      });
      html += `</div>`;
    }

    mount.innerHTML = html;
  }

  /* --------------------------------------------------------------------------
     6. FEATURED BOOK SECTION
     -------------------------------------------------------------------------- */
  function renderFeaturedBook() {
    const mount = document.getElementById("featuredBookMount");
    if (!mount || !BOOKS.length) return;

    const featured = BOOKS.find((b) => b.featured) || BOOKS[0];
    const configured = isWhatsappConfigured();
    const giveawayEnabled = Boolean(CONFIG.giveaway?.enabled);
    const stockBadgeClass = featured.inStock ? "badge--stock" : "badge--out";

    mount.innerHTML = `
      <div class="featured-book__card">
        <div class="book-3d-stage">
          <div class="book-3d" aria-label="3D book mockup of ${escapeHtml(featured.title)}">
            <div class="book-3d__spine"></div>
            <div class="book-3d__pages"></div>
            <div class="book-3d__cover">
              <img
                src="${escapeHtml(featured.coverImage)}"
                alt="Original cover of ${escapeHtml(featured.title)}"
                width="400"
                height="600"
              />
              ${
                featured.isSample
                  ? `<div class="book-3d__overlay">
                      <span class="book-3d__overlay-author">${escapeHtml(featured.author)}</span>
                      <span class="book-3d__overlay-title">${escapeHtml(featured.title)}</span>
                    </div>`
                  : ""
              }
            </div>
          </div>
          <div class="book-3d__shadow" aria-hidden="true"></div>
        </div>

        <div class="featured-book__details">
          <div class="featured-book__meta-row">
            <span class="badge badge--accent">${escapeHtml(featured.genre)}</span>
            <span class="badge ${stockBadgeClass}">${escapeHtml(featured.availabilityLabel)}</span>
            ${
              featured.isSample
                ? `<span class="badge">Sample Entry</span>`
                : ""
            }
          </div>

          <h3 class="featured-book__title">${escapeHtml(featured.title)}</h3>
          ${
            featured.malayalamTitle
              ? `<p class="featured-book__ml" lang="ml">${escapeHtml(featured.malayalamTitle)}</p>`
              : ""
          }
          <p class="featured-book__author">By ${escapeHtml(featured.author)} · ${escapeHtml(
      featured.language || "Malayalam"
    )}</p>

          <p class="featured-book__desc">${escapeHtml(featured.shortDescription)}</p>

          <div class="featured-book__price-row">
            <div class="price-tag">
              ${escapeHtml(formatBookPriceText(featured))}
              ${
                typeof featured.price === "number"
                  ? `<small>${featured.isSample ? "Sample Price (INR)" : "INR"}</small>`
                  : `<small>50% Off for Giveaway Participants</small>`
              }
            </div>
            <span class="book-card__genre">${escapeHtml(featured.pages || "")}</span>
          </div>

          <div class="featured-book__actions">
            <button
              type="button"
              class="btn btn--outline js-open-book-modal"
              data-book-id="${escapeHtml(featured.id)}"
            >
              <span>Read Preview</span>
            </button>
            ${renderWhatsappActionButton(featured)}
            ${
              giveawayEnabled
                ? `<a href="#giveaway" class="btn btn--primary">
                    <span>Participate in Giveaway</span>
                  </a>`
                : ""
            }
          </div>

          ${
            !configured
              ? `<p class="wa-inline-note">${escapeHtml(
                  CONFIG.whatsapp?.unavailableMessage || ""
                )}</p>`
              : ""
          }
        </div>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
     8. MY BOOKS COLLECTION
     -------------------------------------------------------------------------- */
  let activeBookGenre = "All";

  function updateWhatsappBanner() {
    const banner = document.getElementById("whatsappStatusBanner");
    const textEl = document.getElementById("whatsappStatusBannerText");
    if (!banner || !textEl) return;

    if (isWhatsappConfigured()) {
      banner.hidden = true;
    } else {
      banner.hidden = false;
      textEl.textContent =
        CONFIG.whatsapp?.unavailableMessage ||
        "WhatsApp ordering is disabled until the official number is configured in js/config.js.";
    }
  }

  function renderBookFilters() {
    const pillsMount = document.getElementById("bookFilterPills");
    if (!pillsMount) return;

    const genres = ["All", ...new Set(BOOKS.map((b) => b.genre).filter(Boolean))];
    if (BOOKS.length <= 1 || genres.length <= 2) {
      pillsMount.hidden = true;
      pillsMount.innerHTML = "";
      return;
    }

    pillsMount.hidden = false;
    pillsMount.innerHTML = genres
      .map(
        (genre) => `
          <button
            type="button"
            class="filter-pill ${genre === activeBookGenre ? "is-active" : ""}"
            data-book-genre="${escapeHtml(genre)}"
          >
            ${escapeHtml(genre)}
          </button>
        `
      )
      .join("");

    pillsMount.querySelectorAll("[data-book-genre]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeBookGenre = btn.getAttribute("data-book-genre") || "All";
        renderBookFilters();
        renderBooksGrid();
      });
    });
  }

  function renderBooksGrid() {
    const grid = document.getElementById("booksGrid");
    if (!grid) return;

    const filtered =
      activeBookGenre === "All" ? BOOKS : BOOKS.filter((b) => b.genre === activeBookGenre);

    if (!filtered.length) {
      grid.classList.remove("books-grid--single");
      grid.innerHTML = `<p class="section-subtitle">No books listed in this category yet.</p>`;
      return;
    }

    grid.classList.toggle("books-grid--single", filtered.length === 1);
    grid.innerHTML = filtered
      .map((book) => {
        const stockClass = book.inStock ? "badge--stock" : "badge--out";
        return `
          <article class="book-card">
            <div class="book-card__cover-wrap">
              <div class="book-card__cover">
                <img
                  src="${escapeHtml(book.coverImage)}"
                  alt="Cover of ${escapeHtml(book.title)}"
                  loading="lazy"
                  width="320"
                  height="480"
                />
              </div>
              ${
                book.isSample
                  ? `<span class="placeholder-inline book-card__sample-tag">Sample Book Data</span>`
                  : ""
              }
            </div>

            <div class="book-card__body">
              <div class="book-card__badges">
                <span class="book-card__genre">${escapeHtml(book.genre)}</span>
                <span class="badge ${stockClass}">${escapeHtml(book.availabilityLabel)}</span>
              </div>

              <h3 class="book-card__title">${escapeHtml(book.title)}</h3>
              ${
                book.malayalamTitle
                  ? `<p class="book-card__ml" lang="ml">${escapeHtml(book.malayalamTitle)}</p>`
                  : ""
              }
              <p class="book-card__desc">${escapeHtml(book.shortDescription)}</p>

              <div class="book-card__price-bar">
                <span class="book-card__price">${escapeHtml(formatBookPriceText(book))}</span>
                <span class="writing-card__lang">${escapeHtml(book.language || "Malayalam")}</span>
              </div>

              <div class="book-card__actions">
                <button
                  type="button"
                  class="btn btn--outline btn--sm js-open-book-modal"
                  data-book-id="${escapeHtml(book.id)}"
                >
                  <span>View Details</span>
                </button>
                ${renderWhatsappActionButton(book, "btn--sm")}
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  /* --------------------------------------------------------------------------
     BOOK PREVIEW MODAL
     -------------------------------------------------------------------------- */
  const modalState = {
    activeModalId: null,
    lastFocusedElement: null
  };

  function getFocusableElements(container) {
    return Array.from(
      container.querySelectorAll(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
      )
    );
  }

  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;

    modalState.lastFocusedElement = document.activeElement;
    modalState.activeModalId = modalId;
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    const focusTarget =
      modal.querySelector(".modal__close, .lightbox__close") ||
      modal.querySelector("[tabindex='-1']");
    if (focusTarget) focusTarget.focus();
  }

  function closeActiveModal() {
    if (!modalState.activeModalId) return;
    const modal = document.getElementById(modalState.activeModalId);
    if (modal) {
      modal.hidden = true;
      modal.setAttribute("aria-hidden", "true");
    }
    document.body.classList.remove("modal-open");

    const restore = modalState.lastFocusedElement;
    modalState.activeModalId = null;
    modalState.lastFocusedElement = null;
    if (restore && typeof restore.focus === "function") {
      restore.focus();
    }
  }

  function openBookModal(bookId) {
    const book = BOOKS.find((b) => b.id === bookId);
    const mount = document.getElementById("bookModalContent");
    if (!book || !mount) return;

    const stockClass = book.inStock ? "badge--stock" : "badge--out";
    const samplePagesHtml =
      Array.isArray(book.samplePages) && book.samplePages.length
        ? `
          <div class="book-modal__samples">
            <p class="section-eyebrow" style="margin-bottom:0.2rem;">PREVIEW &amp; NOTES</p>
            ${book.samplePages
              .map(
                (page) => `
                <article class="book-modal__sample-page">
                  <h4>${escapeHtml(page.heading)}</h4>
                  <p>${escapeHtml(page.body)}</p>
                </article>
              `
              )
              .join("")}
          </div>
        `
        : "";

    mount.innerHTML = `
      <div class="book-modal__grid">
        <div class="book-modal__cover">
          <img src="${escapeHtml(book.coverImage)}" alt="Cover of ${escapeHtml(book.title)}" />
        </div>

        <div>
          <div class="featured-book__meta-row">
            <span class="badge badge--accent">${escapeHtml(book.genre)}</span>
            <span class="badge ${stockClass}">${escapeHtml(book.availabilityLabel)}</span>
            ${book.isSample ? `<span class="badge">Sample Book Data</span>` : ""}
          </div>

          <h2 class="featured-book__title" id="bookModalTitle">${escapeHtml(book.title)}</h2>
          ${
            book.malayalamTitle
              ? `<p class="featured-book__ml" lang="ml">${escapeHtml(book.malayalamTitle)}</p>`
              : ""
          }
          <p class="featured-book__author">By ${escapeHtml(book.author)}</p>

          <div class="book-modal__meta">
            <span>Language: ${escapeHtml(book.language || "Malayalam")}</span>
            <span>·</span>
            <span>${escapeHtml(book.pages || "Pages TBA")}</span>
            <span>·</span>
            <span>${escapeHtml(book.edition || "")}</span>
          </div>

          <p class="featured-book__desc" style="white-space:pre-line;">${escapeHtml(
            book.fullDescription
          )}</p>

          <div class="featured-book__price-row">
            <div class="price-tag">
              ${escapeHtml(formatBookPriceText(book))}
              ${
                typeof book.price === "number"
                  ? `<small>${book.isSample ? "Sample Price (INR)" : "INR"}</small>`
                  : `<small>INR · To Be Announced</small>`
              }
            </div>
            ${renderWhatsappActionButton(book)}
          </div>

          ${
            !isWhatsappConfigured()
              ? `<p class="wa-inline-note">${escapeHtml(
                  CONFIG.whatsapp?.unavailableMessage || ""
                )}</p>`
              : ""
          }

          ${samplePagesHtml}
        </div>
      </div>
    `;

    openModal("bookModal");
  }

  function initModals() {
    document.addEventListener("click", (e) => {
      const trigger = e.target.closest(".js-open-book-modal");
      if (trigger) {
        openBookModal(trigger.getAttribute("data-book-id"));
        return;
      }

      const closeTarget = e.target.closest("[data-close-modal]");
      if (closeTarget) {
        closeActiveModal();
      }
    });

    document.getElementById("bookModalClose")?.addEventListener("click", closeActiveModal);
    document.getElementById("lightboxClose")?.addEventListener("click", closeActiveModal);

    document.addEventListener("keydown", (e) => {
      if (!modalState.activeModalId) return;

      if (e.key === "Escape") {
        closeActiveModal();
        return;
      }

      if (modalState.activeModalId === "galleryLightbox") {
        if (e.key === "ArrowRight") stepLightbox(1);
        if (e.key === "ArrowLeft") stepLightbox(-1);
      }

      if (e.key === "Tab") {
        const modal = document.getElementById(modalState.activeModalId);
        if (!modal) return;
        const focusable = getFocusableElements(modal);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* --------------------------------------------------------------------------
     10. WRITINGS & POETRY
     -------------------------------------------------------------------------- */
  let activeWritingCat = "All";

  function renderWritings() {
    const grid = document.getElementById("writingsGrid");
    if (!grid) return;

    const items = Array.isArray(CONFIG.writings) ? CONFIG.writings : [];
    const filtered =
      activeWritingCat === "All"
        ? items
        : items.filter((w) => w.category === activeWritingCat);

    if (!filtered.length) {
      grid.innerHTML = `<p class="section-subtitle">No writings listed under this category yet.</p>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (item) => `
          <article class="writing-card" data-writing-id="${escapeHtml(item.id)}">
            <div class="writing-card__top">
              <span class="writing-card__cat">${escapeHtml(item.category)}</span>
              <span class="writing-card__lang">${escapeHtml(item.language || "Malayalam")}</span>
            </div>

            <h3 class="writing-card__title">${escapeHtml(item.title)}</h3>
            <p class="writing-card__excerpt">${escapeHtml(item.excerpt)}</p>

            <div class="writing-card__expandable">
              <div class="writing-card__full">
                <div class="writing-card__full-inner">${escapeHtml(item.fullText)}</div>
              </div>
            </div>

            <div class="writing-card__footer">
              <span class="badge">
                ${item.isPlaceholder ? "Author Text Pending" : escapeHtml(item.dateLabel || "Original")}
              </span>
              <button
                type="button"
                class="writing-card__toggle"
                aria-expanded="false"
              >
                <span>Read Piece</span>
                <svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
            </div>
          </article>
        `
      )
      .join("");

    grid.querySelectorAll(".writing-card__toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".writing-card");
        if (!card) return;
        const expanded = card.classList.toggle("is-expanded");
        btn.setAttribute("aria-expanded", String(expanded));
        const label = btn.querySelector("span");
        if (label) label.textContent = expanded ? "Show Less" : "Read Piece";
      });
    });
  }

  function initWritingFilters() {
    const pillsMount = document.getElementById("writingFilterPills");
    if (!pillsMount) return;

    pillsMount.querySelectorAll("[data-category]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeWritingCat = btn.getAttribute("data-category") || "All";
        pillsMount
          .querySelectorAll("[data-category]")
          .forEach((p) => p.classList.toggle("is-active", p === btn));
        renderWritings();
      });
    });
  }

  /* --------------------------------------------------------------------------
     11. BOOK PROMOTIONS & VIDEOS
     -------------------------------------------------------------------------- */
  let activeVideoCat = "All";

  function renderMediaSection() {
    const videosMount = document.getElementById("featuredVideosMount");
    if (!videosMount) return;

    const allVideos = Array.isArray(CONFIG.featuredVideos) ? CONFIG.featuredVideos : [];
    const filtered =
      activeVideoCat === "All"
        ? allVideos
        : allVideos.filter((v) => v.category === activeVideoCat);

    if (!filtered.length) {
      videosMount.innerHTML = `<p class="section-subtitle">No promotional videos listed in this category yet.</p>`;
      return;
    }

    videosMount.innerHTML = filtered
      .map(
        (vid) => `
          <article class="video-card" data-video-id="${escapeHtml(vid.id)}">
            <div class="video-card__media">
              <img
                src="${escapeHtml(vid.thumbnail)}"
                alt="${escapeHtml(vid.title)}"
                class="video-card__thumb"
                loading="lazy"
              />
              <div class="video-card__overlay">
                <button
                  type="button"
                  class="play-btn js-play-video"
                  data-video-src="${escapeHtml(vid.videoSrc || "")}"
                  data-youtube-id="${escapeHtml(vid.youtubeId || "")}"
                  data-external-url="${escapeHtml(vid.externalUrl || "")}"
                  data-poster="${escapeHtml(vid.thumbnail || "")}"
                  aria-label="Play ${escapeHtml(vid.title)}"
                >
                  <svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true">
                    <polygon points="6 4 20 12 6 20 6 4" fill="currentColor" stroke="none" />
                  </svg>
                </button>
              </div>
              ${
                vid.bookTitle
                  ? `<span class="video-card__book-badge">${escapeHtml(vid.bookTitle)}</span>`
                  : ""
              }
            </div>

            <div class="video-card__body">
              <div class="video-card__meta-row">
                <span class="video-card__platform">${escapeHtml(vid.platform)}</span>
                ${
                  vid.duration
                    ? `<span class="writing-card__lang">${escapeHtml(vid.duration)}</span>`
                    : ""
                }
              </div>
              <h3 class="video-card__title">${escapeHtml(vid.title)}</h3>
              <p class="video-card__desc">${escapeHtml(vid.description)}</p>
            </div>
          </article>
        `
      )
      .join("");

    videosMount.querySelectorAll(".js-play-video").forEach((btn) => {
      btn.addEventListener("click", () => {
        const videoSrc = btn.getAttribute("data-video-src");
        const ytId = btn.getAttribute("data-youtube-id");
        const extUrl = btn.getAttribute("data-external-url");
        const poster = btn.getAttribute("data-poster");
        const mediaBox = btn.closest(".video-card__media");

        if (videoSrc && mediaBox) {
          mediaBox.innerHTML = `
            <video
              class="video-card__video"
              src="${escapeHtml(videoSrc)}"
              poster="${escapeHtml(poster || "")}"
              controls
              autoplay
              playsinline
            ></video>
          `;
          return;
        }

        if (ytId && mediaBox) {
          mediaBox.innerHTML = `
            <iframe
              class="video-card__iframe"
              src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(ytId)}?autoplay=1&rel=0"
              title="Book Promotional Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
              loading="lazy"
            ></iframe>
          `;
          return;
        }

        if (extUrl) {
          window.open(extUrl, "_blank", "noopener,noreferrer");
          return;
        }

        showToast(
          "Add an .mp4 file in assets/videos/ (`videoSrc`) or a `youtubeId` inside js/config.js to play this video."
        );
      });
    });
  }

  function initVideoFilters() {
    const pillsMount = document.getElementById("videoFilterPills");
    if (!pillsMount) return;

    pillsMount.querySelectorAll("[data-video-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeVideoCat = btn.getAttribute("data-video-cat") || "All";
        pillsMount
          .querySelectorAll("[data-video-cat]")
          .forEach((p) => p.classList.toggle("is-active", p === btn));
        renderMediaSection();
      });
    });
  }

  /* --------------------------------------------------------------------------
     13. PHOTO GALLERY & LIGHTBOX
     -------------------------------------------------------------------------- */
  let activeGalleryCat = "All";
  let currentFilteredGallery = [];
  let currentLightboxIndex = 0;

  function renderGallery() {
    const mount = document.getElementById("galleryMasonry");
    if (!mount) return;

    const allItems = Array.isArray(CONFIG.gallery) ? CONFIG.gallery : [];
    currentFilteredGallery =
      activeGalleryCat === "All"
        ? allItems
        : allItems.filter((item) => item.category === activeGalleryCat);

    mount.innerHTML = currentFilteredGallery
      .map(
        (item, index) => `
          <figure class="gallery-item">
            <button
              type="button"
              class="gallery-item__btn"
              data-gallery-index="${index}"
              aria-label="Open ${escapeHtml(item.category)} image in fullscreen lightbox"
            >
              <img
                src="${escapeHtml(item.src)}"
                alt="${escapeHtml(item.alt)}"
                class="gallery-item__img"
              />
              <figcaption class="gallery-item__caption">
                <span class="gallery-item__cat">${escapeHtml(item.category)}</span>
                <p class="gallery-item__text">${escapeHtml(item.caption)}</p>
              </figcaption>
            </button>
          </figure>
        `
      )
      .join("");

    mount.querySelectorAll("[data-gallery-index]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-gallery-index")) || 0;
        openLightbox(idx);
      });
    });
  }

  function initGalleryFilters() {
    const pillsMount = document.getElementById("galleryFilterPills");
    if (!pillsMount) return;

    pillsMount.querySelectorAll("[data-gallery-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeGalleryCat = btn.getAttribute("data-gallery-cat") || "All";
        pillsMount
          .querySelectorAll("[data-gallery-cat]")
          .forEach((p) => p.classList.toggle("is-active", p === btn));
        renderGallery();
      });
    });
  }

  function updateLightboxView() {
    if (!currentFilteredGallery.length) return;
    const item = currentFilteredGallery[currentLightboxIndex];
    const img = document.getElementById("lightboxImg");
    const cat = document.getElementById("lightboxCat");
    const desc = document.getElementById("lightboxDesc");
    const counter = document.getElementById("lightboxCounter");

    if (img) {
      img.src = item.src;
      img.alt = item.alt;
    }
    if (cat) cat.textContent = item.category;
    if (desc) desc.textContent = item.caption;
    if (counter) {
      counter.textContent = `${currentLightboxIndex + 1} / ${currentFilteredGallery.length}`;
    }
  }

  function openLightbox(index) {
    currentLightboxIndex = index;
    updateLightboxView();
    openModal("galleryLightbox");
  }

  function stepLightbox(delta) {
    if (!currentFilteredGallery.length) return;
    currentLightboxIndex =
      (currentLightboxIndex + delta + currentFilteredGallery.length) %
      currentFilteredGallery.length;
    updateLightboxView();
  }

  function initLightboxNav() {
    document.getElementById("lightboxPrev")?.addEventListener("click", () => stepLightbox(-1));
    document.getElementById("lightboxNext")?.addEventListener("click", () => stepLightbox(1));
  }

  /* --------------------------------------------------------------------------
     14. READER TESTIMONIALS
     -------------------------------------------------------------------------- */
  function renderTestimonials() {
    const section = document.getElementById("testimonials");
    const carousel = document.getElementById("testimonialCarousel");
    if (!section || !carousel) return;

    const list = Array.isArray(CONFIG.testimonials)
      ? CONFIG.testimonials.filter((t) => t && t.quote && t.name)
      : [];

    if (!list.length) {
      section.hidden = true;
      section.setAttribute("aria-hidden", "true");
      return;
    }

    section.hidden = false;
    section.setAttribute("aria-hidden", "false");

    let activeIndex = 0;

    function drawSlide() {
      const item = list[activeIndex];
      carousel.innerHTML = `
        <blockquote class="testimonial-slide__quote">“${escapeHtml(item.quote)}”</blockquote>
        <div class="testimonial-slide__author">
          ${
            item.avatar
              ? `<img src="${escapeHtml(item.avatar)}" alt="${escapeHtml(
                  item.name
                )}" class="testimonial-slide__avatar" loading="lazy" />`
              : ""
          }
          <div>
            <strong style="display:block;">${escapeHtml(item.name)}</strong>
            <span style="font-size:0.85rem;color:var(--accent-dark);">
              ${escapeHtml([item.bookTitle, item.location].filter(Boolean).join(" · "))}
            </span>
          </div>
        </div>
        ${
          list.length > 1
            ? `
          <div class="testimonial-controls">
            <button type="button" class="btn btn--outline btn--sm" id="testimPrev">Previous</button>
            <span style="font-size:0.82rem;color:var(--text-secondary);">${activeIndex + 1} / ${
                list.length
              }</span>
            <button type="button" class="btn btn--outline btn--sm" id="testimNext">Next</button>
          </div>
        `
            : ""
        }
      `;

      document.getElementById("testimPrev")?.addEventListener("click", () => {
        activeIndex = (activeIndex - 1 + list.length) % list.length;
        drawSlide();
      });
      document.getElementById("testimNext")?.addEventListener("click", () => {
        activeIndex = (activeIndex + 1) % list.length;
        drawSlide();
      });
    }

    drawSlide();
  }

  /* --------------------------------------------------------------------------
     15. CONTACT & COLLABORATIONS + FLOATING WHATSAPP
     -------------------------------------------------------------------------- */
  function renderContactChannels() {
    const mount = document.getElementById("contactChannelsMount");
    if (!mount) return;

    const waConfigured = isWhatsappConfigured();
    const waDigits = getWhatsappDigits();
    const waUrl = buildGeneralWhatsappUrl(
      "Hi Fahis, I'm reaching out from your website regarding a collaboration or book enquiry."
    );
    const email = (CONFIG.author?.email || "").trim();
    const instagram = CONFIG.social?.instagram;

    mount.innerHTML = `
      <div class="contact-channel-card">
        <div class="contact-channel-card__left">
          <div class="contact-channel-card__icon" aria-hidden="true">
            <svg class="icon-svg" viewBox="0 0 24 24">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
          </div>
          <div>
            <span class="contact-channel-card__label">WhatsApp</span>
            <span class="contact-channel-card__value">
              ${waConfigured && waDigits ? `+${escapeHtml(waDigits)}` : "Pending official number in js/config.js"}
            </span>
          </div>
        </div>
        ${
          waConfigured && waUrl
            ? `<a href="${escapeHtml(
                waUrl
              )}" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp btn--sm">Message</a>`
            : `<button type="button" class="btn btn--whatsapp btn--sm" disabled aria-disabled="true">Pending</button>`
        }
      </div>

      <div class="contact-channel-card">
        <div class="contact-channel-card__left">
          <div class="contact-channel-card__icon" aria-hidden="true">
            <svg class="icon-svg" viewBox="0 0 24 24">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
          </div>
          <div>
            <span class="contact-channel-card__label">Email</span>
            <span class="contact-channel-card__value">
              ${email ? escapeHtml(email) : "Pending verified email in js/config.js"}
            </span>
          </div>
        </div>
        ${
          email
            ? `<a href="mailto:${escapeHtml(email)}" class="btn btn--outline btn--sm">Email</a>`
            : `<button type="button" class="btn btn--outline btn--sm" disabled aria-disabled="true">Pending</button>`
        }
      </div>

      ${
        instagram && instagram.url
          ? `
        <div class="contact-channel-card">
          <div class="contact-channel-card__left">
            <div class="contact-channel-card__icon" aria-hidden="true">
              ${socialIconSvg("instagram")}
            </div>
            <div>
              <span class="contact-channel-card__label">Instagram</span>
              <span class="contact-channel-card__value">${escapeHtml(instagram.handle)}</span>
            </div>
          </div>
          <a href="${escapeHtml(
            instagram.url
          )}" target="_blank" rel="noopener noreferrer" class="btn btn--outline btn--sm">Visit Profile</a>
        </div>
      `
          : ""
      }
    `;
  }

  function initEnquiryForm() {
    const form = document.getElementById("enquiryForm");
    const waBtn = document.getElementById("enquiryWhatsappBtn");
    const emailBtn = document.getElementById("enquiryEmailBtn");
    const feedback = document.getElementById("enquiryFeedback");
    if (!form) return;

    const email = (CONFIG.author?.email || "").trim();
    if (!isWhatsappConfigured() && waBtn) {
      waBtn.disabled = true;
      waBtn.setAttribute("aria-disabled", "true");
    }
    if (!email && emailBtn) {
      emailBtn.disabled = true;
      emailBtn.setAttribute("aria-disabled", "true");
    }

    function readFields() {
      const name = (document.getElementById("enquiryName")?.value || "").trim();
      const topic = document.getElementById("enquiryTopic")?.value || "Collaboration";
      const message = (document.getElementById("enquiryMessage")?.value || "").trim();

      if (!name || !message) {
        if (feedback) {
          feedback.textContent = "Please enter your name and a brief message first.";
        }
        return null;
      }
      return { name, topic, message };
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = readFields();
      if (!data) return;

      const composed = `Hi Fahis,\n\nName: ${data.name}\nEnquiry: ${data.topic}\n\n${data.message}`;
      const url = buildGeneralWhatsappUrl(composed);
      if (url) {
        if (feedback) feedback.textContent = "Opening WhatsApp with your enquiry...";
        window.open(url, "_blank", "noopener,noreferrer");
      } else if (feedback) {
        feedback.textContent =
          CONFIG.whatsapp?.unavailableMessage || "WhatsApp number is not configured yet.";
      }
    });

    if (emailBtn) {
      emailBtn.addEventListener("click", () => {
        const data = readFields();
        if (!data) return;
        if (!email) {
          if (feedback) {
            feedback.textContent = "Configure `author.email` in js/config.js to enable email.";
          }
          return;
        }
        const subject = encodeURIComponent(`[Website Enquiry] ${data.topic} — ${data.name}`);
        const body = encodeURIComponent(
          `Hi Fahis,\n\n${data.message}\n\nBest regards,\n${data.name}`
        );
        window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      });
    }
  }

  function initFloatingWhatsapp() {
    const btn = document.getElementById("floatingWhatsappBtn");
    const bubble = document.getElementById("floatingWhatsappBubble");
    const label = document.getElementById("floatingWhatsappLabel");
    if (!btn) return;

    const configured = isWhatsappConfigured();
    if (!configured) {
      btn.classList.add("is-unconfigured");
      btn.setAttribute(
        "title",
        CONFIG.whatsapp?.unavailableMessage || "WhatsApp number pending configuration"
      );
      if (label) label.textContent = "WhatsApp Pending";
    }

    const handleWhatsappClick = () => {
      const url = buildGeneralWhatsappUrl(
        "Hi Fahis, I visited your website and would like to connect."
      );
      if (url) {
        window.open(url, "_blank", "noopener,noreferrer");
      } else {
        const contactSection = document.getElementById("contact");
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: PREFERS_REDUCED_MOTION ? "auto" : "smooth" });
        }
        showToast(
          CONFIG.whatsapp?.unavailableMessage ||
            "Add the official WhatsApp number in js/config.js to enable direct chat."
        );
      }
    };

    btn.addEventListener("click", handleWhatsappClick);
    if (bubble) bubble.addEventListener("click", handleWhatsappClick);
  }

  /* --------------------------------------------------------------------------
     16. FOOTER & BACK TO TOP
     -------------------------------------------------------------------------- */
  function initFooter() {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const socialMount = document.getElementById("footerSocialMount");
    const social = CONFIG.social || {};
    if (socialMount) {
      const keys = ["instagram", "linkedin", "youtube"];
      socialMount.innerHTML = keys
        .map((key) => {
          const item = social[key];
          if (!item || !item.url || !item.verified) return "";
          return `
            <a
              href="${escapeHtml(item.url)}"
              target="_blank"
              rel="noopener noreferrer"
              class="footer-social-btn"
              aria-label="${escapeHtml(item.label)}"
            >
              ${socialIconSvg(key)}
            </a>
          `;
        })
        .join("");
    }

    document.getElementById("backToTop")?.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: PREFERS_REDUCED_MOTION ? "auto" : "smooth"
      });
    });
  }

  /* --------------------------------------------------------------------------
     17. ANIMATIONS (GSAP + SCROLLTRIGGER + 3D BOOK TILT + MAGNETIC CTAS)
     -------------------------------------------------------------------------- */
  function init3DBookTilt() {
    if (PREFERS_REDUCED_MOTION || !window.matchMedia("(pointer: fine)").matches) return;
    const stage = document.querySelector(".book-3d-stage");
    const book = document.querySelector(".book-3d");
    if (!stage || !book) return;

    stage.addEventListener("mousemove", (e) => {
      const rect = stage.getBoundingClientRect();
      const normX = (e.clientX - rect.left) / rect.width - 0.5;
      const normY = (e.clientY - rect.top) / rect.height - 0.5;
      const rotY = -14 + normX * 22;
      const rotX = 4 - normY * 14;
      book.style.transform = `rotateY(${rotY}deg) rotateX(${rotX}deg) translateY(-6px)`;
    });

    stage.addEventListener("mouseleave", () => {
      book.style.transform = "";
    });
  }

  function initAnimations() {
    if (PREFERS_REDUCED_MOTION) return;

    init3DBookTilt();

    if (window.matchMedia("(pointer: fine)").matches) {
      document.querySelectorAll(".magnetic-btn").forEach((btn) => {
        btn.addEventListener("mousemove", (e) => {
          const rect = btn.getBoundingClientRect();
          const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
          const y = (e.clientY - rect.top - rect.height / 2) * 0.16;
          btn.style.transform = `translate(${x}px, ${y}px)`;
        });
        btn.addEventListener("mouseleave", () => {
          btn.style.transform = "";
        });
      });
    }

    if (typeof window.gsap === "undefined") return;

    const gsap = window.gsap;
    if (typeof window.ScrollTrigger !== "undefined") {
      gsap.registerPlugin(window.ScrollTrigger);
    }

    gsap.from(".js-hero-stagger", {
      y: 26,
      opacity: 0,
      duration: 0.85,
      stagger: 0.1,
      ease: "power3.out",
      delay: 0.2,
      clearProps: "transform,opacity"
    });

    const curtain = document.querySelector(".hero__portrait-curtain");
    if (curtain) {
      gsap.fromTo(
        curtain,
        { scaleY: 1 },
        {
          scaleY: 0,
          duration: 0.95,
          ease: "power3.inOut",
          delay: 0.15
        }
      );
    }

    if (typeof window.ScrollTrigger === "undefined") return;

    gsap.utils.toArray(".js-reveal").forEach((el) => {
      gsap.from(el, {
        y: 28,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true
        }
      });
    });

    window.ScrollTrigger.batch(
      ".giveaway-benefit-card, .giveaway-step, .book-card, .writing-card, .video-card, .gallery-item",
      {
        start: "top 90%",
        once: true,
        onEnter: (batch) => {
          gsap.from(batch, {
            y: 24,
            opacity: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity"
          });
        }
      }
    );

    gsap.utils.toArray("[data-parallax]").forEach((el) => {
      const ratio = parseFloat(el.getAttribute("data-parallax")) || 0.05;
      gsap.to(el, {
        yPercent: ratio * 100,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });
    });

    window.addEventListener(
      "load",
      () => {
        if (typeof window.ScrollTrigger !== "undefined") {
          window.ScrollTrigger.refresh();
        }
      },
      { once: true }
    );
  }

  /* --------------------------------------------------------------------------
     BOOTSTRAP
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    initPageLoader();
    initScrollProgressAndHeader();
    initNavigation();
    renderVerifiedAbout();
    renderFeaturedBook();
    if (window.GIVEAWAY_MODULE && typeof window.GIVEAWAY_MODULE.init === "function") {
      window.GIVEAWAY_MODULE.init();
    }
    updateWhatsappBanner();
    renderBookFilters();
    renderBooksGrid();
    renderMediaSection();
    initVideoFilters();
    renderTestimonials();
    renderContactChannels();
    initEnquiryForm();
    initFloatingWhatsapp();
    initFooter();
    initModals();
    initAnimations();
  });
})();

/* Premium scroll reveal enhancement */
(() => {
  const revealTargets = '.giveaway-benefit-card, .giveaway-secondary-links, .giveaway-terms';
  const applyReveal = () => {
    const items = document.querySelectorAll(revealTargets);
    if (!items.length) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach((item) => item.classList.add('motion-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('motion-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    items.forEach((item, index) => {
      item.classList.add('motion-reveal');
      item.style.setProperty('--motion-delay', `${Math.min(index * 90, 360)}ms`);
      observer.observe(item);
    });
  };
  const mount = document.getElementById('giveawayMount');
  if (mount) new MutationObserver(applyReveal).observe(mount, { childList: true, subtree: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', applyReveal, { once: true });
  else applyReveal();
})();

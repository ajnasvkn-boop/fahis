/**
 * ============================================================================
 * BOOK LAUNCH GIVEAWAY MODULE — Sidrathul Munthaha (സിദ്റത്തുൽ മുൻതഹ)
 * ============================================================================
 * Handles the Welcome Popup, localStorage visitor personalization, smooth
 * reveal transitions, cover sharing/downloading, hashtag copying, and
 * WhatsApp enquiry integration.
 */

(function () {
  "use strict";

  const STORAGE_KEY = "fv_giveaway_visitor_name";
  const PREFERS_REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const popupState = {
    isOpen: false,
    isEditMode: false,
    lastFocusedElement: null
  };

  let countdownTimers = [];

  function clearCoverCountdown() {
    countdownTimers.forEach((id) => clearTimeout(id));
    countdownTimers = [];
  }

  function revealCoverImmediately() {
    clearCoverCountdown();
    const stage = document.getElementById("giveawayCoverStage");
    const overlay = document.getElementById("coverCountdownOverlay");
    if (stage) {
      stage.classList.remove("is-locked");
      stage.classList.add("is-revealed");
    }
    if (overlay) {
      overlay.classList.add("is-done");
      overlay.hidden = true;
    }
  }

  function startCoverCountdown() {
    clearCoverCountdown();
    const stage = document.getElementById("giveawayCoverStage");
    const overlay = document.getElementById("coverCountdownOverlay");
    const numEl = document.getElementById("coverCountdownNum");
    const progressEl = document.getElementById("coverCountdownProgress");

    if (!stage || !overlay || !numEl) return;

    if (PREFERS_REDUCED_MOTION) {
      revealCoverImmediately();
      return;
    }

    stage.classList.remove("is-revealed");
    stage.classList.add("is-locked");
    overlay.hidden = false;
    overlay.classList.remove("is-done");

    const circumference = 2 * Math.PI * 44; // r = 44 -> ~276.46
    const setStep = (count, fractionDone) => {
      numEl.textContent = String(count);
      numEl.classList.remove("is-tick");
      void numEl.offsetWidth;
      numEl.classList.add("is-tick");
      if (progressEl) {
        progressEl.style.strokeDasharray = `${circumference}`;
        progressEl.style.strokeDashoffset = `${circumference * (1 - fractionDone)}`;
      }
    };

    // 3 -> 2 -> 1 -> Reveal Cover
    setStep(3, 0.34);

    countdownTimers.push(
      setTimeout(() => {
        setStep(2, 0.67);
      }, 720)
    );

    countdownTimers.push(
      setTimeout(() => {
        setStep(1, 1);
      }, 1440)
    );

    countdownTimers.push(
      setTimeout(() => {
        stage.classList.remove("is-locked");
        stage.classList.add("is-revealed");
        overlay.classList.add("is-done");

        countdownTimers.push(
          setTimeout(() => {
            overlay.hidden = true;
          }, 620)
        );
      }, 2160)
    );
  }

  function getUtils() {
    return window.SITE_UTILS || {};
  }

  function escapeHtml(val) {
    const utils = getUtils();
    if (typeof utils.escapeHtml === "function") return utils.escapeHtml(val);
    return String(val ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    const utils = getUtils();
    if (typeof utils.showToast === "function") {
      utils.showToast(message);
    }
  }

  /* --------------------------------------------------------------------------
     STORAGE & NAME VALIDATION (Malayalam + English)
     -------------------------------------------------------------------------- */
  function getSavedVisitorName() {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      return stored ? stored.trim() : "";
    } catch (_err) {
      return "";
    }
  }

  function saveVisitorName(name) {
    const cleaned = String(name || "").trim().replace(/\s+/g, " ");
    try {
      window.localStorage.setItem(STORAGE_KEY, cleaned);
    } catch (_err) {
      // Ignore storage quota / private mode failures gracefully
    }
    return cleaned;
  }

  function hasLetterChar(value) {
    try {
      return /\p{L}/u.test(value);
    } catch (_err) {
      // Fallback for older browsers without Unicode property escapes
      return /[A-Za-z\u0D00-\u0D7F]/.test(value);
    }
  }

  function validateVisitorName(rawInput) {
    const cleaned = String(rawInput || "").trim().replace(/\s+/g, " ");

    if (!cleaned) {
      return { valid: false, error: "ദയവായി നിങ്ങളുടെ പേര് നൽകുക." };
    }

    if (cleaned.length < 2) {
      return { valid: false, error: "കുറഞ്ഞത് 2 അക്ഷരങ്ങളെങ്കിലും നൽകുക." };
    }

    if (cleaned.length > 50) {
      return { valid: false, error: "പേര് 50 അക്ഷരങ്ങളിൽ താഴെയായിരിക്കണം." };
    }

    if (/[<>/{}[\]\\]/.test(cleaned)) {
      return { valid: false, error: "ദയവായി ശരിയായ പേര് നൽകുക." };
    }

    if (!hasLetterChar(cleaned)) {
      return { valid: false, error: "ദയവായി അക്ഷരങ്ങൾ ഉൾപ്പെടുത്തി പേര് നൽകുക." };
    }

    return { valid: true, value: cleaned };
  }

  /* --------------------------------------------------------------------------
     SHARE, DOWNLOAD & HASHTAG CLIPBOARD
     -------------------------------------------------------------------------- */
  async function downloadCoverImage(imageUrl, filename) {
    try {
      const response = await fetch(imageUrl);
      if (!response.ok) throw new Error("Fetch failed");
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(blobUrl), 2500);
      showToast("ബുക്ക് കവർ ഡൗൺലോഡ് ചെയ്തു! സ്റ്റോറിയായും പോസ്റ്റായും ഷെയർ ചെയ്യാം.");
    } catch (_err) {
      const fallback = document.createElement("a");
      fallback.href = imageUrl;
      fallback.download = filename;
      fallback.target = "_blank";
      fallback.rel = "noopener noreferrer";
      document.body.appendChild(fallback);
      fallback.click();
      document.body.removeChild(fallback);
      showToast("ബുക്ക് കവർ ഡൗൺലോഡിനായി തുറക്കുന്നു...");
    }
  }

  async function copyHashtagsToClipboard(hashtags, triggerBtn) {
    const text = Array.isArray(hashtags) ? hashtags.join(" ") : String(hashtags || "");
    if (!text) return;

    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        copied = true;
      } else {
        throw new Error("Clipboard API unavailable");
      }
    } catch (_err) {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        copied = document.execCommand("copy");
      } catch (_copyErr) {
        copied = false;
      }
      document.body.removeChild(textarea);
    }

    if (copied) {
      showToast(`ഹാഷ്ടാഗ് കോപ്പി ചെയ്തു: ${text}`);
      if (triggerBtn) {
        const label = triggerBtn.querySelector("span");
        const originalText = label ? label.textContent : "";
        if (label) label.textContent = "കോപ്പി ചെയ്തു ✓";
        triggerBtn.classList.add("is-copied");
        setTimeout(() => {
          if (label && originalText) label.textContent = originalText;
          triggerBtn.classList.remove("is-copied");
        }, 2000);
      }
    } else {
      showToast(`ഹാഷ്ടാഗ്: ${text}`);
    }
  }

  async function shareGiveawayCover(giveaway) {
    const shareTitle = `${giveaway.bookTitle} — Book Launch Giveaway`;
    const hashtagsText = (giveaway.hashtags || []).join(" ");
    const shareText = `ഈ നോവലിന്റെ ആദ്യ കോപ്പി ലഭിക്കുന്ന ഭാഗ്യശാലി ഒരുപക്ഷേ നിങ്ങളാകാം! ${hashtagsText}`;

    if (navigator.share) {
      try {
        const res = await fetch(giveaway.coverImage);
        if (res.ok) {
          const blob = await res.blob();
          const file = new File([blob], giveaway.downloadFilename, {
            type: blob.type || "image/jpeg"
          });

          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({
              title: shareTitle,
              text: shareText,
              files: [file]
            });
            showToast("കവർ വിജയകരമായി ഷെയർ ചെയ്തു! 🤍");
            return;
          }
        }
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }

      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: window.location.href
        });
        showToast("വിജയകരമായി ഷെയർ ചെയ്തു! 🤍");
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }

    // Fallback for desktop browsers without Web Share API
    await downloadCoverImage(giveaway.coverImage, giveaway.downloadFilename);
    await copyHashtagsToClipboard(giveaway.hashtags);
    showToast("കവർ ഡൗൺലോഡ് ചെയ്ത് ഹാഷ്ടാഗ് കോപ്പി ചെയ്തു — ഇനി ഷെയർ ചെയ്യാം!");
  }

  /* --------------------------------------------------------------------------
     RENDER PERSONALIZED GIVEAWAY SECTION
     -------------------------------------------------------------------------- */
  function buildHeroWelcomeHtml(visitorName) {
    const display = visitorName ? escapeHtml(visitorName) : "friend";
    return `hey, <strong class="giveaway-visitor-name">${display}</strong>. Finally, you’re here. we’ve been waiting for you!! 📈`;
  }

  function buildGreetingHtml(giveaway, visitorName) {
    if (visitorName) {
      const template = giveaway.malayalamGreetingTemplate || "hey [Name], 🤍";
      const parts = template.split("[Name]");
      const before = escapeHtml(parts[0] ?? "");
      const after = escapeHtml(parts.slice(1).join("[Name]"));
      return `${before}<span class="giveaway-letter-name">${escapeHtml(visitorName)}</span>${after}`;
    }

    const fallback = giveaway.malayalamDefaultGreeting || "hey friend, 🤍";
    return `${escapeHtml(fallback)}`;
  }

  function renderGiveawaySection(options = {}) {
    const {
      animateReveal = false,
      startCountdown = false,
      keepVeiled = false
    } = options;
    clearCoverCountdown();
    const config = window.SITE_CONFIG || {};
    const giveaway = config.giveaway || {};
    const section = document.getElementById("giveaway");
    const mount = document.getElementById("giveawayMount");

    if (!section || !mount || !giveaway.enabled) return;

    const visitorName = getSavedVisitorName();
    const headerNameBtn = document.getElementById("headerNameBtn");
    if (headerNameBtn) {
      headerNameBtn.textContent = visitorName
        ? `${visitorName} · പേര് മാറ്റാം`
        : "സിദ്റത്തുൽ മുൻതഹ · Giveaway";
    }
    const utils = getUtils();
    const waConfigured =
      typeof utils.isWhatsappConfigured === "function" && utils.isWhatsappConfigured();

    const enquiryBase =
      giveaway.whatsappEnquiryText ||
      "Hi Fahis, I participated in the Sidrathul Munthaha Book Launch Giveaway.";
    const personalizedEnquiry = visitorName
      ? `${enquiryBase}\n\nName: ${visitorName}`
      : enquiryBase;
    const waUrl =
      typeof utils.buildGeneralWhatsappUrl === "function"
        ? utils.buildGeneralWhatsappUrl(personalizedEnquiry)
        : null;

    const heroWelcomeHtml = buildHeroWelcomeHtml(visitorName);
    const greetingHtml = buildGreetingHtml(giveaway, visitorName);

    const copyHtml = (giveaway.malayalamCopy || [])
      .map((para, idx) => {
        if (para.startsWith("#")) {
          return `<div class="giveaway-hashtags-box" lang="ml">${escapeHtml(para).replace(
            /\n/g,
            "<br />"
          )}</div>`;
        }
        const leadClass = idx === 0 ? " giveaway-copy__para--lead" : "";
        return `<p class="giveaway-copy__para${leadClass}" lang="ml">${escapeHtml(para)}</p>`;
      })
      .join("");

    const benefitsHtml = (giveaway.benefits || [])
      .map(
        (b, index) => `
          <article class="giveaway-benefit-card">
            <div class="giveaway-benefit-card__top">
              <span class="giveaway-benefit-card__badge">${escapeHtml(b.badge)}</span>
              <span class="giveaway-benefit-card__index" aria-hidden="true">0${index + 1}</span>
            </div>
            <h3 class="giveaway-benefit-card__title">${escapeHtml(b.title)}</h3>
            <p class="giveaway-benefit-card__ml" lang="ml">${escapeHtml(b.malayalam)}</p>
          </article>
        `
      )
      .join("");

    const termsHtml = (giveaway.terms || [])
      .map((term) => `<li>${escapeHtml(term)}</li>`)
      .join("");

    const changeNameLabel = visitorName ? "പേര് മാറ്റാം" : "പേര് നൽകാം";

    const shouldVeil = Boolean(startCountdown || keepVeiled);

    const coverQuoteImage =
      giveaway.coverQuoteImage || "assets/images/cover-quote-banner.jpg";
    const coverQuoteAlt =
      giveaway.coverQuote ||
      "എന്റെ പുസ്തകത്തിന്റെ കവർ ആദ്യം നിങ്ങൾ കാണുക, നിങ്ങളിലൂടെ ലോകം കാണട്ടെ";

    mount.innerHTML = `
      <div class="giveaway-grid">
        <div class="giveaway-header ${animateReveal ? "is-entering" : "is-revealed"}" id="giveawayHeader">
          <p class="section-eyebrow" lang="ml">സിദ്റത്തുൽ മുൻതഹ · ${escapeHtml(giveaway.sectionLabel)}</p>
          <div class="giveaway-hero-greeting-row">
            <h1 class="giveaway-hero-welcome" id="giveawayHeading">
              ${heroWelcomeHtml}
            </h1>
            ${
              !visitorName
                ? `<button type="button" class="giveaway-inline-name-btn" id="btnPromptNameInline" lang="ml">
                    നിങ്ങളുടെ പേര് നൽകൂ
                  </button>`
                : ""
            }
          </div>
        </div>

        <div class="giveaway-media">
          <div class="giveaway-quote-banner">
            <img
              src="${escapeHtml(coverQuoteImage)}"
              alt="${escapeHtml(coverQuoteAlt)}"
              class="giveaway-quote-banner__img"
            />
          </div>

          <div class="giveaway-cover-frame">
            <div class="giveaway-cover-stage ${shouldVeil ? "is-locked" : "is-revealed"}" id="giveawayCoverStage">
              <img
                src="${escapeHtml(giveaway.coverImage)}"
                alt="${escapeHtml(giveaway.bookTitle)} book cover"
                class="giveaway-cover-img"
                width="600"
                height="900"
              />
              <div
                class="cover-countdown-overlay"
                id="coverCountdownOverlay"
                aria-live="polite"
                ${shouldVeil ? "" : "hidden"}
              >
                <div class="cover-countdown__ring">
                  <svg viewBox="0 0 100 100" aria-hidden="true">
                    <circle class="cover-countdown__track" cx="50" cy="50" r="44" />
                    <circle class="cover-countdown__progress" id="coverCountdownProgress" cx="50" cy="50" r="44" />
                  </svg>
                  <span class="cover-countdown__num" id="coverCountdownNum">3</span>
                </div>
                <p class="cover-countdown__label" lang="ml">കവർ തുറക്കുന്നു...</p>
                <span class="cover-countdown__sub">Unveiling Cover</span>
              </div>
            </div>
          </div>
        </div>

        <div class="giveaway-content">
          <div class="giveaway-letter-card ${animateReveal ? "is-entering" : "is-revealed"}" id="giveawayLetterCard">
            <p class="giveaway-greeting giveaway-letter-card__greeting" lang="ml">${greetingHtml}</p>
            <div class="giveaway-copy">${copyHtml}</div>
          </div>

          <div class="giveaway-benefits">${benefitsHtml}</div>

          <div class="giveaway-winner-date" aria-label="Winner Selection Date">
            <div class="giveaway-winner-date__left">
              <span class="giveaway-winner-date__icon" aria-hidden="true">
                <svg class="icon-svg" viewBox="0 0 24 24">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              </span>
              <div>
                <span class="giveaway-winner-date__label">Winner Selection</span>
                <span class="giveaway-winner-date__ml" lang="ml">വിജയികളെ തിരഞ്ഞെടുക്കുന്നത്</span>
              </div>
            </div>
            <span class="giveaway-winner-date__value">${escapeHtml(
              giveaway.schedule?.winnerAnnouncementDate || "01/01/2027"
            )}</span>
          </div>

          <div class="giveaway-actions" role="group" aria-label="Giveaway Actions">
            <button type="button" class="btn btn--primary" id="btnShareCover">
              <svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="18" cy="5" r="3" />
                <circle cx="6" cy="12" r="3" />
                <circle cx="18" cy="19" r="3" />
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
              </svg>
              <span lang="ml">കവർ ഷെയർ ചെയ്യാം</span>
            </button>

            <button type="button" class="btn btn--soft-purple" id="btnDownloadCover">
              <svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span lang="ml">കവർ ഡൗൺലോഡ് ചെയ്യാം</span>
            </button>

            <button type="button" class="btn btn--outline" id="btnCopyHashtags">
              <svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              <span lang="ml">ഹാഷ്ടാഗ് കോപ്പി ചെയ്യാം</span>
            </button>

            <button type="button" class="btn btn--ghost-purple" id="btnChangeName">
              <svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
              </svg>
              <span lang="ml">${escapeHtml(changeNameLabel)}</span>
            </button>
          </div>

          <div class="giveaway-secondary-links">
            <a
              href="${escapeHtml(giveaway.instagramUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              class="giveaway-text-link"
            >
              <svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
              <span>Instagram (@fahis_vallikkunnu)</span>
            </a>

            ${
              waConfigured && waUrl
                ? `<a
                    href="${escapeHtml(waUrl)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="giveaway-text-link giveaway-text-link--wa"
                  >
                    <svg class="icon-svg icon-svg--wa-inline" viewBox="0 0 32 32" aria-hidden="true">
                      <path
                        fill="currentColor"
                        stroke="none"
                        d="M16.01 3C8.84 3 3 8.83 3 16c0 2.31.61 4.57 1.76 6.56L3 29l6.6-1.73A12.95 12.95 0 0 0 16.01 29C23.17 29 29 23.17 29 16S23.17 3 16.01 3zm0 23.62a10.6 10.6 0 0 1-5.41-1.48l-.39-.23-3.92 1.03 1.05-3.82-.25-.4A10.58 10.58 0 0 1 5.38 16c0-5.86 4.77-10.63 10.63-10.63 5.86 0 10.63 4.77 10.63 10.63 0 5.86-4.77 10.62-10.63 10.62zm5.83-7.96c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.14 3.09 1.3 3.3c.16.21 2.25 3.44 5.45 4.82.76.33 1.36.52 1.82.67.76.24 1.46.21 2.01.13.61-.09 1.89-.77 2.16-1.52.27-.74.27-1.38.19-1.52-.08-.13-.29-.21-.61-.37z"
                      />
                    </svg>
                    <span>WhatsApp Enquiry</span>
                  </a>`
                : ""
            }
          </div>

          ${
            termsHtml
              ? `<details class="giveaway-terms">
                  <summary>Campaign Notes &amp; Selection Details</summary>
                  <ul>${termsHtml}</ul>
                </details>`
              : ""
          }
        </div>
      </div>
    `;

    if (animateReveal) {
      const revealEls = [
        document.getElementById("giveawayHeader"),
        document.getElementById("giveawayLetterCard")
      ].filter(Boolean);
      if (revealEls.length) {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            revealEls.forEach((el) => {
              el.classList.remove("is-entering");
              el.classList.add("is-revealed");
            });
          });
        });
      }
    }

    // Bind giveaway actions
    document.getElementById("btnShareCover")?.addEventListener("click", () => {
      shareGiveawayCover(giveaway);
    });

    document.getElementById("btnDownloadCover")?.addEventListener("click", () => {
      downloadCoverImage(giveaway.coverImage, giveaway.downloadFilename);
    });

    const copyBtn = document.getElementById("btnCopyHashtags");
    copyBtn?.addEventListener("click", () => {
      copyHashtagsToClipboard(giveaway.hashtags, copyBtn);
    });

    document.getElementById("btnChangeName")?.addEventListener("click", () => {
      openWelcomePopup({ isEditMode: Boolean(getSavedVisitorName()) });
    });

    document.getElementById("btnPromptNameInline")?.addEventListener("click", () => {
      openWelcomePopup({ isEditMode: false });
    });

    if (startCountdown) {
      startCoverCountdown();
    }
  }

  /* --------------------------------------------------------------------------
     WELCOME POPUP LOGIC
     -------------------------------------------------------------------------- */
  function clearValidationState(input, errorEl) {
    if (input) {
      input.classList.remove("is-invalid", "is-shaking");
      input.removeAttribute("aria-invalid");
    }
    if (errorEl) {
      errorEl.textContent = "";
    }
  }

  function showValidationError(input, errorEl, message) {
    if (errorEl) errorEl.textContent = message;
    if (input) {
      input.classList.add("is-invalid");
      input.setAttribute("aria-invalid", "true");
      input.classList.remove("is-shaking");
      void input.offsetWidth;
      input.classList.add("is-shaking");
      input.focus();
    }
  }

  function openWelcomePopup(options = {}) {
    const { isEditMode = false } = options;
    const popup = document.getElementById("welcomePopup");
    const input = document.getElementById("visitorNameInput");
    const errorEl = document.getElementById("welcomeNameError");
    if (!popup || !input) return;

    popupState.isEditMode = isEditMode;
    popupState.lastFocusedElement = document.activeElement;
    popupState.isOpen = true;

    const currentName = getSavedVisitorName();
    input.value = isEditMode && currentName ? currentName : "";
    clearValidationState(input, errorEl);

    popup.classList.remove("is-closing");
    popup.hidden = false;
    popup.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    requestAnimationFrame(() => {
      popup.classList.add("is-visible");
      setTimeout(() => {
        input.focus();
        if (isEditMode && input.value) {
          input.select();
        }
      }, PREFERS_REDUCED_MOTION ? 0 : 120);
    });
  }

  function closeWelcomePopup(options = {}) {
    const { restoreFocus = true, onAfterClose = null } = options;
    const popup = document.getElementById("welcomePopup");
    if (!popup || !popupState.isOpen) return;

    popupState.isOpen = false;
    popup.classList.remove("is-visible");
    popup.classList.add("is-closing");
    // Unlock body scroll immediately so smooth scroll after submission is never blocked
    document.body.classList.remove("modal-open");

    const finishClose = () => {
      popup.hidden = true;
      popup.classList.remove("is-closing");
      popup.setAttribute("aria-hidden", "true");

      if (
        restoreFocus &&
        popupState.lastFocusedElement &&
        typeof popupState.lastFocusedElement.focus === "function"
      ) {
        popupState.lastFocusedElement.focus();
      }
      popupState.lastFocusedElement = null;
      if (typeof onAfterClose === "function") {
        onAfterClose();
      }
    };

    if (PREFERS_REDUCED_MOTION) {
      finishClose();
    } else {
      setTimeout(finishClose, 260);
    }
  }

  function scrollToGiveawaySmoothly() {
    const section = document.getElementById("giveaway");
    const header = document.getElementById("siteHeader");
    if (!section) return;

    const headerOffset = header ? header.offsetHeight : 76;
    const targetTop = Math.max(
      0,
      section.getBoundingClientRect().top + window.scrollY - headerOffset + 4
    );

    window.scrollTo({
      top: targetTop,
      behavior: PREFERS_REDUCED_MOTION ? "auto" : "smooth"
    });
  }

  function initWelcomePopup() {
    const popup = document.getElementById("welcomePopup");
    const form = document.getElementById("welcomeNameForm");
    const input = document.getElementById("visitorNameInput");
    const errorEl = document.getElementById("welcomeNameError");
    const closeBtn = document.getElementById("welcomePopupClose");

    if (!popup || !form || !input) return;

    input.addEventListener("input", () => {
      if (input.classList.contains("is-invalid")) {
        clearValidationState(input, errorEl);
      }
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const result = validateVisitorName(input.value);
      if (!result.valid) {
        showValidationError(input, errorEl, result.error);
        return;
      }

      const wasEditMode = popupState.isEditMode;
      saveVisitorName(result.value);
      renderGiveawaySection({
        animateReveal: true,
        startCountdown: !wasEditMode
      });

      closeWelcomePopup({
        restoreFocus: false,
        onAfterClose: () => {
          if (!wasEditMode) {
            scrollToGiveawaySmoothly();
          } else {
            showToast(`സ്വാഗതം, ${result.value}! 🤍`);
          }
        }
      });
    });

    const handleDismissPopup = () => {
      closeWelcomePopup({
        restoreFocus: true,
        onAfterClose: () => {
          const stage = document.getElementById("giveawayCoverStage");
          if (stage && stage.classList.contains("is-locked")) {
            startCoverCountdown();
          }
        }
      });
    };

    closeBtn?.addEventListener("click", handleDismissPopup);

    popup.querySelectorAll("[data-close-welcome]").forEach((el) => {
      el.addEventListener("click", handleDismissPopup);
    });

    document.addEventListener("keydown", (e) => {
      if (!popupState.isOpen) return;

      if (e.key === "Escape") {
        e.preventDefault();
        handleDismissPopup();
        return;
      }

      if (e.key === "Tab") {
        const focusable = Array.from(
          popup.querySelectorAll(
            'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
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
     MODULE INITIALIZATION
     -------------------------------------------------------------------------- */
  function initGiveaway() {
    const config = window.SITE_CONFIG || {};
    const giveaway = config.giveaway || {};
    const announcementBar = document.getElementById("announcementBar");
    const section = document.getElementById("giveaway");
    const mount = document.getElementById("giveawayMount");

    if (!giveaway.enabled) {
      if (announcementBar) announcementBar.hidden = true;
      if (section) {
        section.hidden = true;
        section.setAttribute("aria-hidden", "true");
      }
      document.querySelectorAll(".js-giveaway-nav-item").forEach((el) => {
        el.hidden = true;
      });
      return;
    }

    if (announcementBar) {
      announcementBar.hidden = false;
      const textEl = document.getElementById("announcementText");
      const linkEl = document.getElementById("announcementLink");
      if (textEl) textEl.textContent = giveaway.announcementLabel;
      if (linkEl) linkEl.textContent = giveaway.announcementCta || "Participate Now";
    }

    if (!section || !mount) return;
    section.hidden = false;
    section.setAttribute("aria-hidden", "false");

    // Support ?reset=1 URL query to re-test the first-visit Welcome Popup cleanly
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get("reset") === "1") {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch (_err) {
      // Ignore storage / URL errors
    }

    const initialSavedName = getSavedVisitorName();
    renderGiveawaySection({
      animateReveal: false,
      startCountdown: Boolean(initialSavedName),
      keepVeiled: !initialSavedName
    });
    initWelcomePopup();

    document.getElementById("headerNameBtn")?.addEventListener("click", () => {
      openWelcomePopup({ isEditMode: Boolean(getSavedVisitorName()) });
    });

    // Auto-show Welcome Popup on first visit (when no saved name exists in localStorage)
    if (!initialSavedName) {
      const delay = PREFERS_REDUCED_MOTION ? 80 : 280;
      setTimeout(() => {
        if (!getSavedVisitorName() && !popupState.isOpen) {
          openWelcomePopup({ isEditMode: false });
        }
      }, delay);
    }
  }

  window.GIVEAWAY_MODULE = {
    init: initGiveaway,
    openWelcomePopup,
    copyHashtagsToClipboard,
    downloadCoverImage,
    getSavedVisitorName
  };
})();

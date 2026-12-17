/**
 * ============================================================================
 * SITE CONFIGURATION — Fahis Vallikkunnu Personal Brand & Book Platform
 * ============================================================================
 * Edit this file to update contact details, WhatsApp ordering number,
 * giveaway campaign settings, verified stats, social links, writings,
 * gallery items, and reader testimonials.
 */

window.SITE_CONFIG = {
  author: {
    name: "Fahis Vallikkunnu",
    malayalamName: "ഫാഹിസ് വള്ളിക്കുന്ന്",
    roleEyebrow: "WRITER · POET · AUTHOR · STORYTELLER",
    tagline: "Words that speak to the heart.",
    malayalamTagline: "എഴുത്തിലൂടെ ഹൃദയങ്ങളിലേക്ക്...",
    location: "Vallikkunnu, Kerala, India",
    email: "fahisvallikunnu@gmail.com",
    heroPortrait: "assets/images/hero-portrait-placeholder.jpg",
    aboutPortrait: "assets/images/about-portrait-placeholder.jpg",
    portraitIsPlaceholder: true
  },

  /**
   * SINGLE EDITABLE WHATSAPP CONFIGURATION
   * Country code defaults to "91" (India).
   * Enter the 10-digit WhatsApp Business number (without + or spaces) to enable
   * live WhatsApp book ordering and giveaway enquiries across the site.
   */
  whatsapp: {
    countryCode: "91",
    phoneNumber: "9526372248",
    unavailableMessage:
      "WhatsApp ordering is paused until Fahis Vallikkunnu's official contact number is configured in js/config.js.",
    enquiryUnavailableMessage:
      "WhatsApp availability enquiry is paused until the official contact number is configured in js/config.js."
  },

  /**
   * BOOK LAUNCH GIVEAWAY CAMPAIGN CONFIGURATION
   * Set `enabled: false` to hide the announcement bar, giveaway section,
   * and featured giveaway CTA across the website.
   */
  giveaway: {
    enabled: true,
    announcementLabel: "സിദ്റത്തുൽ മുൻതഹ — Book Launch Giveaway",
    announcementCta: "Participate Now",
    sectionLabel: "EXCLUSIVE BOOK LAUNCH GIVEAWAY",
    heading: "ഈ നോവലിന്റെ ആദ്യ കോപ്പി നിങ്ങളുടേതാകാം!",
    bookTitle: "സിദ്റത്തുൽ മുൻതഹ (Sidrathul Munthaha)",
    coverImage: "assets/books/sidrathul-munthaha-cover.jpg",
    downloadFilename: "Sidrathul-Munthaha-Fahis-Vallikkunnu.jpg",
    hashtags: ["#സിദ്റത്തുൽമുൻതഹ", "#SidrathulMunthaha"],
    instagramUrl: "https://www.instagram.com/fahis_vallikkunnu/",
    malayalamGreetingTemplate: "hey [Name], 🤍",
    malayalamDefaultGreeting: "hey friend, 🤍",
    coverQuoteImage: "assets/images/cover-quote-banner.jpg",
    coverQuote: "എന്റെ പുസ്തകത്തിന്റെ കവർ ആദ്യം നിങ്ങൾ കാണുക, നിങ്ങളിലൂടെ ലോകം കാണട്ടെ",
    malayalamCopy: [
      "ഈ നോവലിന്റെ ആദ്യ കോപ്പി ലഭിക്കുന്ന ഭാഗ്യശാലി ഒരുപക്ഷേ നിങ്ങളാകാം!",
      "ആഗ്രഹമുണ്ടെങ്കിൽ ഈ കവർ നിങ്ങളുടെ സ്റ്റോറിയായും പോസ്റ്റായും ഷെയർ ചെയ്യൂ. ഷെയർ ചെയ്യുമ്പോൾ ഈ ഹാഷ്ടാഗ് ഉപയോഗിക്കാൻ മറക്കരുത്:",
      "#സിദ്റത്തുൽമുൻതഹ\n#SidrathulMunthaha",
      "ഹാഷ്ടാഗ് ഉപയോഗിച്ച് പങ്കെടുക്കുന്നവരിൽ നിന്ന് തിരഞ്ഞെടുക്കുന്ന 10 ഭാഗ്യശാലികൾക്ക് എന്റെ സൈൻ ചെയ്ത കോപ്പി സമ്മാനമായി ലഭിക്കും.",
      "ഇനി, ആ 10 പേരിൽ നിങ്ങളില്ലെങ്കിലും വിഷമിക്കേണ്ട. പങ്കെടുത്ത നിങ്ങൾക്ക് തീർച്ചയായും പുസ്തകത്തിന് 20% ഡിസ്കൗണ്ട് ഉണ്ടായിരിക്കും.",
      "അതായത്, ഇതിൽ പങ്കെടുക്കുന്ന ആർക്കും നഷ്ടമില്ല. 🤍"
    ],
    benefits: [
      {
        title: "10 Signed Copies",
        malayalam: "10 ഭാഗ്യശാലികൾക്ക് സൈൻ ചെയ്ത കോപ്പി സമ്മാനമായി ലഭിക്കും.",
        badge: "Signed First Copy"
      },
      {
        title: "20% Discount",
        malayalam: "മറ്റ് പങ്കെടുക്കുന്നവർക്ക് പുസ്തകത്തിന് 20% ഡിസ്കൗണ്ട്.",
        badge: "Reader Reward"
      }
    ],
    steps: [
      { number: "Step 01", title: "Download the Book Cover", note: "Save the official cover artwork below." },
      {
        number: "Step 02",
        title: "Share on Instagram Story and Post",
        note: "Publish the cover on your Instagram Story and Feed Post."
      },
      {
        number: "Step 03",
        title: "Add the Official Hashtags",
        note: "Include both #സിദ്റത്തുൽമുൻതഹ and #SidrathulMunthaha in your caption."
      },
      {
        number: "Step 04",
        title: "Become Eligible for the Giveaway and Discount",
        note: "Your entry becomes eligible for the 10 signed copies or 20% reader discount."
      }
    ],
    schedule: {
      startDate: "Live Now",
      deadline: "31/12/2026",
      winnerAnnouncementDate: "01/01/2027"
    },
    terms: [
      "Winner selection will be announced on 01/01/2027.",
      "Keep your Instagram post public or save a screenshot of your Story and Post so the author's team can review entries manually.",
      "This website does not automatically track or verify Instagram accounts; winner selection and 20% discount verification are handled manually by the author's team."
    ],
    whatsappEnquiryText:
      "Hi Fahis,\n\nI participated in the Sidrathul Munthaha (സിദ്റത്തുൽ മുൻതഹ) Book Launch Giveaway and would like to enquire about the giveaway / 20% reader discount. Thank you!"
  },

  /**
   * SOCIAL MEDIA PROFILES
   */
  social: {
    instagram: {
      label: "Instagram",
      url: "https://www.instagram.com/fahis_vallikkunnu/",
      handle: "@fahis_vallikkunnu",
      verified: true
    },
    linkedin: {
      label: "LinkedIn",
      url: "https://in.linkedin.com/in/fahis-vallikkunnu-882237248",
      handle: "Fahis Vallikkunnu",
      verified: true
    },
    youtube: {
      label: "YouTube",
      url: "", // Add verified YouTube channel URL when ready
      handle: "Channel URL pending",
      verified: false
    }
  },

  /**
   * VERIFIED ACHIEVEMENTS, PUBLISHED BOOKS & STATISTICS
   * Never invent numbers. Add entries with `verified: true` when confirmed.
   */
  aboutStats: [
    // { label: "Readers Community", value: "...", verified: true }
  ],

  verifiedAchievements: [
    // { year: "2026", title: "Milestone", detail: "Source", verified: true }
  ],

  /**
   * FEATURED WRITINGS & POETRY
   * Categories: "Love", "Life", "Memories", "Relationships", "Poetry", "Motivation"
   * Only publish original writings provided by the author.
   */
  writings: [
    {
      id: "writing-sample-poetry",
      category: "Poetry",
      language: "Malayalam / Bilingual",
      title: "Sample Poetry Slot · കവിത (Author Text Pending)",
      excerpt:
        "Reserved editorial space for an original Malayalam poem by Fahis Vallikkunnu. Replace in js/config.js with authentic verses supplied by the author.",
      fullText:
        "Editorial Placeholder Notice:\n\nNo fabricated verses are attributed to Fahis Vallikkunnu. Replace `title`, `excerpt`, and `fullText` in js/config.js with the author's original poetry and set `isPlaceholder: false`.",
      dateLabel: "Editorial Slot 01",
      isPlaceholder: true
    },
    {
      id: "writing-sample-love",
      category: "Love",
      language: "Malayalam",
      title: "Sample Prose Slot · പ്രണയം (Author Text Pending)",
      excerpt:
        "Reserved editorial space for original reflections on love, tenderness, and unspoken affection written by Fahis Vallikkunnu.",
      fullText:
        "Editorial Placeholder Notice:\n\nThis expandable card demonstrates the Love category filter and reading view. Paste the author's original Malayalam text in js/config.js and set `isPlaceholder: false`.",
      dateLabel: "Editorial Slot 02",
      isPlaceholder: true
    },
    {
      id: "writing-sample-life",
      category: "Life",
      language: "Malayalam / English",
      title: "Sample Essay Slot · ജീവിതം (Author Text Pending)",
      excerpt:
        "Reserved editorial space for original observations on everyday life, quiet resilience, and human warmth.",
      fullText:
        "Editorial Placeholder Notice:\n\nPrepared for an authentic short essay on life. Malayalam Manjari typography and expandable reading transitions are pre-configured in js/config.js.",
      dateLabel: "Editorial Slot 03",
      isPlaceholder: true
    },
    {
      id: "writing-sample-memories",
      category: "Memories",
      language: "Malayalam",
      title: "Sample Vignette Slot · ഓർമ്മകൾ (Author Text Pending)",
      excerpt:
        "Reserved editorial space for nostalgic storytelling, monsoon evenings, hometown lanes, and lingering memories.",
      fullText:
        "Editorial Placeholder Notice:\n\nPrepared for an original memory vignette supplied by Fahis Vallikkunnu.",
      dateLabel: "Editorial Slot 04",
      isPlaceholder: true
    },
    {
      id: "writing-sample-relationships",
      category: "Relationships",
      language: "Malayalam",
      title: "Sample Note Slot · ബന്ധങ്ങൾ (Author Text Pending)",
      excerpt:
        "Reserved editorial space for heartfelt reflections on companionship, family bonds, and empathy.",
      fullText:
        "Editorial Placeholder Notice:\n\nPrepared for original reflections on human relationships. Edit js/config.js to publish.",
      dateLabel: "Editorial Slot 05",
      isPlaceholder: true
    },
    {
      id: "writing-sample-motivation",
      category: "Motivation",
      language: "Malayalam / English",
      title: "Sample Monologue Slot · പ്രചോദനം (Author Text Pending)",
      excerpt:
        "Reserved editorial space for uplifting spoken-word scripts, gentle encouragement, and soulful perspectives.",
      fullText:
        "Editorial Placeholder Notice:\n\nPrepared for inspirational prose or voice-over scripts authored by Fahis Vallikkunnu.",
      dateLabel: "Editorial Slot 06",
      isPlaceholder: true
    }
  ],

  /**
   * BOOK PROMOTION VIDEOS & TRAILERS
   * Supports:
   * - `videoSrc`: local MP4/WebM path e.g. "assets/videos/sidrathul-promo.mp4"
   * - `youtubeId`: YouTube video ID for lazy-loaded playback
   * - `externalUrl`: Instagram Reel or external video link
   */
  featuredVideos: [
    {
      id: "promo-sidrathul-launch",
      category: "Book Promo",
      bookTitle: "Sidrathul Munthaha",
      platform: "Book Promo · Launch Film",
      title: "Sidrathul Munthaha (സിദ്റത്തുൽ മുൻതഹ) — Official Book Promo",
      duration: "Promo Slot",
      thumbnail: "assets/books/sidrathul-munthaha-cover.jpg",
      videoSrc: "", // Drop MP4 in assets/videos/ and set path e.g. "assets/videos/sidrathul-promo.mp4"
      youtubeId: "",
      externalUrl: "https://www.instagram.com/fahis_vallikkunnu/",
      description:
        "Add your promotional book video (.mp4 in assets/videos/, YouTube ID, or Instagram Reel link) inside js/config.js.",
      isPlaceholder: true
    },
    {
      id: "promo-sidrathul-teaser",
      category: "Book Teaser",
      bookTitle: "Sidrathul Munthaha",
      platform: "Book Teaser · Story Reel",
      title: "Behind Sidrathul Munthaha — Story & Inspiration Teaser",
      duration: "Teaser Slot",
      thumbnail: "assets/gallery/gallery-stage-placeholder.jpg",
      videoSrc: "",
      youtubeId: "",
      externalUrl: "",
      description:
        "Showcase the story mood, author narration, and visual trailer introducing the novel to readers.",
      isPlaceholder: true
    },
    {
      id: "promo-book-reading",
      category: "Reading & Launch",
      bookTitle: "Book Highlights",
      platform: "Author Reading · Book Launch",
      title: "Book Launch Moments & First Copy Giveaway Reel",
      duration: "Launch Slot",
      thumbnail: "assets/gallery/gallery-bookstore-placeholder.jpg",
      videoSrc: "",
      youtubeId: "",
      externalUrl: "https://www.instagram.com/fahis_vallikkunnu/",
      description:
        "Highlight book readings, signing moments, and launch campaign announcements for upcoming and published books.",
      isPlaceholder: true
    }
  ],

  /**
   * PHOTO GALLERY (assets/gallery/ + placeholders)
   */
  gallery: [
    {
      id: "gal-1",
      src: "assets/images/hero-portrait-placeholder.jpg",
      alt: "Warm editorial portrait placeholder of Fahis Vallikkunnu",
      category: "Personal portraits",
      caption: "Editorial Portrait · Replace with owner-supplied portrait.",
      isPlaceholder: true
    },
    {
      id: "gal-2",
      src: "assets/gallery/gallery-desk-placeholder.jpg",
      alt: "Open literary notebook and brass fountain pen on study desk",
      category: "Creative moments",
      caption: "Manuscripts & Evening Notes · Placeholder creative moment.",
      isPlaceholder: true
    },
    {
      id: "gal-3",
      src: "assets/gallery/gallery-stage-placeholder.jpg",
      alt: "Intimate poetry reading stage under warm spotlight",
      category: "Literary events",
      caption: "Literary Evening & Poetry Stage · Placeholder event frame.",
      isPlaceholder: true
    },
    {
      id: "gal-4",
      src: "assets/images/about-portrait-placeholder.jpg",
      alt: "Sunlit writer study portrait placeholder",
      category: "Personal portraits",
      caption: "Morning Study · Placeholder author portrait.",
      isPlaceholder: true
    },
    {
      id: "gal-5",
      src: "assets/gallery/gallery-bookstore-placeholder.jpg",
      alt: "Independent bookstore corner with clothbound books",
      category: "Book launches",
      caption: "Book Launch & Reading Corner · Placeholder frame.",
      isPlaceholder: true
    },
    {
      id: "gal-6",
      src: "assets/books/sidrathul-munthaha-cover.jpg",
      alt: "Sidrathul Munthaha novel cover artwork by Fahis Vallikkunnu",
      category: "Public appearances",
      caption: "Sidrathul Munthaha (സിദ്റത്തുൽ മുൻതഹ) · Official Novel Cover.",
      isPlaceholder: false
    }
  ],

  /**
   * READER TESTIMONIALS
   * Remains hidden until authentic reader reviews are added here.
   */
  testimonials: [
    // Add verified testimonials here to reveal the "Words from Readers" section.
  ]
};

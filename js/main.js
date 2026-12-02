/**
 * Naina Technologies - Editorial Website Template JavaScript
 * Topic: 7 Essential Elements of a Professional Business Website
 */

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initFaqAccordion();
  initNumberedSection();
  initBlueprintInteractive();
  initGalleryNavigation();
  initScrollAnimations();
  initReadMore();
});

/**
 * 1. Sticky Navigation Header
 */
function initStickyHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/**
 * 2. FAQ Accordion
 */
function initFaqAccordion() {
  const accordionItems = document.querySelectorAll('.accordion-item-box');

  accordionItems.forEach(item => {
    const btn = item.querySelector('.accordion-btn');
    const collapse = item.querySelector('.accordion-body-collapse');

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all other accordions
      accordionItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('open');
          const otherCollapse = otherItem.querySelector('.accordion-body-collapse');
          if (otherCollapse) otherCollapse.style.maxHeight = null;
        }
      });

      // Toggle current
      if (isOpen) {
        item.classList.remove('open');
        collapse.style.maxHeight = null;
      } else {
        item.classList.add('open');
        collapse.style.maxHeight = collapse.scrollHeight + 'px';
      }
    });
  });

  // Open first accordion item by default
  if (accordionItems.length > 0) {
    const first = accordionItems[0];
    const collapse = first.querySelector('.accordion-body-collapse');
    first.classList.add('open');
    if (collapse) {
      collapse.style.maxHeight = collapse.scrollHeight + 'px';
    }
  }
}

/**
 * 3. Numbered Content Section Interactions
 */
function initNumberedSection() {
  const rows = document.querySelectorAll('.numbered-row-item');

  rows.forEach(row => {
    row.addEventListener('mouseenter', () => {
      rows.forEach(r => r.style.opacity = '0.5');
      row.style.opacity = '1';
    });

    row.addEventListener('mouseleave', () => {
      rows.forEach(r => r.style.opacity = '1');
    });

    row.addEventListener('click', () => {
      const targetId = row.dataset.targetElement;
      if (targetId) {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    });
  });
}

/**
 * 4. Interactive Blueprint Architecture (The 7 Pillars)
 */
function initBlueprintInteractive() {
  const stage = document.getElementById('blueprintStage');
  const nodes = document.querySelectorAll('.blueprint-node');
  const statusVal = document.getElementById('hubStatusVal');
  const statusIcon = document.getElementById('hubStatusIcon');
  const svgLines = document.querySelectorAll('.bp-svg-line');

  if (!stage || nodes.length === 0) return;

  let activeIndex = 0;
  let autoCycleTimer = null;
  let isUserInteracting = false;

  const nodeData = [
    { num: '1', title: '01 Professional Design', icon: 'fa-bezier-curve' },
    { num: '2', title: '02 Mobile Responsiveness', icon: 'fa-mobile-screen' },
    { num: '3', title: '03 Fast Loading Speed', icon: 'fa-bolt-lightning' },
    { num: '4', title: '04 Easy Navigation', icon: 'fa-compass' },
    { num: '5', title: '05 Quality Content', icon: 'fa-pen-nib' },
    { num: '6', title: '06 SEO Optimization', icon: 'fa-magnifying-glass-chart' },
    { num: '7', title: '07 Strong Security', icon: 'fa-shield-halved' }
  ];

  function setActiveNode(index) {
    if (index < 0 || index >= nodes.length) return;
    activeIndex = index;

    nodes.forEach((node, i) => {
      if (i === index) {
        node.classList.add('active');
      } else {
        node.classList.remove('active');
      }
    });

    // Update SVG active line
    svgLines.forEach((line, i) => {
      if (i === index) {
        line.classList.add('active-line');
      } else {
        line.classList.remove('active-line');
      }
    });

    // Update Central Panel Status
    const cur = nodeData[index];
    if (statusVal && cur) {
      statusVal.textContent = cur.title;
    }
    if (statusIcon && cur) {
      statusIcon.className = `fa-solid ${cur.icon}`;
    }
  }

  // Hover and click listeners on each node
  nodes.forEach((node, idx) => {
    node.addEventListener('mouseenter', () => {
      isUserInteracting = true;
      stopAutoCycle();
      setActiveNode(idx);
    });

    node.addEventListener('click', () => {
      isUserInteracting = true;
      stopAutoCycle();
      setActiveNode(idx);
    });
  });

  stage.addEventListener('mouseleave', () => {
    isUserInteracting = false;
    startAutoCycle();
  });

  // Smooth Auto-Cycle when idle
  function startAutoCycle() {
    stopAutoCycle();
    autoCycleTimer = setInterval(() => {
      if (!isUserInteracting) {
        activeIndex = (activeIndex + 1) % nodes.length;
        setActiveNode(activeIndex);
      }
    }, 3600);
  }

  function stopAutoCycle() {
    if (autoCycleTimer) {
      clearInterval(autoCycleTimer);
      autoCycleTimer = null;
    }
  }

  // Initialize
  setActiveNode(0);
  startAutoCycle();
}

/**
 * 4B. 3D Fan Overlapping Cards Carousel (Move cards one by one)
 */
function initGalleryNavigation() {
  const container = document.getElementById('coverflowContainer');
  const cards = document.querySelectorAll('.coverflow-card');
  const btnPrev = document.getElementById('coverflowPrev');
  const btnNext = document.getElementById('coverflowNext');
  const pipsContainer = document.getElementById('coverflowPips');

  if (!container || cards.length === 0) return;

  const total = cards.length;
  let currentIndex = 2; // Center card initially
  let autoplayTimer = null;

  // Build pagination pips
  if (pipsContainer) {
    pipsContainer.innerHTML = '';
    for (let i = 0; i < total; i++) {
      const pip = document.createElement('div');
      pip.className = `coverflow-pip ${i === currentIndex ? 'active' : ''}`;
      pip.setAttribute('role', 'tab');
      pip.setAttribute('aria-label', `Go to card ${i + 1}`);
      pip.addEventListener('click', () => {
        currentIndex = i;
        updateCoverflow();
        resetAutoplay();
      });
      pipsContainer.appendChild(pip);
    }
  }

  function updateCoverflow() {
    const w = window.innerWidth;
    let s1, s2, s3, sc0, sc1, sc2, sc3, rot1, rot2, rot3, y1, y2, y3;

    if (w > 1200) {
      s1 = 220; s2 = 405; s3 = 560;
      sc0 = 1.10; sc1 = 0.92; sc2 = 0.78; sc3 = 0.65;
      rot1 = 8; rot2 = 16; rot3 = 24;
      y1 = 22; y2 = 48; y3 = 72;
    } else if (w > 900) {
      s1 = 175; s2 = 330; s3 = 450;
      sc0 = 1.05; sc1 = 0.88; sc2 = 0.75; sc3 = 0.62;
      rot1 = 7; rot2 = 14; rot3 = 20;
      y1 = 18; y2 = 38; y3 = 56;
    } else if (w > 640) {
      s1 = 135; s2 = 250; s3 = 340;
      sc0 = 1.0; sc1 = 0.85; sc2 = 0.72; sc3 = 0.60;
      rot1 = 6; rot2 = 12; rot3 = 18;
      y1 = 14; y2 = 28; y3 = 44;
    } else {
      s1 = 85; s2 = 165; s3 = 240;
      sc0 = 0.96; sc1 = 0.82; sc2 = 0.68; sc3 = 0.55;
      rot1 = 5; rot2 = 10; rot3 = 15;
      y1 = 10; y2 = 20; y3 = 30;
    }

    cards.forEach((card, i) => {
      let diff = i - currentIndex;
      if (diff < -Math.floor(total / 2)) diff += total;
      if (diff > Math.floor(total / 2)) diff -= total;

      if (diff === 0) {
        card.style.transform = `translateX(0px) translateY(0px) scale(${sc0}) rotate(0deg)`;
        card.style.zIndex = '30';
        card.style.opacity = '1';
        card.style.filter = 'brightness(1)';
        card.style.pointerEvents = 'auto';
        card.classList.add('active');
      } else if (diff === -1) {
        card.style.transform = `translateX(${-s1}px) translateY(${y1}px) scale(${sc1}) rotate(${-rot1}deg)`;
        card.style.zIndex = '20';
        card.style.opacity = '0.92';
        card.style.filter = 'brightness(0.96)';
        card.style.pointerEvents = 'auto';
        card.classList.remove('active');
      } else if (diff === 1) {
        card.style.transform = `translateX(${s1}px) translateY(${y1}px) scale(${sc1}) rotate(${rot1}deg)`;
        card.style.zIndex = '20';
        card.style.opacity = '0.92';
        card.style.filter = 'brightness(0.96)';
        card.style.pointerEvents = 'auto';
        card.classList.remove('active');
      } else if (diff === -2) {
        card.style.transform = `translateX(${-s2}px) translateY(${y2}px) scale(${sc2}) rotate(${-rot2}deg)`;
        card.style.zIndex = '10';
        card.style.opacity = '0.78';
        card.style.filter = 'brightness(0.9)';
        card.style.pointerEvents = 'auto';
        card.classList.remove('active');
      } else if (diff === 2) {
        card.style.transform = `translateX(${s2}px) translateY(${y2}px) scale(${sc2}) rotate(${rot2}deg)`;
        card.style.zIndex = '10';
        card.style.opacity = '0.78';
        card.style.filter = 'brightness(0.9)';
        card.style.pointerEvents = 'auto';
        card.classList.remove('active');
      } else {
        const sign = diff > 0 ? 1 : -1;
        card.style.transform = `translateX(${sign * s3}px) translateY(${y3}px) scale(${sc3}) rotate(${sign * rot3}deg)`;
        card.style.zIndex = '5';
        card.style.opacity = '0';
        card.style.pointerEvents = 'none';
        card.classList.remove('active');
      }
    });

    // Update pips
    const pips = document.querySelectorAll('.coverflow-pip');
    pips.forEach((pip, idx) => {
      if (idx === currentIndex) {
        pip.classList.add('active');
      } else {
        pip.classList.remove('active');
      }
    });
  }

  // Next and Prev handlers
  function nextCard() {
    currentIndex = (currentIndex + 1) % total;
    updateCoverflow();
  }

  function prevCard() {
    currentIndex = (currentIndex - 1 + total) % total;
    updateCoverflow();
  }

  if (btnNext) {
    btnNext.addEventListener('click', () => {
      nextCard();
      resetAutoplay();
    });
  }

  if (btnPrev) {
    btnPrev.addEventListener('click', () => {
      prevCard();
      resetAutoplay();
    });
  }

  // Clicking any card rotates it to center
  cards.forEach((card, idx) => {
    card.addEventListener('click', () => {
      if (currentIndex !== idx) {
        currentIndex = idx;
        updateCoverflow();
        resetAutoplay();
      }
    });
  });

  // Touch Swipe Support
  let touchStartX = 0;
  let touchEndX = 0;

  container.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  container.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  }, { passive: true });

  function handleSwipe() {
    const threshold = 40;
    if (touchEndX < touchStartX - threshold) {
      nextCard();
      resetAutoplay();
    } else if (touchEndX > touchStartX + threshold) {
      prevCard();
      resetAutoplay();
    }
  }

  // Autoplay (Moves cards one by one every 4.5 seconds)
  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(() => {
      nextCard();
    }, 4500);
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  function resetAutoplay() {
    startAutoplay();
  }

  container.addEventListener('mouseenter', stopAutoplay);
  container.addEventListener('mouseleave', startAutoplay);

  // Keyboard arrow keys navigation
  window.addEventListener('keydown', (e) => {
    const rect = container.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      if (e.key === 'ArrowRight') {
        nextCard();
        resetAutoplay();
      } else if (e.key === 'ArrowLeft') {
        prevCard();
        resetAutoplay();
      }
    }
  });

  // Resize listener
  window.addEventListener('resize', () => {
    updateCoverflow();
  });

  // Initialize
  updateCoverflow();
  startAutoplay();
}

/**
 * 5. Scroll Animations with IntersectionObserver
 */
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll(
    '.arch-card, .element-editorial-card, .highlight-box, .testimonial-card, .blueprint-node, .blueprint-highlight-item, .blueprint-content-col'
  );

  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
    observer.observe(el);
  });
}

/**
 * 6. Popup Modal Dialog (7 Pillars Deep-Dive Modal Popup)
 */
function initReadMore() {
  const modalOverlay = document.getElementById('elementModalOverlay');
  const modalBackdrop = document.getElementById('elementModalBackdrop');
  if (!modalOverlay) return;

  const badgeEl = document.getElementById('modalPillarBadge');
  const titleEl = document.getElementById('modalPillarTitle');
  const taglineEl = document.getElementById('modalPillarTagline');
  const colNarrativeEl = document.getElementById('modalColNarrative');
  const colSidebarEl = document.getElementById('modalColSidebar');
  const indicatorEl = document.getElementById('modalCounterIndicator');
  const prevBtn = document.getElementById('modalPrevBtn');
  const nextBtn = document.getElementById('modalNextBtn');
  const prevLabel = document.getElementById('modalPrevLabel');
  const nextLabel = document.getElementById('modalNextLabel');
  const closeBtn = document.getElementById('modalCloseBtn');
  const cardBtns = document.querySelectorAll('.btn-card-readmore');
  const cards = document.querySelectorAll('.element-editorial-card');

  const elementsData = [
    {
      index: 1,
      num: "01",
      title: "01. Professional Website Design",
      tagline: "Create a Strong First Impression",
      paras: [
        "Website design plays an important role in how customers view your business. When visitors open your website, they immediately notice its layout, colors, images, typography, and overall appearance. A poorly designed website may make a business appear unprofessional, while a clean and attractive design helps build confidence.",
        "A professional website should have a consistent design that represents your brand identity. The colors, fonts, images, buttons, and page layouts should work together to create a visually appealing experience.",
        "For example, a technology company can use a modern layout, clear service sections, professional graphics, and simple navigation to communicate its expertise. Similarly, an e-commerce business can use attractive product images, organized categories, and clear shopping buttons to improve the shopping experience."
      ],
      featuresTitle: "Important design features include:",
      features: [
        "Consistent brand colors, fonts, and visual elements.",
        "Clean layouts with proper spacing.",
        "High-quality and relevant images.",
        "Clear headings and readable text.",
        "Attractive buttons and visible calls to action.",
        "Consistent design across all website pages."
      ],
      whyTitle: "Why is it important?",
      whyText: "A professional design creates a positive first impression, improves brand recognition, and encourages visitors to explore your website. It also makes your business appear more credible and trustworthy."
    },
    {
      index: 2,
      num: "02",
      title: "02. Mobile-Friendly Design",
      tagline: "Provide a Seamless Experience on Every Device",
      paras: [
        "Today, many people use smartphones and tablets to browse websites, search for services, compare products, and contact businesses. If your website works properly only on desktop computers, you may lose visitors who access it through mobile devices.",
        "A mobile-friendly website uses responsive design to automatically adjust its layout according to the visitor's screen size. Text, images, buttons, menus, and other elements should remain easy to view and use on different devices.",
        "For example, when someone visits an e-commerce website using a smartphone, product images should fit the screen, menus should be easy to open, and checkout buttons should be simple to use without zooming in or scrolling horizontally."
      ],
      featuresTitle: "Important mobile-friendly features include:",
      features: [
        "Responsive layouts for desktops, tablets, and smartphones.",
        "Readable text without unnecessary zooming.",
        "Touch-friendly buttons and navigation menus.",
        "Properly sized and optimized images.",
        "Easy-to-use forms and contact options.",
        "Consistent functionality across different screen sizes."
      ],
      whyTitle: "Why is it important?",
      whyText: "A responsive website improves accessibility and makes browsing more convenient. It helps businesses reach customers using different devices, improves user satisfaction, and supports search engine visibility."
    },
    {
      index: 3,
      num: "03",
      title: "03. Fast Loading Speed",
      tagline: "Keep Visitors Engaged & Prevent Drop-Offs",
      paras: [
        "Website loading speed is another important factor that affects user experience. Visitors expect web pages to load quickly. If a website takes too long to open, they may become frustrated and leave before viewing its content or services.",
        "Slow performance can happen because of large image files, unnecessary scripts, poorly optimized code, excessive plugins, or unreliable hosting services.",
        "For example, imagine a customer visiting your website to learn about your services. If the homepage takes several seconds to load, the customer may leave and choose another business with a faster website.",
        "Businesses should focus on improving website performance through proper optimization and regular testing."
      ],
      featuresTitle: "Ways to improve website loading speed include:",
      features: [
        "Compressing and optimizing images.",
        "Using clean and efficient code.",
        "Reducing unnecessary scripts and plugins.",
        "Choosing reliable web hosting.",
        "Enabling browser caching.",
        "Using content delivery networks (CDNs) where appropriate.",
        "Monitoring performance regularly."
      ],
      whyTitle: "Why is it important?",
      whyText: "A fast-loading website provides a smoother browsing experience and helps visitors access information without delays. Good performance can support customer engagement, improve conversion opportunities, and contribute to better search performance."
    },
    {
      index: 4,
      num: "04",
      title: "04. Easy Navigation",
      tagline: "Help Visitors Find Information Quickly",
      paras: [
        "Website navigation helps visitors move between different pages and understand where to find the information they need. If a website has confusing menus, poorly organized pages, or missing links, users may struggle to explore it.",
        "A professional business website should have a simple and organized navigation structure. Important pages such as Home, About Us, Services, Products, Blog, and Contact should be easy to find.",
        "For example, when a customer visits a software development company's website, they should be able to quickly locate information about web development, mobile applications, CRM solutions, and contact details without searching through multiple unrelated pages."
      ],
      featuresTitle: "Important navigation features include:",
      features: [
        "Simple and organized primary menu structure.",
        "Logical page hierarchy and intuitive grouping.",
        "Quick-access search bar and utility links.",
        "Breadcrumbs for effortless multi-level navigation.",
        "Prominent call-to-action buttons in header and footer.",
        "Consistent menu placement across all devices."
      ],
      whyTitle: "Why is it important?",
      whyText: "Intuitive navigation prevents visitor frustration, lowers bounce rates, keeps users engaged longer, and guides prospective clients effortlessly toward inquiries and conversions."
    },
    {
      index: 5,
      num: "05",
      title: "05. Quality Content",
      tagline: "Communicate Value & Connect With Clients",
      paras: [
        "Content is what communicates your business values, expertise, and solutions to visitors. Even the most visually stunning website will fail if the text is confusing, outdated, or lacking clear information.",
        "High-quality content addresses the questions your visitors have, outlines your products and services clearly, and explains what makes your business unique.",
        "For example, a business offering consulting services should include transparent service breakdowns, case studies, client testimonials, and clear next steps to build instant confidence."
      ],
      featuresTitle: "Important content features include:",
      features: [
        "Clear and engaging headlines that highlight benefits.",
        "Well-structured, easy-to-read paragraphs with subheadings.",
        "Accurate, informative, and up-to-date service information.",
        "Authentic client testimonials and proven case studies.",
        "Clear calls to action on every page.",
        "Informative blog posts, guides, and resource articles."
      ],
      whyTitle: "Why is it important?",
      whyText: "Quality content builds authority, answers customer objections before they arise, and gives visitors compelling reasons to choose your business over competitors."
    },
    {
      index: 6,
      num: "06",
      title: "06. SEO Optimization",
      tagline: "Get Found Online by High-Intent Buyers",
      paras: [
        "Having an outstanding website is ineffective if potential customers cannot find it. Search Engine Optimization (SEO) involves structuring and refining your website so search engines can easily understand, index, and rank your content.",
        "When customers search for services you offer, proper SEO helps your business appear at the top of organic search results.",
        "For example, a corporate IT agency optimizing for 'enterprise software development' will capture high-intent prospective buyers actively looking for services without continuous advertising costs."
      ],
      featuresTitle: "Important SEO features include:",
      features: [
        "Keyword-optimized title tags, meta descriptions, and headings.",
        "Semantic HTML5 structure and clean URL architecture.",
        "Fast page loading speeds and mobile optimization.",
        "Complete JSON-LD structured data and schema markup.",
        "Descriptive image alt tags and media compression.",
        "Strategic internal linking and crawl-friendly sitemaps."
      ],
      whyTitle: "Why is it important?",
      whyText: "SEO generates consistent, cost-effective organic traffic, delivers high-intent leads who are ready to buy, and creates long-term digital authority for your brand."
    },
    {
      index: 7,
      num: "07",
      title: "07. Strong Website Security",
      tagline: "Protect Customer Data & Brand Trust",
      paras: [
        "Security is essential for establishing long-term customer trust and protecting your business reputation. Visitors must know their personal details, form submissions, and inquiries are safe from security breaches.",
        "A secure website protects both your visitors and your infrastructure from malware, hacking attempts, and data loss.",
        "For example, an SSL certificate encrypts sensitive communications, providing the trusted padlock icon in the browser address bar that reassures visitors and prevents browser security warnings."
      ],
      featuresTitle: "Important security features include:",
      features: [
        "Active SSL/TLS certificate ensuring full HTTPS encryption.",
        "Web Application Firewall (WAF) to block malicious traffic.",
        "Regular automated cloud backups and quick restore capability.",
        "Strong password policies and multi-factor authentication.",
        "Proactive software and plugin updates to close vulnerabilities.",
        "Spam protection and secure form handling."
      ],
      whyTitle: "Why is it important?",
      whyText: "Strong security protects your brand reputation, prevents costly downtime and recovery expenses, protects client privacy, and satisfies Google's security standards for top search ranking."
    }
  ];

  let currentElementIndex = 1;

  function renderElement(idx) {
    const data = elementsData[idx - 1];
    if (!data) return;
    currentElementIndex = idx;

    // Render Badge & Titles
    if (badgeEl) badgeEl.textContent = data.num;
    if (titleEl) titleEl.textContent = data.title;
    if (taglineEl) taglineEl.textContent = data.tagline;

    // Render Narrative Column
    if (colNarrativeEl) {
      colNarrativeEl.innerHTML = data.paras.map(p => `<p>${p}</p>`).join('');
    }

    // Render Sidebar Column
    if (colSidebarEl) {
      const featuresListHtml = data.features.map(f => `<li>${f}</li>`).join('');
      colSidebarEl.innerHTML = `
        <div class="modal-features-box">
          <div class="modal-features-title">
            <i class="fa-solid fa-list-check"></i>
            <span>${data.featuresTitle}</span>
          </div>
          <ul class="modal-features-list">
            ${featuresListHtml}
          </ul>
        </div>
        <div class="modal-why-card">
          <div class="modal-why-label">
            <i class="fa-solid fa-circle-check"></i>
            <span>${data.whyTitle}</span>
          </div>
          <p class="modal-why-text">${data.whyText}</p>
        </div>
      `;
    }

    // Render Indicator & Navigation Labels
    if (indicatorEl) indicatorEl.textContent = `Pillar 0${idx} of 07`;
    const prevIdx = idx === 1 ? 7 : idx - 1;
    const nextIdx = idx === 7 ? 1 : idx + 1;
    if (prevLabel) prevLabel.textContent = `0${prevIdx} Previous`;
    if (nextLabel) nextLabel.textContent = `0${nextIdx} Next`;

    // Highlight card in background
    cards.forEach((card, i) => {
      if (i + 1 === idx) {
        card.classList.add('active-card');
      } else {
        card.classList.remove('active-card');
      }
    });

    // Reset scroll position of modal content
    const modalBody = modalOverlay.querySelector('.modal-content-body');
    if (modalBody) modalBody.scrollTop = 0;

    // Open modal popup
    modalOverlay.classList.add('active');
    modalOverlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function closeModal() {
    modalOverlay.classList.remove('active');
    modalOverlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    cards.forEach(card => card.classList.remove('active-card'));
  }

  // Card button listeners
  cardBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const idx = parseInt(btn.dataset.elementIndex, 10);
      renderElement(idx);
    });
  });

  // Modal controls
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

  // Close when clicking directly on overlay backdrop
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const prev = currentElementIndex === 1 ? 7 : currentElementIndex - 1;
      renderElement(prev);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const next = currentElementIndex === 7 ? 1 : currentElementIndex + 1;
      renderElement(next);
    });
  }

  // Close on Escape key & arrow navigation
  document.addEventListener('keydown', (e) => {
    if (!modalOverlay.classList.contains('active')) return;
    if (e.key === 'Escape') {
      closeModal();
    } else if (e.key === 'ArrowLeft') {
      const prev = currentElementIndex === 1 ? 7 : currentElementIndex - 1;
      renderElement(prev);
    } else if (e.key === 'ArrowRight') {
      const next = currentElementIndex === 7 ? 1 : currentElementIndex + 1;
      renderElement(next);
    }
  });
}

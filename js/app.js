/**
 * Catálogo Vertical Estilo PDF — Venta Navideña Panchito Rojas
 * Capítulos con distintos colores, animaciones llamativas y resumen completo al final.
 */
(() => {
  "use strict";

  const coverPreviewStrip = document.getElementById("coverPreviewStrip");
  const catalogChapters = document.getElementById("catalogChapters");
  const fullCatalogGrid = document.getElementById("fullCatalogGrid");
  const scrollProgress = document.getElementById("scrollProgress");

  const zoomOverlay = document.getElementById("photoZoomOverlay");
  const zoomImg = document.getElementById("zoomImg");
  const zoomName = document.getElementById("zoomName");
  const zoomPrice = document.getElementById("zoomPrice");

  const CHAPTER_META = [
    {
      id: "arboles",
      number: "01",
      kicker: "Colección Bosque Navideño",
      title: "Árboles Navideños",
      desc: "Arbolitos artesanales elaborados a mano en limpiapipas, perlas y cintas festivas.",
      themeClass: "chapter--emerald",
      nextWaveClass: "wave-to-crimson"
    },
    {
      id: "adornos",
      number: "02",
      kicker: "Colección Luz y Nochebuena",
      title: "Adornos Navideños",
      desc: "Detalles luminosos, muñecos invernales y piezas decorativas para cada rincón del hogar.",
      themeClass: "chapter--crimson",
      nextWaveClass: "wave-to-sapphire"
    },
    {
      id: "llaveros",
      number: "03",
      kicker: "Colección Dulce y Suave",
      title: "Llaveros & Miniaturas",
      desc: "Miniaturas de felpa suave y divertidos llaveros para llevar o regalar esta Navidad.",
      themeClass: "chapter--sapphire",
      nextWaveClass: "wave-to-plum"
    },
    {
      id: "regalos",
      number: "04",
      kicker: "Colección Detalles Únicos",
      title: "Regalos Especiales",
      desc: "Creaciones especiales y detalles coleccionables para sorprender en fechas festivas.",
      themeClass: "chapter--plum",
      nextWaveClass: "wave-to-finale"
    }
  ];

  function formatSoles(amount) {
    return `${STORE_CONFIG.currencySymbol} ${Number(amount).toFixed(2)}`;
  }

  function getNumericCode(code) {
    const match = String(code).match(/\d+/);
    return match ? parseInt(match[0], 10) : 999;
  }

  // =========================================================================
  // Portada: Mosaico previo de 4 piezas destacadas
  // =========================================================================
  function renderCoverPreview() {
    if (!coverPreviewStrip) return;
    const picks = ["Pro15", "Pro9", "Pro12", "Pro8"]
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter(Boolean);

    coverPreviewStrip.innerHTML = picks
      .map(
        (p) => `
        <div class="cover-mini-card">
          <img src="${p.image}" alt="${p.name}" width="800" height="800">
        </div>
      `
      )
      .join("");
  }

  // =========================================================================
  // Capítulos Verticales con Colores Distintos (Estilo Catálogo PDF)
  // =========================================================================
  function renderChapters() {
    if (!catalogChapters) return;

    const html = CHAPTER_META.map((chap) => {
      const items = PRODUCTS.filter((p) => p.category === chap.id).sort(
        (a, b) => getNumericCode(a.code) - getNumericCode(b.code)
      );

      const cardsHtml = items
        .map((product, idx) => {
          const reverseClass = idx % 2 === 1 ? "showcase-card--reverse" : "";
          return `
            <article class="showcase-card ${reverseClass}" data-product-id="${product.id}">
              <div class="showcase-media">
                <img
                  src="${product.image}"
                  alt="${product.name}"
                  width="800"
                  height="800"
                  loading="${idx === 0 && chap.number === "01" ? "eager" : "lazy"}"
                  decoding="async"
                >
                ${product.badge ? `<span class="showcase-badge">${product.badge}</span>` : ""}
              </div>
              <div class="showcase-body">
                <span class="showcase-tag">${chap.title}</span>
                <h3 class="showcase-title">${product.name}</h3>
                <p class="showcase-desc">${product.description}</p>
                <div class="showcase-price-row">
                  <span class="showcase-price-label">Precio</span>
                  <strong class="showcase-price">${formatSoles(product.price)}</strong>
                </div>
              </div>
            </article>
          `;
        })
        .join("");

      return `
        <section class="chapter-section ${chap.themeClass}" id="cap-${chap.id}">
          <div class="chapter-glow" aria-hidden="true"></div>
          <div class="container">
            <header class="chapter-header reveal-item">
              <span class="chapter-num" aria-hidden="true">${chap.number}</span>
              <span class="chapter-kicker">${chap.kicker}</span>
              <h2 class="chapter-title">${chap.title}</h2>
              <div class="chapter-line" aria-hidden="true"></div>
              <p class="chapter-desc">${chap.desc}</p>
            </header>

            <div class="chapter-stack">
              ${cardsHtml}
            </div>
          </div>

          <div class="wave-divider ${chap.nextWaveClass}" aria-hidden="true">
            <svg viewBox="0 0 1440 90" preserveAspectRatio="none">
              <path d="M0,48 C280,-8 580,96 920,38 C1160,-2 1320,32 1440,56 L1440,90 L0,90 Z"></path>
            </svg>
          </div>
        </section>
      `;
    }).join("");

    catalogChapters.innerHTML = html;
  }

  // =========================================================================
  // Página Final: Catálogo Completo (Pro1 al Pro15 juntos)
  // =========================================================================
  function renderFullCatalog() {
    if (!fullCatalogGrid) return;

    const ordered = [...PRODUCTS].sort(
      (a, b) => getNumericCode(a.code) - getNumericCode(b.code)
    );

    fullCatalogGrid.innerHTML = ordered
      .map(
        (product, idx) => `
        <article class="mini-index-card" data-product-id="${product.id}" style="transition-delay: ${(idx % 5) * 45}ms">
          <div class="mini-index-media">
            <img
              src="${product.image}"
              alt="${product.name}"
              width="800"
              height="800"
              loading="lazy"
              decoding="async"
            >
          </div>
          <div class="mini-index-body">
            <span class="mini-index-cat">${product.categoryLabel}</span>
            <h3 class="mini-index-title">${product.name}</h3>
            <strong class="mini-index-price">${formatSoles(product.price)}</strong>
          </div>
        </article>
      `
      )
      .join("");
  }

  // =========================================================================
  // Animaciones Scroll Reveal + Barra de Progreso + Chispas al Tocar
  // =========================================================================
  function initScrollReveal() {
    const targets = document.querySelectorAll(".reveal-item, .showcase-card, .mini-index-card");

    const revealInView = () => {
      const limit = window.innerHeight + 120;
      targets.forEach((el) => {
        if (el.classList.contains("is-visible")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= limit) {
          el.classList.add("is-visible");
        }
      });
    };

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 120) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.01, rootMargin: "90px 0px 140px 0px" }
      );
      targets.forEach((el) => obs.observe(el));
    }

    window.requestAnimationFrame(() => window.requestAnimationFrame(revealInView));
    window.addEventListener("scroll", revealInView, { passive: true });
  }

  function initScrollProgress() {
    if (!scrollProgress) return;
    const update = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0;
      scrollProgress.style.width = `${pct.toFixed(1)}%`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  function spawnTapSparks(x, y) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const count = 6;
    for (let i = 0; i < count; i++) {
      const spark = document.createElement("span");
      spark.className = "tap-spark";
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const dist = 18 + Math.random() * 24;
      spark.style.left = `${x}px`;
      spark.style.top = `${y}px`;
      spark.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
      spark.style.setProperty("--ty", `${Math.sin(angle) * dist}px`);
      document.body.appendChild(spark);
      window.setTimeout(() => spark.remove(), 680);
    }
  }

  // =========================================================================
  // Visor Zoom Limpio al Tocar una Foto (sin botones)
  // =========================================================================
  function openZoom(product) {
    if (!zoomOverlay || !product) return;
    zoomImg.src = product.image;
    zoomImg.alt = product.name;
    zoomImg.onerror = () => {
      if (product.fallbackImage && zoomImg.src !== product.fallbackImage) {
        zoomImg.src = product.fallbackImage;
      }
    };
    zoomName.textContent = product.name;
    zoomPrice.textContent = formatSoles(product.price);

    zoomOverlay.hidden = false;
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => zoomOverlay.classList.add("is-open"));
  }

  function closeZoom() {
    if (!zoomOverlay || zoomOverlay.hidden) return;
    zoomOverlay.classList.remove("is-open");
    document.body.style.overflow = "";
    window.setTimeout(() => {
      zoomOverlay.hidden = true;
    }, 240);
  }

  function bindInteractions() {
    document.addEventListener("click", (e) => {
      if (e.clientX || e.clientY) {
        spawnTapSparks(e.clientX, e.clientY);
      }

      const card = e.target.closest("[data-product-id]");
      if (card && zoomOverlay.hidden) {
        const product = PRODUCTS.find((p) => p.id === card.dataset.productId);
        if (product) openZoom(product);
      }
    });

    if (zoomOverlay) {
      zoomOverlay.addEventListener("click", closeZoom);
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeZoom();
    });
  }

  function init() {
    renderCoverPreview();
    renderChapters();
    renderFullCatalog();
    initScrollReveal();
    initScrollProgress();
    bindInteractions();
  }

  init();
})();

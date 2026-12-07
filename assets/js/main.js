/* =========================================================
   MR Motors — main.js
   ========================================================= */

(() => {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const money = (n) => "$" + n.toLocaleString("ru-RU").replace(/\u00A0/g, " ");

  /* ---------------------------------------------------------
     1. Ma'lumotlar
     --------------------------------------------------------- */
  const CARS = [
    {
      id: "malibu-black",
      brand: "Chevrolet",
      model: "Malibu 2",
      year: 2021,
      price: 18500,
      type: "sedan",
      badge: "Yangi keldi",
      img: "assets/img/malibu-black.jpg",
      alt: "Qora Chevrolet Malibu 2 deteyling studiyasida",
      mileage: "62 000 km",
      engine: "1.5 Turbo",
      fuel: "Benzin",
      transmission: "Avtomat",
      color: "Qora",
      drive: "Old g'ildirak",
      desc: "To'liq deteylingdan o'tgan, birinchi egasidan. Zavod bo'yoq qoplamasi, xizmat tarixi to'liq.",
    },
    {
      id: "tahoe",
      brand: "Chevrolet",
      model: "Tahoe",
      year: 2023,
      price: 65000,
      type: "suv",
      badge: "Premium",
      img: "assets/img/tahoe.jpg",
      alt: "Qora Chevrolet Tahoe showroomda",
      mileage: "34 000 km",
      engine: "5.3 V8",
      fuel: "Benzin",
      transmission: "Avtomat",
      color: "Qora",
      drive: "4x4",
      desc: "Yetti o'rinli, to'liq komplektatsiya. Panel va salon holati yangi darajasida, kafolat mavjud.",
    },
    {
      id: "malibu-white",
      brand: "Chevrolet",
      model: "Malibu",
      year: 2020,
      price: 17200,
      type: "sedan",
      badge: "Sotuvda",
      img: "assets/img/malibu-white.jpg",
      alt: "Oq Chevrolet Malibu",
      mileage: "78 000 km",
      engine: "1.5 Turbo",
      fuel: "Benzin",
      transmission: "Avtomat",
      color: "Oq",
      drive: "Old g'ildirak",
      desc: "Toza salon, o'z vaqtida xizmat ko'rsatilgan. Kredit va bo'lib to'lash varianti mavjud.",
    },
    {
      id: "equinox",
      brand: "Chevrolet",
      model: "Equinox",
      year: 2022,
      price: 24900,
      type: "suv",
      badge: "Tekshirilgan",
      img: "assets/img/equinox.jpg",
      alt: "Qora Chevrolet Equinox",
      mileage: "41 000 km",
      engine: "1.5 Turbo",
      fuel: "Benzin",
      transmission: "Avtomat",
      color: "Qora",
      drive: "4x4",
      desc: "Kompakt krossover, to'liq paket. Yurish silliq, diagnostikadan xatosiz o'tgan.",
    },
    {
      id: "escalade",
      brand: "Cadillac",
      model: "Escalade Larte Design",
      year: 2022,
      price: 135000,
      type: "suv",
      premium: true,
      badge: "Eksklyuziv",
      img: "assets/img/escalade-studio.jpg",
      alt: "Cadillac Escalade Larte Design",
      gallery: ["assets/img/escalade-studio.jpg", "assets/img/escalade-street.jpg"],
      mileage: "37 000 km",
      engine: "6.2 V8",
      fuel: "Benzin",
      transmission: "Avtomat",
      color: "Qora",
      drive: "4x4",
      desc: "To'liq Larte Design kuzovi, 24\" disklar, premium audio. Kolleksiya darajasidagi holat.",
    },
    {
      id: "genesis",
      brand: "Hyundai",
      model: "Genesis",
      year: 2015,
      price: 21000,
      type: "sedan",
      badge: "Sotuvda",
      img: "assets/img/hyundai-genesis.jpg",
      alt: "Qora Hyundai Genesis",
      pos: "center 68%",
      mileage: "145 000 km",
      engine: "3.0 V6",
      fuel: "Benzin",
      transmission: "Avtomat",
      color: "Qora",
      drive: "Orqa g'ildirak",
      desc: "Biznes-klass qulayligi. Xizmat tarixi to'liq, yurishi va dvigateli benuqson.",
    },
  ];

  const state = { filter: "all", sort: "default" };

  /* ---------------------------------------------------------
     2. Katalog
     --------------------------------------------------------- */
  const carsEl = $("#cars");
  const carsEmpty = $("#carsEmpty");

  const arrowIcon = `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;

  function visibleCars() {
    let list = CARS.filter((car) => {
      if (state.filter === "all") return true;
      if (state.filter === "premium") return car.premium === true;
      return car.type === state.filter;
    });

    if (state.sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (state.sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (state.sort === "year-desc") list = [...list].sort((a, b) => b.year - a.year);

    return list;
  }

  function carCard(car) {
    return `
      <article class="car" data-id="${car.id}" tabindex="0" role="button"
               aria-label="${car.brand} ${car.model}, ${car.year}, ${money(car.price)} — batafsil ma'lumot">
        <div class="car__media">
          <img src="${car.img}" alt="${car.alt}" loading="lazy" style="object-position:${car.pos || "center 50%"}" />
          <span class="badge">${car.badge}</span>
        </div>
        <div class="car__body">
          <span class="car__brand">${car.brand}</span>
          <h3 class="car__title">${car.model}</h3>
          <div class="car__meta">
            <span>${car.year}</span>
            <span>${car.mileage}</span>
            <span>${car.fuel}</span>
            <span>${car.transmission}</span>
          </div>
          <div class="car__footer">
            <div class="price">
              <span class="price__label">Narx</span>
              <strong class="price__value">${money(car.price)}</strong>
            </div>
            <span class="car__open" aria-hidden="true">${arrowIcon}</span>
          </div>
        </div>
      </article>`;
  }

  function renderCars() {
    if (!carsEl) return;
    const list = visibleCars();

    carsEl.innerHTML = list
      .map((car, i) => carCard(car).replace("<article ", `<article style="animation-delay:${i * 55}ms" `))
      .join("");

    if (carsEmpty) carsEmpty.hidden = list.length > 0;
  }

  const filtersEl = $("#filters");
  if (filtersEl) {
    filtersEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      $$(".chip", filtersEl).forEach((c) => c.classList.remove("is-active"));
      btn.classList.add("is-active");
      state.filter = btn.dataset.filter;
      renderCars();
    });
  }

  const sortEl = $("#sort");
  if (sortEl) {
    sortEl.addEventListener("change", () => {
      state.sort = sortEl.value;
      renderCars();
    });
  }

  renderCars();

  /* ---------------------------------------------------------
     3. Modal
     --------------------------------------------------------- */
  const modal = $("#modal");
  const modalImg = $("#modalImg");
  const modalBadge = $("#modalBadge");
  const modalBrand = $("#modalBrand");
  const modalTitle = $("#modalTitle");
  const modalDesc = $("#modalDesc");
  const modalSpecs = $("#modalSpecs");
  const modalPrice = $("#modalPrice");
  const modalThumbs = $("#modalThumbs");
  let lastFocused = null;

  function openModal(id) {
    const car = CARS.find((c) => c.id === id);
    if (!car || !modal) return;

    lastFocused = document.activeElement;
    const gallery = car.gallery && car.gallery.length ? car.gallery : [car.img];

    modalImg.src = gallery[0];
    modalImg.alt = car.alt;
    modalImg.style.objectPosition = car.pos || "center 50%";
    modalBadge.textContent = car.badge;
    modalBrand.textContent = car.brand;
    modalTitle.textContent = car.model;
    modalDesc.textContent = car.desc;

    const specs = [
      ["Yil", car.year],
      ["Yurgan masofa", car.mileage],
      ["Dvigatel", car.engine],
      ["Yoqilg'i", car.fuel],
      ["Uzatma", car.transmission],
      ["Rang", car.color],
      ["Yetakchi", car.drive],
      ["Holat", "Sotuvda"],
    ];

    modalSpecs.innerHTML = specs
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
      .join("");

    modalPrice.textContent = money(car.price);

    if (gallery.length > 1) {
      modalThumbs.innerHTML = gallery
        .map(
          (src, i) => `
          <button class="modal__thumb${i === 0 ? " is-active" : ""}" data-src="${src}" aria-label="Rasm ${i + 1}">
            <img src="${src}" alt="" />
          </button>`
        )
        .join("");
    } else {
      modalThumbs.innerHTML = "";
    }

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    setTimeout(() => $(".modal__close", modal).focus(), 60);
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target.closest("[data-close]")) closeModal();

      const thumb = e.target.closest(".modal__thumb");
      if (thumb) {
        modalImg.src = thumb.dataset.src;
        $$(".modal__thumb", modal).forEach((t) => t.classList.remove("is-active"));
        thumb.classList.add("is-active");
      }
    });

    // Focus trap
    modal.addEventListener("keydown", (e) => {
      if (e.key !== "Tab") return;
      const focusable = $$(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
        modal
      ).filter((el) => el.offsetParent !== null);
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
    });
  }

  document.addEventListener("click", (e) => {
    const card = e.target.closest(".car");
    if (card) openModal(card.dataset.id);

    const trigger = e.target.closest("[data-car]");
    if (trigger && !trigger.closest(".car")) openModal(trigger.dataset.car);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const card = e.target.closest(".car");
    if (card && e.target === card) {
      e.preventDefault();
      openModal(card.dataset.id);
    }
  });

  /* ---------------------------------------------------------
     4. Header, progress, back to top
     --------------------------------------------------------- */
  const header = $("#header");
  const progress = $("#progress");
  const toTop = $("#toTop");

  function onScroll() {
    const y = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;

    if (header) header.classList.toggle("is-scrolled", y > 12);
    if (progress) progress.style.transform = `scaleX(${docH > 0 ? Math.min(y / docH, 1) : 0})`;
    if (toTop) toTop.classList.toggle("is-visible", y > 640);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------------------------------------------------------
     5. Mobile menu
     --------------------------------------------------------- */
  const burger = $("#burger");
  const nav = $("#nav");

  function openMenu() {
    nav.classList.add("is-open");
    burger.classList.add("is-active");
    burger.setAttribute("aria-expanded", "true");
    burger.setAttribute("aria-label", "Menyuni yopish");
    document.body.classList.add("menu-open");
  }

  function closeMenu() {
    nav.classList.remove("is-open");
    burger.classList.remove("is-active");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Menyuni ochish");
    document.body.classList.remove("menu-open");
  }

  if (burger && nav) {
    burger.addEventListener("click", () => {
      nav.classList.contains("is-open") ? closeMenu() : openMenu();
    });

    $$(".nav a").forEach((a) =>
      a.addEventListener("click", () => {
        if (nav.classList.contains("is-open")) closeMenu();
      })
    );

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900 && nav.classList.contains("is-open")) closeMenu();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (nav.classList.contains("is-open")) closeMenu();
      if (modal && modal.classList.contains("is-open")) closeModal();
    });
  }

  /* ---------------------------------------------------------
     6. Scroll reveal
     --------------------------------------------------------- */
  const revealEls = $$(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------------------------------------------------------
     7. Counters
     --------------------------------------------------------- */
  const counters = $$("[data-count]");

  function animateCounter(el) {
    const target = Number(el.dataset.count) || 0;
    const duration = 1500;
    const start = performance.now();

    function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  if (counters.length && "IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((c) => counterObserver.observe(c));
  } else {
    counters.forEach((c) => (c.textContent = c.dataset.count));
  }

  /* ---------------------------------------------------------
     8. Active nav link
     --------------------------------------------------------- */
  const navLinks = $$(".nav__link");
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute("href");
      return id && id.startsWith("#") ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((l) =>
            l.classList.toggle("is-active", l.getAttribute("href") === `#${entry.target.id}`)
          );
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => sectionObserver.observe(s));
  }

  /* ---------------------------------------------------------
     9. Form + toast
     --------------------------------------------------------- */
  const toast = $("#toast");
  let toastTimer;

  function showToast(message) {
    if (!toast) return;
    $(".toast__text", toast).textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 4200);
  }

  const form = $("#leadForm");

  if (form) {
    const nameInput = $("#name", form);
    const phoneInput = $("#phone", form);

    const setError = (input, message) => {
      const field = input.closest(".field");
      const err = $(".field__error", field);
      field.classList.toggle("is-invalid", Boolean(message));
      if (err) err.textContent = message || "";
    };

    const validateName = () => {
      const value = nameInput.value.trim();
      if (value.length < 2) {
        setError(nameInput, "Ismingizni kiriting (kamida 2 ta harf).");
        return false;
      }
      setError(nameInput, "");
      return true;
    };

    const validatePhone = () => {
      const digits = phoneInput.value.replace(/\D/g, "");
      if (digits.length < 9) {
        setError(phoneInput, "To'g'ri telefon raqam kiriting.");
        return false;
      }
      setError(phoneInput, "");
      return true;
    };

    nameInput.addEventListener("input", () => {
      if (nameInput.closest(".field").classList.contains("is-invalid")) validateName();
    });

    phoneInput.addEventListener("input", () => {
      if (phoneInput.closest(".field").classList.contains("is-invalid")) validatePhone();
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const okName = validateName();
      const okPhone = validatePhone();

      if (!okName || !okPhone) {
        (!okName ? nameInput : phoneInput).focus();
        return;
      }

      const name = nameInput.value.trim();
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalBtn = submitBtn ? submitBtn.innerHTML : "";
      const payload = new URLSearchParams(new FormData(form)).toString();

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Yuborilmoqda...";
      }

      fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: payload,
      })
        .then((response) => {
          if (!response.ok) throw new Error("HTTP " + response.status);
          showToast(`Rahmat, ${name}! So'rovingiz yuborildi — tez orada qo'ng'iroq qilamiz.`);
          form.reset();
          $$(".field", form).forEach((f) => f.classList.remove("is-invalid"));
        })
        .catch(() => {
          showToast("Yuborilmadi. Iltimos, qo'ng'iroq qiling: +998 94 027 76 47");
        })
        .finally(() => {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtn;
          }
        });
    });
  }

  /* ---------------------------------------------------------
     10. Yil
     --------------------------------------------------------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();

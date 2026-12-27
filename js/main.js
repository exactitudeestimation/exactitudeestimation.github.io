document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      if (!item) return;
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach((el) => el.classList.remove("open"));
      if (!isOpen) item.classList.add("open");
    });
  });

  const projectType = document.getElementById("calcProjectType");
  const areaSlider = document.getElementById("calcArea");
  const areaDisplay = document.getElementById("calcAreaDisplay");
  const tradeChecks = document.querySelectorAll(".calc-trade");
  const priceDisplay = document.getElementById("calcPrice");
  const turnDisplay = document.getElementById("calcTurnaround");
  const sendWaCalcBtn = document.getElementById("calcSendWa");

  const updateEstimateCalc = () => {
    if (!projectType || !areaSlider || !priceDisplay) return;

    const baseRate = parseFloat(projectType.value) || 110;
    const sqft = parseInt(areaSlider.value, 10) || 2500;
    if (areaDisplay) areaDisplay.textContent = sqft.toLocaleString() + " sq. ft.";

    let selectedTrades = 0;
    tradeChecks.forEach((cb) => {
      if (cb.checked) selectedTrades++;
    });
    if (selectedTrades === 0) selectedTrades = 1;

    const areaFactor = Math.max(1, sqft / 2000);
    const total = Math.round((baseRate + (selectedTrades - 1) * 45) * areaFactor);
    const minPrice = Math.max(100, Math.round(total * 0.9));
    const maxPrice = Math.round(total * 1.15);

    priceDisplay.textContent = `$${minPrice.toLocaleString()} – $${maxPrice.toLocaleString()}`;

    if (turnDisplay) {
      turnDisplay.textContent = sqft > 12000 || selectedTrades > 4 ? "48 – 72 Hours" : "24 – 48 Hours";
    }

    if (sendWaCalcBtn) {
      const typeLabel = projectType.options[projectType.selectedIndex].text;
      const msg = `Hello Exactitude Estimation, I used your online estimator:\n- Project Type: ${typeLabel}\n- Area: ${sqft.toLocaleString()} sq. ft.\n- Trades Selected: ${selectedTrades}\n- Estimated Fee Range: $${minPrice} - $${maxPrice}\nPlease share an exact quote.`;
      sendWaCalcBtn.href = `https://wa.me/17019777638?text=${encodeURIComponent(msg)}`;
    }
  };

  if (projectType && areaSlider) {
    projectType.addEventListener("change", updateEstimateCalc);
    areaSlider.addEventListener("input", updateEstimateCalc);
    areaSlider.addEventListener("change", updateEstimateCalc);
    tradeChecks.forEach((cb) => {
      cb.addEventListener("change", updateEstimateCalc);
    });
    updateEstimateCalc();
  }

  const revealTargets = document.querySelectorAll(
    ".section-head, .about-image-wrap, .about-content, .service-card, .process-step, .metric-box, .faq-item, .calc-card, .calc-result-card, .detail-main, .detail-sidebar, .policy-section, .contact-item, .quote-form-card, .cta-strip-inner, .tools-strip-inner"
  );

  revealTargets.forEach((el) => {
    el.classList.add("reveal-el");
  });

  const gridContainers = document.querySelectorAll(
    ".services-grid, .process-grid, .metrics-grid, .faq-wrap, .policy-wrap, .contact-list"
  );

  gridContainers.forEach((grid) => {
    const items = grid.querySelectorAll(".reveal-el");
    items.forEach((item, idx) => {
      item.style.transitionDelay = `${Math.min(idx * 70, 350)}ms`;
    });
  });

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -20px 0px" }
    );

    revealTargets.forEach((el) => revealObserver.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }

  const animateCounter = (el) => {
    const rawText = el.textContent.trim();
    const match = rawText.match(/^([^\d]*)([\d,]+)(.*)$/);
    if (!match) return;

    const prefix = match[1];
    const target = parseInt(match[2].replace(/,/g, ""), 10);
    const suffix = match[3];
    const duration = 1400;
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      el.textContent = `${prefix}${current.toLocaleString()}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = rawText;
      }
    };

    requestAnimationFrame(tick);
  };

  const metricNumbers = document.querySelectorAll(".metric-box strong");
  if (metricNumbers.length && "IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    metricNumbers.forEach((num) => counterObserver.observe(num));
  }

  const quoteForm = document.getElementById("quoteForm");
  if (quoteForm) {
    quoteForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const d = new FormData(quoteForm);
      const body = `${d.get("details")}\n\nName: ${d.get("name")}\nEmail: ${d.get("email")}\nPhone: ${d.get("phone")}\nCompany: ${d.get("company")}`;
      location.href = `mailto:info@exactitudeestimation.com?subject=${encodeURIComponent("Project Estimate Inquiry")}&body=${encodeURIComponent(body)}`;
      document.getElementById("quoteStatus").textContent =
        "Your email app should open. Attach your plans and press send. If nothing opens, email info@exactitudeestimation.com.";
    });
  }

  // header shadow and reading progress
  const onScroll = () => {
    const header = document.querySelector(".site-header");
    const max = document.documentElement.scrollHeight - innerHeight;
    if (header) {
      header.classList.toggle("scrolled", scrollY > 10);
      header.style.setProperty("--p", max > 0 ? scrollY / max : 0);
    }
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // takeoff table highlights the matching part of the plan
  const takeoff = document.getElementById("takeoff");
  if (takeoff) {
    const parts = takeoff.querySelectorAll("svg [data-k]");
    takeoff.querySelectorAll("tr[data-k]").forEach((row) => {
      const show = (on) => {
        takeoff.classList.toggle("focus", on);
        parts.forEach((p) => p.classList.toggle("hit", on && p.dataset.k.includes(row.dataset.k)));
      };
      row.tabIndex = 0;
      ["pointerenter", "focus"].forEach((t) => row.addEventListener(t, () => show(true)));
      ["pointerleave", "blur"].forEach((t) => row.addEventListener(t, () => show(false)));
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const whatsappNumber = "17019777638";
  const gmailComposeUrl = "https://mail.google.com/mail/?view=cm&fs=1&to=info@exactitudeestimation.com&su=Project%20Estimate%20Inquiry";

  const pageTitles = {
    "index.html": "Exactitude Estimation",
    "about.html": "About Us",
    "services.html": "Services",
    "faqs.html": "FAQs",
    "contact.html": "Contact Us",
    "refund-policy.html": "Refund Policy",
    "cancellation-policy.html": "Cancellation Policy",
    "service-cost-estimation.html": "Cost Estimation",
    "service-architectural-service.html": "Architectural Service",
    "service-3d-building-drawing.html": "3D Building Drawing",
    "service-estimates-for-contractors.html": "Estimates for Contractor",
    "service-interior-design-estimates.html": "Interior Design Estimates",
    "service-pe-stamping.html": "PE Stamping",
    "service-residential-estimating.html": "Residential Estimating",
    "service-commercial-estimating.html": "Commercial Estimating",
    "service-bid-consulting.html": "Bid Consulting"
  };

  if (pageTitles[currentPage]) {
    document.title = pageTitles[currentPage];
  }

  if (window.location.pathname.endsWith(".html")) {
    const cleanPath = window.location.pathname.replace(/\/index\.html$/, "/").replace(/\.html$/, "");
    window.history.replaceState(null, "", cleanPath);
  }

  let favicon = document.querySelector("link[rel~='icon']");
  if (!favicon) {
    favicon = document.createElement("link");
    favicon.rel = "icon";
    document.head.appendChild(favicon);
  }
  favicon.href = "assets/exactitude-mark.jpeg";

  const headerHTML = `
    <header class="site-header">
      <div class="container navbar">
        <a href="index.html" class="logo-block" aria-label="Exactitude Estimation Home">
          <img src="assets/exactitude-mark.jpeg" alt="Exactitude Estimation LLC.">
          <span class="company-name">
            <strong>EXACTITUDE</strong>
            <small>ESTIMATION LLC.</small>
          </span>
        </a>

        <button class="nav-toggle" id="navToggle" type="button" aria-label="Toggle Menu">
          <span></span><span></span><span></span>
        </button>

        <ul class="nav-links" id="navLinks">
          <li class="${currentPage === 'index.html' ? 'active' : ''}">
            <a href="index.html">HOME</a>
          </li>

          <li class="nav-dropdown ${currentPage.startsWith('service') ? 'active' : ''}">
            <div class="dropdown-row">
              <a href="services.html">SERVICES</a>
              <button type="button" class="dropdown-arrow-btn" aria-label="Toggle Services Menu">
                <i class="fa-solid fa-chevron-down"></i>
              </button>
            </div>
            <ul class="nav-dropdown-menu">
              <li><a href="service-cost-estimation.html">Cost Estimation</a></li>
              <li><a href="service-architectural-service.html">Architectural Service</a></li>
              <li><a href="service-3d-building-drawing.html">3D Building Drawing</a></li>
              <li><a href="service-estimates-for-contractors.html">Estimates for Contractor</a></li>
              <li><a href="service-interior-design-estimates.html">Interior Design Estimates</a></li>
              <li><a href="service-pe-stamping.html">PE Stamping</a></li>
              <li><a href="service-residential-estimating.html">Residential Estimating</a></li>
              <li><a href="service-commercial-estimating.html">Commercial Estimating</a></li>
              <li><a href="service-bid-consulting.html">Bid Consulting</a></li>
            </ul>
          </li>

          <li class="${currentPage === 'about.html' ? 'active' : ''}">
            <a href="about.html">ABOUT US</a>
          </li>

          <li class="${currentPage === 'faqs.html' ? 'active' : ''}">
            <a href="faqs.html">FAQS</a>
          </li>

          <li class="${currentPage === 'contact.html' ? 'active' : ''}">
            <a href="contact.html">CONTACT</a>
          </li>

          <li class="nav-dropdown ${currentPage.includes('policy') ? 'active' : ''}">
            <div class="dropdown-row">
              <a href="#" class="policies-link">POLICIES</a>
              <button type="button" class="dropdown-arrow-btn" aria-label="Toggle Policies Menu">
                <i class="fa-solid fa-chevron-down"></i>
              </button>
            </div>
            <ul class="nav-dropdown-menu">
              <li><a href="refund-policy.html">Refund Policy</a></li>
              <li><a href="cancellation-policy.html">Cancellation Policy</a></li>
            </ul>
          </li>

          <li>
            <a href="contact.html" class="nav-cta">REQUEST A QUOTE</a>
          </li>
        </ul>
      </div>
    </header>
  `;

  const footerHTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="index.html" class="logo-block">
              <img src="assets/exactitude-mark.jpeg" alt="Exactitude Estimation LLC.">
              <span class="company-name">
                <strong style="color:#FFFFFF;">EXACTITUDE</strong>
                <small style="color:#94A3B8;">ESTIMATION LLC.</small>
              </span>
            </a>
            <p>Exactitude Estimation LLC delivers accurate, reliable construction estimates and material takeoffs that help contractors and builders bid smarter and build with confidence.</p>
            <div class="footer-socials">
              <a href="https://www.facebook.com/profile.php?id=61594002704752" target="_blank" rel="noopener" aria-label="Facebook">
                <i class="fa-brands fa-facebook-f"></i>
              </a>
              <a href="https://www.instagram.com/exactitudeestimation" target="_blank" rel="noopener" aria-label="Instagram">
                <i class="fa-brands fa-instagram"></i>
              </a>
            </div>
          </div>

          <div class="footer-col">
            <h4>Our Services</h4>
            <ul>
              <li><a href="service-cost-estimation.html">Cost Estimation</a></li>
              <li><a href="service-architectural-service.html">Architectural Service</a></li>
              <li><a href="service-3d-building-drawing.html">3D Building Drawing</a></li>
              <li><a href="service-estimates-for-contractors.html">Estimates for Contractor</a></li>
              <li><a href="service-interior-design-estimates.html">Interior Design Estimates</a></li>
              <li><a href="service-pe-stamping.html">PE Stamping</a></li>
              <li><a href="service-residential-estimating.html">Residential Estimating</a></li>
              <li><a href="service-commercial-estimating.html">Commercial Estimating</a></li>
              <li><a href="service-bid-consulting.html">Bid Consulting</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>Pages</h4>
            <ul>
              <li><a href="index.html">Home</a></li>
              <li><a href="about.html">About Us</a></li>
              <li><a href="services.html">Services</a></li>
              <li><a href="faqs.html">FAQs</a></li>
              <li><a href="contact.html">Contact Us</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>Policies</h4>
            <ul>
              <li><a href="refund-policy.html">Refund Policy</a></li>
              <li><a href="cancellation-policy.html">Cancellation Policy</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>Contact Us</h4>
            <div class="footer-office">
              <div class="office-head">
                <img src="assets/flag-us.svg" alt="USA">
                <span>United States</span>
              </div>
              <div class="office-line">
                <i class="fa-solid fa-location-dot"></i>
                <span>30 N Gould ST STE R, Sheridan, WY 82801, USA</span>
              </div>
              <div class="office-line">
                <i class="fa-solid fa-phone"></i>
                <a href="tel:+17019777638">+1 (701) 977-7638</a>
              </div>
            </div>

            <div class="footer-office">
              <div class="office-head">
                <img src="assets/flag-ca.svg" alt="Canada">
                <span>Canada</span>
              </div>
              <div class="office-line">
                <i class="fa-solid fa-phone"></i>
                <a href="tel:+16474274133">+1 (647) 427-4133</a>
              </div>
            </div>

            <div class="footer-mail">
              <i class="fa-solid fa-envelope"></i>
              <a href="${gmailComposeUrl}" target="_blank" rel="noopener">info@exactitudeestimation.com</a>
            </div>

            <form class="newsletter-box" onsubmit="event.preventDefault(); alert('Subscribed to Exactitude Estimation updates.');">
              <input type="email" placeholder="Business email address" required>
              <button type="submit">SUBMIT</button>
            </form>
          </div>
        </div>

        <div class="footer-bottom">
          <p>© 2026 Exactitude Estimation LLC. All Rights Reserved.</p>
          <p>
            <a href="refund-policy.html">Refund Policy</a> &nbsp;|&nbsp;
            <a href="cancellation-policy.html">Cancellation Policy</a>
          </p>
        </div>
      </div>
    </footer>

    <div class="wa-widget-wrap" id="waWidgetWrap">
      <div class="wa-chat-box" id="waChatBox">
        <div class="wa-chat-header">
          <div class="wa-agent-info">
            <img src="assets/exactitude-mark.jpeg" alt="Exactitude Estimation Support">
            <div>
              <strong>Exactitude Estimating Desk</strong>
              <span><i class="wa-online-dot"></i> Typically replies within minutes</span>
            </div>
          </div>
          <button type="button" class="wa-close-btn" id="waCloseBtn" aria-label="Close chat">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div class="wa-chat-body">
          <div class="wa-msg-bubble">
            Hello! Welcome to <strong>Exactitude Estimation LLC</strong>. How can our estimating team assist with your project plans today?
            <small>Online</small>
          </div>

          <div class="wa-preset-list">
            <button type="button" class="wa-preset-btn" data-msg="Hello Exactitude Estimation, I want to request a quote for my project plans.">
              Request a Free Quote
            </button>
            <button type="button" class="wa-preset-btn" data-msg="Hello Exactitude Estimation, I have a question about your estimating services.">
              I have a question
            </button>
            <button type="button" class="wa-preset-btn" data-msg="Hello Exactitude Estimation, please tell me more about turnaround time and pricing.">
              Tell me more about pricing
            </button>
          </div>
        </div>

        <form class="wa-chat-footer" id="waChatForm">
          <input type="text" id="waMessageInput" placeholder="Type your message..." required>
          <button type="submit" class="wa-send-btn" aria-label="Send on WhatsApp">
            <i class="fa-solid fa-paper-plane"></i>
          </button>
        </form>
      </div>

      <button type="button" class="wa-trigger-btn" id="waTriggerBtn" aria-label="Chat on WhatsApp">
        <span class="wa-badge">1</span>
        <i class="fa-brands fa-whatsapp"></i>
      </button>
    </div>
  `;

  const headerEl = document.getElementById("header-placeholder");
  const footerEl = document.getElementById("footer-placeholder");
  if (headerEl) headerEl.innerHTML = headerHTML;
  if (footerEl) footerEl.innerHTML = footerHTML;

  if (currentPage === "index.html") {
    const popupHTML = `
      <div class="offer-popup-overlay" id="offerPopup">
        <div class="offer-popup-card">
          <button type="button" class="offer-popup-close" id="offerPopupClose" aria-label="Close popup">
            <i class="fa-solid fa-xmark"></i>
          </button>
          <div class="offer-eyebrow">YOUR FIRST PROJECT</div>
          <h2>A clearer start.<br>35% off.</h2>
          <p>Get 35% off your first project. Email your drawings now and let's discuss the scope.</p>
          <a href="${gmailComposeUrl}" target="_blank" rel="noopener" class="offer-email-link">info@exactitudeestimation.com</a>
          <br>
          <a href="${gmailComposeUrl}" target="_blank" rel="noopener" class="offer-cta-btn">
            Email your drawings <span>↗</span>
          </a>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML("beforeend", popupHTML);

    const offerPopup = document.getElementById("offerPopup");
    const offerClose = document.getElementById("offerPopupClose");

    setTimeout(() => {
      if (offerPopup) offerPopup.classList.add("open");
    }, 350);

    if (offerClose && offerPopup) {
      offerClose.addEventListener("click", () => offerPopup.classList.remove("open"));
    }

    if (offerPopup) {
      offerPopup.addEventListener("click", (e) => {
        if (e.target === offerPopup) offerPopup.classList.remove("open");
      });
    }
  }

  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
      if (!navLinks.classList.contains("open")) {
        document.querySelectorAll(".nav-dropdown.open").forEach((d) => d.classList.remove("open"));
      }
    });
  }

  document.querySelectorAll(".dropdown-arrow-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const parent = btn.closest(".nav-dropdown");
      const isOpen = parent.classList.contains("open");
      document.querySelectorAll(".nav-dropdown.open").forEach((d) => d.classList.remove("open"));
      if (!isOpen) parent.classList.add("open");
    });
  });

  const policiesLink = document.querySelector(".policies-link");
  if (policiesLink) {
    policiesLink.addEventListener("click", (e) => {
      e.preventDefault();
      const parent = policiesLink.closest(".nav-dropdown");
      const isOpen = parent.classList.contains("open");
      document.querySelectorAll(".nav-dropdown.open").forEach((d) => d.classList.remove("open"));
      if (!isOpen) parent.classList.add("open");
    });
  }

  const waWrap = document.getElementById("waWidgetWrap");
  const waBox = document.getElementById("waChatBox");
  const waTrigger = document.getElementById("waTriggerBtn");
  const waClose = document.getElementById("waCloseBtn");
  const waForm = document.getElementById("waChatForm");
  const waInput = document.getElementById("waMessageInput");

  const openWhatsApp = (text) => {
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener");
  };

  if (waTrigger && waBox && waWrap) {
    waTrigger.addEventListener("click", () => {
      waBox.classList.toggle("open");
      waWrap.classList.toggle("is-open");
    });
  }

  if (waClose && waBox && waWrap) {
    waClose.addEventListener("click", () => {
      waBox.classList.remove("open");
      waWrap.classList.remove("is-open");
    });
  }

  document.querySelectorAll(".wa-preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      openWhatsApp(btn.getAttribute("data-msg"));
    });
  });

  if (waForm && waInput) {
    waForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const msg = waInput.value.trim();
      if (msg) {
        openWhatsApp(msg);
        waInput.value = "";
      }
    });
  }
});

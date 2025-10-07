// Pricing page specific JavaScript

document.addEventListener("DOMContentLoaded", function () {
  initPricingPage();
});

function initPricingPage() {
  initPricingPlans();
  initFAQs();
  observeAnimations();
}

function initPricingPlans() {
  // Ensure pricing cards are rendered into the DOM, then attach listeners
  renderPricingPlans();

  const pricingCards = document.querySelectorAll(".pricing-card");

  pricingCards.forEach((card) => {
    card.addEventListener("click", function () {
      // Remove selected class from all cards
      pricingCards.forEach((c) => c.classList.remove("selected"));

      // Add selected class to clicked card
      this.classList.add("selected");

      // Get plan name for tracking
      const planName = this.querySelector(".plan-name").textContent;
      console.log(`Selected plan: ${planName}`);

      // Optional: You can add analytics tracking here
      // gtag('event', 'select_content', {
      //     content_type: 'pricing_plan',
      //     item_id: planName
      // });
    });

    // Handle plan button clicks
    const planBtn = card.querySelector(".plan-btn");
    if (planBtn) {
      planBtn.addEventListener("click", function (e) {
        e.stopPropagation(); // Prevent card click

        const planName = card.querySelector(".plan-name").textContent;
        const planPrice = card.querySelector(".plan-price").textContent;

        // You can redirect to contact form or payment page
        // For now, we'll show an alert
        alert(
          `You selected ${planName} at ${planPrice}. Redirecting to contact form...`
        );

        // Optional: Redirect to contact page with plan info
        // window.location.href = `contact.html?plan=${encodeURIComponent(planName)}&price=${encodeURIComponent(planPrice)}`;
      });
    }
  });
}

// Render pricing cards into #pricingGrid. This keeps the HTML DRY and
// replicates the card layout shown in the screenshot (basic/startup/enterprise).
function renderPricingPlans() {
  const pricingData = [
    {
      id: "basic",
      name: "Basic Plan",
      price: "15000",
      period: "per project",
      features: [
        "Basic Website Design",
        "Responsive Layout",
        "Contact Form",
        "Basic SEO Setup",
        "3 Revisions",
        "30 Days Support",
      ],
      headerClass: "basic",
      btnClass: "blue",
      popular: false,
    },
    {
      id: "startup",
      name: "Startup Package",
      price: "50000",
      period: "complete setup",
      features: [
        "Complete Startup Plan",
        "Business Registration",
        "Logo & Branding",
        "Professional Website",
        "Marketing Strategy",
        "Legal Documentation",
        "Funding Assistance",
        "90 Days Support",
      ],
      headerClass: "startup",
      btnClass: "red",
      popular: true,
    },
    {
      id: "enterprise",
      name: "Enterprise Solution",
      price: "200000",
      period: "comprehensive package",
      features: [
        "Complete IT Infrastructure",
        "Custom Software Development",
        "ERP Implementation",
        "Security Solutions",
        "Team Training",
        "Ongoing Maintenance",
        "24/7 Support",
        "Dedicated Account Manager",
      ],
      headerClass: "enterprise",
      btnClass: "green",
      popular: false,
    },
  ];

  const container = document.getElementById("pricingGrid");
  if (!container) return;

  container.innerHTML = pricingData
    .map((plan) => {
      const featuresHtml = plan.features
        .map(
          (f) =>
            `<li class="feature-item"><span class="feature-icon">✓</span><span>${f}</span></li>`
        )
        .join("");

      return `
        <div class="pricing-card ${
          plan.popular ? "popular" : ""
        }" data-plan-id="${plan.id}">
          ${plan.popular ? '<div class="popular-badge">Most Popular</div>' : ""}
          <div class="pricing-header ${plan.headerClass}">
            <div class="plan-name">${plan.name}</div>
            <div class="plan-price">₹${Number(plan.price).toLocaleString(
              "en-IN"
            )}</div>
            <div class="plan-period">${plan.period}</div>
          </div>
          <div class="pricing-body">
            <ul class="features-list">
              ${featuresHtml}
            </ul>
            <button class="plan-btn ${plan.btnClass}">Choose Plan</button>
          </div>
        </div>
      `;
    })
    .join("");
}

function initFAQs() {
  const faqQuestions = document.querySelectorAll(".faq-question");

  faqQuestions.forEach((question) => {
    question.addEventListener("click", function () {
      const answer = this.nextElementSibling;
      const isActive = this.classList.contains("active");

      // Close all other FAQs
      faqQuestions.forEach((q) => {
        q.classList.remove("active");
        q.nextElementSibling.classList.remove("active");
      });

      // Toggle current FAQ if it wasn't active
      if (!isActive) {
        this.classList.add("active");
        answer.classList.add("active");
      }
    });
  });
}

function observeAnimations() {
  const animatedElements = document.querySelectorAll(
    [
      ".pricing-card",
      ".service-category-card",
      ".faq-item",
      ".section-header",
    ].join(",")
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }
  );

  animatedElements.forEach((element) => {
    element.style.opacity = "0";
    element.style.transform = "translateY(30px)";
    element.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(element);
  });
}

// Service category pricing hover effects
document.addEventListener("DOMContentLoaded", function () {
  const serviceCategoryCards = document.querySelectorAll(
    ".service-category-card"
  );

  serviceCategoryCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-5px) scale(1.02)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)";
    });
  });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Add pricing plan comparison functionality
function togglePlanComparison() {
  const comparisonTable = document.getElementById("comparison-table");
  if (comparisonTable) {
    comparisonTable.style.display =
      comparisonTable.style.display === "none" ? "block" : "none";
  }
}

// Handle CTA button clicks
document.addEventListener("DOMContentLoaded", function () {
  const ctaButtons = document.querySelectorAll(".cta-buttons .btn");

  ctaButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.preventDefault();

      if (this.textContent.trim() === "Get Started") {
        // Scroll to pricing plans
        const pricingSection = document.querySelector(".pricing-plans-section");
        if (pricingSection) {
          pricingSection.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      } else if (this.textContent.trim() === "Contact Us") {
        // Redirect to contact page
        window.location.href = "contact.html";
      }
    });
  });
});

// Add loading state for buttons
function addLoadingState(button) {
  const originalText = button.textContent;
  button.textContent = "Loading...";
  button.disabled = true;

  setTimeout(() => {
    button.textContent = originalText;
    button.disabled = false;
  }, 2000);
}

// Enhanced pricing card interactions
document.addEventListener("DOMContentLoaded", function () {
  const pricingCards = document.querySelectorAll(".pricing-card");

  pricingCards.forEach((card) => {
    // Add entrance animation delay
    const index = Array.from(pricingCards).indexOf(card);
    card.style.animationDelay = `${index * 0.1}s`;

    // Add hover sound effect (optional)
    card.addEventListener("mouseenter", function () {
      // You can add subtle sound effects here
      // playHoverSound();
    });
  });
});

// Utility function for price formatting
function formatPrice(price) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

// Dynamic pricing calculator (if needed)
function calculateCustomPrice(requirements) {
  let basePrice = 10000;

  if (requirements.includes("ecommerce")) basePrice += 15000;
  if (requirements.includes("cms")) basePrice += 8000;
  if (requirements.includes("api")) basePrice += 12000;
  if (requirements.includes("mobile")) basePrice += 20000;

  return basePrice;
}

// Employa Technologies - Main JavaScript
document.addEventListener("DOMContentLoaded", function () {
  // Advanced Section Animations
  function initSectionAnimations() {
    const sections = document.querySelectorAll(".animate-on-scroll");

    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate");
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    sections.forEach((section) => {
      observer.observe(section);
    });
  }

  // Initialize animations when DOM is loaded
  initMobileMenu();
  initDropdownMenu();
  initScrollAnimations();
  initHeroSlider();
  initSmoothScrolling();
  initFormHandling();
  initActiveNavigation();
  initScrollToTop();
  initHeaderSpacing();
  initSectionAnimations();

  console.log("Employa Technologies website loaded successfully!");
});

// Mobile Menu Functionality
function initMobileMenu() {
  const mobileMenuToggle = document.getElementById("mobileMenuToggle");
  const nav = document.getElementById("nav");

  if (mobileMenuToggle && nav) {
    mobileMenuToggle.addEventListener("click", function () {
      nav.classList.toggle("nav-open");

      // Animate hamburger
      const spans = mobileMenuToggle.querySelectorAll("span");
      spans.forEach((span, index) => {
        if (nav.classList.contains("nav-open")) {
          if (index === 0)
            span.style.transform = "rotate(45deg) translate(5px, 5px)";
          if (index === 1) span.style.opacity = "0";
          if (index === 2)
            span.style.transform = "rotate(-45deg) translate(7px, -6px)";
        } else {
          span.style.transform = "";
          span.style.opacity = "";
        }
      });
    });
  }

  // Close mobile menu when clicking nav links
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (nav) nav.classList.remove("nav-open");
      if (mobileMenuToggle) {
        const spans = mobileMenuToggle.querySelectorAll("span");
        spans.forEach((span) => {
          span.style.transform = "";
          span.style.opacity = "";
        });
      }
    });
  });
}

// Dropdown Menu Functionality
function initDropdownMenu() {
  const servicesDropdown = document.getElementById("servicesDropdown");
  const servicesMenu = document.getElementById("servicesMenu");

  console.log("Initializing dropdown:", { servicesDropdown, servicesMenu });

  if (servicesDropdown && servicesMenu) {
    // Direct click handler - simpler and more reliable
    servicesDropdown.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      console.log("Services button clicked");

      // Toggle the dropdown visibility
      servicesMenu.classList.toggle("show");

      // Toggle aria-expanded for accessibility and styling
      const isExpanded = servicesMenu.classList.contains("show");
      servicesDropdown.setAttribute(
        "aria-expanded",
        isExpanded ? "true" : "false"
      );

      // Rotate dropdown arrow
      const dropdownArrow = servicesDropdown.querySelector(".dropdown-arrow");
      if (dropdownArrow) {
        dropdownArrow.style.transform = isExpanded ? "rotate(180deg)" : "";
      }

      console.log("Dropdown toggled:", isExpanded);
    });

    // Touch handler for mobile - use touchend instead of touchstart
    servicesDropdown.addEventListener("touchend", function (e) {
      e.preventDefault();
      e.stopPropagation();
      console.log("Services button touched");

      // Toggle the dropdown visibility
      servicesMenu.classList.toggle("show");

      // Toggle aria-expanded for accessibility and styling
      const isExpanded = servicesMenu.classList.contains("show");
      servicesDropdown.setAttribute(
        "aria-expanded",
        isExpanded ? "true" : "false"
      );

      // Rotate dropdown arrow
      const dropdownArrow = servicesDropdown.querySelector(".dropdown-arrow");
      if (dropdownArrow) {
        dropdownArrow.style.transform = isExpanded ? "rotate(180deg)" : "";
      }
    });

    // Close dropdown when clicking outside
    document.addEventListener("click", function (event) {
      if (
        !servicesDropdown.contains(event.target) &&
        !servicesMenu.contains(event.target) &&
        servicesMenu.classList.contains("show")
      ) {
        servicesMenu.classList.remove("show");
        console.log("Dropdown closed by outside click");
      }
    });
  } else {
    console.log("Dropdown elements not found:", {
      servicesDropdown,
      servicesMenu,
    });
  }
}

// Scroll Animations
function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }
  );

  const elementsToAnimate = document.querySelectorAll(".js-animate");
  elementsToAnimate.forEach((element) => {
    observer.observe(element);
  });
}

// Hero Slider Functionality
function initHeroSlider() {
  const heroSlides = [
    {
      title: "Build Your Vision into a Business",
      subtitle: "Into Reality",
      description: "We turn your ideas into successful businesses.",
      cta: "Start Your Journey",
      gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    },
    {
      title: "Secure Funding",
      subtitle: "For Your Dreams",
      description:
        "We connect you with investors to fund your business's growth.",
      cta: "Get Funding",
      gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    },
    {
      title: "Enterprise Evolution",
      subtitle: "Made Simple",
      description:
        "Transform your business with advanced technology and expert guidance.",
      cta: "Transform Now",
      gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    },
  ];

  let currentSlide = 0;
  const indicators = document.querySelectorAll(".indicator");
  const heroTitleLine1 = document.getElementById("heroTitleLine1");
  const heroTitleLine2 = document.getElementById("heroTitleLine2");
  const heroDescription = document.getElementById("heroDescription");
  const heroCtaText = document.getElementById("heroCtaText");
  const mainCircle = document.getElementById("mainCircle");

  function updateSlide(slideIndex) {
    const slide = heroSlides[slideIndex];

    if (heroTitleLine1) heroTitleLine1.textContent = slide.title;
    if (heroTitleLine2) heroTitleLine2.textContent = slide.subtitle;
    if (heroDescription) heroDescription.textContent = slide.description;
    if (heroCtaText) heroCtaText.textContent = slide.cta;
    if (mainCircle) mainCircle.style.background = slide.gradient;

    // Update indicators
    indicators.forEach((indicator, index) => {
      indicator.classList.toggle("active", index === slideIndex);
    });

    currentSlide = slideIndex;
  }

  // Auto slide every 5 seconds
  setInterval(() => {
    currentSlide = (currentSlide + 1) % heroSlides.length;
    updateSlide(currentSlide);
  }, 5000);

  // Manual slide control
  indicators.forEach((indicator, index) => {
    indicator.addEventListener("click", () => {
      updateSlide(index);
    });
  });
}

// Smooth Scrolling
function initSmoothScrolling() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href === "#") return;

      e.preventDefault();
      const target = document.querySelector(href);

      if (target) {
        const headerHeight = document.querySelector(".header").offsetHeight;
        const targetPosition =
          target.getBoundingClientRect().top +
          window.pageYOffset -
          headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });
}

// Form Handling
function initFormHandling() {
  const forms = document.querySelectorAll("form");

  forms.forEach((form) => {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      // Get form data
      const formData = new FormData(this);
      const data = Object.fromEntries(formData);

      // Show loading state
      const submitBtn = this.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = "Sending...";
      submitBtn.disabled = true;
      submitBtn.classList.add("loading");

      // Simulate form submission
      setTimeout(() => {
        // Reset form
        this.reset();

        // Show success message
        showNotification(
          "Thank you for your message! We will get back to you soon.",
          "success"
        );

        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        submitBtn.classList.remove("loading");
      }, 2000);
    });
  });
}

// Active Navigation
function initActiveNavigation() {
  const navLinks = document.querySelectorAll(".nav-link");
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPage || (currentPage === "" && href === "index.html")) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

// Scroll to Top
function initScrollToTop() {
  window.addEventListener("scroll", function () {
    const header = document.querySelector(".header");
    if (window.scrollY > 100) {
      header.style.boxShadow = "0 5px 30px rgba(0,0,0,0.15)";
    } else {
      header.style.boxShadow = "0 5px 30px rgba(0,0,0,0.1)";
    }
  });
}

// Notification System
function showNotification(message, type = "info") {
  // Create notification element
  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;

  // Add styles
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${
          type === "success"
            ? "#27ae60"
            : type === "error"
            ? "#e74c3c"
            : "#3498db"
        };
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 400px;
        word-wrap: break-word;
    `;

  notification.querySelector(".notification-content").style.cssText = `
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 15px;
    `;

  notification.querySelector(".notification-close").style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 20px;
        cursor: pointer;
        padding: 0;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
    `;

  // Add to DOM
  document.body.appendChild(notification);

  // Animate in
  setTimeout(() => {
    notification.style.transform = "translateX(0)";
  }, 100);

  // Close functionality
  const closeBtn = notification.querySelector(".notification-close");
  closeBtn.addEventListener("click", () => {
    notification.style.transform = "translateX(400px)";
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  });

  // Auto close after 5 seconds
  setTimeout(() => {
    if (document.body.contains(notification)) {
      notification.style.transform = "translateX(400px)";
      setTimeout(() => {
        if (document.body.contains(notification)) {
          document.body.removeChild(notification);
        }
      }, 300);
    }
  }, 5000);
}

// Utility Functions
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

function throttle(func, limit) {
  let inThrottle;
  return function () {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

// Compute the height of the fixed header and set a CSS variable so main
// content can add top padding to avoid being overlapped. Updates on resize.
function initHeaderSpacing() {
  const setHeaderHeight = () => {
    const header = document.querySelector(".header");
    if (!header) return;
    const height = header.offsetHeight;
    document.documentElement.style.setProperty(
      "--header-height",
      height + "px"
    );
  };

  // Set immediately
  setHeaderHeight();

  // Update on resize (debounced)
  window.addEventListener("resize", debounce(setHeaderHeight, 100));
}

// Counter Animation for Stats
function animateCounters() {
  const counters = document.querySelectorAll(".stat-number");

  counters.forEach((counter) => {
    const target = parseInt(counter.textContent.replace(/\D/g, ""));
    const increment = target / 200;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        counter.textContent = counter.textContent.replace(/\d+/, target);
        clearInterval(timer);
      } else {
        counter.textContent = counter.textContent.replace(
          /\d+/,
          Math.floor(current)
        );
      }
    }, 10);
  });
}

// Initialize counter animation when stats section is visible
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounters();
        statsObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

const statsSection = document.querySelector(".hero-stats");
if (statsSection) {
  statsObserver.observe(statsSection);
}

// Page Navigation Helper
function navigateToPage(page) {
  window.location.href = page;
}

// Service Button Click Handlers
document.addEventListener("click", function (e) {
  if (e.target.classList.contains("service-btn")) {
    const serviceTitle =
      e.target.parentElement.querySelector(".service-title").textContent;
    showNotification(
      `Learn more about ${serviceTitle}. Redirecting to services page...`,
      "info"
    );
    setTimeout(() => {
      navigateToPage("services.html");
    }, 2000);
  }

  if (
    e.target.classList.contains("hero-cta") ||
    e.target.closest(".hero-cta")
  ) {
    showNotification(
      "Redirecting to contact page to start your journey...",
      "info"
    );
    setTimeout(() => {
      navigateToPage("contact.html");
    }, 2000);
  }

  if (
    e.target.textContent.includes("Start Your Project") ||
    e.target.textContent.includes("Schedule Consultation")
  ) {
    showNotification("Redirecting to contact page...", "info");
    setTimeout(() => {
      navigateToPage("contact.html");
    }, 2000);
  }
});

// Error Handling
window.addEventListener("error", function (e) {
  console.error("JavaScript Error:", e.error);
});

// Performance Monitoring
window.addEventListener("load", function () {
  const loadTime = performance.now();
  console.log(`Page loaded in ${Math.round(loadTime)}ms`);
});

// Export functions for use in other pages
window.EmployaUtils = {
  showNotification,
  navigateToPage,
  debounce,
  throttle,
  animateCounters,
};

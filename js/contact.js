// Contact page specific JavaScript

document.addEventListener("DOMContentLoaded", function () {
  initContactPage();
});

function initContactPage() {
  initContactForm();
  initFAQs();
  initScrollAnimations();
  initFormValidation();
}

function initContactForm() {
  const contactForm = document.getElementById("contactForm");
  const formSuccess = document.getElementById("formSuccess");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      // Show loading state
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const btnText = submitBtn.querySelector(".btn-text");
      const btnLoading = submitBtn.querySelector(".btn-loading");

      btnText.style.display = "none";
      btnLoading.style.display = "inline-flex";
      submitBtn.disabled = true;

      // Simulate form submission (replace with actual form submission logic)
      setTimeout(() => {
        // Hide form and show success message
        contactForm.style.display = "none";
        formSuccess.style.display = "block";

        // Optional: Send form data to server
        submitFormData(new FormData(contactForm));

        // Track form submission
        console.log("Contact form submitted successfully");

        // Optional: Google Analytics tracking
        // gtag('event', 'form_submit', {
        //     form_name: 'contact_form'
        // });
      }, 2000);
    });
  }
}

function submitFormData(formData) {
  // Convert FormData to object for easier handling
  const formObject = {};
  formData.forEach((value, key) => {
    formObject[key] = value;
  });

  console.log("Form data:", formObject);

  // Here you would typically send the data to your server
  // Example using fetch:
  /*
    fetch('/api/contact', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(formObject)
    })
    .then(response => response.json())
    .then(data => {
        console.log('Success:', data);
    })
    .catch((error) => {
        console.error('Error:', error);
    });
    */
}

function initFormValidation() {
  const form = document.getElementById("contactForm");
  const inputs = form.querySelectorAll(
    "input[required], textarea[required], select[required]"
  );

  inputs.forEach((input) => {
    input.addEventListener("blur", function () {
      validateField(this);
    });

    input.addEventListener("input", function () {
      if (this.classList.contains("error")) {
        validateField(this);
      }
    });
  });

  // Email validation
  const emailInput = document.getElementById("email");
  if (emailInput) {
    emailInput.addEventListener("blur", function () {
      validateEmail(this);
    });
  }

  // Phone validation
  const phoneInput = document.getElementById("phone");
  if (phoneInput) {
    phoneInput.addEventListener("input", function () {
      formatPhoneNumber(this);
    });
  }
}

function validateField(field) {
  const value = field.value.trim();
  let isValid = true;
  let errorMessage = "";

  // Remove existing error styling
  field.classList.remove("error");
  removeErrorMessage(field);

  // Check if required field is empty
  if (field.hasAttribute("required") && !value) {
    isValid = false;
    errorMessage = "This field is required";
  }

  // Specific field validations
  if (value && field.type === "email") {
    isValid = validateEmail(field);
  }

  if (!isValid) {
    field.classList.add("error");
    showErrorMessage(field, errorMessage);
  }

  return isValid;
}

function validateEmail(emailField) {
  const email = emailField.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isValid = emailRegex.test(email);

  if (!isValid && email) {
    emailField.classList.add("error");
    showErrorMessage(emailField, "Please enter a valid email address");
  } else {
    emailField.classList.remove("error");
    removeErrorMessage(emailField);
  }

  return isValid;
}

function formatPhoneNumber(phoneField) {
  let value = phoneField.value.replace(/\D/g, "");

  if (value.length >= 10) {
    value = value.substring(0, 10);
    value = value.replace(/(\d{5})(\d{5})/, "$1 $2");
  }

  phoneField.value = value;
}

function showErrorMessage(field, message) {
  const errorElement = document.createElement("span");
  errorElement.className = "error-message";
  errorElement.textContent = message;
  errorElement.style.color = "#e74c3c";
  errorElement.style.fontSize = "12px";
  errorElement.style.marginTop = "5px";

  field.parentNode.appendChild(errorElement);
}

function removeErrorMessage(field) {
  const errorMessage = field.parentNode.querySelector(".error-message");
  if (errorMessage) {
    errorMessage.remove();
  }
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

function initScrollAnimations() {
  const animatedElements = document.querySelectorAll(
    [
      ".contact-info-card",
      ".sidebar-card",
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

// Handle CTA button clicks
document.addEventListener("DOMContentLoaded", function () {
  const ctaButtons = document.querySelectorAll(".cta-buttons .btn");

  ctaButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      if (this.getAttribute("href") === "#contactForm") {
        e.preventDefault();
        const contactForm = document.getElementById("contactForm");
        if (contactForm) {
          contactForm.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }
    });
  });
});

// Handle sidebar button clicks
document.addEventListener("DOMContentLoaded", function () {
  const quoteBtn = document.querySelector('a[href="#quote-calculator"]');
  const scheduleBtn = document.querySelector('a[href="#schedule-call"]');

  if (quoteBtn) {
    quoteBtn.addEventListener("click", function (e) {
      e.preventDefault();
      // Redirect to pricing page or open quote calculator modal
      window.location.href = "pricing.html";
    });
  }

  if (scheduleBtn) {
    scheduleBtn.addEventListener("click", function (e) {
      e.preventDefault();
      // Open scheduling modal or redirect to calendar
      alert(
        "Schedule a call feature will be implemented with calendar integration."
      );
      // You can integrate with Calendly, Acuity Scheduling, or similar services
    });
  }
});

// Handle service selection change
document.addEventListener("DOMContentLoaded", function () {
  const serviceSelect = document.getElementById("service");
  const budgetSelect = document.getElementById("budget");

  if (serviceSelect) {
    serviceSelect.addEventListener("change", function () {
      const selectedService = this.value;

      // Update budget options based on selected service
      updateBudgetOptions(selectedService, budgetSelect);

      // Optional: Show service-specific information
      showServiceInfo(selectedService);
    });
  }
});

function updateBudgetOptions(service, budgetSelect) {
  // Clear existing options except the first one
  const firstOption = budgetSelect.querySelector('option[value=""]');
  budgetSelect.innerHTML = "";
  budgetSelect.appendChild(firstOption);

  let budgetRanges = [];

  switch (service) {
    case "web-development":
      budgetRanges = [
        { value: "25k-75k", text: "₹25,000 - ₹75,000" },
        { value: "75k-2l", text: "₹75,000 - ₹2,00,000" },
        { value: "2l-5l", text: "₹2,00,000 - ₹5,00,000" },
        { value: "above-5l", text: "Above ₹5,00,000" },
      ];
      break;
    case "mobile-app":
      budgetRanges = [
        { value: "1l-3l", text: "₹1,00,000 - ₹3,00,000" },
        { value: "3l-7l", text: "₹3,00,000 - ₹7,00,000" },
        { value: "7l-15l", text: "₹7,00,000 - ₹15,00,000" },
        { value: "above-15l", text: "Above ₹15,00,000" },
      ];
      break;
    case "ui-ux-design":
      budgetRanges = [
        { value: "15k-50k", text: "₹15,000 - ₹50,000" },
        { value: "50k-1l", text: "₹50,000 - ₹1,00,000" },
        { value: "1l-3l", text: "₹1,00,000 - ₹3,00,000" },
        { value: "above-3l", text: "Above ₹3,00,000" },
      ];
      break;
    default:
      budgetRanges = [
        { value: "under-50k", text: "Under ₹50,000" },
        { value: "50k-1l", text: "₹50,000 - ₹1,00,000" },
        { value: "1l-3l", text: "₹1,00,000 - ₹3,00,000" },
        { value: "3l-5l", text: "₹3,00,000 - ₹5,00,000" },
        { value: "above-5l", text: "Above ₹5,00,000" },
      ];
  }

  budgetRanges.forEach((range) => {
    const option = document.createElement("option");
    option.value = range.value;
    option.textContent = range.text;
    budgetSelect.appendChild(option);
  });
}

function showServiceInfo(service) {
  // Optional: Show service-specific tips or information
  console.log(`Selected service: ${service}`);
}

// Auto-fill form from URL parameters (for pricing page integration)
document.addEventListener("DOMContentLoaded", function () {
  const urlParams = new URLSearchParams(window.location.search);
  const plan = urlParams.get("plan");
  const price = urlParams.get("price");

  if (plan && price) {
    const messageField = document.getElementById("message");
    if (messageField) {
      messageField.value = `I'm interested in the ${plan} plan (${price}). Please provide more details and help me get started.`;
    }

    // Scroll to form
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
      setTimeout(() => {
        contactForm.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 500);
    }
  }
});

// Add CSS for error styling
const style = document.createElement("style");
style.textContent = `
    .form-group input.error,
    .form-group select.error,
    .form-group textarea.error {
        border-color: #e74c3c;
        box-shadow: 0 0 0 3px rgba(231, 76, 60, 0.1);
    }
    
    .error-message {
        display: block;
        margin-top: 5px;
    }
`;
document.head.appendChild(style);

// Portfolio Page JavaScript
document.addEventListener("DOMContentLoaded", function () {
  loadPortfolioProjects();
  initPortfolioModal();
  initStatsAnimation();
});

// Portfolio Projects Data
const portfolioProjects = [
  {
    id: 1,
    title: "Bhudev Network",
    category: "Web Development",
    image:
      "https://employa.in/wp-content/uploads/2019/05/Bhudev-cover-page-facebook.jpg",
    description: "Complete web platform development for community networking",
    detailedDescription:
      "Bhudev Network is a comprehensive community networking platform that connects people from various backgrounds. The platform includes user profiles, messaging systems, event management, and social networking features.",
    link: "https://bhudevnetwork.com/",
    features: [
      "User Registration & Profile Management",
      "Community Forums & Discussions",
      "Event Management System",
      "Real-time Messaging",
      "Social Media Integration",
      "Mobile Responsive Design",
    ],
  },
  {
    id: 2,
    title: "The Royals Inn",
    category: "Hospitality Solution",
    image:
      "https://employa.in/wp-content/uploads/2022/12/the-royals-inn-logo.jpg",
    description: "Hotel management system and booking platform",
    detailedDescription:
      "The Royals Inn is a complete hospitality management solution featuring online booking, room management, guest services, and payment processing systems.",
    link: "https://www.theroyalsinn.com/",
    features: [
      "Online Room Booking System",
      "Guest Management Dashboard",
      "Payment Gateway Integration",
      "Inventory Management",
      "Staff Management System",
      "Analytics & Reporting",
    ],
  },
  {
    id: 3,
    title: "Replace Roots",
    category: "E-commerce",
    image: "https://employa.in/wp-content/uploads/2019/04/REplace-roots-1.jpg",
    description: "Online marketplace for replacement products",
    detailedDescription:
      "Replace Roots is an innovative e-commerce platform specializing in replacement products across various categories. The platform connects buyers with sellers of quality replacement items.",
    link: "https://www.replaceroots.com/",
    features: [
      "Multi-vendor Marketplace",
      "Product Catalog Management",
      "Shopping Cart & Checkout",
      "Seller Dashboard",
      "Order Tracking System",
      "Customer Reviews & Ratings",
    ],
  },
  {
    id: 4,
    title: "Infinity Engineer",
    category: "Professional Services",
    image: "https://employa.in/wp-content/uploads/2019/04/Untitled.jpg",
    description: "Engineering consultancy website and management system",
    detailedDescription:
      "Infinity Engineer is a professional engineering consultancy platform that showcases services, manages client projects, and facilitates communication between engineers and clients.",
    link: "https://www.infinityengineer.com/",
    features: [
      "Service Portfolio Showcase",
      "Project Management System",
      "Client Communication Portal",
      "Document Management",
      "Quote Generation System",
      "Progress Tracking",
    ],
  },
  {
    id: 5,
    title: "Bol Baroda",
    category: "Media Platform",
    image: "https://employa.in/wp-content/uploads/2021/06/BolBaroda-Logo-1.jpg",
    description: "Local news and media platform for Baroda region",
    detailedDescription:
      "Bol Baroda is a digital news platform serving the Baroda region with local news, events, and community updates. The platform features content management and social engagement tools.",
    link: "#",
    features: [
      "Content Management System",
      "News Article Publishing",
      "Social Media Integration",
      "Comment & Discussion System",
      "Event Calendar",
      "Newsletter Subscription",
    ],
  },
  {
    id: 6,
    title: "Ariana Food Solution",
    category: "Food & Beverage",
    image:
      "https://employa.in/wp-content/uploads/2019/04/ariana-food-solution-best-food-ahmedabad-1-1.jpg",
    description: "Complete food service management system",
    detailedDescription:
      "Ariana Food Solution is a comprehensive food service management platform that handles ordering, inventory, delivery tracking, and customer management for food businesses.",
    link: "#",
    features: [
      "Online Food Ordering System",
      "Menu Management",
      "Inventory Tracking",
      "Delivery Management",
      "Customer Loyalty Program",
      "Analytics Dashboard",
    ],
  },
];

// Load Portfolio Projects
function loadPortfolioProjects() {
  const portfolioGrid = document.getElementById("portfolioGrid");
  if (!portfolioGrid) return;

  portfolioGrid.innerHTML = "";

  portfolioProjects.forEach((project, index) => {
    const projectCard = createProjectCard(project, index);
    portfolioGrid.appendChild(projectCard);
  });

  // Trigger scroll animations
  setTimeout(() => {
    const cards = document.querySelectorAll(".portfolio-card");
    cards.forEach((card) => {
      card.classList.add("js-animate");
    });
  }, 100);
}

// Create Project Card
function createProjectCard(project, index) {
  const card = document.createElement("div");
  card.className = "portfolio-card fade-in";
  card.style.setProperty("--delay", `${index * 0.1}s`);

  card.innerHTML = `
        <div class="portfolio-image">
            <img src="${project.image}" alt="${project.title}" loading="lazy">
            <div class="portfolio-overlay">
                <div class="portfolio-actions">
                    ${
                      project.link !== "#"
                        ? `<a href="${project.link}" target="_blank" rel="noopener noreferrer" class="portfolio-link">🔗 Visit Site</a>`
                        : ""
                    }
                    <button class="portfolio-details" onclick="openProjectModal(${
                      project.id
                    })">📋 Details</button>
                </div>
            </div>
        </div>
        <div class="portfolio-info">
            <div class="portfolio-category">${project.category}</div>
            <h3 class="portfolio-title">${project.title}</h3>
            <p class="portfolio-description">${project.description}</p>
        </div>
    `;

  return card;
}

// Portfolio Modal Functions
function initPortfolioModal() {
  const modal = document.getElementById("projectModal");
  const closeBtn = document.querySelector(".modal-close");

  if (closeBtn) {
    closeBtn.addEventListener("click", closeProjectModal);
  }

  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) {
        closeProjectModal();
      }
    });
  }

  // Close modal with Escape key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeProjectModal();
    }
  });
}

function openProjectModal(projectId) {
  const project = portfolioProjects.find((p) => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById("projectModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalImage = document.getElementById("modalImage");
  const modalDescription = document.getElementById("modalDescription");
  const modalFeatures = document.getElementById("modalFeatures");
  const modalLink = document.getElementById("modalLink");

  if (modalTitle) modalTitle.textContent = project.title;
  if (modalImage) {
    modalImage.src = project.image;
    modalImage.alt = project.title;
  }
  if (modalDescription)
    modalDescription.textContent = project.detailedDescription;

  if (modalFeatures) {
    modalFeatures.innerHTML = `
            <h4>Key Features:</h4>
            <ul>
                ${project.features
                  .map((feature) => `<li>${feature}</li>`)
                  .join("")}
            </ul>
        `;
  }

  if (modalLink) {
    if (project.link !== "#") {
      modalLink.href = project.link;
      modalLink.style.display = "inline-block";
    } else {
      modalLink.style.display = "none";
    }
  }

  if (modal) {
    modal.style.display = "block";
    document.body.style.overflow = "hidden";
  }
}

function closeProjectModal() {
  const modal = document.getElementById("projectModal");
  if (modal) {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
  }
}

// Stats Animation
function initStatsAnimation() {
  const statsCards = document.querySelectorAll(".stat-card");

  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateStatNumbers();
          statsObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  if (statsCards.length > 0) {
    statsObserver.observe(statsCards[0]);
  }
}

function animateStatNumbers() {
  const statNumbers = document.querySelectorAll(".stat-number");

  statNumbers.forEach((statNumber) => {
    const target = parseInt(statNumber.getAttribute("data-target"));
    const suffix = statNumber.textContent.replace(/\d+/g, "");
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        statNumber.textContent = target + suffix;
        clearInterval(timer);
      } else {
        statNumber.textContent = Math.floor(current) + suffix;
      }
    }, 40);
  });
}

// Show More Work Function
function showMoreWork() {
  EmployaUtils.showNotification(
    "More projects coming soon! Contact us to discuss your project requirements.",
    "info"
  );
  setTimeout(() => {
    EmployaUtils.navigateToPage("contact.html");
  }, 3000);
}

// Filter Projects (for future enhancement)
function filterProjects(category) {
  const cards = document.querySelectorAll(".portfolio-card");

  cards.forEach((card) => {
    const cardCategory = card.querySelector(".portfolio-category").textContent;
    if (category === "all" || cardCategory === category) {
      card.style.display = "block";
      card.classList.add("fade-in");
    } else {
      card.style.display = "none";
    }
  });
}

// Export functions for global use
window.openProjectModal = openProjectModal;
window.closeProjectModal = closeProjectModal;
window.showMoreWork = showMoreWork;

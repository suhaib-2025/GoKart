// Global UI interactions and common logic
document.addEventListener("DOMContentLoaded", () => {
  // Initialize Lucide Icons
  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }

  // Scroll effect on Header
  const header = document.querySelector("header");
  if (header) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 10) {
        header.classList.add("bg-white/95", "shadow-lg");
        header.classList.remove("bg-white/80", "shadow-sm");
      } else {
        header.classList.add("bg-white/80", "shadow-sm");
        header.classList.remove("bg-white/95", "shadow-lg");
      }
    });
  }

  // Mobile Menu Toggle
  const mobileMenuButton = document.getElementById("mobile-menu-button");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileMenuIconOpen = document.getElementById("mobile-menu-icon-open");
  const mobileMenuIconClose = document.getElementById("mobile-menu-icon-close");

  if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener("click", () => {
      const isExpanded = mobileMenuButton.getAttribute("aria-expanded") === "true";
      mobileMenuButton.setAttribute("aria-expanded", !isExpanded);
      mobileMenu.classList.toggle("hidden");
      
      if (mobileMenuIconOpen && mobileMenuIconClose) {
        mobileMenuIconOpen.classList.toggle("hidden");
        mobileMenuIconClose.classList.toggle("hidden");
      }
    });
  }

  // Search Toggle (Mobile)
  const mobileSearchButton = document.getElementById("mobile-search-button");
  const mobileSearchContainer = document.getElementById("mobile-search-container");
  if (mobileSearchButton && mobileSearchContainer) {
    mobileSearchButton.addEventListener("click", () => {
      mobileSearchContainer.classList.toggle("hidden");
      const searchInput = mobileSearchContainer.querySelector("input");
      if (searchInput && !mobileSearchContainer.classList.contains("hidden")) {
        searchInput.focus();
      }
    });
  }

  // Handle Search Submission (Redirect to index.html with search param)
  const searchForms = document.querySelectorAll("form.search-form");
  searchForms.forEach(form => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="search"]');
      if (input) {
        const query = input.value.trim();
        window.location.href = `index.html?search=${encodeURIComponent(query)}`;
      }
    });
  });

  // Update Cart Badge count
  const updateCartBadge = () => {
    const badges = document.querySelectorAll(".cart-badge");
    const count = typeof Cart !== "undefined" ? Cart.getItemCount() : 0;
    
    badges.forEach(badge => {
      if (count > 0) {
        badge.classList.remove("hidden");
        badge.textContent = count > 99 ? "99+" : count;
      } else {
        badge.classList.add("hidden");
        badge.textContent = "0";
      }
    });
  };

  // Initial badge update
  updateCartBadge();

  // Listen to cart update event
  window.addEventListener("cart-updated", updateCartBadge);

  // Newsletter form submission
  const newsletterForms = document.querySelectorAll(".newsletter-form");
  newsletterForms.forEach(form => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      if (input) {
        const email = input.value.trim();
        showToast(`Thank you! subscribed ${email} to our newsletter.`, "success");
        input.value = "";
      }
    });
  });

  // Sign In / Sign Up handler
  const authButtons = document.querySelectorAll(".auth-button");
  authButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      showToast("Authentication features are not implemented in this version.", "info");
    });
  });
});

// Toast Notification System
function showToast(message, type = "success") {
  // Remove existing toast container or check if it exists
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.className = "fixed bottom-5 right-5 z-[100] flex flex-col gap-3 max-w-sm w-full pointer-events-none";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `p-4 rounded-xl shadow-lg border text-sm flex items-center gap-3 transition-all duration-300 transform translate-y-5 opacity-0 pointer-events-auto`;
  
  let bgClass = "bg-white border-gray-200 text-gray-800";
  let iconName = "check-circle";
  let iconColor = "text-green-500";

  if (type === "error") {
    bgClass = "bg-red-50 border-red-200 text-red-800";
    iconName = "alert-circle";
    iconColor = "text-red-500";
  } else if (type === "info") {
    bgClass = "bg-blue-50 border-blue-200 text-blue-800";
    iconName = "info";
    iconColor = "text-blue-500";
  }

  toast.innerHTML = `
    <i data-lucide="${iconName}" class="${iconColor} h-5 w-5 shrink-0"></i>
    <span class="flex-1 font-medium">${message}</span>
    <button class="text-gray-400 hover:text-gray-600 transition-colors ml-auto">
      <i data-lucide="x" class="h-4 w-4"></i>
    </button>
  `;

  container.appendChild(toast);
  
  // Re-run lucide to render the toast icons
  if (typeof lucide !== "undefined") {
    lucide.createIcons({
      attrs: {
        class: "h-5 w-5 shrink-0"
      },
      nameAttr: "data-lucide",
      node: toast
    });
  }

  // Animate in
  requestAnimationFrame(() => {
    toast.classList.remove("translate-y-5", "opacity-0");
  });

  // Close handler
  const closeBtn = toast.querySelector("button");
  const dismiss = () => {
    toast.classList.add("opacity-0", "scale-95");
    setTimeout(() => {
      toast.remove();
    }, 300);
  };

  if (closeBtn) {
    closeBtn.addEventListener("click", dismiss);
  }

  // Auto dismiss after 3 seconds
  setTimeout(dismiss, 3500);
}
window.showToast = showToast;

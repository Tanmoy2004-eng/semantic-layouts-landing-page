(() => {
  "use strict";

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#primary-navigation");

  // Accessible mobile navigation: reflect its state for assistive technology.
  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      navigation.classList.toggle("is-open", !isOpen);
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navigation.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navigation.classList.contains("is-open")) {
        navigation.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
        menuButton.focus();
      }
    });
  }

  // Keep the footer year current.
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  // Demo contact form: validates locally and does not send/store email addresses.
  const form = document.querySelector("#contact-form");
  const emailInput = document.querySelector("#email");
  const message = document.querySelector("#form-message");

  if (form && emailInput && message) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = emailInput.value.trim();
      const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

      message.classList.remove("error", "success");
      if (!validEmail) {
        message.textContent = "Please enter a valid email address.";
        message.classList.add("error");
        emailInput.setAttribute("aria-invalid", "true");
        emailInput.focus();
        return;
      }

      emailInput.removeAttribute("aria-invalid");
      message.textContent = "Thanks! This demo is ready to connect to your email service.";
      message.classList.add("success");
      form.reset();
    });
  }
})();

const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const faqQuestions = document.querySelectorAll(".faq-question");
const inquiryForm = document.querySelector("#inquiry-form");
const phoneInput = inquiryForm?.querySelector('input[name="phone"]');
const errorNode = inquiryForm?.querySelector(".form-error");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

faqQuestions.forEach(question => {
  question.addEventListener("click", () => {
    const item = question.closest(".faq-item");
    const isOpen = item.classList.toggle("is-open");
    question.setAttribute("aria-expanded", String(isOpen));
  });
});

if (phoneInput) {
  phoneInput.addEventListener("input", () => {
    phoneInput.value = phoneInput.value.replace(/\D/g, "").slice(0, 10);
    if (errorNode) errorNode.textContent = "";
  });
}

if (inquiryForm) {
  inquiryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(inquiryForm);
    const name = formData.get("name")?.trim() || "";
    const phone = formData.get("phone")?.trim() || "";
    const course = formData.get("course")?.trim() || "";
    const message = formData.get("message")?.trim() || "";

    if (!/^\d{10}$/.test(phone)) {
      if (errorNode) errorNode.textContent = "Contact number must contain exactly 10 digits.";
      phoneInput?.focus();
      return;
    }

    const whatsappMessage = `Hello Pixels Computers,\nName: ${name}\nPhone: ${phone}\nInterested in: ${course}\nMessage: ${message || "Need admission guidance."}`;
    const whatsappUrl = `https://wa.me/918107789736?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, "_blank", "noopener");
  });
}
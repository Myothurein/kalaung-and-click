
const BRAND_CONFIG = {
  brandName: "Kalaung & Click",
  facebookUrl: "https://www.facebook.com/kalaungandclick",
  facebookUsername: "kalaungandclick",
  email: "myogyiwriter@gmail.com",
  phoneDisplay: "09951315262",
  phoneInternational: "+959951315262"
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mainNav = document.getElementById("mainNav");

  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener("click", () => {
      mainNav.classList.toggle("active");
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("active");
      });
    });
  }

  // 2. Sync Contact Links from BRAND_CONFIG
  const fbLink = document.getElementById("fbLink");
  const phoneLink = document.getElementById("phoneLink");
  const emailLink = document.getElementById("emailLink");
  const messengerBtn = document.getElementById("messengerBtn");
  const viberBtn = document.getElementById("viberBtn");

  if (fbLink) fbLink.href = BRAND_CONFIG.facebookUrl;
  if (phoneLink) {
    phoneLink.href = `tel:${BRAND_CONFIG.phoneInternational}`;
    phoneLink.textContent = BRAND_CONFIG.phoneDisplay;
  }
  if (emailLink) {
    emailLink.href = `mailto:${BRAND_CONFIG.email}`;
    emailLink.textContent = BRAND_CONFIG.email;
  }
  if (messengerBtn) {
    messengerBtn.href = `https://m.me/${BRAND_CONFIG.facebookUsername}`;
  }
  if (viberBtn) {
    viberBtn.href = `viber://chat?number=${encodeURIComponent(BRAND_CONFIG.phoneInternational)}`;
  }

  // 3. Package Selection Auto-Fill & Scroll to Audit/Inquiry Form
  const packageButtons = document.querySelectorAll(".select-package-btn");
  const serviceSelect = document.getElementById("selectedService");
  const auditSection = document.getElementById("audit");

  packageButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const chosenPackage = btn.getAttribute("data-package");
      if (serviceSelect && chosenPackage) {
        serviceSelect.value = chosenPackage;
      }
      if (auditSection) {
        auditSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // 4. Inquiry Form Handler (Opens pre-filled Email & copies message for Messenger/Viber)
  const inquiryForm = document.getElementById("inquiryForm");
  const formStatusNote = document.getElementById("formStatusNote");

  if (inquiryForm) {
    inquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const clientName = document.getElementById("clientName").value.trim();
      const businessName = document.getElementById("businessName").value.trim();
      const contactPhone = document.getElementById("contactPhone").value.trim();
      const selectedService = document.getElementById("selectedService").value;
      const clientMessage = document.getElementById("clientMessage").value.trim();

      const formattedMessage = [
        `မင်္ဂလာပါ Kalaung & Click ခင်ဗျာ —`,
        `အမည်: ${clientName}`,
        `လုပ်ငန်း/Page: ${businessName}`,
        `ဖုန်း/Viber: ${contactPhone}`,
        `စိတ်ဝင်စားသည့် အစီအစဉ်: ${selectedService}`,
        clientMessage ? `မှတ်ချက်/Page Link: ${clientMessage}` : ""
      ]
        .filter(Boolean)
        .join("\n");

      // Copy inquiry text to clipboard so user can paste directly into Messenger/Viber too
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(formattedMessage).catch(() => {});
      }

      const mailSubject = encodeURIComponent(`[Kalaung & Click Inquiry] ${businessName} — ${selectedService}`);
      const mailBody = encodeURIComponent(formattedMessage);

      if (formStatusNote) {
        formStatusNote.textContent = "စာသားကို Copy ကူးပြီး Email App ဖွင့်ပေးနေပါသည်။ Messenger မှ ပို့လိုပါက Paste ချပြီး ပေးပို့နိုင်ပါသည်။";
      }

      window.location.href = `mailto:${BRAND_CONFIG.email}?subject=${mailSubject}&body=${mailBody}`;
    });
  }
});

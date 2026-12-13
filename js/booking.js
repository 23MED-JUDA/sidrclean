/*
 * SIDRCLEAN booking wizard.
 * Three steps, client-side validation, then a WhatsApp hand-off: the request
 * is written out and opened in WhatsApp, and the customer presses send there.
 * No fake reference numbers, no "your request was submitted" confirmation.
 */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("booking-form");
  if (!form) return;

  const steps = [...form.querySelectorAll(".form-step")];
  const alertBox = document.getElementById("form-alert");
  let current = 0;
  const isEn = () => document.documentElement.lang === "en";
  const params = new URLSearchParams(location.search);
  const requestedService = params.get("service");
  const serviceSelect = form.elements.service;
  if (requestedService && [...serviceSelect.options].some(o => o.value === requestedService)) serviceSelect.value = requestedService;

  const text = {
    ar: {
      badPhone: "من فضلك أدخل رقم جوال سعودي صحيح (05XXXXXXXX أو +9665XXXXXXXX).",
      blocked: "لم يفتح واتساب تلقائيًا. اضغط الرابط التالي لفتح المحادثة وإرسال طلبك.",
      readyTitle: "تم تجهيز طلبك في واتساب.",
      readyBody: "اضغط إرسال داخل واتساب لإرسال الطلب إلى فريق SIDRCLEAN. يُعد الحجز مؤكدًا فقط بعد رد الفريق عليك.",
      openLink: "افتح واتساب مرة أخرى",
      failed: "تعذر فتح واتساب. تأكد من أن واتساب مثبت على جهازك ثم حاول مرة أخرى."
    },
    en: {
      badPhone: "Enter a valid Saudi mobile number (05XXXXXXXX or +9665XXXXXXXX).",
      blocked: "WhatsApp did not open automatically. Use the link below to open the conversation and send your request.",
      readyTitle: "Your request is ready in WhatsApp.",
      readyBody: "Press send inside WhatsApp to deliver it to the SIDRCLEAN team. The booking is confirmed only after the team replies to you.",
      openLink: "Open WhatsApp again",
      failed: "WhatsApp could not be opened. Make sure WhatsApp is installed on this device and try again."
    }
  };
  const t = () => text[isEn() ? "en" : "ar"];

  function showStep(index) {
    current = index;
    steps.forEach((step, i) => step.classList.toggle("active", i === index));
    document.querySelectorAll(".booking-steps li").forEach((item, i) => {
      item.classList.toggle("is-active", i === index);
      item.classList.toggle("is-done", i < index);
      if (i === index) item.setAttribute("aria-current", "step");
      else item.removeAttribute("aria-current");
    });
    alertBox.textContent = "";
    alertBox.className = "form-alert";
    form.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function validCurrentStep() {
    const fields = [...steps[current].querySelectorAll("input,select,textarea")].filter(el => el.type !== "checkbox");
    for (const field of fields) {
      if (!field.checkValidity()) {
        field.reportValidity();
        return false;
      }
    }
    return true;
  }

  /* Visible option text, so the WhatsApp message reads "تنظيف الكنب", not "sofa-cleaning". */
  function labelOf(select) {
    const option = select.options[select.selectedIndex];
    return option ? option.textContent.trim() : "";
  }

  function showError(message) {
    alertBox.className = "form-alert";
    alertBox.textContent = message;
  }

  function showHandoff(url, popupOpened) {
    alertBox.className = "form-alert success";
    alertBox.textContent = "";

    const title = document.createElement("strong");
    title.textContent = popupOpened ? t().readyTitle : t().blocked;
    const body = document.createElement("span");
    body.textContent = t().readyBody;
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "form-alert-link";
    link.textContent = t().openLink;

    alertBox.append(title, body, link);
  }

  form.querySelectorAll(".next-step").forEach(btn => btn.addEventListener("click", () => {
    if (validCurrentStep()) showStep(Math.min(current + 1, steps.length - 1));
  }));
  form.querySelectorAll(".prev-step").forEach(btn => btn.addEventListener("click", () => showStep(Math.max(current - 1, 0))));

  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const phone = form.elements.phone.value.trim().replace(/[()\s-]/g, "");
    if (!/^(?:\+?9665\d{8}|05\d{8})$/.test(phone)) {
      showError(t().badPhone);
      form.elements.phone.focus();
      return;
    }

    if (!SIDRCLEAN_WHATSAPP) {
      showError(isEn() ? "The booking number is not configured yet." : "لم يتم إعداد رقم الحجز بعد.");
      return;
    }

    const message = SIDRCLEAN_API.buildMessage({
      lang: isEn() ? "en" : "ar",
      service: labelOf(form.elements.service),
      city: form.elements.city.value,
      district: form.elements.district.value,
      property: labelOf(form.elements.property),
      date: form.elements.date.value,
      time: labelOf(form.elements.time),
      details: form.elements.details.value,
      name: form.elements.fullName.value,
      phone: phone,
      address: form.elements.address.value
    });

    const url = SIDRCLEAN_API.toWhatsAppUrl(message);
    let opened = false;
    try {
      opened = SIDRCLEAN_API.openWhatsApp(url);
    } catch (error) {
      opened = false;
    }
    showHandoff(url, opened);
    /* keep the hand-off note clear of the floating WhatsApp button */
    alertBox.scrollIntoView({ behavior: "smooth", block: "center" });
  });
});
